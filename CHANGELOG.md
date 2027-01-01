# Changelog

All notable changes to Serein are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Open-source repository polish: contribution guide, code of conduct, security
  policy, issue/PR templates, CI workflow, and legal-site deployment workflow.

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

- Renamed the project from the Expo template to **Serein** with bundle IDs
  `com.myctrdev.serein`.
- Upgraded to Expo SDK 58 / React Native 0.88 and migrated audio from `expo-av`
  to `expo-audio`.
- Replaced the legacy personal-use audio recordings with original CC0 loops.
