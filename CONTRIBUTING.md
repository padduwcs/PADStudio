# Contributing

Bug reports, ideas and pull requests are welcome, in English or Vietnamese.

PADStudio is under the [PADStudio Community License](LICENSE). You keep the copyright in what you contribute. The [contributor terms](CONTRIBUTOR_TERMS.md) let the project publish it in the free version and also offer commercial licenses, so each pull request asks you to agree to them.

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
node tests/lens.mjs     # camera glide and lens blur
node tests/paint.mjs    # hand-painted materials
node tests/clip.mjs     # video clips inside a film
node tests/smoke.mjs    # makes two short films from start to finish
```

| Folder | What is in it |
|---|---|
| `skills/padstudio/SKILL.md` | what the agent reads first |
| `skills/padstudio/references/nen` | the base: every film reads it, so it stays short |
| `skills/padstudio/references/cach-lam` | ways of making a film: 3D, moving text, interfaces, painted pictures, following music |
| `skills/padstudio/references/muc-dich` | what a film is for: explaining, a song, posting online |
| `skills/padstudio/engine` | drawing, 3D and picture checks, run in the browser |
| `skills/padstudio/scripts` | commands, voices, music, sound and downloads |
| `tests` | the test scripts above, and `old-films.mjs` |

After a change to the drawing engine or the checks, run `node tests/old-films.mjs <film folder ...>` on a few finished films of different kinds. It redraws copies of them with `origin/main` and with your version, then lists every picture or fault report that changed.

## Teach the skill something new

A film is one purpose made in one or more ways, on the same base. Any purpose can use any way, so keep the two apart: a music video can be painted, and a story does not have to be.

1. Make real films first, and note what went wrong. One film shows what worked for that film; look for what holds across several.
2. Before writing a line, ask three questions. Would the agent get this wrong without it? Is it true for many films, or only the one just made? Which part does it belong to, and does that part already say something about it? If it does, change that passage instead of adding another.
3. A new way of making films goes in `references/cach-lam/<name>.md`, a new purpose in `references/muc-dich/<name>.md`, with one line in the matching table of `SKILL.md`. Aim for one page: what the agent has to think about, what usually fails, the tools. Do not include sample characters, pictures or stories, and do not turn a choice made in a test film into a rule.
4. A tool only some films need is loaded only by those films, like 3D and the paint library, and is described in its guide, not in the base. A library from outside goes into the list in `scripts/do-ngoai.mjs` with a fixed version and checksum, and into `THIRD_PARTY.md`.
5. Ask an agent that has not seen your work to make a film on another subject, with one plain sentence and only the skill. Then compare a few old films with `tests/old-films.mjs`.

## What makes a good change

- **The person making the film decides.** Guides offer choices and defaults. They do not force a style.
- **Keep the guides short.** Every line is read by an agent and uses up someone's quota.
- **No npm packages.** Large files are downloaded only when a film needs them, from a fixed version, and must allow commercial use.
- **Work by other people stays separate.** Say where it comes from and under which license. Don't copy in code or files under GPL, AGPL, non-commercial or no-derivatives licenses: PADStudio could not be shared under its own license with them inside.
- **A new check needs a test** with the fault planted in it, plus a clean film that must stay clean.
- **Show it.** For anything visible, add a frame or a short clip to the pull request.

The guides and messages inside the skill are in Vietnamese. If you don't write Vietnamese, use English and say so. Someone will translate it.
