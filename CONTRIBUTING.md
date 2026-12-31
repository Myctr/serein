# Contributing to Duskfern

Thanks for helping make Duskfern a calmer place. This project is an open-source
Expo/React Native app distributed as a paid download on the App Store and Google
Play. The source is MIT licensed; all contributions are accepted under the same
license unless stated otherwise.

## Good first steps

1. Read [docs/PRODUCT_DECISIONS.md](docs/PRODUCT_DECISIONS.md) and
   [docs/ROADMAP.md](docs/ROADMAP.md).
2. Check open issues and discussions. If you plan a large change, open an issue
   first so the approach can be agreed before you spend time on it.
3. For bug fixes, include a clear reproduction and the device/OS version.

## Development setup

Requirements: Node 20+, npm, and Expo tooling (Xcode for iOS, Android Studio for
Android).

```bash
npm install
npm run start
```

Useful checks before opening a pull request:

```bash
npm run verify
```

That runs lint, typecheck, Jest, store metadata validation, legal-site
generation, and native config QA. On macOS, audio QA is also available:

```bash
npm run qa:audio
```

If you change the legal pages or screenshots, commit the generated files as
well (`legal-site/` and `store/screenshots/`) so the repository is reproducible.
Mobile smoke flows live in `.maestro/`; see [docs/QA_PLAN.md](docs/QA_PLAN.md)
for simulator/emulator commands and the physical-device matrix.

## Branches and commits

- Branch from `main` using a short descriptive name:
  `feat/player-polish`, `fix/timer-background`, `docs/contributing`.
- Prefer small, focused commits with conventional prefixes:
  - `feat:` new user-facing capability
  - `fix:` bug fix
  - `docs:` documentation, metadata, legal copy
  - `style:` formatting/design tokens
  - `refactor:` internal restructuring
  - `test:` tests only
  - `chore:` tooling or dependencies
- Keep the subject line under ~72 characters and explain the **why** in the
  body when it is not obvious.
- Do not commit store credentials, signing keys, keystores, `.env` files, or
  personal contact data.

## Pull requests

- Keep the PR focused on one problem.
- Fill out the pull request template and link the related issue.
- Describe what you tested and on which platform (iOS simulator, Android
  emulator, physical device, web).
- Add or update tests for logic changes. UI-only changes should include a
  screenshot or short screen recording when practical.
- Update `CHANGELOG.md` under **Unreleased** for user-visible changes.
- Keep accessibility in mind: labels for icon-only controls, readable contrast,
  dynamic text, and RTL support.

## Audio and branding rules

- Do not add downloaded recordings unless their license is compatible with paid
  store distribution and redistribution in this repository. Record every asset
  in `NOTICE` and `docs/ASSET_LICENSES.md`.
- New audio loops should be original/generated or CC0/public-domain, documented,
  seamless looping, normalized, and reasonably sized. See
  `scripts/generate-audio.swift`.
- Brand icons and screenshots are generated from checked-in scripts; update the
  script and the generated output together.
- Keep the paid-app model: no subscriptions, credits, ads, tracking, or account
  requirements in the app unless a product decision is explicitly changed.

## Translations

Duskfern ships in English, Turkish, German, French, and Arabic. When adding UI
copy, add every key to all five languages in `utils/i18n.ts` so parity tests
stay green. Arabic is RTL; test layout changes in RTL when touching navigation.

## Security

Please report security issues privately as described in
[SECURITY.md](SECURITY.md), not in a public issue.

## Community

By participating, you agree to follow the
[Code of Conduct](CODE_OF_CONDUCT.md). Be kind, assume good intent, and keep
feedback specific and constructive.
