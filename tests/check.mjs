// Plant one fault at a time and make sure `check` names it, and stays quiet on a clean film.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs");
const work = mkdtempSync(join(tmpdir(), "padstudio-check-"));
const lines = [{ id: "a", text: "mot hai ba", dur: 1.2 }, { id: "b", text: "bon nam", dur: 0.8 }];
const scene = "cam([[0,0,3,9,.7],['end',.6,3,8,.7]]);backdrop('dusk');dust(40,'#ffffff',.5);";
const ball = "ball(0,1.2,1.2,COL.coral,{shadow:1});";

const cases = {
  "clean film": ["", scene + ball + "txt('xin chào',W/2,H*.25,90)", null],
  "balls side by side in depth": ["", scene + "ball(0,1,1,COL.coral);ball(.5,1,1,COL.mint,{z:-3})", null],
  "balls inside each other": ["", scene + "ball(-.4,1.2,1.2,COL.coral);ball(.4,1.2,1.2,COL.mint)", "VẬT LỒNG NHAU"],
  "block never in frame": ["", scene + ball + "box(30,31,1,{mat:'wood'})", "VẬT NGOÀI KHUNG"],
  "text under app buttons": ["", scene + ball + "txt('thấp quá',W/2,H*.93,70)", "CHỮ Ở VÙNG NÚT"],
  "arrow through text": ["", scene + ball + "arrow([W*.2,H*.25],[W*.8,H*.25],COL.ice,8);txt('lực nâng',W/2,H*.25,90)", "MŨI TÊN XUYÊN CHỮ"],
  "text over text": ["", scene + ball + "txt('một',W/2,H*.25,90);txt('hai',W/2+20,H*.25,90)", "CHỮ ĐÈ CHỮ"],
  "unknown sound": ["snd('boom','a');", scene + ball, "TIẾNG SAI TÊN"],
  "random while drawing": ["", scene + "ball(Math.random(),1,1,COL.coral)", "LỖI"],
  "short video without captions": ["", scene + ball, "THIẾU PHỤ ĐỀ TRÊN HÌNH", { for: "tiktok", voice: { engine: "files" }, lead: 0.5 }],
  "short video that starts late": ["", scene + ball + "caption()", "VÀO CHẬM", { for: "tiktok", lead: 2.5 }],
  "short video done right": ["", scene + ball + "caption()", null, { for: "tiktok", voice: { engine: "files" }, lead: 0.5 }],
  "one shape on a flat ground": ["", "c.fillStyle='#123';c.fillRect(0,0,W,H);dot(300+t*90,900,120,'#ff8800')", null],
  "nothing drawn": ["", "c.fillStyle=mix('#112233','#334455',t/2);c.fillRect(0,0,W,H)", "KHUNG TRỐNG"],
  "Thai text wraps": ["", scene + ball + "wrap('นี่คือข้อความภาษาไทยที่ยาวมากและไม่มีช่องว่างระหว่างคำเลยสักนิด',W/2,H*.25,60,'#ffffff',W*.8)", null],
};

let failed = 0;
try {
  for (const [name, [outside, inside, expected, extra]] of Object.entries(cases)) {
    const dir = join(work, name.replaceAll(" ", "-"));
    mkdirSync(dir);
    writeFileSync(join(dir, "film.json"), JSON.stringify({ size: [1080, 1920], voice: false, tail: 0.4, lines, ...extra }));
    writeFileSync(join(dir, "film.js"), `${outside}film(t=>{${inside}});`);
    if (extra?.voice) {
      mkdirSync(join(dir, "clips"));
      for (const l of lines) spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=d=" + l.dur, join(dir, "clips", l.id + ".wav")]);
    }
    const r = spawnSync(process.execPath, [hh, "check", dir], { encoding: "utf8", timeout: 60000 });
    const out = r.stdout + r.stderr;
    const good = expected ? out.includes(expected + ":") : r.status === 0 && out.includes("SẠCH");
    console.log(good ? "ok  " : "FAIL", name);
    if (!good) { failed++; console.log(out); }
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
if (failed) { console.error(failed + " failed"); process.exit(1); }
