# BleuPanda, the application

One application, two ways to open it: the website (`app/index.html`) and the Android application. Both use the same files.

## How it is organised

| Part | Files |
| --- | --- |
| Screens (home, subjects, lesson, review, weak points, Grand Challenge, progress, settings, documents) | `app/app.js`, `app/app.css` |
| Navigation, state of the synchronization, Android back button (on every page) | `app/shell.js`, `app/shell.css` |
| Progress: read, merge, backup | `app/progress.js` |
| Offline queue and synchronization | `app/sync.js` |
| Account and cloud (Firebase), settings of the project, account screen | `app/cloud.js`, `app/cloud-config.js`, `app/account.js` |
| Security rules of the cloud | `firebase/firestore.rules`, `firebase/firestore.indexes.json`, `firebase.json` |
| Sticky Notes: storage and backup file, notes on the page, screen "My mistakes and notes" | `app/notes-store.js`, `app/notes.js`, `app/notes.css`, `app/notes-page.js` |
| Paper work for the PDF lessons | `app/sheets.js`, page pictures in `need_image/pages/` |
| Paper-First session of the science lessons | `learn/paper-session.js`, `learn/paper-session.css`, experiments in `learn/sim.js` and `*/content/explore.js` |
| What the saved progress says (due, weak, left open), shared by the screens and the reminders | `app/insight.js` |
| Study reminders (Android only) | `app/reminders.js` |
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
- Artifact of each run: `BleuPanda-apk` (needs a GitHub login), with the public APK and the test APK. Screens of the tablet check: `tablet-screens`.

## Study reminders (Android)

`app/reminders.js`. Everything is decided on the device: no server, no account, no message sent from outside.

- **Permission.** Asked only when the student turns the reminders on, from the card on the home screen (shown once, after some real work) or from the settings. "No thanks" is final; the settings stay available.
- **Rhythm.** One reminder a day at most, never on a day already worked, never between 22:00 and 7:00. Five at most, further and further apart (about two weeks), then silence until the application is opened again.
- **Subjects.** A lesson to finish, a review that is due, a difficult concept, an exercise or a challenge. Each has three wordings in French, English and Arabic. The student chooses the time, the days and the subjects.
- **Touching it** opens the session, the cards, the exercise or the challenge concerned. Only screens of the application are accepted.
- **Plan.** Rebuilt when a page opens and when the application is left. The choices are in `bleuupanda.reminders`: on this device only, never synchronized.
- Android may deliver a reminder a little late: the special "alarms" permission is removed in `AndroidManifest.xml` on purpose. Some phones also stop applications in the background to save the battery.

Tests: `node app/verify-reminders.js` (pretend Android), and `tools/android-check.js` on an emulator (real permission question, real notification, touched with the application open and closed).

## Updates of the Android application

| What | Where |
| --- | --- |
| The version: name, number, oldest accepted number, date, news | `app/version.json`, the **only** place. The Android build, the settings screen and GitHub Actions read it |
| The announcement, read by the installed applications | `latest-version.json` on the site. Written by GitHub Actions only, never by hand |
| Detection, rules, window | `app/update.js`, `app/update.css`, started by `app/shell.js` on Android |
| Official page, with the installation steps | `download/index.html` |
| All versions | `CHANGELOG.md`, and the releases on GitHub |

- The application reads the announcement when it starts, when it returns after 30 minutes or more, and when the connection returns. A good answer is kept 6 hours. Without internet, or if the file is damaged, nothing is shown and the next occasion is used.
- Only `versionCode` decides. Installed below `minimumVersionCode`: mandatory, the window cannot be closed, in lessons too, unless the connection is missing. Otherwise optional: shown on the screens of the application only, and at most once a day.
- Only HTTPS addresses of this project on GitHub are accepted. The application downloads and installs nothing: it opens the official page in the browser, and Android asks the student to confirm.

### Publish a new version

