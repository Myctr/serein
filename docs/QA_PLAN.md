# Serein QA Plan

This plan separates checks that can run automatically in CI or on a workstation
from device/store checks that require a person with signing credentials and
physical hardware. See [QA_REPORT.md](QA_REPORT.md) for the latest recorded
results.

## 1. Automated checks

Run these before every release candidate:

```bash
npm run verify          # lint, typecheck, Jest, store metadata, legal site, native config
npm run qa:audio        # macOS only: decode and measure all nine loops
```

- **Static and unit checks** — ESLint, TypeScript, Jest suites for audio
  helpers, sound catalog, and translation parity.
- **Native config QA** — `scripts/qa-config.mjs` resolves the Expo config with
  plugins applied and checks bundle IDs, version/build numbers, audio background
  mode, foreground playback service, no microphone permission, and that no
  IAP/ads/tracking SDKs are present.
- **Store metadata QA** — localized listing copy, length limits, URLs, pricing,
  privacy label, age rating, and screenshot captions for all five locales.
- **Legal site QA** — Markdown sources rebuild into committed `legal-site/` HTML
  with no diff; the Pages workflow publishes that folder.
- **Audio QA** — each `.m4a` is decoded to PCM and checked for ~60 s duration,
  RMS loudness, peak ceiling, DC offset, and loop-boundary continuity relative
  to the average sample step. This is an objective check, not a substitute for
  listening on headphones and a phone speaker.

## 2. Mobile smoke flows (Maestro)

Maestro flows live in `.maestro/`:

```bash
maestro test --udid <device-id> .maestro/core-flow.yaml
maestro test --udid <device-id> .maestro/rtl-language-flow.yaml
maestro test --udid <device-id> .maestro/timer-background-flow.yaml
```

The first two flows also write screenshots under `docs/qa/screenshots/` when
run with the repository root as working directory (use `--test-output-dir` and
copy `takeScreenshot/` artifacts when running in CI-like temporary folders).
The latest committed artifacts are under `docs/qa/screenshots/{ios,android}/`.

They must run against a **Release** build so the JavaScript bundle and audio are
embedded and no Metro server is required:

```bash
npx expo run:ios --configuration Release --device <simulator-udid> --no-bundler
npx expo run:android --variant release --device <emulator-id> --no-bundler
```

`core-flow.yaml` covers:

- library load, search, and result filtering;
- opening the player, starting playback, setting a 5-minute timer;
- favoriting a sound, recents, and the mini player;
- favorites tab and dark theme selection;
- relaunch without clearing state to confirm persisted favorites/theme.

`rtl-language-flow.yaml` covers:

- switching to Arabic from Settings;
- immediate Arabic copy;
- relaunching so the forced RTL layout applies;
- Arabic Sounds/Settings screens.

`timer-background-flow.yaml` starts a fresh 5-minute timer, starts playback, and
presses Home to background the app. Leave the device untouched for ~5 minutes,
then check that playback has stopped and the timer is cleared. On Android,
`adb shell dumpsys media_session` shows the before/after playback state; on
iOS, system logs / returning to the app confirm playback paused at the deadline.

Android suspends React Native's JS `setTimeout`/`setInterval` callbacks while
the app is backgrounded. To keep the sleep timer reliable, `PlayerProvider`
also schedules `modules/serein-sleep-timer`, a local Android Expo module that
posts a native `Handler` callback at the same deadline and sends a media pause
key to the active `expo-audio` media session. iOS keeps JS timers running while
background audio is active; its fade-out envelope also runs in the background.
On Android the fade envelope runs in the foreground; background expiry pauses
playback directly at the timer deadline.

## 3. Physical-device manual matrix

Record results with device model, OS version, build number, date, and tester.
At minimum: one recent iPhone and one recent Android phone; add an iPad if
tablet layout is part of the submission.

| ID | Scenario | Steps | Pass criteria |
| --- | --- | --- | --- |
| DEV-01 | Cold launch / offline | Enable airplane mode, force-quit, launch app, play a loop | App launches offline, plays audio, no network error UI |
| DEV-02 | Background playback | Play a loop, lock the phone, wait 2 min | Audio continues; lock-screen controls show sound title/artist; play/pause works |
| DEV-03 | Audio focus interruption | While playing, receive a call or play media in another app; then stop it | Audio pauses/yields appropriately and resumes or stays paused consistently; no overlapping double audio |
| DEV-04 | Android foreground service | Play, background the app, pull down notification | Media notification appears with controls; swiping app away stops playback cleanly |
| DEV-05 | Timer background accuracy | Set a 5-min timer with fade-out on, lock phone immediately | Countdown matches wall clock on return; volume fades over the last 20 s; playback stops at 0 and timer clears |
| DEV-06 | Persistence | Favorite 2 sounds, play another, choose dark theme, choose Turkish, relaunch | Favorites, recents, theme, language, volume, fade-out setting persist; active timer does not persist |
| DEV-07 | RTL | Choose Arabic, relaunch, browse all tabs/player/sheets | Layout mirrors, text is not clipped, icons/controls remain reachable |
| DEV-08 | Rapid switching | Tap several sounds quickly, play/pause repeatedly, open timer while loading | No duplicate playback, no stuck loading, final selection plays |
| DEV-09 | Long session | Loop 30+ min, background/foreground several times | No drift, crackle, memory crash, or runaway battery |
| DEV-10 | Subjective audio | Listen to all nine loops on speaker and headphones, including loop seam | No obvious click/gap, harshness, or large loudness jump between tracks |
| DEV-11 | Accessibility | Enable large text and screen reader; navigate core flow | Labels read sensibly; controls reachable; no critical clipping |

## 4. Store release checks (human)

1. Build with EAS production profile; archive/upload iOS and Android artifacts.
2. TestFlight and Google Play Internal testing on physical devices.
3. Complete store privacy, age rating, content rights, paid pricing, and review
   notes described in [STORE_LISTING.md](STORE_LISTING.md) and
   [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).
4. Submit for review; address feedback; release; tag GitHub `v1.0.0`.
