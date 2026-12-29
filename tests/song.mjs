// Make a drill-like beat whose tempo, sections and drums are known, and check that the listener finds them and the picture can follow. No downloads.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { hearSong, joins, leaps } from "../skills/padstudio/scripts/nghe-nhac.mjs";
import { NOTE_SR, pick } from "../skills/padstudio/scripts/nghe-not.mjs";

const SR = 48000, hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs"), KICKS = [0, 1.5, 2.25, 3.5];
// plan: [bars, 0 chords only | 1 with hats and claps | 2 with bass drum]
function drill(bpm, first, plan) {
  const b = 60 / bpm, bars = plan.reduce((s, p) => s + p[0], 0), a = new Float32Array(Math.floor((first + bars * 4 * b + 1) * SR)), kicks = [], starts = [];
  let seed = 1, bar = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 1073741824 - 1, add = (t, d, f) => { const i0 = Math.round(t * SR); for (let i = 0; i < d * SR && i0 + i < a.length; i++) a[i0 + i] += f(i / SR); }, sin = (f, u) => Math.sin(2 * Math.PI * f * u);
  for (const [n, lv] of plan) {
    starts.push(first + bar * 4 * b);
    for (let k = 0; k < n; k++, bar++) {
      const t = first + bar * 4 * b, r = 220 * 2 ** ([0, -4, 3, -2][bar % 4] / 12);
      for (const m of [1, 1.189, 1.498]) add(t, 4 * b, (u) => 0.05 * sin(r * m, u) * Math.min(1, u * 20) * Math.exp(-u * 0.4));
      for (let e = 0; e < 8; e++) add(t + (e * b) / 2, 0.4, (u) => 0.06 * sin(r * 2 * [1, 1.189, 1.498, 2][(e * 3) % 4], u) * Math.exp(-u * 7));
      if (lv > 0) { for (const x of [0, 0.75, 1.5, 2.5, 3]) add(t + x * b, 0.05, (u) => 0.1 * rnd() * Math.exp(-u * 70)); for (const x of [1, 2.75]) add(t + x * b, 0.15, (u) => 0.25 * rnd() * Math.exp(-u * 25)); }
      if (lv > 1) for (const x of KICKS) { kicks.push(t + x * b); add(t + x * b, 0.45, (u) => 0.5 * Math.sin(2 * Math.PI * (48 * u + 3 * (1 - Math.exp(-u * 30)))) * Math.exp(-u * 5)); }
    }
  }
  return { a, kicks, starts };
}
const near = (l, x) => Math.min(...l.map((v) => Math.abs(v - x)));

for (const [bpm, first, plan] of [[142, 0.3, [[8, 0], [16, 2], [8, 1], [16, 2], [4, 0]]], [140, 1.1, [[4, 0], [8, 1], [8, 2], [8, 0], [8, 2]]]]) {
  const { a, kicks, starts } = drill(bpm, first, plan), s = hearSong(a, SR), b = 60 / bpm;
  assert.ok(Math.abs(s.bpm - bpm) < 0.2 && s.steady, `${bpm}: heard ${s.bpm}`);
  const off = s.beats.map((x) => { const k = (x - first) / b; return Math.abs(k - Math.round(k)) * b; });
  assert.ok(Math.max(...off) < 0.025, `${bpm}: beats drift ${Math.max(...off)}`);
  const one = (((s.beats[0] - first) / b) % 4 + 4) % 4;
  assert.ok(Math.min(one, 4 - one) < 0.1, `${bpm}: first beat of the bar is ${one} beats off`);
  for (const x of starts.slice(1)) assert.ok(near(s.parts.map((p) => p.from), x) < 0.05, `${bpm}: no section starts at ${x}`);
  const heard = s.hits.bass.map((h) => h[0]);
  assert.ok(kicks.every((x) => near(heard, x) < 0.04), `${bpm}: a bass drum is missed`);
  assert.ok(heard.filter((x) => near(kicks, x) > 0.04).length < kicks.length * 0.12, `${bpm}: bass drums out of nothing`);
  const p = s.parts, loud = p.filter((q) => near([q.from], starts[plan.findIndex((v) => v[1] === 2)]) < 0.05)[0];
  assert.ok(loud.power > 0.75 && p[0].power < 0.5, `${bpm}: quiet and strong sections look alike`);
}
assert.throws(() => hearSong(new Float32Array(SR * 10), SR), /không có tiếng/);

// two chosen parts: the jump keeps its place in the bar and lands near both
{
  const { a } = drill(140, 1.1, [[4, 0], [8, 1], [8, 2]]), s = hearSong(a, SR), b = 60 / 140, l = leaps(s, 12, 26);
  assert.ok(l.length === 3 && l.every((q) => { const k = (q.to - q.from) / b / 4; return Math.abs(k - Math.round(k)) < .03 && Math.abs(q.from - 12) < 2.5 && Math.abs(q.to - 26) < 2.5; }), JSON.stringify(l));
}

