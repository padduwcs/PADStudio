// A song with lyrics whose word times are known: sung() gives film time, word() lets check see a word made of loose letters and whether it shows when it is sung. No downloads.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs"), dir = mkdtempSync(join(tmpdir(), "padstudio-lyrics-")), film = join(dir, "phim");
const run = (...a) => { const r = spawnSync(process.execPath, [hh, ...a], { encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const SR = 24000, wav = (a) => { const b = Buffer.alloc(44 + a.length * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + a.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(a.length * 2, 40); a.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32000), 44 + i * 2)); return b; };
const js = (body) => writeFileSync(join(film, "film.js"), `music('bai.wav',{skip:4});\nconst L=sung();\nfilm(t=>{c.fillStyle='#16305e';c.fillRect(0,0,W,H);dot(200+60*t,1500,60,'#ffffff');\n${body}\n});\n`);
const letters = (when, gap) => `L.forEach((l,k)=>{if(t<l.t-.5||t>(L[k+1]?.t??99)-.1)return;l.words.forEach((w,i)=>{if(t>=${when})word(w,()=>[...w.w].forEach((ch,j)=>txt(ch,250+j*${gap},600+i*260,190,'#ffffff')))})});`;
try {
  mkdirSync(film);
  // 20 seconds, 120 beats a minute
  writeFileSync(join(film, "bai.wav"), wav(Float32Array.from({ length: SR * 20 }, (_, i) => { const u = (i / SR) % 0.5; return 0.5 * Math.sin(2 * Math.PI * 60 * u) * Math.exp(-u * 12) + 0.08 * Math.sin((2 * Math.PI * 330 * i) / SR); })));
  writeFileSync(join(film, "film.json"), JSON.stringify({ title: "x", size: [1080, 1920], voice: false, fps: 30, lines: [{ id: "a", dur: 9 }] }));
  const lines = [{ text: "cắt mất", words: [["cắt", 3.2, 3.6], ["mất", 4.3, 4.8]] }, { text: "Mưa rơi", words: [["Mưa", 5, 5.5], ["rơi", 5.6, 6.4]] }, { text: "đêm nay", words: [["đêm", 8, 8.5], ["nay", 8.7, 9.5]] }, { text: "ngoài phim", words: [["ngoài", 12.8, 13.2], ["phim", 13.4, 14]] }];
  js("");
  let r = run("lyrics", film, "bai.wav", "--shift", "-.2");
  assert.ok(r.code !== 0 && /chưa dò lời/.test(r.out), r.out);
  r = run("shots", film, "1");
  assert.ok(r.code !== 0 && /chưa có lời/.test(r.out), "sung() must say how to get the lyrics: " + r.out);
  writeFileSync(join(film, "loi-bai.json"), JSON.stringify({ lang: "vi", shift: 0, lines }));

  // only whole lines inside the excerpt, in film time
  js(`if(L.map(l=>l.text).join()!=='Mưa rơi,đêm nay'||Math.abs(L[0].t-1)>1e-6||Math.abs(L[1].words[1].t-4.7)>1e-6)throw Error('sai: '+JSON.stringify(L));`);
  r = run("shots", film, "1");
  assert.equal(r.code, 0, r.out);

  js(letters("w.t", 105));
  r = run("check", film);
  assert.ok(r.code === 0 && /4 chữ của lời hát đều hiện đúng lúc/.test(r.out), r.out);
  js(letters("w.t", 40)); // letters of one word may touch
  r = run("check", film);
  assert.ok(!/CHỮ ĐÈ CHỮ/.test(r.out), r.out);
  js(letters("w.t+.4", 105));
  r = run("check", film);
  assert.ok(r.code === 2 && /LỜI KHÔNG HIỆN: lời hát "Mưa" 1\.0/.test(r.out), r.out);
  js(letters("l.t-.45", 105));
  r = run("check", film);
  assert.ok(r.code === 2 && /LỜI HIỆN SỚM/.test(r.out), r.out);
  js(letters("w.t", 420)); // a word that runs out of the frame while it is sung
  r = run("check", film);
  assert.ok(r.code === 2 && /CHỮ RA NGOÀI: lời hát "Mưa" 1\.0/.test(r.out), r.out);

  // words painted on a second canvas: check compares the frame with and without the word
  const off = (col) => js(`const q=window.Q??=document.createElement('canvas'),g=q.getContext('2d');q.width=W;q.height=H;g.fillStyle='${col}';g.font='190px Manrope';L.forEach((l,k)=>{if(t<l.t||t>(L[k+1]?.t??99)-.1)return;l.words.forEach((w,i)=>{if(t>=w.t)word(w,()=>g.fillText(w.w,250,600+i*260))})});c.drawImage(q,0,0);`);
  off("#ffffff");
  r = run("check", film);
  assert.ok(r.code === 0 && /4 chữ của lời hát/.test(r.out), r.out);
  off("#2c4a80");
  r = run("check", film);
  assert.ok(r.code === 2 && /CHỮ KHÓ ĐỌC: lời hát/.test(r.out), r.out);
  off("#4a5a80"); // a little lighter than the ground: visible, still too hard to read
  r = run("check", film);
  assert.ok(r.code === 2 && /CHỮ KHÓ ĐỌC: lời hát/.test(r.out), r.out);
  off("rgba(255,255,255,.02)");
  r = run("check", film, "--from", "3", "--to", "6"); // only the words of that part
  assert.ok(r.code === 2 && /CHỮ KHÔNG THẤY: lời hát "đêm" 4\.0, "nay" 4\.7,/.test(r.out), r.out);

  // one word at a time: the next word takes its place before .22 s, which is not a fault
  js(`const q=window.Q??=document.createElement('canvas'),g=q.getContext('2d');q.width=W;q.height=H;g.fillStyle='#ffffff';g.font='190px Manrope';for(const l of L)for(const w of l.words)if(t>=w.t&&t<w.t+.18)word(w,()=>g.fillText(w.w,250,700));c.drawImage(q,0,0);`);
  r = run("check", film);
  assert.ok(!/lời hát "|LỜI/.test(r.out) && /4 chữ của lời hát/.test(r.out), r.out);

  // a drawing file that reuses an engine name is named; a still can have its own file
  writeFileSync(join(film, "ve.js"), "const press=()=>1;\nfunction nha(){}\nconst BO=(()=>{\nconst dot=2;\nreturn dot})();\n");
  const conf = JSON.parse(readFileSync(join(film, "film.json"), "utf8"));
  writeFileSync(join(film, "film.json"), JSON.stringify({ ...conf, libs: ["ve.js"] }));
  r = run("shots", film, "1", "--out", "mot.jpg");
  assert.ok(r.code === 0 && /TRÙNG TÊN: ve\.js đặt press,/.test(r.out) && existsSync(join(film, "out/mot.jpg")), r.out);
  writeFileSync(join(film, "film.json"), JSON.stringify(conf));

  // the starter works as soon as the lyrics are there
  const start = join(dir, "mau");
  assert.equal(run("new", start, "--lyrics").code, 0);
  for (const f of ["bai.wav", "loi-bai.json"]) copyFileSync(join(film, f), join(start, f));
  writeFileSync(join(start, "film.js"), readFileSync(join(start, "film.js"), "utf8").replace("'bai.mp3'", "'bai.wav',{skip:4}"));
  writeFileSync(join(start, "film.json"), JSON.stringify({ ...JSON.parse(readFileSync(join(start, "film.json"), "utf8")), lines: [{ id: "a", dur: 9 }] }));
  r = run("check", start);
  assert.ok(!/LỜI|lời hát "/.test(r.out) && /4 chữ của lời hát/.test(r.out), r.out);

  r = run("lyrics", film, "bai.wav", "--shift", "-.15");
  assert.equal(r.code, 0, r.out);
  assert.equal(JSON.parse(readFileSync(join(film, "loi-bai.json"), "utf8")).shift, -0.15);
  assert.ok(readFileSync(join(film, "out/nghe-loi.html"), "utf8").includes('value="-0.15"'));
  js(`if(Math.abs(L[0].t-.85)>1e-6)throw Error('chưa dời: '+L[0].t);`);
  r = run("shots", film, "1");
  assert.equal(r.code, 0, r.out);
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log("lyrics ok");
