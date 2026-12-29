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
  // a talk between two people: a silent stretch among recorded lines, a line that comes in over the last one, and a voice at the far end of a phone
  {
    const film = join(work, "call");
    mkdirSync(join(film, "clips"), { recursive: true });
    writeFileSync(join(film, "film.js"), "film(t=>{c.fillRect(0,0,W,H)})");
    for (const id of ["a", "b"]) execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=frequency=150:duration=2", "-f", "lavfi", "-i", "sine=frequency=1500:duration=2", "-filter_complex", "amix=2", join(film, `clips/${id}.wav`)]);
    writeFileSync(join(film, "film.json"), JSON.stringify({ size: [320, 180], voice: { engine: "files" }, lines: [{ id: "a", text: "a", gap: -0.5 }, { id: "b", text: "b", gap: 0, phone: true }, { id: "quiet", dur: 1.5 }] }));
    hh("voice", "call");
    hh("audio", "call");
    const { a, b, quiet } = JSON.parse(readFileSync(join(film, "timing.json"), "utf8")).lines;
    if (Math.abs(a[1] - b[0] - 0.5) > 0.02 || Math.abs(quiet[1] - quiet[0] - 1.5) > 0.02) throw new Error("wrong timing: " + JSON.stringify({ a, b, quiet }));
    const low = (from) => {
      const raw = execFileSync("ffmpeg", ["-v", "error", "-ss", String(from), "-t", "1", "-i", join(film, "out/am-thanh.wav"), "-ac", "1", "-ar", "24000", "-f", "s16le", "-"]);
      const part = (f) => { let x = 0, y = 0; for (let i = 0; i + 1 < raw.length; i += 2) { const v = raw.readInt16LE(i), k = (2 * Math.PI * f * i) / 2 / 24000; x += v * Math.cos(k); y += v * Math.sin(k); } return Math.hypot(x, y); };
      return part(150) / part(1500);
    };
    if (low(b[0] + 0.7) > low(a[0] + 0.3) * 0.2) throw new Error("the phone voice keeps its low end");
  }
  // a film led by music: the starter runs as it is
  {
    hh("new", "tune", "--music");
    hh("check", "tune");
    const f = JSON.parse(readFileSync(join(work, "tune", "film.json"), "utf8"));
    if (f.voice !== false || f.fps !== 60) throw new Error("wrong starter: " + JSON.stringify(f));
  }
  // an interface film: the starter runs as it is, a piece of a screenshot lands exactly where it was, and a wrong picture is noticed
  {
    hh("new", "screen", "--ui");
    hh("check", "screen");
    hh("motion", "screen");
    const film = join(work, "screen"), f = JSON.parse(readFileSync(join(film, "film.json"), "utf8"));
    if (!f.ui || f.voice !== false || f.fps !== 60 || f.size.join() !== "1920,1080") throw new Error("wrong starter: " + JSON.stringify(f));
    execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "testsrc=s=1920x1080", "-frames:v", "1", join(film, "man.png")]);
    execFileSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "color=c=green:s=1920x1080", "-frames:v", "1", join(film, "khac.png")]);
    writeFileSync(join(film, "film.json"), JSON.stringify({ ...f, images: ["man.png"] }));
    writeFileSync(join(film, "film.js"), "film(t=>{piece('man.png',0,0,960,1080);piece('man.png',960,0,960,1080,{r:.01});pointer(900,500)})");
    const said = (p) => execFileSync(process.execPath, [join(skill, "scripts/hh.mjs"), "compare", film, "keo", p], { encoding: "utf8" });
    if (!said("man.png").includes(": 0.0%")) throw new Error("the same picture should match: " + said("man.png"));
    if (!/: [5-9]\d\.\d%/.test(said("khac.png")) && !said("khac.png").includes("100.0%")) throw new Error("another picture should not match: " + said("khac.png"));
    expectFile("screen/out/so.jpg", 5000);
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
