# Serein QA Report — Release Candidate 1.0.0 (Build 1)

This report records automated, simulator, and emulator checks run for the
1.0.0 release candidate. It does **not** replace the physical-device and store
checks listed in [QA_PLAN.md](QA_PLAN.md); those remain release gates.

## Environment

| Item | Value |
| --- | --- |
| Date | 2026-12-31 (UTC+3) |
| App version | 1.0.0, iOS build 1, Android versionCode 1 |
| Expo / React Native | Expo SDK 58.1.5, React Native 0.88.2, React 19.3.0 |
| Node | v26.15.1 |
| Xcode | 27.3 (27C47) |
| iOS simulator | iPhone 17 (iPhone18,3), iOS 27.3 |
| Android emulator | Medium Phone API 37.0, Android 17, 720 × 1600 @ 320 dpi |
| Emulator ABI | arm64-v8a |
| Maestro | 2.14.0 |

## Automated results

| Check | Command | Result | Notes |
| --- | --- | --- | --- |
| Static verification | `npm run verify` | PASS | lint, typecheck, Jest (3 suites / 10 tests), store metadata, legal site, native config |
| Expo Doctor | `npx expo-doctor` | PASS | 20/20 checks; obsolete `newArchEnabled` removed and peer dependencies pinned |
| Audio measurements | `npm run qa:audio` | PASS | 9/9 loops; see `docs/qa/audio-report.json` |
| Native config QA | `npm run qa:config` | PASS | 21 checks covering IDs, versions, background audio, permissions, and absent IAP/ads/tracking SDKs |
| iOS Release simulator build | `npx expo run:ios --configuration Release --no-bundler` | PASS | Build Succeeded, 0 errors; installed and launched on iPhone 17 |
| Android Release emulator build | `npx expo run:android --variant release --no-bundler` | PASS | BUILD SUCCESSFUL; arm64-v8a APK with embedded `index.android.bundle` and audio assets |
| iOS Maestro — core flow | `.maestro/core-flow.yaml` | PASS | all steps; screenshots in `docs/qa/screenshots/ios/` |
| iOS Maestro — RTL flow | `.maestro/rtl-language-flow.yaml` | PASS | all steps; Arabic/RTL after relaunch |
| Android Maestro — core flow | `.maestro/core-flow.yaml` | PASS | all steps; screenshots in `docs/qa/screenshots/android/` |
| Android Maestro — RTL flow | `.maestro/rtl-language-flow.yaml` | PASS | all steps; Arabic/RTL after relaunch |
| Background timer (simulator/emulator) | `.maestro/timer-background-flow.yaml` | PASS | 5-minute timer continues in background and pauses playback; see below |

Dependency note: `npm audit --omit=dev` reports three moderate advisories in
Expo's build-time `@expo/fingerprint` → `minimatch` chain. npm's suggested fix
would downgrade Expo to SDK 52, so it is left unchanged pending an upstream
SDK 58 patch. No runtime IAP, ads, analytics, or tracking dependencies exist.

The Android release smoke APK was built locally with the generated debug
signing config and a single emulator ABI (`arm64-v8a`); those native folders are
generated and git-ignored. The distributable AAB/ipa must still be built and
signed by EAS with the production profile.

## Audio measurements

All nine loops are 60.000 s, mono, 44.1 kHz AAC, ~0.7 MB each. The train loop
was rebalanced (wheel-click gain reduced relative to the bed) so its RMS sits
with the other tracks while the normalized peak remains below the 0.92 ceiling.

| File | RMS | Peak | Loop-boundary jump / average step |
| --- | --- | --- | --- |
| `white-noise.m4a` | 0.1616 | 0.6037 | 0.81× |
| `pink-noise.m4a` | 0.1771 | 0.8224 | 1.04× |
| `rain.m4a` | 0.1711 | 0.7396 | 0.49× |
| `ocean.m4a` | 0.1423 | 0.9125 | 0.82× |
| `waterfall.m4a` | 0.1726 | 0.7937 | 1.40× |
| `waves.m4a` | 0.1293 | 0.9174 | 0.50× |
| `fan.m4a` | 0.1786 | 0.7752 | 1.69× |
| `underwater.m4a` | 0.1791 | 0.9155 | 1.70× |
| `train.m4a` | 0.1544 | 0.9141 | 0.36× |

