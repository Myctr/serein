import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Alert, AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from 'expo-audio';
import { getSoundById, type SoundDefinition } from '../constants/sounds';
import nativeSleepTimer from '../modules/duskfern-sleep-timer';
import {
  CountdownTimer,
  FADE_OUT_WINDOW_SECONDS,
  volumeForRemainingTime,
} from '../utils/audio';
import { useI18n } from './I18nProvider';

const STORAGE_KEYS = {
  lastSound: '@duskfern/sound/last.v1',
  favorites: '@duskfern/favorites.v1',
  recents: '@duskfern/recents.v1',
  volume: '@duskfern/volume.v1',
  fadeOut: '@duskfern/fade-out.v1',
} as const;

const DEFAULT_VOLUME = 0.85;

const LOCK_SCREEN_OPTIONS = {
  showSeekForward: false,
  showSeekBackward: false,
  showNextTrack: false,
  showPreviousTrack: false,
};

function parseStringArray(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_VOLUME;
  return Math.max(0, Math.min(1, value));
}

export interface PlayerContextValue {
  selectedSound: SoundDefinition;
  isPlaying: boolean;
  favorites: string[];
  recents: string[];
  activeTimer: number | null;
  remainingTime: number;
  volume: number;
  fadeOut: boolean;
  selectSound: (sound: SoundDefinition) => void;
  togglePlayPause: () => Promise<void>;
  setVolume: (volume: number) => void;
  setTimer: (minutes: number | null) => void;
  toggleFavorite: (soundId: string) => void;
  isFavorite: (soundId: string) => boolean;
  setFadeOut: (enabled: boolean) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: React.PropsWithChildren) {
  const { t } = useI18n();
  const tRef = useRef(t);
  const [hydrated, setHydrated] = useState(false);
  const [selectedSound, setSelectedSound] = useState<SoundDefinition>(() =>
    getSoundById('rain'),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const isPlayingRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const lockScreenActiveRef = useRef(false);
  const timerRef = useRef(new CountdownTimer());
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState(0);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [fadeOut, setFadeOutState] = useState(false);

  const player = useAudioPlayer(null, {
    updateInterval: 1000,
    keepAudioSessionActive: true,
  });
  const status = useAudioPlayerStatus(player);

  const setPlayingState = useCallback((next: boolean) => {
    isPlayingRef.current = next;
    setIsPlaying(next);
  }, []);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Configure the audio session: audible in silent mode, exclusive focus,
  // background playback, and no recording permission requirement.
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
      allowsRecording: false,
    }).catch(() => undefined);

    const timer = timerRef.current;
    return () => {
      timer.clear();
      nativeSleepTimer?.cancel();
      try {
        player.clearLockScreenControls();
      } catch {
        // Lock-screen controls are best-effort.
      }
    };
  }, [player]);

  // Wall-clock timer sync when the app returns from the background.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        timerRef.current.sync();
      }
    });
    return () => subscription.remove();
  }, []);

  // Hydrate persisted player preferences.
  useEffect(() => {
    let mounted = true;
    AsyncStorage.multiGet(Object.values(STORAGE_KEYS))
      .then((entries) => {
        if (!mounted) return;
        const stored = Object.fromEntries(entries);
        const lastSound = stored[STORAGE_KEYS.lastSound];
        if (lastSound) {
          setSelectedSound(getSoundById(lastSound));
        }
        setFavorites(parseStringArray(stored[STORAGE_KEYS.favorites]));
        setRecents(parseStringArray(stored[STORAGE_KEYS.recents]));
        const storedVolume = stored[STORAGE_KEYS.volume];
        if (storedVolume) {
          const parsed = Number(storedVolume);
          if (Number.isFinite(parsed)) {
            setVolumeState(clampVolume(parsed));
          }
        }
        setFadeOutState(stored[STORAGE_KEYS.fadeOut] === 'true');
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) setHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Load the selected sound once and preserve playback when switching.
  useEffect(() => {
    if (!hydrated) return;
    pendingPlayRef.current = isPlayingRef.current;
    try {
      player.replace(selectedSound.soundFile);
      player.loop = true;
    } catch (error) {
      console.error('Error loading sound:', error);
      pendingPlayRef.current = false;
      isPlayingRef.current = false;
      setTimeout(() => setIsPlaying(false), 0);
      Alert.alert(tRef.current('error'), tRef.current('audio-error'));
    }
  }, [hydrated, player, selectedSound.soundFile]);

  // Resume a pending play once the new source is loaded and detect system
  // interruptions (calls, other apps taking audio focus, unplugged audio).
  useEffect(() => {
    if (!hydrated || !status.isLoaded) return;
    if (pendingPlayRef.current) {
      pendingPlayRef.current = false;
      player.play();
      isPlayingRef.current = true;
      setIsPlaying(true);
      return;
    }
    if (isPlayingRef.current && !status.playing) {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [hydrated, player, status.isLoaded, status.playing]);

  // Apply base volume and fade-out envelope.
  useEffect(() => {
    const remaining = activeTimer
      ? remainingTime
      : FADE_OUT_WINDOW_SECONDS + 1;
    player.volume = volumeForRemainingTime(volume, remaining, fadeOut);
  }, [activeTimer, fadeOut, player, remainingTime, volume]);

  // Keep lock-screen / media controls active once playback starts.
  const metadata = useMemo(
    () => ({
      title: t(selectedSound.nameKey),
      artist: 'Duskfern',
      albumTitle: t(selectedSound.useCaseKeys[0]),
    }),
    [selectedSound, t],
  );

  useEffect(() => {
    if (!isPlaying) return;
    if (!lockScreenActiveRef.current) {
      try {
        player.setActiveForLockScreen(true, metadata, LOCK_SCREEN_OPTIONS);
        lockScreenActiveRef.current = true;
      } catch {
        // Lock-screen controls are best-effort.
      }
    }
  }, [isPlaying, metadata, player]);

  useEffect(() => {
    if (!lockScreenActiveRef.current) return;
    try {
      player.updateLockScreenMetadata(metadata);
    } catch {
      // Lock-screen metadata is best-effort.
    }
  }, [metadata, player]);

  const selectSound = useCallback((sound: SoundDefinition) => {
    setSelectedSound(sound);
    AsyncStorage.setItem(STORAGE_KEYS.lastSound, sound.id).catch(() => undefined);
    setRecents((current) => {
      const next = [sound.id, ...current.filter((id) => id !== sound.id)].slice(
        0,
        6,
      );
      AsyncStorage.setItem(STORAGE_KEYS.recents, JSON.stringify(next)).catch(
        () => undefined,
      );
      return next;
    });
  }, []);

  const togglePlayPause = useCallback(async () => {
    try {
      if (isPlayingRef.current) {
        pendingPlayRef.current = false;
        setPlayingState(false);
        player.pause();
      } else {
        setPlayingState(true);
        if (status.isLoaded) {
          player.play();
        } else {
          pendingPlayRef.current = true;
        }
      }
    } catch (error) {
      console.error('Error toggling playback:', error);
      setPlayingState(false);
      Alert.alert(tRef.current('error'), tRef.current('audio-error'));
    }
  }, [player, setPlayingState, status.isLoaded]);

  const setVolume = useCallback((next: number) => {
    const clamped = clampVolume(next);
    setVolumeState(clamped);
    AsyncStorage.setItem(STORAGE_KEYS.volume, String(clamped)).catch(
      () => undefined,
    );
  }, []);

  const setFadeOut = useCallback((enabled: boolean) => {
    setFadeOutState(enabled);
    AsyncStorage.setItem(STORAGE_KEYS.fadeOut, String(enabled)).catch(
      () => undefined,
    );
  }, []);

  const setTimer = useCallback(
    (minutes: number | null) => {
      if (minutes === null) {
        timerRef.current.clear();
        nativeSleepTimer?.cancel();
        setActiveTimer(null);
        setRemainingTime(0);
        return;
      }
      setActiveTimer(minutes);
      timerRef.current.start(minutes, {
        onTick: (remaining) => setRemainingTime(remaining),
        onComplete: () => {
          nativeSleepTimer?.cancel();
          player.pause();
          setPlayingState(false);
          setActiveTimer(null);
          setRemainingTime(0);
          Alert.alert(tRef.current('timer-ended'), tRef.current('session-ended'));
        },
      });
      // Android pauses JS timers while backgrounded; the native module sends a
      // media pause key at the same wall-clock deadline so audio stops reliably.
      nativeSleepTimer?.start(minutes * 60 * 1000);
    },
    [player, setPlayingState],
  );

  const toggleFavorite = useCallback((soundId: string) => {
    setFavorites((current) => {
      const next = current.includes(soundId)
        ? current.filter((id) => id !== soundId)
        : [soundId, ...current];
      AsyncStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(next)).catch(
        () => undefined,
      );
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (soundId: string) => favorites.includes(soundId),
    [favorites],
  );

  const value = useMemo<PlayerContextValue>(
    () => ({
      selectedSound,
      isPlaying,
      favorites,
      recents,
      activeTimer,
      remainingTime,
      volume,
      fadeOut,
      selectSound,
      togglePlayPause,
      setVolume,
      setTimer,
      toggleFavorite,
      isFavorite,
      setFadeOut,
    }),
    [
      activeTimer,
      fadeOut,
      favorites,
      isFavorite,
      isPlaying,
      recents,
      remainingTime,
      selectSound,
      selectedSound,
      setFadeOut,
      setTimer,
      setVolume,
      toggleFavorite,
      togglePlayPause,
      volume,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const value = useContext(PlayerContext);
  if (!value) {
    throw new Error('usePlayer must be used inside <PlayerProvider>.');
  }
  return value;
}
