# Release and Versioning Policy

Duskfern uses [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

## Version rules

- **MAJOR**: incompatible product or storage changes.
- **MINOR**: new sounds, features, or platform support.
- **PATCH**: fixes and copy/accessibility updates that keep behavior compatible.

`app.json` is the source of truth for the user-facing version
(`expo.version`). Store build identifiers are incremented independently:

- iOS `ios.buildNumber`
- Android `android.versionCode`

## Branching and tags

- `main` is always releasable and protected: CI must pass, force pushes and
  branch deletion are disabled.
- Work happens on short-lived branches and lands through pull requests.
- Every public release is tagged on `main` as `vX.Y.Z` (for example `v1.0.0`).
- Release tags are immutable. If a fix is needed, publish a new patch version.
- Store submissions should be built from the tagged commit using the `production`
  EAS profile.

## Release checklist

1. Update `CHANGELOG.md` and the version/build numbers.
2. Run `npm run verify`.
3. Run production build via `npx eas-cli build --platform all --profile production`.
4. Complete `docs/RELEASE_CHECKLIST.md` store and legal steps.
5. After approval, create the GitHub release and tag from the tested commit.
6. Publish the App Store / Google Play release and update the store listing.

## Changelog

All user-visible changes are recorded under `Unreleased` in `CHANGELOG.md` and
moved to the version heading at release time.