## Mobile smoke results

Both flows ran against Release builds with embedded JavaScript and audio; no
Metro server was required. `takeScreenshot` artifacts were copied to:

```text
docs/qa/screenshots/ios/       01…11 (iPhone 17, 1206 × 2622)
docs/qa/screenshots/android/   01…11 (Medium Phone API 37, 720 × 1600)
```

`core-flow.yaml` verified on both platforms:

- library renders with nine sounds, search for “wheel” narrows to Train;
- player opens, Play toggles to Pause, 5-minute timer starts and counts down;
- favorite toggles to “Remove from favorites”, then appears in Favorites;
- back to Sounds shows Recently played and the mini player with timer;
- dark theme applies in Settings;
- after stop/relaunch (state preserved), favorite and dark theme persist.

`rtl-language-flow.yaml` verified on both platforms:

- language sheet lists all five languages and Arabic selects immediately;
- after stop/relaunch, Sounds and Settings render in RTL Arabic;
- screenshots show mirrored layout without clipped primary controls.

`timer-background-flow.yaml` starts a fresh 5-minute timer, starts playback, and
presses Home to background the app.

- **iOS:** CoreMedia logs showed `playerfig_setRateGuts ... new rate = 0.000,
  previous rate = 1.000` at the 5-minute deadline (21:52:53), with now-playing
  playback rate changing to 0. The JS timer and fade envelope continue while
  background audio is active.
- **Android (after fix):** flow ran 22:00:57–22:01:29 and `dumpsys media_session`
  showed `state=PLAYING(3)` with metadata `Train, Serein, Sleep` and an active
  `AudioTrack` while backgrounded. At 22:06:23 the local module fired and the
  session changed to `state=PAUSED(2)` with the `AudioTrack` in `state:paused`.
  Returning to the app showed the “Timer Ended” dialog, the Play button, and
  “No timer”.

This is an emulator/simulator check, not a substitute for the physical-device
lock-screen and audio-focus tests. On Android the native deadline stops playback
directly; the JS fade envelope is updated while the app is in the foreground.
Verify background fade behavior as part of physical-device QA.

## Bugs found and fixed during QA

| Finding | Fix |
| --- | --- |
| Android 17 edge-to-edge gesture bar overlapped tab bar labels | Tab bar height and bottom padding now include `useSafeAreaInsets()` |
| Nested favorite `Pressable` inside `SoundCard` was hidden from iOS accessibility/Maestro | Main card press and favorite button are sibling pressables; combined card label |
| Nested mini-player play button and icon glyphs polluted VoiceOver labels | Mini player split into sibling pressables; explicit labels added to player timer, theme options, language row/sheet, timer sheet, and mini player |
| `expo-doctor`: obsolete `newArchEnabled` and missing direct peers | Removed flag; added `expo-asset` and pinned `react-native-worklets` 0.13.3 |
| Train loop RMS measured 0.1189 (below 0.12 gate) after peak normalization | Reduced wheel-click gain in generator; regenerated and re-measured (0.1544) |
| Maestro text selectors collided with search text / “Add to favorites” | Tab buttons have testIDs; search uses “wheel”; labels made explicit |
| Android background 5-minute timer kept playing: React Native JS timers were suspended while backgrounded (iOS paused correctly at the deadline) | Added local Android Expo module `modules/serein-sleep-timer`; a native Handler dispatches a media pause key to the active `expo-audio` media session at the timer deadline |

## Physical-device and store gates

These items cannot be completed from the repository or simulators and remain
open:

- Physical iPhone and Android device matrix (`DEV-01`…`DEV-11` in
  [QA_PLAN.md](QA_PLAN.md)): real calls/notifications/audio-focus interruptions,
  lock-screen/background behavior, Android notification foreground service,
  speaker/headphone listening including loop seams, large text/screen reader,
  long sessions, and rapid switching.
- EAS production builds and signing, TestFlight, and Google Play Internal
  testing (no EAS or store credentials are configured in this environment).
- App Store Connect and Google Play console setup, paid pricing, privacy/age
  forms, and review submission.
- Human/legal review of legal copy.
