# Serein — Product Decisions

## Identity

| Decision | Value |
| --- | --- |
| Product name | **Serein** |
| Tagline | *Calm sounds for sleep, focus, and everything between.* |
| iOS bundle identifier | `com.myctrdev.serein` |
| Android package | `com.myctrdev.serein` |
| URL scheme | `serein` |
| License | MIT |
| Target platforms | iOS and Android (Expo managed) |

## Business model

- **Paid app**: one-time purchase, no subscriptions, no credits, no IAP.
- **No accounts**, no login, no cloud backend.
- **No ads**, no tracking, no ATT prompt.
- Local-only preferences and favorites.
- Suggested launch price: **$3.99 / €3.99** (final price sits with the owner).

## Experience principles

1. Sound first: open the app and play immediately.
2. Calm over clever: low-contrast surfaces, generous spacing, no noisy motion.
3. Offline by default: everything works without a network connection.
4. Modern and accessible: dark mode, large touch targets, VoiceOver/TalkBack,
   and RTL support.
5. Open by default: source code, roadmap, and attribution are public.

## Audio & content

- 9 launch modes: White Noise, Pink Noise, Rain, Ocean, Waterfall, Waves, Fan,
  Underwater, Train.
- Every shipped recording must have a documented license compatible with
  store distribution and the MIT-licensed repository. Unlicensed recordings are
  replaced before release.

## Out of scope for 1.0

- Subscriptions, credits, or any in-app purchase.
- Accounts, sync, or cloud storage.
- Social features, user uploads, ads, or analytics.

## Launch store metadata

- Suggested primary category: **Health & Fitness**; secondary: **Lifestyle**.
- Age rating: **4+** (no objectionable content, no user-generated content, no
  unrestricted web access, no AI chatbot).
- Privacy: **Data Not Collected**.
- Content rights: no third-party content.
- Review notes: no login required; no ads or tracking; offline audio.
