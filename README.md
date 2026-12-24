<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center">A skill that lets your coding agent make animated explainer videos.</p>
<p align="center"><strong>English</strong> · <a href="README.vi.md">Tiếng Việt</a></p>

<p align="center">
  <img src="docs/hung-nuoc-mua.webp" alt="Water rises between brick walls and spills over the lower one" height="270" />
  <img src="docs/troi-xanh.webp" alt="White light splits into waves of different lengths" height="270" />
</p>
<p align="center"><img src="docs/may-bay.webp" alt="Air flows around a tilted wing" height="270" /></p>

Ask for a video in your own words:

> Make a 45-second vertical video explaining why the sky is blue.

The agent finds a visual idea, writes the script, draws the film in code, checks it for layout faults and renders an MP4 with subtitles. Any topic, any language, any frame size, with or without a voice.

## Install

```bash
npx skills add padduwcs/PADStudio
```

Or copy `skills/padstudio` into your agent's skills folder, such as `~/.claude/skills/` for Claude Code.

You need Node.js 22 or newer, [FFmpeg](https://ffmpeg.org), and Chrome, Edge or Chromium. There are no npm packages to install.

## Voice

Vietnamese narration runs on your own computer with [VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS). It is optional, needs Python 3.10 or newer, and downloads about 1 GB. Ask the agent to install it. For other languages, connect any text-to-speech program, record your own voice, or make a film without one. See [the voice guide](skills/padstudio/references/giong-doc.md).

## What to know

- **Early version.** Real films have been made on Windows 11 with Claude Code. Automated tests also make short silent films on Windows and Linux. macOS and other agents are not confirmed yet.
- **The instructions and command messages are in Vietnamese.** You can still talk to the agent in your own language.
- **Films are code that the agent writes and runs in a browser on your computer.** Use an agent you trust.
- **Check the facts.** The layout check finds overlapping or tiny text. It cannot tell whether an explanation is right.

## The old app

PADStudio used to be a local video studio. That version is kept on the [`legacy-app`](https://github.com/padduwcs/PADStudio/tree/legacy-app) branch.

## License

[MIT](LICENSE). The Manrope font is under the [SIL Open Font License](skills/padstudio/assets/fonts/OFL.txt). The PADStudio logo belongs to its author.
