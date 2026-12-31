export const FADE_OUT_WINDOW_SECONDS = 20;

export const formatTime = (seconds: number): string => {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainingSeconds = safeSeconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  }
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export function volumeForRemainingTime(
  baseVolume: number,
  remainingSeconds: number,
  fadeOutEnabled: boolean,
): number {
  const clampedBase = Math.max(0, Math.min(1, baseVolume));
  if (!fadeOutEnabled || remainingSeconds > FADE_OUT_WINDOW_SECONDS) {
    return clampedBase;
  }
  if (remainingSeconds <= 0 || clampedBase <= 0) return 0;
  return Math.max(0.02, clampedBase * (remainingSeconds / FADE_OUT_WINDOW_SECONDS));
}

interface TimerCallbacks {
  onTick: (remainingSeconds: number) => void;
  onComplete: () => void;
}

/**
 * Wall-clock based sleep timer. It recovers cleanly after backgrounding because
 * the remaining time is always derived from an absolute end timestamp instead
 * of counting interval ticks.
 */
export class CountdownTimer {
  private endTime: number | null = null;
  private interval: ReturnType<typeof setInterval> | null = null;
  private timeout: ReturnType<typeof setTimeout> | null = null;
  private callbacks: TimerCallbacks | null = null;

  start(minutes: number, callbacks: TimerCallbacks, now = Date.now()): void {
    this.clear();
    const durationSeconds = Math.max(1, Math.round(minutes * 60));
    this.endTime = now + durationSeconds * 1000;
    this.callbacks = callbacks;
    callbacks.onTick(durationSeconds);
    this.interval = setInterval(() => this.sync(), 1000);
    this.timeout = setTimeout(() => this.sync(), durationSeconds * 1000);
  }

  /** Recompute remaining seconds from the wall clock. Call on app foreground. */
  sync(now = Date.now()): number {
    if (this.endTime === null) return 0;
    const remaining = Math.max(0, Math.ceil((this.endTime - now) / 1000));
    const callbacks = this.callbacks;
    callbacks?.onTick(remaining);
    if (remaining <= 0) {
      this.clear();
      callbacks?.onComplete();
    }
    return remaining;
  }

  clear(): void {
    if (this.interval !== null) {
      clearInterval(this.interval);
      this.interval = null;
    }
    if (this.timeout !== null) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
    this.endTime = null;
    this.callbacks = null;
  }

  isActive(): boolean {
    return this.endTime !== null;
  }

  getRemainingSeconds(now = Date.now()): number {
    if (this.endTime === null) return 0;
    return Math.max(0, Math.ceil((this.endTime - now) / 1000));
  }
}