// a song that comes back: jumping from one pass to the other lands on the same place, to the millisecond
{
  const { a } = drill(142, 0.3, [[4, 0], [8, 2], [4, 1]]), twice = new Float32Array(a.length * 2), gap = Math.round(SR * 0.0137);
  twice.set(a, 0); twice.set(a.subarray(0, a.length - gap), a.length + gap);
  const x = 12.4, best = joins(twice, SR, x).sort((p, q) => q.wave - p.wave)[0];
  assert.ok(Math.abs(best.to - x - (a.length + gap) / SR) < 0.002 && best.wave > 0.95, JSON.stringify(best));
}

// from "which keys sound" to a list of notes: a key that only keeps ringing is not struck again, an overtone is not a note, a chord has one time
{
  const n = 300, dt = 256 / NOTE_SR, x = new Float32Array(Math.ceil((n + 20) * 256)), T = Array.from({ length: n }, (_, i) => i * dt), F = T.map(() => new Float32Array(88)), O = T.map(() => new Float32Array(88));
  const sure = (i, key, p, len) => { O[i][key - 21] = p; for (let k = i; k < i + len; k++) F[k][key - 21] = 0.8; };
  const string = (i, key, v) => { const f = 440 * 2 ** ((key - 69) / 12), a = i * 256; for (let k = 0; a + k < x.length; k++) { const u = k / NOTE_SR; x[a + k] += v * (Math.sin(2 * Math.PI * f * u) + 0.1 * Math.sin(4 * Math.PI * f * u)) * Math.exp(-u * 1.5) * Math.min(1, u * 300); } };
  string(20, 60, 0.3); sure(20, 60, 0.9, 120); // one long note
  O[70][60 - 21] = 0.8; // heard again although nobody struck it
  sure(20, 72, 0.6, 30); // its overtone
  string(150, 60, 0.3); sure(150, 60, 0.9, 60); // struck again for real
  string(151, 67, 0.3); sure(151, 67, 0.9, 60); // a chord, one step apart
  const got = pick({ T, F, O }, x).map((q) => [Math.round(q.t / dt), q.k]);
  assert.deepEqual(got.map((q) => q[1]), [60, 60, 67], JSON.stringify(got));
  assert.ok(got[0][0] === 20 && got[1][0] === got[2][0] && Math.abs(got[1][0] - 150) < 2, JSON.stringify(got));
}

