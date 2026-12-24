// Preferences: the more specific place wins, folders do not leak into each other, and finished films are left alone.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs");
const work = mkdtempSync(join(tmpdir(), "padstudio-prefs-"));
const env = { ...process.env, HOME: join(work, "home"), USERPROFILE: join(work, "home") };
const run = (...args) => spawnSync(process.execPath, [hh, ...args], { cwd: work, env, encoding: "utf8", timeout: 60000 });
const ok = (...args) => { const r = run(...args); assert.equal(r.status, 0, args.join(" ") + "\n" + r.stdout + r.stderr); return r.stdout; };
const film = (p) => JSON.parse(readFileSync(join(work, p, "film.json"), "utf8"));

try {
  for (const d of ["home", "toan", "be"]) mkdirSync(join(work, d));
  assert.match(ok("prefs"), /chưa lưu/);

  ok("prefs", "set", "voice", "Trúc Ly");
  ok("prefs", "set", "size", "1920x1080");
  ok("prefs", "note", "luôn kết bằng một câu hỏi");
  ok("prefs", "set", "voice", "Hải Đăng", "--here", "toan");
  ok("prefs", "set", "style", "màu tươi, nét tròn", "--here", "be");

  const a = ok("new", "toan/a");
  assert.equal(film("toan/a").voice, "Hải Đăng");
  assert.deepEqual(film("toan/a").size, [1920, 1080]);
  assert.match(a, /luôn kết bằng một câu hỏi/);
  assert.doesNotMatch(a, /màu tươi/);
  assert.match(ok("new", "be/b", "--size", "1080x1080"), /màu tươi/);
  assert.equal(film("be/b").voice, "Trúc Ly");
  assert.deepEqual(film("be/b").size, [1080, 1080]);

  ok("prefs", "set", "voice", "Mai Anh");
  assert.equal(film("be/b").voice, "Trúc Ly", "an existing film must not change");
  ok("prefs", "unset", "câu hỏi");
  ok("prefs", "unset", "voice");
  assert.doesNotMatch(ok("prefs"), /câu hỏi|Mai Anh/);
  ok("prefs", "clear");
  assert.ok(!existsSync(join(work, "home/.padstudio/so-thich.json")));
  assert.equal(ok("prefs", "show", "--here", "toan").trim(), "voice: Hải Đăng  (thư mục)");

  assert.equal(run("prefs", "set", "size", "to").status, 1);
  assert.equal(run("prefs", "set", "logo", "khong-co.png").status, 1);
  writeFileSync(join(work, "l.png"), "x");
  ok("prefs", "set", "logo", "l.png");
  ok("new", "be/c");
  assert.deepEqual(film("be/c").images, ["logo-rieng.png"]);
  assert.ok(existsSync(join(work, "be/c/logo-rieng.png")));

  spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=d=6", join(work, "toi.wav")]);
  spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=d=1", join(work, "ngan.wav")]);
  ok("voices", "add", "Giọng của tôi", "toi.wav");
  assert.match(ok("voices"), /Giọng của tôi\s+giọng riêng/);
  assert.equal(run("voices", "add", "Ngắn", "ngan.wav").status, 1);
  assert.equal(run("voices", "add", "Trúc Ly", "toi.wav").status, 1);
  ok("voices", "remove", "giọng của tôi");
  assert.doesNotMatch(ok("voices"), /giọng riêng/);

  writeFileSync(join(work, "be/c/film.json"), JSON.stringify({ size: [640, 360], voice: false, lines: [{ id: "a", text: "Nặng gần 400 tấn" }] }));
  assert.match(ok("voice", "be/c"), /NHẮC: câu a/);
  writeFileSync(join(work, "be/c/film.json"), JSON.stringify({ size: [640, 360], voice: false, sources: ["400 tấn: https://example.com"], lines: [{ id: "a", text: "Nặng gần 400 tấn" }] }));
  assert.doesNotMatch(ok("voice", "be/c"), /NHẮC/);
  assert.match(readFileSync(join(work, "be/c/out/nguon.txt"), "utf8"), /example/);

  mkdirSync(join(work, "be/d/clips"), { recursive: true });
  spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=d=2", join(work, "be/d/clips/a.wav")]);
  const ending = (extra) => { writeFileSync(join(work, "be/d/film.json"), JSON.stringify({ size: [640, 360], voice: { engine: "files" }, lines: [{ id: "a", text: "Xin chào" }], ...extra })); return ok("voice", "be/d"); };
  assert.match(ending({ tail: 0.5 }), /KẾT CỤT/);
  assert.doesNotMatch(ending({ tail: 0.5, hardEnd: true }), /KẾT CỤT/);
  assert.doesNotMatch(ending({}), /KẾT CỤT/);
  console.log("ok");
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
