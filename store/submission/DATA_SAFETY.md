# Google Play Data Safety — Duskfern

Use these answers in **Play Console → App content → Data safety**.

## Short answer

| Question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | Not applicable — no data is collected |
| Do you provide a way for users to request that their data is deleted? | Not applicable — no data is collected |
| Data collected | **None** |
| Data shared | **None** |

The Play Store listing should show **No data collected** and **No data shared**.

## Walkthrough

1. **Data collection and security**
   - “Does your app collect or share any of the required user data types?”
     → **No**.
   - Do not select any data types (no personal info, location, financial info,
     health and fitness, messages, photos/videos, audio/files, contacts,
     calendar, app activity, web browsing, app info/performance, device or
     other IDs).
2. **Data types**
   - None selected. The form should skip the detailed data-type questions.
3. **Security practices**
   - Encryption in transit and deletion request questions are not applicable
     because no data is collected or shared; answer as presented (no data
     collected).
   - Independent security review: **No**.
4. **Ads / tracking**
   - The app contains no ads, no advertising ID access, no analytics, and no
     third-party tracking SDKs.
5. Save and publish the Data safety section.

## Why this is accurate

Duskfern works completely offline:

- language, theme, volume, fade-out, selected sound, favorites, and recent
  sounds are saved only in local app storage on the device;
- local-only processing that is never transmitted off the device is not
  “collection” under Google Play’s Data safety definition;
- there is no account, login, cloud sync, backend, analytics, crash reporting,
  advertising, or tracking SDK;
- the app requests no camera, microphone, contacts, location, or photo/video
  permissions.

Uninstalling the app removes local preferences. There is no account and no
server-side data to delete.

## Related Google Play declarations

| Declaration | Answer |
| --- | --- |
| App access | All functionality available without special access; no login |
| Ads | No ads |
| Advertising ID | Not used |
| Target audience | 13–17 and 18+; not designed for children |
| Families policy | Not applicable |
| Health data access | None |
| Government app | No |
| News app | No |
| Financial features | None |
| COVID-19 contact tracing | No |
