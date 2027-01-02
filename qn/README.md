# BleuPanda Qn

A Mushaf to read, with reading plans and a notebook for the stylus. Static files (`app/`), packaged for Android by Capacitor (`android/`, `com.bleuupanda.qn`), and its page on the website (`index.html`).

## The text: rules that are never relaxed

- The text, the fonts and the page lines come from the King Fahd Complex (version 3.0). `tools/build-quran.py` copies them and stops if the file is not the published one, or if one character differs between its document and its data. Hafs is also compared with Tanzil.
- `verify.js` recomputes the SHA-256 of the whole text in both riwayat; the application does the same at every start and shows nothing if it differs.
- `tools/android-check.js` reads the 604 pages really shown on Android and compares them too.
- `app/shape.js` measures words containing every sign before showing anything: an old WebView or browser that draws the official font incorrectly gets a message instead of the Mushaf.
- The meanings (`data/muyassar.json`) are "al-Tafsir al-Muyassar" 3.0 of the Complex, copied by `tools/build-tafsir.py` and checked by SHA-256 like the text. They follow Hafs; `warsh` gives the ayat of Hafs that share words with each ayah of Warsh.
- The meanings of words (`data/words.json`) are "al-Muyassar fi Gharib al-Quran" of the Complex, copied by `tools/build-words.py` from its Word file (SHA-256 checked). The tool only computes on which words of the Mushaf each phrase lies; three phrases are placed by hand (2:72, 30:50, 35:43). For Warsh, the last number is 1 when the word is not read alike, and the word of Hafs is then shown.
- Tajweed (`data/tajweed.json`) is "al-Tajweed al-Muyassar" of the Complex, copied by `tools/build-tajweed.py` from its Word file (SHA-256 checked), without the forewords, the chapter of hadiths, the bibliography and the index. The book is for Hafs: in Warsh every screen says so, and examples open on the Hafs Mushaf. Its 762 references are all tied to their words. One honorific sign (U+F043, in the chapter of al-isti'adha) could not be read with certainty and is left out.
- Tajweed of Warsh (`data/warsh-tajweed.json`, made by `tools/build-warsh.py`): the verses are from "al-Durar al-Lawami'" of Ibn Barri (d. about 730 AH), compared in two copies; the short explanations are ours and wait for review (`status: review`, the screen says so); the examples are found in the Mushaf of Warsh, and `verify.js` checks the signs of the Mushaf against the rules.
- The moving drawing of the mouth (`app/mouth.js`) takes the place of each letter from lesson 8 and its qualities from the table of lesson 9 (stop, run, breath, shaking, nose). The shapes were drawn by us, are approximate, and wait for the review of a specialist: the screen says so.
- No handwriting or typing on a page of the Mushaf: `reader.js` gives a sheet of ink only to the notebook and to the sticky notes (`sticky.js`).
- Nobody, and no AI, types or corrects Quranic text in this folder. The fonts must stay unchanged (licence in `fonts/LICENSE.txt`).
- Warsh has 6214 ayat and Hafs 6236: a place always carries its riwaya (`warsh:2:253`).

## The library of topics

`data/topics.json` is edited by hand: categories, topics, references. No text of the Quran in it, only numbers in the numbering of Hafs (Warsh is computed). To add a topic, copy one and change `id`, `cats`, `title` [ar, fr, en], `about`, `keys` (words for the search), `related`, `refs`. In a reference: `s` surah, `a`-`b` ayat, `type` (`direct`, `guidance`, `context`), `why` a sentence copied exactly from the explanation of ayah `at`. A new category goes in `cats`, with its icon in `library.js`. `node qn/verify.js` refuses a wrong place, an invented reason or an unknown relation. When the file changes, raise `?v=` in `topics.js`.

`status`: `draft` is never shown; `review` is shown with "preliminary, not reviewed"; `verified` and `published` need `by`, the name of the specialist who reviewed it. On 2027-01-02 everything is `review`: the 498 references were proposed with the help of AI and compared with the official explanation, not by a specialist.

## Not done, and what each needs

| Part of the brief | Needed first |
|---|---|
| Morphology, roots, i'rab, rhetoric, Darija | a source we may use, and a specialist who reviews it |
| Review of the moving drawing of the mouth | a specialist of makharij |
| Review of the explanations of the lessons of Warsh | a specialist of the reading of Nafi' |
| Sounds of the letters | recordings by a qualified reciter, with permission |
| Waqf and ibtida | a published reference; the plans only use ends of surahs and ruku |
| Duas, children's stories, exploration map | list of references and texts, reviewed |
| Recitation audio, microphone, cloud synchronization | rights of a recitation; a Firebase project |

## Publish a version

Raise `versionName`, `versionCode`, `date` and the news in `version.json`, run `node qn/verify.js`, push. GitHub builds, tests on Android 14 and 15 (and the refusal on the old WebView of Android 12), publishes `qn-v…` and writes `latest.json`. When a published file changes, raise its `?v=`; raise `NAME` in `sw.js` when the list of files changes.
