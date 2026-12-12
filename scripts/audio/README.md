# Korean sound files

Tools that read the Korean texts of the site aloud with a text-to-speech model and save them as MP3. The model is [Supertonic 3](https://huggingface.co/Supertone/supertonic-3); it runs locally in Docker, on the CPU, without an account or a network connection.

The tools are in the repository; **the sound files are not**. They are written to `public/audio/`, which git ignores, so the development server serves them right away at `/sejong/audio/<voice>/<id>.mp3`. Without Docker, `npm run audio:download` fetches the published ones.

## First run

You need Node (see `engines` in `package.json`), Docker with a running engine, and about 2 GB of free space for the image and the model.

```
npm install
npm run audio:setup                  # build the image, download the model (once, about 400 MB)
npm run audio:collect -- --book 3A   # collect the texts of book 3A
npm run audio:generate               # dry run: how many files are missing
npm run audio:generate -- --write    # generate them
npm run audio:review -- --book 3A    # build the two listening pages
```

Generating takes about 4 seconds per file on a four-core laptop, uses all its cores and about 2 GB of memory (less with `--workers 2`). The run can be stopped at any time with `npm run audio:stop` (on Windows stopping the command alone may leave the container running): every finished file is saved in the manifest right away, and the same command continues with the missing files.

To listen, open one of the pages in `scripts/audio/work/`: `index.html` (every text), `review.html` (only the files the measurements find suspicious), `pronunciation.html` (the examples of the pronunciation boxes, with the pronunciation the book expects) or, after a fix, `selection.html` (only the texts given with `--select "하나, 한"` or `--select "읽다@F5,M2"`, repeated). They work from the disk, remember the ratings of each page in the browser and copy them with one button.

## What gets a sound file

`collect-texts.mjs` reads the content files of one book:

| File                            | Field                                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `src/data/books/<book>.ts`      | `examples` (also those of the honorific section)                                                                      |
| `src/data/books/<book>.ts`      | the `exampleList(…)` items of `ownNote`                                                                               |
| `src/data/books/<book>.ts`      | `correct` of `correctIncorrect`, also of the `correction` of an incorrect sample (the incorrect samples get no sound) |
| `src/data/vocabulary/<book>.ts` | `textbook` (the `own` words get no sound)                                                                             |
| `src/data/pronunciation.ts`     | `examples` of the lessons of the book                                                                                 |

Markup is dropped, and the same text gets one file. Some texts are read differently than written (`spoken-text.mjs`): `하나/한` is read as `하나, 한`, and in the pronunciation boxes the intonation arrows (`↗`, `↘`) are left out and a pause mark (`∨`) becomes a short pause (`그럼, 다음에 만나요.`).

A number written as a number element of the content (`nativeNumber('3시')`, `sinoNumber('20대')` in `src/lib/richText.ts`) knows its number system, so it is read out by rule: `세 시`, `이십 대` (`readAloud()`, `src/lib/koreanNumbers.ts`). The "Számok" chapter, which uses these the most, is not collected yet; it would be a new source in `collect-texts.mjs`.

Other numbers, Latin letters, parentheses and alternatives inside a phrase are never guessed: `놓고/두고 오다` and `다치다/부상을 당하다` look alike, but share different parts. A text with any of them needs its spoken form in `overrides.json`, otherwise the collector stops and lists the texts:

```json
"spokenForms": {
  "1주년": "일 주년",
  "한글날 (10. 9.)": "한글날",
  "상을 타다/받다": "상을 타다, 상을 받다"
}
```

## Files

| File                                                     | Role                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------------ |
| `docker.mjs`                                             | `audio:setup`, `audio:generate`, `audio:stop`: runs the container        |
| `Dockerfile`, `requirements.txt`                         | the environment, with exact versions                                     |
| `collect-texts.mjs`                                      | `audio:collect`: content files → `work/texts-<book>.json`                |
| `spoken-text.mjs`                                        | the spoken form of a text                                                |
| `generate.py`                                            | texts → MP3 and manifest                                                 |
| `score.py`                                               | measures a take: length, pauses, pitch range                             |
| `profiles.json`                                          | speeds and methods of each voice                                         |
| `overrides.json`                                         | spoken forms and hand-picked takes                                       |
| `build-review.mjs`                                       | `audio:review`: the listening pages                                      |
| `pack.mjs`, `publish.mjs`, `compare.mjs`, `download.mjs` | storage in the GitHub release, see below                                 |
| `packs.mjs`, `tar.mjs`                                   | what those four share                                                    |
| `packs.json`, `NOTICE.txt`                               | the packs in use, and the notice that the voice is a machine             |
| `work/`                                                  | collected texts and listening pages (ignored by git)                     |
| `public/audio/manifest.json`                             | what was generated and how: text, speed, seed, problems (ignored by git) |

The tests of the tools are in `test/scripts/audio/` (part of `npm test`).

The name of a file is the first 12 hexadecimal digits of the SHA-256 of the spoken text (`audioId()`), so a changed text gets a new file.

Options of `npm run audio:generate -- …`:

| Option                    | Meaning                                                     |
| ------------------------- | ----------------------------------------------------------- |
| `--write`                 | generate (without it: only a report)                        |
| `--book 3A`               | the book, default 3A                                        |
| `--voices F1,M4`          | only these voices                                           |
| `--only "나라"`           | only this spoken text                                       |
| `--force`                 | also regenerate existing files                              |
| `--limit 20`              | at most this many files                                     |
| `--workers 4 --threads 2` | processes, and threads of each; the default was the fastest |

## Settings and why

Every text is synthesized several times (5 seeds per speed, 8 steps) and the best take is kept. Five classes by the length of the text, in syllables:

| Class    | Text                                   | F1        | F5        | M4        | M2        |
| -------- | -------------------------------------- | --------- | --------- | --------- | --------- |
| `long`   | 8 or more                              | 0.75      | 0.75      | 0.77      | 0.75      |
| `medium` | 3–7                                    | 0.7       | 0.7       | 0.7       | 0.7       |
| `short`  | 2                                      | 1.05, 1.2 | 0.9, 1.05 | 0.9, 1.05 | 0.9, 1.05 |
| `single` | 1                                      | 1.05, 1.2 | 0.9       | 0.9, 1.05 | 0.9, 1.05 |
| `stop`   | 1–2, ending in an unreleased stop (밥) | carrier   | carrier   | carrier   | period    |

A list of short words (`하나, 한`, `책, 밖, 부엌`: words of at most 3 syllables, separated by commas) is class `list`: every word is synthesized alone, by its own class, and they are joined with a pause (`pauses` in `profiles.json`, after the 250 ms of silence of each word). Read in one go, the words ran together, the last ones were rushed or left out, and the pitch kept rising. The takes of a list are given in `takes` by word, and apply to the word alone too.

A dialogue is class `dialogue`, and is said by a female and a male voice. Its spoken text keeps the speakers: `가: 뭐 먹을까요? 나: 비빔밥 먹어요.`; turns separated only by a dash (`지금 뭐 해? – 음악 들어.`) get `가` and `나`. In the file of a voice `가` is said by that voice and `나` by its partner of the other sex (`partners` in `profiles.json`: F1 and M2, F5 and M4). A named speaker is said by the voice of their sex, given in `speakers` in `overrides.json` (`"재민": "M"`); a name that is not there is not a speaker, and the collector stops. Every turn is synthesized alone, like a word of a list, and the takes of a turn are given in `takes` by the turn and its voice.

A file whose class has changed (for example by a new class) is generated again, like one whose entry in `takes` has changed.

They come from listening tests in which every take was rated good, acceptable or bad:

- **Short words need a faster setting.** The model plans about 1.6 seconds even for one syllable. Slowed down, it may say the word twice or stretch it.
- **Sentences: 0.75.** 11 of 12 sentences were rated good at 0.75, 4 of 12 at 0.8 and at 0.85. F5 and M4 sound rushed above that; F1 and M2 bear it better. The take of typical length is kept.
- **F5 cuts one syllable short at 1.05**, or says it rushed (`씨`, `반`, `쉰`), so its one-syllable words get only 0.9.
- **M4 says words of 3–7 syllables a little fast.** In a comparison 0.65 sounded better, but the package accepts nothing below 0.7, so the words stayed at 0.7.
- **Final stops: a carrier sentence.** `밥. 그래요.` is synthesized and cut at the pause: 11 of 24 good, none bad. With a comma or `...` at the end 4 of 24 were good. The carrier starts with ㄱ, because a ㄴ would nasalize the final stop and a vowel would link to it. Without a clear pause the word is read alone (`fallback`).
- **More steps do not help.** 16 steps sound nearly the same as 8 and take twice as long.
- **The measurements only catch failures** (repeated, cut off, rushed). They cannot tell a good take from an acceptable one, and cannot judge the pronunciation. That needs listening.

Silence is trimmed to 50 ms before and 250 ms after the speech, the loudness is evened out, and the result is saved as mono MP3 at 48 kbps.

## Fixing a bad file

1. If the text is read wrongly, give its spoken form in `spokenForms` and run `audio:collect` again.
2. If only the take is bad, set another one for that voice in `takes`, keyed by the spoken text. With `speed` (0.7–2.0, the limits of the package) alone the best of the 5 seeds at that speed is kept; with `seed` exactly that take is used, and the review page no longer calls it suspicious. `method` is `plain`, `period` (both read the text alone) or `carrier`, by default the one of the profile:

   ```json
   "takes": {
     "마크 씨가 요즘 바쁜가 봐요. 연락이 없어요.": { "F5": { "speed": 0.8 } },
     "꽃": { "F1": { "method": "carrier", "speed": 0.8, "seed": 7 } }
   }
   ```

3. Run `npm run audio:generate -- --write`. Only the files whose entry changed are generated again. The file of a text that no longer exists is not deleted.

4. If no take is right, name the voices in `excluded`, keyed by the spoken text. The text then has no play button for those voices. No file is generated or deleted.

   ```json
   "excluded": {
     "버스를 타고 갔어요.": ["F1", "M4"]
   }
   ```

## On the site

`src/lib/sound.ts` puts a play button after a text if its book is in `packs.json` and `public/audio/` has its file for every voice that is not excluded. The same text elsewhere (another book, an own word) has no button. Without sound files there are no buttons, no voice menu and no notice in the footer. `src/scripts/sound.ts` plays the files in the browser.

## Adding a book

Run `audio:collect -- --book 3B`, add the spoken forms it asks for, then `audio:generate -- --book 3B --write`. Files of other books stay.

## Where the sound files are stored

The release `audio` of the repository holds one uncompressed tar archive (pack) for each book and voice. `packs.json` lists the packs this version of the site uses, with their checksums. The name of a pack holds its checksum, so a changed pack is added next to the one the published site is still built from. `index.json` in the release lists the checksum of every sound file.

`AUDIO_SOURCE` decides where `npm run build` takes the sound files from. It can be set in the environment or in `.env` (see `.env.example`). The address of the files is the same in both cases.

| `AUDIO_SOURCE`    | Source                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `local` (default) | whatever is in `public/audio/`, even nothing                                             |
| `release`         | the packs of `packs.json`, downloaded and checked; used by the deployment (`deploy.yml`) |

| Command                           | What it does                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| `npm run audio:pack -- --book 3A` | packs the files of the book into `work/packs/` and updates `packs.json`             |
| `npm run audio:publish`           | shows what the release does not have yet; with `-- --write` uploads it (needs `gh`) |
| `npm run audio:compare`           | compares the local files with the latest ones of the release                        |
| `npm run audio:download`          | downloads the missing files; `-- --force` also replaces the ones that differ        |

After generating: `audio:pack`, `audio:publish -- --write`, then commit `packs.json`. The upload has to come before the merge, otherwise the deployment stops with an error. After the merge run `audio:publish -- --write` again.

`audio:publish -- --write` also deletes the packs that neither the local `packs.json` nor the one on the `main` branch lists, so a replaced pack disappears after the merge. The published site does not need it, because it serves the files downloaded by its build. But an older commit cannot be built with `AUDIO_SOURCE=release` any more, and after reverting a change of the packs they have to be packed and uploaded again. Work on one branch with new packs at a time: publishing from another branch would delete the packs that wait for a merge.

`audio:compare` reads only `index.json` and compares the SHA-256 of every file. It changes nothing. It lists the files that differ, exist only locally or exist only in the release, and tells when `packs.json` is not the latest list. `--deep` also downloads the packs and compares their real content, `--all` lists every difference. Exit code: 0 the same, 1 different, 2 the release could not be read.

## License

The model weights are under OpenRAIL-M. Its licensor claims no rights in the output, but forbids distributing machine-generated content without saying so: **wherever the sound is published, it has to be marked as a machine voice**. The license text is in the model volume (`/model/LICENSE`). The revision of the model is fixed in `docker.mjs`.
