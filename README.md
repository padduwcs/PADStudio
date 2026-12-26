<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center">A skill that lets your coding agent make animated videos, in 2D or 3D.</p>
<p align="center"><strong><a href="https://padduwcs.github.io/PADStudio/?lang=en">Website, with films and sound</a></strong> · <a href="docs/guide.md">User guide</a> · <a href="README.vi.md">Tiếng Việt</a></p>
<p align="center">
  <a href="https://github.com/padduwcs/PADStudio/actions/workflows/test.yml"><img src="https://github.com/padduwcs/PADStudio/actions/workflows/test.yml/badge.svg?branch=main" alt="Tests" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0b57ea" alt="MIT license" /></a>
  <a href="https://github.com/padduwcs/PADStudio/releases/latest"><img src="https://img.shields.io/github/v/release/padduwcs/PADStudio?color=0b57ea" alt="Latest release" /></a>
</p>

<p align="center"><img src="docs/bach-dang.webp" alt="Lacquer-style river battle: the tide falls and warships are caught on stakes" width="600" /></p>
<p align="center">
  <img src="docs/la-vang.webp" alt="A magnifying glass over a leaf shows green fading to yellow" height="300" />
  <img src="docs/sam-chop.webp" alt="Two children on a porch count the seconds between lightning and thunder" height="300" />
</p>
<p align="center"><img src="docs/kim-loai-lanh.webp" alt="3D ice cubes land on a wooden board and in a brass pan" width="600" /></p>

Ask for a video in your own words:

> Make a 30-second TikTok explaining why lightning comes before thunder.

The agent picks a way to tell the story, checks the facts, writes the script, draws the film in code, looks for picture and sound faults, and renders an MP4 with subtitles. Anything you specify is followed. Anything you leave out gets a default that suits the topic.

## What you can ask for

- **Any look.** Flat and minimal, storybook, lacquer, realistic 3D, or a style taken from an image you provide.
- **Any voice.** 25 Vietnamese voices, more than 50 languages through Piper, several voices in one film, your own recording, or none.
- **Music and sound.** Background music composed to fit the mood and played with recorded instruments, over 200 real sound effects, or your own files.
- **Any place to post.** Openings, endings, captions, a cover image and post text that fit TikTok, Reels, Shorts or YouTube.
- **Changes in plain words.** "Slow down the middle part." "Use calmer music."
- **Your habits remembered.** "From now on, always use this voice", for every film or only for one folder.

See [the user guide](docs/guide.md) for examples.

## Install

```bash
npx skills add padduwcs/PADStudio
```

Already installed? Get the latest version with `npx skills update padstudio`.

Or copy `skills/padstudio` into your agent's skills folder, such as `~/.claude/skills/` for Claude Code.

You need Node.js 22 or newer, [FFmpeg](https://ffmpeg.org), and Chrome, Edge or Chromium. There are no npm packages to install. If something is missing, ask your agent to check your setup: it will find the right install command for your computer.

Voices, 3D tools, instruments and sound effects are downloaded only when a film first needs them. The Vietnamese voices are the largest: they take about 1.4 GB on disk and need Python 3.10 or newer. Everything goes into one folder, `.padstudio` in your home folder, so deleting that folder removes it all, saved preferences included.

## What to know

- **Used for real films on Windows 11 with Claude Code.** Automated tests also make short silent films on Windows, macOS and Linux. Other agents, and 3D and voices on macOS and Linux, are not confirmed yet.
- **The instructions and command messages are in Vietnamese.** You can still talk to the agent in your own language.
- **Films are code that the agent writes and runs in a browser on your computer.** Use an agent you trust.
- **Check the facts before you publish.** The skill asks the agent to look things up and list its sources, but it can still be wrong.
- **Only copy a voice you have permission to use.**

## Contributing

Ideas, bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## The old app

PADStudio used to be a local video studio. That version is kept on the [`legacy-app`](https://github.com/padduwcs/PADStudio/tree/legacy-app) branch.

## License

PADStudio is under the [MIT license](LICENSE). The videos you make are yours. [Licenses and credits](THIRD_PARTY.md) lists everything the skill includes or downloads, and what may be used commercially. The PADStudio logo belongs to its author.
