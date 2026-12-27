// Make two silent films the way an agent would: the starter film and the bundled example.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const skill = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio");
const work = mkdtempSync(join(tmpdir(), "padstudio-smoke-"));
const hh = (...args) => {
  console.log("$ hh", ...args);
  execFileSync(process.execPath, [join(skill, "scripts/hh.mjs"), ...args], { cwd: work, stdio: "inherit", timeout: 240000 });
};
const mute = (film) => {
  const file = join(work, film, "film.json");
  writeFileSync(file, JSON.stringify({ ...JSON.parse(readFileSync(file, "utf8")), voice: false }));
};
const expectFile = (path, bytes) => {
  if (!existsSync(join(work, path)) || statSync(join(work, path)).size < bytes) throw new Error("missing or too small: " + path);
};

try {
  hh("doctor");
  hh("new", "starter", "--size", "1080x1920");
  cpSync(join(skill, "assets/vi-du-hung-nuoc-mua"), join(work, "example"), { recursive: true });
  for (const film of ["starter", "example"]) {
    mute(film);
    hh("voice", film);
    hh("shots", film);
    expectFile(film + "/out/shots.jpg", 5000);
  }
  // pitch raises a recorded line by semitones and leaves its length alone, also when it is read slowly
  {
    const film = join(work, "pitch"), hz = {};
    mkdirSync(join(film, "clips"), { recursive: true });
    writeFileSync(join(film, "film.js"), "film(t=>{c.fillRect(0,0,W,H)})");
    execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=frequency=300:duration=2", join(film, "clips/a.wav")]);
    for (const pitch of [0, 7]) {
      writeFileSync(join(film, "film.json"), JSON.stringify({ size: [320, 180], voice: { engine: "files", pitch, speed: 0.7 }, lines: [{ id: "a", text: "a" }] }));
      hh("voice", "pitch");
      hh("audio", "pitch");
      const [from, to] = JSON.parse(readFileSync(join(film, "timing.json"), "utf8")).lines.a;
      const raw = execFileSync("ffmpeg", ["-v", "error", "-ss", String(from + 0.5), "-t", "1", "-i", join(film, "out/am-thanh.wav"), "-ac", "1", "-ar", "24000", "-f", "s16le", "-"]);
      let n = 0;
      for (let i = 2; i + 1 < raw.length; i += 2) if (raw.readInt16LE(i - 2) < 0 && raw.readInt16LE(i) >= 0) n++;
      hz[pitch] = [n, to - from];
    }
    const up = hz[7][0] / hz[0][0];
    if (Math.abs(up - 2 ** (7 / 12)) > 0.03 || Math.abs(hz[7][1] - hz[0][1]) > 0.1) throw new Error("pitch is wrong: " + JSON.stringify(hz));
  }
  hh("check", "starter");
  hh("render", "starter", "--draft");
  expectFile("starter/out/nhap.mp4", 50000);
  const probe = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_name", "-of", "csv=p=0", join(work, "starter/out/nhap.mp4")], { encoding: "utf8" });
  if (!/h264/.test(probe) || !/aac/.test(probe)) throw new Error("unexpected streams: " + probe);
  console.log("ok");
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
