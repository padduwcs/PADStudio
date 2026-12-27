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
node tests/prefs.mjs    # saved preferences
node tests/smoke.mjs    # makes two short films from start to finish
```

| Folder | What is in it |
|---|---|
| `skills/padstudio/SKILL.md` | what the agent reads first |
| `skills/padstudio/references` | guides the agent opens only when a film needs them |
| `skills/padstudio/engine` | drawing, 3D and picture checks, run in the browser |
| `skills/padstudio/scripts` | commands, voices, music, sound and downloads |
| `tests` | the test scripts above, and `old-films.mjs` |

After a change to the drawing engine or the checks, run `node tests/old-films.mjs <film folder ...>` on a few finished films of different kinds. It redraws copies of them with `origin/main` and with your version, then lists every picture or fault report that changed.

## What makes a good change

- **The person making the film decides.** Guides offer choices and defaults. They do not force a style.
- **Keep the guides short.** Every line is read by an agent and uses up someone's quota.
- **No npm packages.** Large files are downloaded only when a film needs them, from a fixed version, and must allow commercial use.
- **A new check needs a test** with the fault planted in it, plus a clean film that must stay clean.
- **Show it.** For anything visible, add a frame or a short clip to the pull request.

The guides and messages inside the skill are in Vietnamese. If you don't write Vietnamese, use English and say so. Someone will translate it.
