<p align="center"><img src="docs/logo.webp" alt="PADStudio" width="240" /></p>

<h1 align="center">PADStudio</h1>
<p align="center"><b>P</b>recise <b>A</b>nimated <b>D</b>emonstration <b>Studio</b></p>
<p align="center">A skill that lets your coding agent make animated videos, in 2D or 3D: explainers, stories, music visuals, lyric videos, app promos.</p>
<p align="center"><strong><a href="https://padduwcs.github.io/PADStudio/?lang=en">Website, with films and sound</a></strong> · <a href="docs/guide.md">User guide</a> · <a href="README.vi.md">Tiếng Việt</a></p>
<p align="center">
  <a href="https://github.com/padduwcs/PADStudio/actions/workflows/test.yml"><img src="https://github.com/padduwcs/PADStudio/actions/workflows/test.yml/badge.svg?branch=main" alt="Tests" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0b57ea" alt="MIT license" /></a>
  <a href="https://github.com/padduwcs/PADStudio/releases/latest"><img src="https://img.shields.io/github/v/release/padduwcs/PADStudio?color=0b57ea" alt="Latest release" /></a>
</p>

<p align="center">
  <img src="docs/ve-tau.webp" alt="A train ticket app: tapping seats on the carriage plan" width="19%" />
  <img src="docs/thap-swing.webp" alt="A ball climbs glowing steps around a tower of brass horns" width="19%" />
  <img src="docs/tung-chu.webp" alt="One word at a time fills the screen, cut to the drums" width="19%" />
  <img src="docs/co-dem.webp" alt="A spark runs through dark grass that parts around it on every drum hit" width="19%" />
  <img src="docs/o-mua.webp" alt="Umbrellas seen from above move with a piano waltz" width="19%" />
</p>

Ask for a video in your own words:

> Make a 30-second TikTok explaining why lightning comes before thunder.

The agent picks a way to tell the story, checks the facts, writes the script, draws the film in code, looks for picture and sound faults, and renders an MP4 with subtitles. Anything you specify is followed. Anything you leave out gets a default that suits the topic.

## What it can make

### Explain something

<p align="center">
  <img src="docs/qua-chanh.webp" alt="A lemon covered in water drops, seen closer and closer" width="19%" />
  <img src="docs/sac-khong-day.webp" alt="Sparks fly between two copper coils inside a wireless charger" width="19%" />
  <img src="docs/meo-truot-van.webp" alt="A cat in sunglasses rides a skateboard at sunset, then the picture breaks into squares" width="19%" />
  <img src="docs/lidar.webp" alt="Laser beams sweep a forest and uncover a buried pyramid" width="19%" />
  <img src="docs/ca-voi.webp" alt="A whale made of beads tries to fit into a phone while a cat watches" width="19%" />
</p>

Scenes from two series of explainers with Vietnamese narration: how computers represent color, how wireless charging works, how video is compressed, how LiDAR measures distance with light, how large AI models shrink to fit a phone.

### Or make something else

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/duong-cong.webp" alt="A ribbon of thin lines snaps into a new shape on each drum hit" width="100%" /><br /><b>Follow a song</b><br />The shape snaps on the drums, and its edge is the song's own sound wave.</td>
    <td width="50%" valign="top"><img src="docs/keo.webp" alt="Song lyrics glued into the shape of a heart" width="100%" /><br /><b>Show the lyrics</b><br />Every word lands when it is sung.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/bach-dang.webp" alt="Lacquer-style river battle: the tide falls and warships are caught on stakes" width="100%" /><br /><b>Tell a piece of history</b><br />The battle of Bạch Đằng, drawn like Vietnamese lacquer.</td>
    <td width="50%" valign="top"><img src="docs/bon-phong-cach.webp" alt="The same scene of a fox flying a kite in four styles" width="100%" /><br /><b>Pick any look</b><br />One scene in four styles: flat, watercolor, cut paper, clay.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/lo-gom.webp" alt="An online pottery shop: pick a glaze, then watch the vase being fired" width="100%" /><br /><b>Show an app or website</b><br />An invented pottery shop, from picking a glaze to firing the vase.</td>
    <td width="50%" valign="top"><img src="docs/ngon-den.webp" alt="A lantern lights an old compass and a pocket watch on a wooden floor" width="100%" /><br /><b>Build a scene in 3D</b><br />Lantern light, real materials and a moving camera.</td>
  </tr>
</table>

<p><sub>Silent clips from films made with PADStudio, most of them polished over a few rounds. Songs behind the music films: <a href="https://freemusicarchive.org/music/beat-mekanik/single/fugitive/">Fugitive</a>, Beat Mekanik; <a href="https://www.joshwoodward.com/">Crazy Glue</a>, Josh Woodward; <a href="https://incompetech.com/">Hot Swing</a>, Kevin MacLeod (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>); <a href="https://archive.org/details/musopen-chopin">Chopin, Waltz Op. 64 No. 2</a>, Musopen (CC0).</sub></p>

## What you can ask for

- **Your own song.** It hears the drums, the notes and the sections, and moves the picture with them. For lyrics, it finds the moment each word is sung.
- **Any look.** Flat and minimal, storybook, lacquer, ink, realistic 3D, or a style taken from an image you provide.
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
