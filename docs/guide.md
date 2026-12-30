# User guide

**English** · [Tiếng Việt](huong-dan.md)

You talk to your agent as usual. These are examples, not commands to memorize. Leave out anything you don't care about.

## Start a video

> Make a video explaining how vaccines train the body.

> Make a 40-second TikTok about why the sea is salty, for children.

> Make a realistic 3D video for YouTube showing how a lock works.

> Here is my script. Keep the wording and make the pictures.

By default you get a 30 to 60 second 2D video in your language, made in one go. To check the plan first, add "show me the script before you start".

## Start from a song

> Make a visual for `song.mp3`. Follow the drums, abstract shapes, black and red.

> Make a lyric video for `song.mp3`. The lyrics are in `lyrics.txt`.

Give the correct lyrics if you have them. The agent checks that they belong to the song and finds when each word is sung. A whole song can still run slightly early or late, so it gives you a page to listen and adjust. Post the film only if you may use the song.

## Show an app or website

> Make a 20-second film of my app: search, pick a seat, pay. Here are the screenshots.

> Make a promo for this website, focused on the new editor.

## Choose a look

> Minimal, white background, one accent color.

> Like a children's picture book.

> Match the style of this image.

> Finely drawn characters, like an animated feature.

This look needs a tool that makes pictures or video. The agent checks what your computer has, then asks once before using it: what it costs, what is sent out, and what it would do instead if you say no. Such films take much longer, sometimes over an hour.

3D works best with everyday objects, nature and space, where good free models exist. It takes longer to render.

## Choose voices

> Which voices are there? Let me listen.

The agent makes a page with a play button for every Vietnamese voice. The first time takes a few minutes.

> Two people talking: a curious girl and her older brother.

> Use the voice in `me.wav`.

Record 5 to 15 seconds in a quiet room. Only use your own voice, or one you have permission to use.

> Narrate it in Japanese.

> No voice, just captions.

## Choose music and sound

> Let me hear the music styles.

> Something calmer. / No music. / Use my file `song.mp3`.

Changing only the sound takes seconds, because the picture is not drawn again.

> Listen to the film for me. Is any line misread or hidden by the music?

The agent has a speech model listen to the mixed sound and compares what it heard with your script. The first time needs about 2 GB. Whether a voice is moving or the music is good still needs your ears.

## Change a finished video

Say what you see and what you want instead:

> The part with the magnifying glass goes too fast.

> Make the fox bigger and the sky darker.

> Remove the last sentence.

The rest stays as it was.

## Make it remember

> From now on, always use the voice Trúc Ly.

> For every video in this folder: dark background, end with a question.

> What do you remember about my preferences?

> Forget the music preference.

What you say for one video always wins. Next comes what you saved for the folder, then for the whole computer. Finished videos never change on their own.

Folder preferences are kept in `padstudio.json` inside that folder, so they travel with it if you share it. Preferences for the whole computer are in `.padstudio` in your home folder, and updating the skill does not touch them.

## Post it

> Make a version for TikTok too.

> Give me a cover image and a description.

In the video's `out` folder you will find the video, the subtitles (`phu-de.srt`), and, when you ask for them, the cover (`bia.jpg`), the post text (`dang-bai.txt`) and the sources (`nguon.txt`).

## When something goes wrong

| What you see | What to say or do |
|---|---|
| "ffmpeg is missing", or no browser is found | "Check my setup and help me install what is missing" |
| Rendering stops halfway | Close other programs to free memory, then "render again with one tab" |
| A word is read wrongly | "The word X is read wrongly, it should sound like Y" |
| A fact looks wrong | "Check this claim again and show me the source" |