1. `git pull` (GitHub adds a commit to `main` after each publication).
2. `node tools/release.js 1.2.0 "Title" "First news" "Second news"`. Add `--mandatory` only if older versions must not be used any more. It raises the number and completes `CHANGELOG.md`. Optional: `translations` (`en`, `ar`) in `app/version.json`.
3. `npm test`, commit, push to `main`.

GitHub Actions then builds the signed APK, checks its version and that its key is the key of the published one, uses it on two tablet emulators, publishes it as release `v1.2.0`, downloads it again from its public address, and only then writes `latest-version.json`. If a step fails, nothing is announced; correct and push again, or **Re-run failed jobs**.

A push without a new version is built and checked, but not given to students.

By hand, if GitHub Actions is not available: with Java 21, the Android SDK and the key, set `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`; `npm run android`; `./gradlew assembleRelease` in `android/`; on GitHub create the release `v1.2.0` with the APK under the two names `BleuPanda-1.2.0.apk` and `BleuPanda.apk`; open the address and check that it downloads; then `node tools/latest.js write`, commit `latest-version.json`, push.

### Signing key

Android installs a new version over the old one only if both have the same key. The key is not in this repository. Today it is only in the GitHub Actions cache, which is emptied after 7 days without a build. If it is lost, the build stops, and students would have to uninstall the application. **Save it once:**

1. GitHub > **Settings > Secrets and variables > Actions > New repository secret**: `KEY_BACKUP_PASSWORD`, 16 characters or more. Keep this password.
2. **Actions > Save the signing key > Run workflow**, then download the artifact `signing-key-locked` and unzip it.
3. On the computer, in the project: `node tools/signing-key.js unlock "C:/path/signing-key.locked" "C:/path/outside/the/project"`. It asks for the password and writes `bleupanda.keystore` and `ANDROID_KEYSTORE_BASE64.txt`.
4. Copy `bleupanda.keystore` to two safe places. Paste the text file in a new secret `ANDROID_KEYSTORE_BASE64`, then delete the text file.
5. After a green build, delete the cache `debug-key-v1` (**Actions > Caches**), the artifact and the secret `KEY_BACKUP_PASSWORD`.

This key was made as a test key (alias `androiddebugkey`, password `android`), so its protection is that nobody else has the file. The build also accepts `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Google Play refuses debug certificates: a Play Store version will need another key.

### If the format of the saved data changes

An update replaces the files of the application, never its data (`localStorage`, IndexedDB). As long as the format does not change, nothing has to be done.

1. Prefer adding a field with a default value when it is missing. No migration.
2. If the shape must change: keep the same key, raise `v`, and convert when the lesson reads the state: first copy the old text to `<key>.before-v2`, convert, check, then write. If anything fails, keep the old text.
3. `app/progress.js` refuses to merge two different `v`: teach it the conversion too, so that old backup files can still be imported.
4. Never reuse or rename a concept or question id.
5. Add a real old state to `app/verify-sync.js` and check that nothing is lost. The tablet check also compares all the data before and after installing the new APK.
6. A higher `minimumVersionCode` is not a migration: students may skip versions, so every old format must stay readable.

## Progress

- Each lesson keeps its own `localStorage` key, unchanged: `bleuupanda.<lesson>.v1`, `bleuupanda.english.v1`. The application's own data is `bleuupanda.grand`.
- The website and the Android application do not share storage. To move: Settings > Export on one, Import on the other. Import merges, it never replaces. Notes have their own file: Notes > Export.

## Accounts and synchronization

**State: written and tested, waiting for a Firebase project.** While `app/cloud-config.js` is empty, no account is offered and nothing is sent. The application never says "synchronized" before the cloud has answered.

`app/sync.js` saves first on the device, keeps a queue in IndexedDB, sends it when the connection returns, and merges without losing or counting twice. `app/cloud.js` signs the student in and talks to Cloud Firestore, through their public addresses, without a library.

### Connect Firebase, once

1. On https://console.firebase.google.com create a project on the free plan (Spark). Analytics is not needed.
2. **Authentication > Sign-in method**: enable **Email/Password** only.
3. **Firestore Database > Create database**, production mode, a location in Europe. In **Rules**, paste `firebase/firestore.rules` and publish.
4. **Firestore > Indexes > Single field > Add exemption**: collection `courses`, field `r`, everything disabled (the same as `firebase/firestore.indexes.json`). Without it every small record is indexed for nothing.
5. **Project settings > Your apps > Web app**: copy `apiKey` and `projectId` into `app/cloud-config.js`. They are public by design; the rules protect the data. Never add a service account key.
6. `npm test`, push, open the settings on two devices with the same account.

If you restrict the key to some websites in Google Cloud, allow the address of the site and `https://localhost` (the Android application).

