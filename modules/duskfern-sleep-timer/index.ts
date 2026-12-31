import { requireOptionalNativeModule } from 'expo-modules-core';

interface DuskfernSleepTimerNativeModule {
  start(durationMs: number): void;
  cancel(): void;
}

// Android-only: iOS keeps JS timers running while background audio is active.
export default requireOptionalNativeModule<DuskfernSleepTimerNativeModule>(
  'DuskfernSleepTimer',
);
