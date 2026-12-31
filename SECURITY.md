# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.x | ✅ |
| < 1.0 | ❌ |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Report suspected vulnerabilities privately to **myctrdev@gmail.com** with:

- A short description of the issue and its impact
- Steps to reproduce or a proof of concept
- The affected platform and version (iOS/Android, app version, OS version)
- Any suggested mitigation, if you have one

You should receive an acknowledgement within a few business days. We will
investigate, keep you updated on progress, and credit you in the release notes
if you would like.

## Scope notes

Duskfern is an offline app and does not run a server or collect user accounts.
Relevant areas include:

- Local storage of preferences and favorites
- Bundled audio, font, and license assets
- Native dependency and Expo SDK security advisories
- Accidental inclusion of secrets, signing material, or analytics identifiers

## Dependency security

Dependencies are pinned in `package-lock.json` and reviewed during Expo SDK
upgrades. Run `npm audit` when updating packages and avoid introducing
telemetry, ads, or third-party SDKs without a product and privacy decision.
