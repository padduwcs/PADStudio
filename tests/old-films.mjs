// Redraw finished films with the skill from a git revision and with the working copy, and report what changed.
// Usage: node tests/old-films.mjs <film folder ...> [--ref origin/main]. The films are copied first and never touched.
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2), at = args.indexOf("--ref"), ref = at < 0 ? "origin/main" : args.splice(at, 2)[1];
if (!args.length || !ref) { console.error("usage: node tests/old-films.mjs <film folder ...> [--ref origin/main]"); process.exit(1); }
const root = resolve(dirname(fileURLToPath(import.meta.url)), ".."), work = mkdtempSync(join(tmpdir(), "padstudio-old-"));
const run = (skill, ...a) => new Promise((done) => {
  const p = spawn(process.execPath, [join(skill, "scripts/hh.mjs"), ...a], { timeout: 280000 });
  let out = "";
  p.stdout.on("data", (d) => (out += d));
  p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => done({ code, out }));
});
const faults = (r) => r.out.split("\n").filter((l) => /^[^a-zà-ỹ]{3,}: /.test(l) && !l.startsWith("CHƯA KIỂM HÌNH")).map((l) => l.trim());

let failed = 0;
try {
  mkdirSync(join(work, "ref"));
  const tar = execFileSync("git", ["archive", ref, "skills/padstudio"], { cwd: root, maxBuffer: 1 << 28 });
  execFileSync("tar", ["-xf", "-"], { cwd: join(work, "ref"), input: tar });
  const skills = [join(work, "ref/skills/padstudio"), join(root, "skills/padstudio")], todo = args.map((d, i) => [resolve(d), i]);
  const film = async ([dir, i]) => {
    const name = basename(dirname(dir)) + "/" + basename(dir), copies = ["a", "b"].map((k) => join(work, k + i, basename(dir)));
    for (const c of copies) cpSync(dir, c, { recursive: true, filter: (f) => !/[\\/]out$/.test(f) });
    const pics = [], checks = [];
    for (const k of [0, 1]) {
      const s = await run(skills[k], "shots", copies[k]);
      if (!existsSync(join(copies[k], "out/shots.jpg"))) { failed++; console.log("FAIL", name, k ? "working copy" : ref, s.out.trim()); return; }
      pics.push(join(copies[k], "out/shots.jpg"));
      checks.push(faults(await run(skills[k], "check", copies[k])));
    }
    const q = spawnSync("ffmpeg", ["-i", pics[0], "-i", pics[1], "-lavfi", "ssim", "-f", "null", "-"], { encoding: "utf8" });
    const ssim = +(/All:([\d.]+)/.exec(q.stderr)?.[1] ?? 0), same = ssim > 0.995;
    if (!same) failed++;
    const gone = checks[0].filter((x) => !checks[1].includes(x)), more = checks[1].filter((x) => !checks[0].includes(x));
    console.log(same ? "ok  " : "DIFF", name, "picture", ssim.toFixed(4), ...gone.map((x) => "\n     no longer reported: " + x), ...more.map((x) => "\n     newly reported: " + x));
  };
  await Promise.all([1, 2].map(async () => { while (todo.length) await film(todo.shift()); }));
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
if (failed) { console.error(failed + " changed"); process.exit(1); }
