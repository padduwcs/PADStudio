// Make two silent films the way an agent would: the starter film and the bundled example.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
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
  hh("check", "starter");
  hh("render", "starter", "--draft");
  expectFile("starter/out/nhap.mp4", 50000);
  const probe = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_name", "-of", "csv=p=0", join(work, "starter/out/nhap.mp4")], { encoding: "utf8" });
  if (!/h264/.test(probe) || !/aac/.test(probe)) throw new Error("unexpected streams: " + probe);
  console.log("ok");
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
