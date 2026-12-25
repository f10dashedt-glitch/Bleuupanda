# BleuPanda, the application

One application, two ways to open it: the website (`app/index.html`) and the Android application. Both use the same files.

## How it is organised

| Part | Files |
| --- | --- |
| Screens (home, subjects, lesson, review, weak points, Grand Challenge, progress, settings, documents) | `app/app.js`, `app/app.css` |
| Navigation, state of the synchronization, Android back button (on every page) | `app/shell.js`, `app/shell.css` |
| Progress: read, merge, backup | `app/progress.js` |
| Offline queue and synchronization | `app/sync.js` |
| Paper work for the PDF lessons | `app/sheets.js`, page pictures in `need_image/pages/` |
| Paper-First session of the science lessons | `learn/paper-session.js`, `learn/paper-session.css`, experiments in `learn/sim.js` and `*/content/explore.js` |
| Lesson engine and content | `suites/app.js`, `<lesson>/content/` ; English: `english/` |
| List of lessons | `lessons/registry.js` |
| Generated, do not edit | `app/catalog.js`, `app/grand.js`, `app/files.js` (`node tools/build-catalog.js`) |
| Website without internet | `sw.js`, `english/sw.js` |
| Libraries stored here | `vendor/` (KaTeX, DM Sans, three.js) |

After changing a lesson or adding a file: `node tools/build-catalog.js`, then `npm test`.

## Android

- Capacitor 9, `capacitor.config.json`. Name: **BleuPanda**. Package: **com.bleuupanda.app**. Android 8 (API 26) or newer.
- `npm ci`, then `npm run android` copies the lessons into `www/` and then into `android/`. The APK is built with `./gradlew assembleDebug` in `android/` (Java 21 and the Android SDK are needed).
- Without a computer set up for Android: GitHub does it. Open **Actions > Android APK > Run workflow**, or push to `main`.
- Artifact of each run: `BleuPanda-debug-apk` (needs a GitHub login). Screens of the tablet check: `tablet-screens`.
- Public file: `https://github.com/f10dashedt-glitch/Bleuupanda/releases/download/android-test/BleuPanda-debug.apk`. It is replaced after each successful build, so the portfolio button (`#download-app` in `index.html`) does not change. For another address, change that one `href`.
- **Signing key.** Android installs a new version over the old one only if both have the same key. The key is not in this repository. Without the secret below it is kept in the Actions cache, which GitHub empties after 7 days without a build; the next APK would then need the old one to be removed first, which deletes the progress on that device (export it in Settings before). To keep one key for good: make a keystore (alias `androiddebugkey`, passwords `android`), keep it in a safe place, and paste its base64 text in **Settings > Secrets and variables > Actions > `DEBUG_KEYSTORE_BASE64`**.
- A Play Store version needs a release key and a signed release build. Not done yet.

## Progress

- Each lesson keeps its own `localStorage` key, unchanged: `bleuupanda.<lesson>.v1`, `bleuupanda.english.v1`. The application's own data is `bleuupanda.grand`.
- The website and the Android application do not share storage. To move: Settings > Export on one, Import on the other. Import merges, it never replaces.

## Synchronization: prepared, not connected

`app/sync.js` saves first on the device, keeps a queue in IndexedDB, sends it when the connection returns, and merges without losing or counting twice. It is tested with a pretend cloud (`app/verify-sync.js`). **There is no real cloud yet**, so the application says that progress is saved on this device and never says "synchronized". To connect one (Firebase Auth and Firestore, for example), write a remote with the methods described at the top of `app/sync.js` and give it to `BP_SYNC`.

## Migration to Paper-First

Session = recall, predict, experiment, understand, rebuild, solve on paper, transfer, return to mistakes.

| Lesson | State | Still to do |
| --- | --- | --- |
| Les suites numériques (13 concepts) | done | one-hour exam on paper |
| La continuité (13) | done | one-hour exam on paper |
| La dérivabilité (14) | done | one-hour exam on paper |
| Les primitives (13) | done | one-hour exam on paper |
| Les nombres complexes (12, first part) | done, with the teacher's notebook (`learn/notebook.js`) | next pages of the notebook, one-hour exam on paper |
| Le dipôle RC (14) | done | one-hour exam on paper |
| Le dipôle RL (14) | done, with exam on paper | |
| Transmission de puissance (13) | done | one-hour exam on paper |
| English (10 topics) | done, own engine, with exam on paper | |
| Asymptotes verticales (PDF) | paper tasks and pages | full course with concepts and mistakes |
| Étude de fonction (PDF) | paper tasks with worked correction and pages | full course with concepts and mistakes |
| Active recall (PDF) | paper tasks and pages | |

Later: writing with a stylus on the tablet (only the layout is ready for it).
