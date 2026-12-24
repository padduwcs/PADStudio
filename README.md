<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center">A skill that lets your coding agent make animated videos, in 2D or 3D.</p>
<p align="center"><strong>English</strong> · <a href="README.vi.md">Tiếng Việt</a></p>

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

Or copy `skills/padstudio` into your agent's skills folder, such as `~/.claude/skills/` for Claude Code.

You need Node.js 22 or newer, [FFmpeg](https://ffmpeg.org), and Chrome, Edge or Chromium. There are no npm packages to install. If something is missing, ask your agent to check your setup: it will find the right install command for your computer.

Voices, 3D tools, instruments and sound effects are downloaded only when a film first needs them. The Vietnamese voices are the largest, at about 1 GB, and need Python 3.10 or newer.

## What to know

- **Used for real films on Windows 11 with Claude Code.** Automated tests also make short silent films on Windows, macOS and Linux. Other agents, and 3D and voices on macOS and Linux, are not confirmed yet.
- **The instructions and command messages are in Vietnamese.** You can still talk to the agent in your own language.
- **Films are code that the agent writes and runs in a browser on your computer.** Use an agent you trust.
- **Check the facts before you publish.** The skill asks the agent to look things up and list its sources, but it can still be wrong.
- **Only copy a voice you have permission to use.**

## Credits

These may be used commercially, with no credit required in your videos:

- [three.js](https://threejs.org) (MIT) for 3D
- [Poly Haven](https://polyhaven.com) (CC0) for 3D models, materials and light
- [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) (CC0) for instruments
- rubberduck on [OpenGameArt](https://opengameart.org) (CC0) for sound effects

Vietnamese voices come from [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) (Apache 2.0). Other languages use [Piper](https://github.com/OHF-Voice/piper1-gpl), where each voice has its own license: check it before commercial use.

## The old app

PADStudio used to be a local video studio. That version is kept on the [`legacy-app`](https://github.com/padduwcs/PADStudio/tree/legacy-app) branch.

## License

[MIT](LICENSE). The Manrope font is under the [SIL Open Font License](skills/padstudio/assets/fonts/OFL.txt). The PADStudio logo belongs to its author.