### What is sent, and how little

- Sent: finished steps, results of exercises, mastery, weak concepts, Grand Challenge, review dates, statistics, language. Never sent: Sticky Notes, handwriting, English texts of the student, theme.
- One document per student (`rev`) and one per lesson. Nothing new: 1 reading. A change: 2 writings, whatever the number of answers, with only the changed records inside.
- Work leaves after 5 minutes, when the application is left, or when the connection returns. Another device is checked every 15 minutes at most.
- Two devices at the same time: the second writing is refused by the cloud, then pulled, merged and sent again.
- Signing out erases nothing on the device. If another student signs in, the progress of the first is put aside on the device and comes back with their account. Notes belong to the device, not to an account.

Tests: `node app/verify-cloud.js` (pretend Firebase, in `npm test`), and the same story with the real emulators and rules in **Actions > Firebase rules and synchronization**.

## Sticky Notes

- Database `bleupanda-notes` (IndexedDB), apart from progress. `app/verify-notes.js` checks that no file of the synchronization opens it, and that no file of the notes can use the internet.
- A place that can receive a note has `data-note="kind/item/part"` (`data-note-c` for the concept, `data-note-course` when the page is not the lesson). To add one in a new screen, write this attribute with a stable id: nothing else. Displayed formulas inside get their own button.
- Zoom (1 to 6 times), the navigation mode and the magnified writing window are in `app/notes.js`. Both writing places use the same pen (`ink`) and write strokes in the coordinates of the note, so the format of the notes and of the backup is unchanged.
- Zoom, position and choices of the window are kept in the `meta` store of the same database (`views`, `pen`), on the device only, and are not in the backup.
- A basic touch pen looks like a finger to Android. A wide touch, or a touch that stays still while another one writes, is taken for the hand.
- Never rename an id that students may have used. A note whose place is gone stays readable in "My mistakes and notes".
- Backup file: `{ format: "bleupanda-notes", version, notes, labels }`. To change the format, raise `VERSION` in `app/notes-store.js` and add the conversion to `MIGRATE`; old files stay readable, newer files are refused with a clear message.

## Migration to Paper-First

Session = recall, predict, experiment, understand, rebuild, solve on paper, transfer, return to mistakes.

| Lesson | State | Still to do |
| --- | --- | --- |
| Les suites numériques (13 concepts) | done | one-hour exam on paper |
| La continuité (13) | done | one-hour exam on paper |
| La dérivabilité (14) | done | one-hour exam on paper |
| Les primitives (13) | done | one-hour exam on paper |
| Logarithme et exponentielle (10) | done, with the teacher's notebook | one-hour exam on paper |
| Les nombres complexes (12, first part) | done, with the teacher's notebook (`learn/notebook.js`) | next pages of the notebook, one-hour exam on paper |
| Le dipôle RC (14) | done | one-hour exam on paper |
| Le dipôle RL (14) | done, with exam on paper | |
| Le circuit RLC (9) | done, with the teacher's booklet | one-hour exam on paper |
| Transmission de puissance (13) | done | one-hour exam on paper |
| English (10 topics) | done, own engine, with exam on paper | |
| Asymptotes verticales (PDF) | paper tasks and pages | full course with concepts and mistakes |
| Étude de fonction (PDF) | paper tasks with worked correction and pages | full course with concepts and mistakes |
| Active recall (PDF) | paper tasks and pages | |

Later: writing with a stylus on the tablet (only the layout is ready for it).
