// Plant one motion fault at a time and make sure `motion` finds it at the right second, and stays quiet on smooth films.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs");
const work = mkdtempSync(join(tmpdir(), "padstudio-motion-"));
const lines = [{ id: "a", text: "mot hai ba", dur: 2 }, { id: "b", text: "bon nam", dur: 1 }];
const ground = "c.fillStyle='#123';c.fillRect(0,0,W,H);for(let i=0;i<40;i++){c.fillStyle=i%2?'#9ab':'#345';c.fillRect((i*173)%W,(i*311)%H,120,120)}dust(40,'#ffffff',.5);";

const held = "window.be??=paint.every(8,s=>paint.layer(x=>{x.fillStyle='#f80';x.beginPath();x.arc(540+330*Math.sin(s*5),600,150,0,7);x.fill()}));";
const cases = {
  "smooth move": [ground + "dot(lp(200,900,seg(.5,2.5)),900,140,'#ff8800')", null],
  "fast camera": ["c.translate(-900*seg(1,1.6),0);c.fillStyle='#123';c.fillRect(0,0,3*W,H);for(let i=0;i<60;i++){c.fillStyle=i%2?'#9ab':'#345';c.fillRect((i*173)%(2*W),(i*311)%H,160,160)}", null],
  "words change at once": [ground + "txt(t<2?'mot hai ba bon':'nam sau bay',W/2,900,120)", null],
  "caption on a plate changes": [ground + "const s=t<2?'mot hai ba bon':'nam';c.fillStyle='#201';c.fillRect(W/2-width(s,60)/2-40,850,width(s,60)+80,100);txt(s,W/2,900,60)", null],
  "fades out": [ground + "c.globalAlpha=1-seg(1.7,2.1);dot(540,900,200,'#ff8800')", null],
  "object jumps": [ground + "dot(t<2?200:850,t<2?500:1300,160,'#ff8800')", "ĐỔI VỌT: giây 2.00"],
  "hand-drawn, eight drawings a second": [held + ground + "c.drawImage(be(),0,0)", null, true],
  "hand-drawn, object vanishes": [held + ground + "c.drawImage(be(),0,0);if(t<2)dot(800,1500,160,'#ff8800')", "ĐỔI VỌT: giây 2.00", true],
  "object vanishes": [ground + "if(t<2)dot(540,900,200,'#ff8800')", "ĐỔI VỌT: giây 2.00"],
  "object flickers": [ground + "if(t<1||t>2||Math.round(t*30)%2)dot(540,900,300,'#ff8800')", "NHÁY: giây 1."],
  "one stray frame": [ground + "if(Math.round(t*30)===45){c.fillStyle='#fff';c.fillRect(0,300,W,1200)}", "LẠC MỘT KHUNG: giây 1.50"],
  "strobe light": ["c.fillStyle=Math.floor(Math.round(t*30)/4)%2?'#fff':'#111';c.fillRect(0,0,W,H)", "CHỚP SÁNG: từ giây 0"],
  "slow change of light": ["c.fillStyle=Math.floor(Math.round(t*30)/12)%2?'#fff':'#111';c.fillRect(0,0,W,H)", null],
  "whole frame flashes white": [ground + "if(Math.round(t*30)===45){c.fillStyle='#fff';c.fillRect(0,0,W,H)}", "LẠC MỘT KHUNG: giây 1.50"],
};

let failed = 0;
const one = ([name, [inside, expected, paint]]) => new Promise((done) => {
  const dir = join(work, name.replaceAll(" ", "-"));
  mkdirSync(dir);
  writeFileSync(join(dir, "film.json"), JSON.stringify({ size: [1080, 1920], voice: false, tail: 0.4, lines, ...(paint && { libs: ["paint"] }) }));
  writeFileSync(join(dir, "film.js"), `film(t=>{${inside}});`);
  const p = spawn(process.execPath, [hh, "motion", dir, "--tabs", "2"], { timeout: 90000 });
  let out = "";
  p.stdout.on("data", (d) => (out += d));
  p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => {
    const good = expected ? code === 2 && out.includes(expected) && (expected.startsWith("CHỚP") || existsSync(join(dir, "out/dong.jpg"))) : code === 0 && out.includes("SẠCH");
    console.log(good ? "ok  " : "FAIL", name);
    if (!good) { failed++; console.log(out); }
    done();
  });
});
try {
  const todo = Object.entries(cases);
  await Promise.all([1, 2].map(async () => { while (todo.length) await one(todo.shift()); }));
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
if (failed) { console.error(failed + " failed"); process.exit(1); }
