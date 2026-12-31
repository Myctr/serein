import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-av';
import { getSoundById, type SoundDefinition } from '../constants/sounds';
import { audioManager } from '../utils/audio';
import { useI18n } from './I18nProvider';

const STORAGE_KEYS = {
  lastSound: '@serein/sound/last.v1',
  favorites: '@serein/favorites.v1',
  recents: '@serein/recents.v1',
  volume: '@serein/volume.v1',
  fadeOut: '@serein/fade-out.v1',
} as const;

const DEFAULT_VOLUME = 0.85;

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
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);
  const [activeTimer, setActiveTimer] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState(0);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [fadeOut, setFadeOutState] = useState(false);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Configure audio mode once.
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
    }).catch(() => undefined);
    return () => {
      audioManager.cleanup().catch(() => undefined);
    };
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
            audioManager.setVolume(clampVolume(parsed)).catch(() => undefined);
          }
        }
        const storedFade = stored[STORAGE_KEYS.fadeOut] === 'true';
        setFadeOutState(storedFade);
        audioManager.setFadeOutEnabled(storedFade);
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) setHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Load the selected sound and preserve playback state when switching.
  useEffect(() => {
    if (!hydrated) return undefined;
    let cancelled = false;
    const load = async () => {
      try {
        if (audioManager.hasLoadedSound()) {
          await audioManager.stopSound();
        }
        await audioManager.loadSound(selectedSound.soundFile);
        if (!cancelled && isPlayingRef.current) {
          await audioManager.playSound();
        }
      } catch (error) {
        console.error('Error loading sound:', error);
        if (!cancelled) {
          Alert.alert(tRef.current('error'), tRef.current('audio-error'));
        }
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [hydrated, selectedSound.soundFile]);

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
    if (!audioManager.hasLoadedSound()) return;
    try {
      if (isPlayingRef.current) {
        await audioManager.pauseSound();
        setIsPlaying(false);
      } else {
        await audioManager.playSound();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error toggling playback:', error);
      Alert.alert(tRef.current('error'), tRef.current('audio-error'));
    }
  }, []);

  const setVolume = useCallback((next: number) => {
    const clamped = clampVolume(next);
    setVolumeState(clamped);
    audioManager.setVolume(clamped).catch(() => undefined);
    AsyncStorage.setItem(STORAGE_KEYS.volume, String(clamped)).catch(
      () => undefined,
    );
  }, []);

  const setFadeOut = useCallback((enabled: boolean) => {
    setFadeOutState(enabled);
    audioManager.setFadeOutEnabled(enabled);
    AsyncStorage.setItem(STORAGE_KEYS.fadeOut, String(enabled)).catch(
      () => undefined,
    );
  }, []);

  const setTimer = useCallback((minutes: number | null) => {
    if (minutes === null) {
      audioManager.clearTimer();
      setActiveTimer(null);
      setRemainingTime(0);
      return;
    }
    setActiveTimer(minutes);
    setRemainingTime(minutes * 60);
    audioManager.setTimer(
      minutes,
      () => {
        setIsPlaying(false);
        setActiveTimer(null);
        setRemainingTime(0);
        Alert.alert(
          tRef.current('timer-ended'),
          tRef.current('session-ended'),
        );
      },
      (remaining) => setRemainingTime(remaining),
    );
    if (isPlayingRef.current) {
      audioManager.playSound().catch(() => undefined);
    }
  }, []);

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
