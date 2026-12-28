// Nghe ra từng nốt của một bài nhạc bằng mô hình Basic Pitch của Spotify (Apache-2.0). Tải 2 MB trong lần dùng đầu, chạy ngay trên máy, không gửi nhạc đi đâu.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { fetchBytes } from './do-ngoai.mjs';

export const NOTE_SR = 22050;
const CDN = 'https://cdn.jsdelivr.net/npm/', DIR = 'nghe-not-1.0.1', FILES = [
  ['tf.js', '@tensorflow/tfjs@3.21.0/dist/tf.es2017.min.js', '4b1f9f6b2f9c7b6b284cf937e03a9d2d776133c5e1f2a326a7f0c313674cd229'],
  ['model.json', '@spotify/basic-pitch@1.0.1/model/model.json', '1ed1aaee3409ec1dc098c8b01f430c0911f6fe9412e7af8086750f9e8f302f68'],
  ['model.bin', '@spotify/basic-pitch@1.0.1/model/group1-shard1of1.bin', 'b142a95737a52e1e412d5f92e73d8bb80dfe8d04941acc0702f11f4524fb377c'],
];
// mô hình nghe từng khung 2 giây, 172 bước; bỏ 15 bước ở mỗi mép vì nghe chưa đủ hai phía
const WIN = 43844, STEP = 256, EDGE = 15, HOP = WIN - 2 * EDGE * STEP, KEYS = 88, LOW = 21;

async function ensureModel(home) {
  const dir = path.join(home, DIR);
  for (const [name, url, sha] of FILES) {
    const to = path.join(dir, name);
    if (fs.existsSync(to)) continue;
    if (name === 'tf.js') console.log('tải bộ nghe nốt nhạc, 2 MB, chỉ lần đầu');
    const b = await fetchBytes(CDN + url);
    if (crypto.createHash('sha256').update(b).digest('hex') !== sha) throw Error(`bộ nghe nốt (${name}) tải về không đúng bản đã kiểm, đã bỏ`);
    fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(to + '.tam', b); fs.renameSync(to + '.tam', to);
  }
  return dir;
}

if (!isMainThread && workerData?.nghe) {
  const { dir, x, from, to } = workerData.nghe; console.warn = console.info = console.log = () => {};
  const tf = createRequire(import.meta.url)(path.join(dir, 'tf.js')), j = JSON.parse(fs.readFileSync(path.join(dir, 'model.json'), 'utf8')), w = fs.readFileSync(path.join(dir, 'model.bin'));
  await tf.setBackend('cpu');
  const m = await tf.loadGraphModel(tf.io.fromMemory({ modelTopology: j.modelTopology, weightSpecs: j.weightsManifest[0].weights, weightData: w.buffer.slice(w.byteOffset, w.byteOffset + w.length), format: j.format }));
  for (let k = from; k < to; k++) {
    const b = new Float32Array(WIN), s = k * HOP - EDGE * STEP; for (let i = 0; i < WIN; i++) b[i] = x[s + i] || 0;
    const t = tf.tensor3d(b, [1, WIN, 1]), r = m.execute(t, ['Identity_1', 'Identity_2']);
    parentPort.postMessage([k, r[0].dataSync(), r[1].dataSync()]); t.dispose(); r.forEach((q) => q.dispose());
  }
}

// x: mẫu âm một kênh ở NOTE_SR. Trả [giây, vang, bật] cho từng bước, vang và bật là độ chắc của 88 phím
export async function listenKeys(x, home) {
  const dir = await ensureModel(home), all = Math.ceil(x.length / HOP), n = Math.max(1, Math.min(4, os.cpus().length >> 1, Math.ceil(all / 4))), out = [], shared = new Float32Array(new SharedArrayBuffer(x.length * 4)); shared.set(x);
  await Promise.all(Array.from({ length: n }, (_, i) => new Promise((ok, no) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: { nghe: { dir, x: shared, from: Math.floor(all * i / n), to: Math.floor(all * (i + 1) / n) } } });
    w.on('message', ([k, f, o]) => { out[k] = [f, o]; }); w.on('error', no); w.on('exit', (c) => (c ? no(Error('bộ nghe nốt dừng giữa chừng')) : ok()));
  })));
  const T = [], F = [], O = [];
  out.forEach(([f, o], k) => { for (let j = EDGE; j < 172 - EDGE; j++) { const t = (k * HOP + (j - EDGE) * STEP) / NOTE_SR; if (T.length && t <= T.at(-1) + .004) continue; T.push(t); F.push(f.subarray(j * KEYS, (j + 1) * KEYS)); O.push(o.subarray(j * KEYS, (j + 1) * KEYS)); } });
  return { T, F, O };
}

