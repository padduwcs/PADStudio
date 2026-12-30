// A video clip inside a film: the right frame at every second, true colours, see-through clips, its sound, and clear messages.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const hhPath = fileURLToPath(new URL("../skills/padstudio/scripts/hh.mjs", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "padstudio-clip-")), film = join(work, "phim");
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a]);
const hh = (cmd, ...a) => spawnSync(process.execPath, [hhPath, cmd, film, ...a], { encoding: "utf8" });
const write = (videos, js) => {
  writeFileSync(join(film, "film.json"), JSON.stringify({ size: [1280, 720], fps: 24, voice: false, lead: 0, tail: 0, videos, lines: [{ id: "a", dur: 2 }] }));
  writeFileSync(join(film, "film.js"), js);
};
const pixel = (file, s, x, y) => [...execFileSync("ffmpeg", ["-v", "error", "-ss", String(s), "-i", file, "-frames:v", "1", "-vf", `crop=8:8:${x}:${y},scale=1:1:flags=area:in_color_matrix=bt709,format=rgb24`, "-f", "rawvideo", "-"])];
const near = (got, want, what, by = 8) => { if (got.some((v, i) => Math.abs(v - want[i]) > by)) throw new Error(`${what}: got ${got}, expected ${want}`); };
try {
  mkdirSync(film);
  // 12 frames a second for 2 seconds: the grey level counts the frames; a steady red patch checks the colour
  const count = "geq=r='if(lt(X,400),200,10*N)':g='if(lt(X,400),40,10*N)':b='if(lt(X,400),30,10*N)'";
  ff("-f", "lavfi", "-i", "color=c=black:s=1280x720:r=12:d=2,format=gbrp," + count, "-f", "lavfi", "-i", "sine=f=440:d=2", "-vf", "scale=out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-crf", "8", "-c:a", "aac", join(film, "đoạn một.mp4"));
  ff("-f", "lavfi", "-i", "color=c=black:s=320x180:r=12:d=1,format=rgba,geq=r=0:g=0:b=250:a='if(lt(X,160),255,0)'", "-c:v", "qtrle", join(film, "ro.mov"));
  write(["đoạn một.mp4", "ro.mov"], "snd('file',0,{src:'đoạn một.mp4'});film(t=>{c.drawImage(clip('đoạn một.mp4',2-t),0,0,W,H);c.drawImage(clip('ro.mov',t),960,540,320,180);if(clip('đoạn một.mp4').D!==2)throw Error('wrong length')})");
  const made = hh("render");
  if (made.status) throw new Error(made.stderr + made.stdout);
  const out = join(film, "out/phim.mp4");
  // played backwards, so tabs that draw out of order would show
  for (const s of [0.05, 0.55, 1.05, 1.55]) {
    const f = Math.floor(s * 24) / 24, n = Math.min(23, Math.floor((2 - f) * 12 + 1e-6));
    near(pixel(out, f, 700, 300), [10 * n, 10 * n, 10 * n], `frame at ${s}`);
    near(pixel(out, f, 200, 300), [200, 40, 30], `red at ${s}`);
  }
  near(pixel(out, 0.5, 1000, 600), [0, 0, 250], "solid half", 14);
  near(pixel(out, 0.5, 1200, 600), [180, 180, 180], "see-through half", 14);
  const loud = /mean_volume: (-?[\d.]+)/.exec(spawnSync("ffmpeg", ["-i", out, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr);
  if (!loud || +loud[1] < -40) throw new Error("the clip's sound is missing: " + loud?.[1]);
  for (const [videos, js, want] of [[["không có.mp4"], "film(t=>{})", /không thấy không có\.mp4/], [["../phim/ro.mov/../../x.mp4"], "film(t=>{})", /không thấy/], [["film.js"], "film(t=>{})", /không đọc được hình/], [[], "film(t=>{c.drawImage(clip('ro.mov',0),0,0)})", /"videos" trong film\.json/]]) {
    write(videos, js);
    const r = hh("shots");
    if (!r.status || !want.test(r.stderr + r.stdout)) throw new Error(`expected ${want}, got: ${r.stderr}${r.stdout}`);
  }
  console.log("ok");
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
