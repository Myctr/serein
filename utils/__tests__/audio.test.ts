import {
  CountdownTimer,
  FADE_OUT_WINDOW_SECONDS,
  formatTime,
  volumeForRemainingTime,
} from '../audio';

describe('audio helpers', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('formats short and long countdowns', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(3600)).toBe('1:00:00');
    expect(formatTime(480 * 60)).toBe('8:00:00');
    expect(formatTime(-10)).toBe('0:00');
  });

  it('applies the fade-out envelope only during the final window', () => {
    expect(volumeForRemainingTime(0.8, FADE_OUT_WINDOW_SECONDS + 1, true)).toBe(
      0.8,
    );
    expect(volumeForRemainingTime(0.8, 10, true)).toBe(0.4);
    expect(volumeForRemainingTime(0.8, 1, true)).toBeCloseTo(0.04);
    expect(volumeForRemainingTime(0.8, 0, true)).toBe(0);
    expect(volumeForRemainingTime(0.8, 10, false)).toBe(0.8);
    expect(volumeForRemainingTime(2, 10, true)).toBeCloseTo(0.5);
    expect(volumeForRemainingTime(-1, 10, true)).toBe(0);
  });

  it('uses wall-clock time and recovers after backgrounding', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-01-01T00:00:00.000Z'));
    const onTick = jest.fn();
    const onComplete = jest.fn();
    const timer = new CountdownTimer();
    const startedAt = Date.now();

    timer.start(1, { onTick, onComplete }, startedAt);
    expect(onTick).toHaveBeenLastCalledWith(60);
    expect(timer.getRemainingSeconds(startedAt + 30_000)).toBe(30);

    // Simulate the JS timer being suspended in the background, then syncing
    // from the absolute end timestamp when the app returns.
    jest.setSystemTime(new Date(startedAt + 59_000));
    expect(timer.sync(startedAt + 59_000)).toBe(1);
    expect(onComplete).not.toHaveBeenCalled();

    jest.setSystemTime(new Date(startedAt + 61_000));
    expect(timer.sync(startedAt + 61_000)).toBe(0);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(timer.isActive()).toBe(false);
  });

  it('cancels the timer and ignores stale completions', () => {
    jest.useFakeTimers();
    const onComplete = jest.fn();
    const timer = new CountdownTimer();
    const startedAt = Date.now();
    timer.start(5, { onTick: jest.fn(), onComplete }, startedAt);
    timer.clear();
    timer.sync(startedAt + 10 * 60_000);
    expect(onComplete).not.toHaveBeenCalled();
    expect(timer.isActive()).toBe(false);
  });
});
