# Contributing

Bug reports, ideas and pull requests are welcome, in English or Vietnamese.

## Report a problem

[Open an issue](https://github.com/padduwcs/PADStudio/issues/new/choose) and include what you asked for, what happened, and the output of `node skills/padstudio/scripts/hh.mjs doctor`. If a film looks or sounds wrong, attach its `film.json` and `film.js`.

## Change the skill

You need Node.js 22 or newer, FFmpeg, and Chrome, Edge or Chromium. There is nothing to install with npm.

```bash
node tests/check.mjs    # picture faults are found, and clean films stay clean
node tests/motion.mjs   # jumps and flicker are found, and smooth films stay clean
node tests/audio.mjs    # music and sound
node tests/song.mjs     # tempo, sections, drums and notes of a given song
node tests/lyrics.mjs   # sung words: film time, checks on each word
node tests/prefs.mjs    # saved preferences
node tests/borrow.mjs   # fonts and libraries from outside
node tests/smoke.mjs    # makes two short films from start to finish
```

| Folder | What is in it |
|---|---|
| `skills/padstudio/SKILL.md` | what the agent reads first |
| `skills/padstudio/references` | guides the agent opens only when a film needs them |
| `skills/padstudio/references/dung-chung` | skills several kinds of film share: following music, moving text |
| `skills/padstudio/references/chuyen-mon` | one guide per kind of film |
| `skills/padstudio/engine` | drawing, 3D and picture checks, run in the browser |
| `skills/padstudio/scripts` | commands, voices, music, sound and downloads |
| `tests` | the test scripts above, and `old-films.mjs` |

After a change to the drawing engine or the checks, run `node tests/old-films.mjs <film folder ...>` on a few finished films of different kinds. It redraws copies of them with `origin/main` and with your version, then lists every picture or fault report that changed.

## Add a kind of film

1. Make a real film of that kind first, and note what went wrong.
2. Write `references/chuyen-mon/<name>.md`: when to use it, how good films of this kind work, what usually fails, what to check. Keep apart what is true for every film of this kind and the styles to choose from: a choice made in one test film is a style, not a rule. Leave out what the agent already does well. Aim for one page.
3. Add one line to the table under "Chuyên môn" in `SKILL.md`.
4. Anything other kinds of film also need goes into `references/dung-chung`, the base guides or the engine, and is linked, not repeated. A library goes into the list in `scripts/do-ngoai.mjs` with a fixed version and checksum, and into `THIRD_PARTY.md`.
5. Ask an agent to make a film with only the new guide, in a style none of your test films used, then compare a few old films with `tests/old-films.mjs`.

## What makes a good change

- **The person making the film decides.** Guides offer choices and defaults. They do not force a style.
- **Keep the guides short.** Every line is read by an agent and uses up someone's quota.
- **No npm packages.** Large files are downloaded only when a film needs them, from a fixed version, and must allow commercial use.
- **A new check needs a test** with the fault planted in it, plus a clean film that must stay clean.
- **Show it.** For anything visible, add a frame or a short clip to the pull request.

The guides and messages inside the skill are in Vietnamese. If you don't write Vietnamese, use English and say so. Someone will translate it.