// the same song inside a film, starting partway: the picture sees the same drums, and the sound keeps left, right and its dynamics
const dir = mkdtempSync(join(tmpdir(), "padstudio-song-"));
try {
  const { a, kicks } = drill(142, 0.3, [[8, 0], [8, 2]]), bar = 240 / 142, skip = 0.3 + 4 * bar, n = a.length, w = Buffer.alloc(44 + n * 4);
  w.write("RIFF", 0); w.writeUInt32LE(36 + n * 4, 4); w.write("WAVEfmt ", 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(2, 22); w.writeUInt32LE(SR, 24); w.writeUInt32LE(SR * 4, 28); w.writeUInt16LE(4, 32); w.writeUInt16LE(16, 34); w.write("data", 36); w.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { w.writeInt16LE(Math.round(a[i] * 24000), 44 + i * 4); w.writeInt16LE(Math.round(a[i] * 6000), 46 + i * 4); }
  writeFileSync(join(dir, "bai.wav"), w);
  writeFileSync(join(dir, "film.json"), JSON.stringify({ size: [320, 180], fps: 10, voice: false, lines: [{ id: "em", dur: 4 * bar }, { id: "manh", dur: 4 * bar }] }));
  const k = kicks.map((x) => x - skip).filter((x) => x > 0.2), seen = `
    const K=${JSON.stringify(k)};
    if(Math.abs(beatAt(16)-at('manh'))>.03)throw Error('beat 16 is not the drop: '+beatAt(16)+' '+at('manh'));
    if(hits('bass').some(([x])=>K.every(y=>Math.abs(x-y)>.04)))throw Error('drum in the wrong place');
    if(part(1).power>part(at('manh')+1).power-.3||part(1).id===part(at('manh')+1).id)throw Error('sections: '+JSON.stringify(parts()));
    if(!(level('bass',at('manh')+.1)>.5&&level('bass',2)<.35&&level('all',99)===0))throw Error('levels '+level('bass',at('manh')+.1)+' '+level('bass',2));
    const N=notes();if(N.length!==2||Math.abs(N[0].t-1)>.01||notes(0,D,{low:60}).length!==1)throw Error('notes '+JSON.stringify(N));
    if(!(hit('bass',9,K[0]+.02)>.4&&hit('bass',9,1)<.01))throw Error('hit');
    const big=x=>Math.max(...scope(200,{s:x}).map(Math.abs)),w=scope(200,{s:K[0]+.1});if(!(big(K[0]+.1)>2*big(2)&&big(99)===0&&w.length===200&&w[0]>=0&&w[0]<.15&&w[4]>w[0]&&Math.abs(Math.max(...scope(200,{s:2,fit:1}).map(Math.abs))-1)<1e-6&&scope(9,{s:2,soft:2}).length===9))throw Error('waveform '+[big(K[0]+.1),big(2),w[0],w[4]]);`;
  writeFileSync(join(dir, "film.js"), `music('bai.wav',{skip:${skip}});${seen}
    film(t=>{let m=0;for(let i=0;i<24;i++)m=Math.max(m,spec(i));if(!(m>=0&&m<=1))throw Error('spec '+m);c.fillStyle='#123';c.fillRect(0,0,W,H);dot(60+t*10,90,20+20*hit('bass')+10*pulse(),'#ff8800')});`);
  const go = (...x) => { const r = spawnSync(process.execPath, [hh, ...x], { encoding: "utf8" }); assert.equal(r.status, 0, x[0] + ": " + r.stdout + r.stderr); return r.stdout; };
  // the notes were heard before, so the film uses what is remembered
  const f = statSync(join(dir, "bai.wav")); mkdirSync(join(dir, "out"), { recursive: true });
  writeFileSync(join(dir, "out/not-bai.wav.json"), JSON.stringify({ key: f.size + "-" + Math.round(f.mtimeMs) + "-1", notes: [[0.1, 50, 1, 1], [skip + 1, 50, 1, 1], [skip + 2, 70, 1, 1]] }));
  const said = go("song", dir, "bai.wav", "--from", "7");
  assert.match(said, /142 phách/); assert.match(said, /skip:7\.0/);
  go("render", dir, "x.mp4");
  const rms = (from, ch) => { const r = spawnSync("ffmpeg", ["-v", "error", "-ss", String(from), "-t", "3", "-i", join(dir, "out/x.mp4"), "-af", `pan=mono|c0=c${ch}`, "-ar", "48000", "-f", "f32le", "-"], { maxBuffer: 1 << 28 }).stdout, x = new Float32Array(r.buffer.slice(r.byteOffset, r.byteOffset + (r.length & ~3))); return Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length); };
  const [quiet, loud, right] = [rms(2, 0), rms(4 * bar + 1, 0), rms(4 * bar + 1, 1)];
  assert.ok(loud / right > 3, `left and right are mixed together: ${loud / right}`);
  const real = (from) => { let s = 0, m = 0; for (let i = Math.round((from + skip) * SR); i < (from + skip + 3) * SR; i++, m++) s += a[i] * a[i]; return Math.sqrt(s / m); };
  assert.ok(Math.abs(20 * Math.log10(loud / quiet / (real(4 * bar + 1) / real(2)))) < 1.5, "quiet and loud were pressed together");
  // joined in the middle of a bar, the count goes on
  writeFileSync(join(dir, "film.js"), `const B=60/142,X=10*B;music('bai.wav',{skip:.3,to:X+.05});music('bai.wav',{skip:.3+42*B-.05,from:X-.05});for(const n of [4,9,10,11,16,20])if(Math.abs(beatAt(n)-n*B)>.04)throw Error('beat '+n+' at '+beatAt(n)+' not '+n*B);film(t=>{c.fillRect(0,0,W,H)});`);
  go("shots", dir, "1");
  // does the picture answer the music: a disc that jumps on every bass drum, measured on those drums and on times where nothing happens
  writeFileSync(join(dir, "film.json"), JSON.stringify({ size: [320, 180], fps: 30, voice: false, lines: [{ id: "em", dur: 4 * bar }, { id: "manh", dur: 4 * bar }] }));
  writeFileSync(join(dir, "film.js"), `music('bai.wav',{skip:${skip}});const K=${JSON.stringify(k)};follow('drums',K);follow('nothing',K.map(x=>x+.17));
    film(t=>{const u=Math.min(...K.map(x=>t>=x?t-x:9));c.fillStyle='#123';c.fillRect(0,0,W,H);c.fillStyle='#fa3';c.beginPath();c.arc(60+t*12,90,20+30*Math.exp(-u*9),0,7);c.fill()});`);
  const heardIt = spawnSync(process.execPath, [hh, "motion", dir], { encoding: "utf8" }).stdout;
  assert.match(heardIt, /drums +\d+% rõ/, heardIt); assert.match(heardIt, /SẠCH/, heardIt); assert.match(heardIt, /nothing +-?\d+% (KHÔNG THEO|YẾU)/, heardIt);
  // a leap on a declared sound is meant, a leap between two sounds is still a fault
  const leap = (at) => {
    writeFileSync(join(dir, "film.js"), `music('bai.wav',{skip:${skip}});follow('hit',[4]);film(t=>{c.fillStyle='#123';c.fillRect(0,0,W,H);c.fillStyle='#fa3';c.fillRect(t<${at}?30:220,60,50,50)});`);
    return spawnSync(process.execPath, [hh, "motion", dir], { encoding: "utf8" }).stdout;
  };
  const meant = leap(4), stray = leap(5);
  assert.ok(/bỏ qua 1 chỗ/.test(meant) && !/ĐỔI VỌT:/.test(meant), meant); assert.match(stray, /ĐỔI VỌT: giây 5/, stray);
} finally { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
console.log("song: tempo, sections, drums, notes, picture and sound agree; a picture that ignores the music is noticed");
