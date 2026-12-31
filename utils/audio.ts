import { Audio } from "expo-av";

export interface AudioTimer {
  duration: number;
  timeoutId: NodeJS.Timeout | null;
  endTime: number | null;
  pausedAt: number | null;
  remainingDuration: number | null;
  minutes: number;
  isActive: boolean;
}

export const timerOptions = [
  { value: 5, label: "5 min" },
  { value: 15, label: "15 min" },
  { value: 30, label: "30 min" },
  { value: 45, label: "45 min" },
  { value: 60, label: "1 hour" },
  { value: 120, label: "2 hours" },
  { value: 180, label: "3 hours" },
  { value: 300, label: "5 hours" },
  { value: 480, label: "8 hours" },
];

export const formatTime = (seconds: number): string => {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainingSeconds = safeSeconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

class AudioManager {
  private sound: Audio.Sound | null = null;
  private timer: AudioTimer | null = null;
  private timerUpdateCallback: ((remainingSeconds: number) => void) | null =
    null;
  private timerInterval: NodeJS.Timeout | null = null;
  private timerCompletionCallback: (() => void) | null = null;
  private baseVolume = 0.85;
  private fadeOutEnabled = false;
  private readonly fadeOutWindowSeconds = 20;

  async loadSound(soundFile: any): Promise<void> {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
      }
      const { sound } = await Audio.Sound.createAsync(
        soundFile,
        {
          isLooping: true,
          shouldPlay: false,
          volume: this.baseVolume,
          progressUpdateIntervalMillis: 1000,
          positionMillis: 0,
        },
        (status) => {
          if ("isLoaded" in status && status.isLoaded && status.didJustFinish) {
            console.log("Sound looped");
          }
        },
        true
      );
      this.sound = sound;
    } catch (error) {
      console.error("Error loading sound:", error);
      throw error;
    }
  }

  async playSound(): Promise<void> {
    try {
      if (this.sound) {
        const status = await this.sound.getStatusAsync();
        if (status.isLoaded) {
          await this.sound.setIsLoopingAsync(true);
          await this.sound.playAsync();
          if (this.timer && !this.timer.isActive) {
            this.startTimer();
          }
        }
      }
    } catch (error) {
      console.error("Error playing sound:", error);
    }
  }

  async pauseSound(): Promise<void> {
    try {
      if (this.sound) {
        const status = await this.sound.getStatusAsync();
        if (status.isLoaded && status.isPlaying) {
          await this.sound.pauseAsync();
          this.pauseTimer();
        }
      }
    } catch (error) {
      console.error("Error pausing sound:", error);
    }
  }

  async stopSound(): Promise<void> {
    try {
      if (this.sound) {
        const status = await this.sound.getStatusAsync();
        if (status.isLoaded) {
          await this.sound.stopAsync();
          await this.sound.setPositionAsync(0);
          await this.sound.setVolumeAsync(this.baseVolume);
        }
      }
    } catch (error) {
      console.error("Error stopping sound:", error);
    }
  }

  async setVolume(volume: number): Promise<void> {
    this.baseVolume = Math.max(0, Math.min(1, volume));
    if (!this.sound) return;
    try {
      await this.sound.setVolumeAsync(this.baseVolume);
    } catch (error) {
      console.error("Error setting volume:", error);
    }
  }

  setFadeOutEnabled(enabled: boolean): void {
    this.fadeOutEnabled = enabled;
    if (!enabled && this.sound) {
      this.sound.setVolumeAsync(this.baseVolume).catch(() => undefined);
    }
  }

  setTimer(
    minutes: number,
    onTimerEnd: () => void,
    onTimerUpdate: (remainingSeconds: number) => void
  ): void {
    if (this.timer?.timeoutId) {
      clearTimeout(this.timer.timeoutId);
      this.clearTimerInterval();
    }

    this.timer = {
      duration: minutes * 60 * 1000,
      timeoutId: null,
      endTime: null,
      pausedAt: null,
      remainingDuration: null,
      minutes,
      isActive: false,
    };
    this.timerUpdateCallback = onTimerUpdate;
    this.timerCompletionCallback = onTimerEnd;

    if (this.sound) {
      this.sound
        .getStatusAsync()
        .then((status) => {
          if (status.isLoaded && status.isPlaying) {
            this.startTimer();
          }
        })
        .catch((error) => {
          console.error("Error checking sound status:", error);
        });
    }
  }

  private startTimer(): void {
    if (!this.timer) return;

    if (this.timer.timeoutId) {
      clearTimeout(this.timer.timeoutId);
    }

    const duration = this.timer.remainingDuration || this.timer.duration;
    const endTime = Date.now() + duration;

    const timeoutId = setTimeout(async () => {
      if (this.sound) {
        await this.pauseSound();
        this.clearTimerInterval();
        if (this.timerUpdateCallback) {
          this.timerUpdateCallback(0);
        }
        if (this.timerCompletionCallback) {
          this.timerCompletionCallback();
        }
        this.timer = null;
      }
    }, duration);

    this.timer = {
      ...this.timer,
      timeoutId,
      endTime,
      remainingDuration: null,
      pausedAt: null,
      isActive: true,
    };

    this.startTimerInterval();
  }

  private pauseTimer(): void {
    if (this.timer?.timeoutId) {
      clearTimeout(this.timer.timeoutId as NodeJS.Timeout);
      this.clearTimerInterval();
      this.sound?.setVolumeAsync(this.baseVolume).catch(() => undefined);

      if (this.timer.endTime) {
        this.timer.pausedAt = Date.now();
        this.timer.remainingDuration = Math.max(
          0,
          this.timer.endTime - this.timer.pausedAt
        );
        this.timer.endTime = null;
      }

      this.timer.timeoutId = null;
      this.timer.isActive = false;
    }
  }

  private startTimerInterval(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    this.timerInterval = setInterval(() => {
      if (this.timer?.endTime) {
        const remaining = Math.max(
          0,
          Math.ceil((this.timer.endTime - Date.now()) / 1000)
        );
        if (this.timerUpdateCallback) {
          this.timerUpdateCallback(remaining);
        }
        if (this.fadeOutEnabled && this.sound && remaining <= this.fadeOutWindowSeconds) {
          const fadeVolume = Math.max(
            0.02,
            this.baseVolume * (remaining / this.fadeOutWindowSeconds)
          );
          this.sound.setVolumeAsync(fadeVolume).catch(() => undefined);
        }
      }
    }, 1000) as unknown as NodeJS.Timeout;
  }

  private clearTimerInterval(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  clearTimer(): void {
    if (this.timer?.timeoutId) {
      clearTimeout(this.timer.timeoutId);
    }
    this.clearTimerInterval();
    this.sound?.setVolumeAsync(this.baseVolume).catch(() => undefined);
    if (this.timerUpdateCallback) {
      this.timerUpdateCallback(0);
    }
    this.timer = null;
    this.timerUpdateCallback = null;
    this.timerCompletionCallback = null;
  }

  async cleanup(): Promise<void> {
    this.clearTimer();
    if (this.sound) {
      await this.sound.unloadAsync();
      this.sound = null;
    }
    this.baseVolume = 0.85;
    this.fadeOutEnabled = false;
  }

  hasLoadedSound(): boolean {
    return this.sound !== null;
  }

  getRemainingTime(): number {
    if (!this.timer) return 0;
    if (this.timer.endTime) {
      return Math.max(0, Math.ceil((this.timer.endTime - Date.now()) / 1000));
    }
    if (this.timer.remainingDuration) {
      return Math.ceil(this.timer.remainingDuration / 1000);
    }
    return this.timer.duration / 1000;
  }

  hasActiveTimer(): boolean {
    return this.timer !== null;
  }

  isTimerRunning(): boolean {
    return this.timer?.isActive || false;
  }
}

export const audioManager = new AudioManager();
