# Serein

**Serein** is a calm, offline noise app for sleep, focus, and relaxation. It is
an open-source Expo/React Native app distributed as a paid download on the App
Store and Google Play — no subscriptions, no credits, no ads, and no account.

## Features

- 9 carefully selected noise and ambience modes
- Loop playback with a sleep/focus timer
- Favorites-ready library foundation
- 5 languages: English, Turkish, German, French, Arabic (RTL)
- Lightweight local preferences with AsyncStorage
- Dark, modern interface built with a reusable design system
- No tracking, no ads, no third-party accounts

> Serein is in active development. The current phase focuses on project
> foundations, cleanup, and the new product identity.

## Getting started

Requirements: Node 20+, npm, and Expo tooling.

```bash
npm install
npm run start
```

Then open the app in a development build, an iOS simulator, an Android emulator,
or Expo Go.

### Checks

```bash
npm run lint
npm run typecheck
npm test
```

## Project structure

```text
app/                  Expo Router screens
components/           Reusable UI components and sheets
utils/                Audio manager and localization catalog
assets/audio/         Noise and ambience loops
assets/fonts/         Ubuntu font family
assets/images/        Brand icon, splash, and store artwork
docs/                 Product decisions and phased roadmap
scripts/              Reproducible asset generation
```

## Product model

- **Paid app**: one-time store purchase, no in-app purchases.
- **No accounts or backend**: all preferences stay on-device.
- **No advertising or tracking**.
- **Open source**: MIT licensed; the source is public while the store build is
  a paid convenience.

Bundle identifiers: `com.myctrdev.serein`.

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for the phased plan and
[docs/PRODUCT_DECISIONS.md](docs/PRODUCT_DECISIONS.md) for product decisions.

## Audio and asset licensing

Audio recordings and fonts shipped with Serein must be compatible with the
project license and store distribution requirements. A complete attribution and
license record is maintained in `NOTICE` (Phase 4 of the roadmap).

## License

MIT © 2026 Muhammed Yasin ÇOTUR. See [LICENSE](LICENSE).