// độ to của riêng một cao độ quanh giây t: tiếng gốc và hai hoạ âm đầu
function tone(x, key, t, len, top = 3) {
  const f0 = 440 * 2 ** ((key - 69) / 12), a = Math.max(0, Math.round(t * NOTE_SR)), n = Math.min(x.length - a, Math.round(len * NOTE_SR)); if (n < 64) return 0;
  let sum = 0;
  for (let h = 1; h <= top && f0 * h < NOTE_SR * .45; h++) { const w = 2 * Math.PI * f0 * h / NOTE_SR, c = 2 * Math.cos(w); let p = 0, q = 0; for (let i = 0; i < n; i++) { const v = x[a + i] * (.5 - .5 * Math.cos(2 * Math.PI * i / n)) + c * p - q; q = p; p = v; } sum += Math.max(0, p * p + q * q - c * p * q); }
  return Math.sqrt(sum) * 4 / n;
}

// bat: độ chắc để nhận một nốt mới; vang: còn trên mức này là còn ngân; lai, len: gõ lại một phím đang ngân thì phải chắc hơn, và tiếng phải to lên chừng này lần
export function pick({ T, F, O }, x, { bat = .5, vang = .3, len = 1.35, lai = .75 } = {}) {
  const n = T.length, o = [];
  for (let k = 0; k < KEYS; k++) {
    let last = null;
    for (let i = 1; i < n - 1; i++) {
      if (O[i][k] <= bat || O[i][k] < O[i - 1][k] || O[i][k] <= O[i + 1][k]) continue;
      let e = i + 1, off = 0; for (let j = i + 1; j < n && off < 11; j++) { if (F[j][k] < vang) off++; else { off = 0; e = j; } }
      if (e - i <= 5) continue;
      const w = k < 27 ? .11 : .07, v = tone(x, k + LOW, T[i] + .01, w);
      if (last && T[i] < last.end + .05 && (O[i][k] < lai || tone(x, k + LOW, T[i] + .01, w, 1) < len * tone(x, k + LOW, T[i] - w - .012, w, 1))) continue;
      if (last) last.end = Math.min(last.end, T[i]);
      o.push(last = { t: T[i], k: k + LOW, p: O[i][k], v, end: T[e] });
    }
  }
  // hoạ âm: bật cùng lúc với một nốt trầm hơn mà nhỏ hơn hẳn thì là tiếng của chính nốt đó
  const loud = o.filter((q) => !o.some((b) => [12, 19, 24, 28, 31].includes(q.k - b.k) && Math.abs(b.t - q.t) < .04 && q.p < b.p && q.v < b.v * .35)), top = loud.map((q) => q.v).sort((a, b) => a - b)[Math.floor(loud.length * .95)] || 1;
  const all = loud.map((q) => ({ t: q.t, k: q.k, v: Math.min(1, q.v / top), d: q.end - q.t, p: q.p })).sort((a, b) => a.t - b.t);
  // các nốt bấm cùng lúc nhận chung một giờ, để hình gom chúng thành một chùm
  for (let i = 0, j; i < all.length; i = j) { for (j = i + 1; j < all.length && all[j].t - all[i].t < .03;) j++; const t = all[(i + j - 1) >> 1].t; for (let q = i; q < j; q++) all[q].t = t; }
  return all.sort((a, b) => a.t - b.t || a.k - b.k);
}

// [[giây, phím, mạnh, ngân], ...]
export const hearNotes = async (x, home) => pick(await listenKeys(x, home), x).map((q) => [+q.t.toFixed(3), q.k, +q.v.toFixed(2), +q.d.toFixed(2)]);
