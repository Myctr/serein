# Changelog

All notable changes to Duskfern are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Renamed the app to **Duskfern** after App Store Connect rejected the initial
  working name as already in use. Updated display name, slug, URL scheme, bundle
  identifiers (`com.myctrdev.duskfern`), local storage prefixes, native module
  names, legal pages, store metadata, URLs, and generated screenshots. App Store
  and Google Play searches found no existing Duskfern app.

### Added

- Open-source repository polish: contribution guide, code of conduct, security
  policy, issue/PR templates, CI workflow, and legal-site deployment workflow.
- QA tooling: native config checks (`npm run qa:config`), objective audio
  measurements (`npm run qa:audio`), Maestro mobile smoke flows, and QA plan /
  report documentation.
- Store submission pack (`store/submission/`): paste-ready localized App Store
  Connect and Google Play text, App Privacy / Data safety / age-rating answers,
  review notes, screenshot mapping, and the generated Play icon and feature
  graphic (`store/graphics/`).

### Fixed

- Declared `expo-asset` and `react-native-worklets` as direct peer dependencies
  at Expo SDK 58's expected versions, and removed the obsolete `newArchEnabled`
  flag so `expo-doctor` passes all checks.
- Rebalanced the train loop's wheel clicks so its loudness matches the other
  eight loops after peak-limited normalization.
- Android 17 edge-to-edge tab bar now respects the bottom safe-area inset so
  labels are no longer covered by the gesture bar.
- Sound cards and the mini player now keep favorite/play controls as sibling
  buttons and provide explicit accessibility labels for VoiceOver/TalkBack.
- Background sleep timer on Android now pauses playback at the deadline through
  the local `duskfern-sleep-timer` native module, since React Native JS timers are
  suspended while the app is backgrounded.

## [1.0.0] — 2026-12-31

### Added

- Nine original ambient loops (white noise, pink noise, rain, ocean, waterfall,
  waves, fan, underwater, train) generated procedurally and dedicated to CC0.
- Sounds, Favorites, and Settings tabs with search, categories, featured cards,
  recently played, favorites, and local persistence.
- Full player with volume, fade-out, sleep timer, background playback, lock-screen
  metadata, and audio-focus interruption handling.
- Light, dark, and system themes.
- Five languages: English, Turkish, German, French, Arabic (RTL).
- Localized privacy policy, terms/EULA, and support pages plus static legal site.
- Localized App Store and Google Play metadata and screenshots for five locales.
- Paid-app store configuration with EAS profiles and release checklist.
- License inventory (`NOTICE`, `docs/ASSET_LICENSES.md`) and MIT license.

### Changed

- Renamed the project from the Expo template to **Duskfern** with bundle IDs
  `com.myctrdev.duskfern`.
- Upgraded to Expo SDK 58 / React Native 0.88 and migrated audio from `expo-av`
  to `expo-audio`.
- Replaced the legacy personal-use audio recordings with original CC0 loops.
