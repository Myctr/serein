# Serein — Phased Roadmap

Each phase ends with lint, typecheck, tests, and a runnable Expo export where
applicable. Phases 0–1 are the foundation; phases 2–7 turn Serein into a
shipped product.

## Phase 0 — Product decisions & discovery

- [x] Name, tagline, and bundle IDs (`com.myctrdev.serein`).
- [x] Paid-app model (no subscriptions/credits/IAP/login/ads).
- [x] Open-source license choice (MIT).
- [x] Initial store category, age-rating, and privacy plan.
- [x] Audio and font license inventory (`docs/ASSET_LICENSES.md`).

## Phase 1 — Project cleanup & foundation

- [x] Remove `create-expo-app` template screens, components, hooks, and assets.
- [x] Rename project to Serein in `app.json`, `package.json`, and storage keys.
- [x] Add iOS/Android bundle identifiers and version metadata.
- [x] Add new brand icon, adaptive icon, splash mark, and favicon.
- [x] Load the Ubuntu font family explicitly in the root layout.
- [x] Fix existing React Hook dependency issues.
- [x] Add ESLint, typecheck, and Jest scripts with a baseline i18n test.
- [x] Initial product docs (README, product decisions, roadmap, license).
- [x] Verify iOS Expo export succeeds.
- [x] Upgrade Expo SDK 58 / React Native 0.88 and migrate from `expo-av` to
      `expo-audio` with background playback configuration.

## Phase 2 — Modern product UI

- [x] Design system tokens: colors, typography, spacing, radii, shadows.
- [x] Light/dark theme and responsive tablet layout.
- [x] Tab architecture: Sounds, Favorites, Settings.
- [x] Sounds library with search, categories, and featured cards.
- [x] Player screen: large play/pause, volume, timer, fade-out control.
- [x] Favorites persistence and recently played.
- [x] About/Settings: language, theme, licenses, privacy, support.
- [x] Accessibility pass: labels, focus order, contrast, dynamic type, RTL.

## Phase 3 — Audio engine & background behavior

- [x] Serialize/cancel in-flight sound loads; remove duplicate initial load.
- [x] Migrate to the current Expo audio stack (`expo-audio`) alongside the
      SDK 58 upgrade.
- [x] Reliable timer based on wall-clock timestamps; restore after backgrounding.
- [x] Fade-out in the final 20–30 seconds.
- [x] iOS background audio configuration and Android foreground playback.
- [x] Audio focus/interruption handling for calls, notifications, and other media apps.
- [x] Lock-screen / media controls where supported.
- [x] Loop seam quality and loudness normalization (objective measurements via
      `npm run qa:audio`; subjective listening remains in Phase 7 QA).
- [x] Unit tests for wall-clock countdown, fade-out envelope, and audio helpers.
- [ ] Physical-device interruption tests (calls, notifications, other media apps)
      remain part of Phase 7 QA.

## Phase 4 — Content & license compliance

- [x] Document every audio source, license, and attribution.
- [x] Replace any unlicensed or unverifiable recordings.
- [x] Add `NOTICE`, `docs/ASSET_LICENSES.md`, and font license records.
- [x] Remove the legacy audio-trim script (deleted in Phase 1).
- [x] Add or remove unused audio files (`10-Water`, `16-Dryer`, `22-Heater`,
      `25-Ocean`, `42-Rain`).
- [x] Verify loop construction (1.5 s crossfade) and file sizes (~0.7 MB each).
      Final subjective listening remains in Phase 7 QA.

## Phase 5 — Store & legal package

- [x] Privacy policy, terms/EULA, and support page (`legal/`, `legal-site/`).
- [x] App Store Connect and Play Console listing copy and screenshots
      (iPhone 6.9", Dynamic Island medium, 13" iPad, Android).
- [x] Confirm paid pricing in both stores; no IAP products needed.
- [x] Privacy: Data Not Collected; no login/demo account.
- [x] `eas.json`, signing setup, build/version numbers, release checklist.
- [ ] TestFlight / Play internal testing and review submission (manual store account step).

## Phase 6 — Open-source repository metadata

- [x] MIT `LICENSE` and attribution files (`NOTICE`, `docs/ASSET_LICENSES.md`).
- [x] Replace template README with final project README.
- [x] `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`.
- [x] Issue and PR templates.
- [x] GitHub Actions CI: lint, typecheck, Jest, Expo export, store validation, legal site build.
- [x] GitHub repository settings:
  - [x] public visibility
  - [x] description, homepage, topics
  - [x] default branch `main`
  - [x] branch protection and release/tag policy (`docs/RELEASE_POLICY.md`)
- [x] Legal site (`legal-site/`) and GitHub Pages deployment workflow.

## Phase 7 — QA & release

- [x] Native config QA for bundle IDs, versions, background audio, permissions,
      and absence of IAP/ads/tracking SDKs (`npm run qa:config`, in CI).
- [x] Objective audio QA for duration, loudness, peak, DC offset, and loop
      boundary continuity (`npm run qa:audio`, `docs/qa/audio-report.json`).
- [x] Release-build Maestro smoke flows on iPhone 17 simulator (iOS 27.3) and
      Android 17 emulator: core playback/persistence and Arabic RTL
      (`docs/QA_REPORT.md`, `docs/qa/screenshots/`).
- [x] Background 5-minute timer verified on simulator/emulator; Android uses
      local native module `modules/serein-sleep-timer` to pause at the deadline.
- [ ] Subjective listening on device speakers/headphones (part of the manual
      QA matrix).
- [ ] Physical iPhone and Android QA matrix (`docs/QA_PLAN.md`, DEV-01…DEV-11).
- [ ] Background/lock-screen/timer/audio-focus scenarios on physical devices.
- [ ] Performance: memory, long sessions, rapid mode switching on devices.
- [ ] TestFlight/Internal track review feedback loop (requires store accounts).
- [ ] Store release and GitHub tagged release (requires store approval).
