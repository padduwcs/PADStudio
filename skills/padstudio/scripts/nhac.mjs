// Nhạc nền tự soạn, chơi bằng nhạc cụ thu thật của VSCO 2 Community Edition (CC0). Chỉ tải nhạc cụ được dùng.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { settle } from './do-ngoai.mjs';

export const SR = 48000;
const COMMIT = '440300901dfe9275fd84e0b7763af1f8443ae62e';
const BASE = 'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/' + COMMIT + '/';

// up: số nửa cung phải cộng vào tên tệp để ra cao độ thật (đã đo bằng máy); cut: số giây giữ lại; slow: tiếng vào chậm
const INSTRUMENTS = {
  piano: { dir: 'Keys/Upright Nr1/UR1_', notes: 'C1 G1 C2 G2 C3 G3 C4 G4 C5 G5 C6', tail: '_mf_RR2', up: 0, cut: 7, release: .35, pan: -.1, level: 1 },
  harp: { dir: 'Strings/Harp/KSHarp_', notes: 'D2 A2 E3 B3 F4 C5 G5 D6', tail: '_mf', up: 0, cut: 6, release: .8, pan: .25, level: .9 },
  marimba: { dir: 'Percussion/Marimba/Marimba_hit_Outrigger_', notes: 'F1 C2 G2 F3 C4 G4 F5 C6', tail: '_loud_01', up: 12, cut: 3, release: .5, pan: -.25, level: .8 },
  glock: { dir: 'Percussion/Glock/glock_medium_', notes: 'G4 C5 G5 C6 G6', tail: '', up: 12, cut: 4, release: 1, pan: .3, level: .35 },
  violins: { dir: 'Strings/Violin Section/susVib/VlnEns_susVib_', notes: 'G2 D3 A3 E4 B4', tail: '_v1', up: 12, cut: 9, release: .7, pan: -.35, level: .55, slow: .25 },
  cellos: { dir: 'Strings/Cello Section/susvib/susvib_', notes: 'C1 G1 D2 A2 E3 B3', tail: '_v1_1', up: 12, cut: 8, release: .7, pan: .35, level: .75, slow: .12 },
  pizz: { dir: 'Strings/Violin Section/Pizz/VlnEns_Pizz_', notes: 'G2 D3 A3 E4 B4', tail: '_v2_rr1', up: 12, cut: 2, release: .2, pan: -.3, level: .75 },
  bass: { dir: 'Strings/Cello Section/pizzT/pizzT_', notes: 'C1 G1 D2 A2 E3', tail: '_v1_RR1', up: 12, cut: 3, release: .3, pan: .15, level: .95 },
  flute: { dir: 'Woodwinds/Flute/susNV/LDFlute_susNV_', notes: 'A3 E4 A4 E5', tail: '_v1_1', up: 12, cut: 7, release: .25, pan: .1, level: .5, slow: .05 },
  horn: { dir: 'Brass/F Horn/sus/MOHorn_sus_', notes: 'D2 A2 C3 D4', tail: '_v1_1', up: 12, cut: 7, release: .4, pan: -.15, level: .5, slow: .06 },
};
export const INSTRUMENT_NAMES = Object.keys(INSTRUMENTS);

const NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export const midi = (s) => {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
  if (!m) throw Error(`nốt "${s}" sai, viết như C4, F#3, Bb5`);
  return NAMES[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1);
};

const bank = {};
export async function loadInstruments(names, home, decode) {
  for (const name of new Set(names)) {
    const q = INSTRUMENTS[name];
    if (!q) throw Error(`Không có nhạc cụ "${name}". Có: ${INSTRUMENT_NAMES.join(', ')}`);
    if (bank[name]) continue;
    const dir = path.join(home, 'nhac-cu', name), list = q.notes.split(' ');
    fs.mkdirSync(dir, { recursive: true });
    const todo = list.filter((n) => !fs.existsSync(path.join(dir, n + '.flac')));
    if (todo.length) console.log(`tải nhạc cụ ${name} (chỉ một lần)...`);
    await Promise.all(todo.map(async (n) => {
      const url = BASE + (q.dir + n + q.tail + '.wav').split('/').map(encodeURIComponent).join('/');
      const r = await fetch(url).catch((e) => { throw Error(`không tải được nhạc cụ ${name}: ${e.cause?.code || e.message}`); });
      if (!r.ok) throw Error(`không tải được nhạc cụ ${name}: mã ${r.status}`);
      const raw = path.join(dir, `${n}.${process.pid}.tai.wav`), tmp = path.join(dir, `${n}.${process.pid}.tai.flac`);
      fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
      const f = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-ac', '1', '-ar', SR, '-t', q.cut + 1.5, tmp].map(String), { encoding: 'utf8', windowsHide: true });
      fs.rmSync(raw);
      if (f.status) throw Error('ffmpeg không đổi được tiếng nhạc cụ: ' + (f.error?.message || f.stderr));
      settle(tmp, path.join(dir, n + '.flac'));
    }));
    bank[name] = list.map((n) => {
      const a = decode(path.join(dir, n + '.flac'));
      let peak = 0;
      for (const v of a) peak = Math.max(peak, Math.abs(v));
      let on = 0;
      while (on < a.length && Math.abs(a[on]) < peak * (q.slow ? .03 : .06)) on++;
      const s = a.subarray(Math.max(0, on - 96), Math.min(a.length, on + q.cut * SR)).slice();
      let e = 0;
      const m = Math.min(s.length, SR * (q.slow ? 3 : .6));
      for (let i = 0; i < m; i++) e += s[i] * s[i];
      const k = .1 / Math.sqrt(e / m);
      for (let i = 0; i < s.length; i++) s[i] *= k * Math.min(1, i / 48) * Math.min(1, (s.length - i) / 4800);
      return { key: midi(n) + q.up, s };
    });
  }
}

// chơi một nốt vào kênh trái phải; at, dur tính bằng giây
export function strike(L, R, name, key, at, dur, vel, extraPan = 0) {
  const q = INSTRUMENTS[name], b = bank[name].reduce((p, c) => (Math.abs(c.key - key) < Math.abs(p.key - key) ? c : p));
  const step = 2 ** ((key - b.key) / 12), i0 = Math.round((at - (q.slow || 0)) * SR), rel = q.release * SR, hold = (dur + (q.slow || 0)) * SR;
  const n = Math.min((b.s.length - 2) / step, hold + rel), p = Math.max(-1, Math.min(1, q.pan + extraPan)), g = vel * q.level, gl = g * Math.min(1, 1 - p), gr = g * Math.min(1, 1 + p);
  for (let i = Math.max(0, -i0); i < n && i0 + i < L.length; i++) {
    const x = i * step, j = x | 0, u = x - j, off = i - hold, v = (b.s[j] * (1 - u) + b.s[j + 1] * u) * (off > 0 ? (1 - off / rel) ** 2 : 1);
    L[i0 + i] += v * gl;
    R[i0 + i] += v * gr;
  }
}

// tiếng vang căn phòng
export function reverb(L, R, { size = .8, wet = .2 } = {}) {
  const run = (x, shift) => {
    const n = x.length, y = new Float32Array(n);
    for (const d0 of [1557, 1617, 1491, 1422, 1277, 1356]) {
      const d = Math.round((d0 + shift) * 1.35), b = new Float32Array(d);
      let k = 0, low = 0;
      for (let i = 0; i < n; i++) { const o = b[k]; low = o * .62 + low * .38; b[k] = x[i] + low * size; y[i] += o / 6; k = k + 1 === d ? 0 : k + 1; }
    }
    for (const d0 of [225, 556, 441]) {
      const d = d0 + shift, b = new Float32Array(d);
      let k = 0;
      for (let i = 0; i < n; i++) { const o = b[k], v = y[i] + o * .5; b[k] = v; y[i] = o - v * .5; k = k + 1 === d ? 0 : k + 1; }
    }
    return y;
  };
  const a = run(L, 0), b = run(R, 23);
  for (let i = 0; i < L.length; i++) { L[i] += a[i] * wet; R[i] += b[i] * wet; }
}

// ---- soạn nhạc
const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10], LYDIAN = [0, 2, 4, 6, 7, 9, 11], DORIAN = [0, 2, 3, 5, 7, 9, 10];
// chords: bậc của hợp âm theo từng ô nhịp (0 là chủ âm); lead: nhạc cụ hát giai điệu
const MOODS = {
  'em': { about: 'êm, ấm, gần gũi', bpm: 74, key: 'F3', scale: MAJOR, chords: [[0, 4, 5, 3], [0, 2, 3, 4]], lead: 'piano', parts: ['pianoArp', 'cello', 'violinPad'] },
  'vui': { about: 'vui, nhanh, tinh nghịch', bpm: 112, key: 'G3', scale: MAJOR, chords: [[0, 3, 0, 4], [5, 3, 1, 4]], lead: 'glock', parts: ['marimba', 'pizzOff', 'bass'] },
  'to-mo': { about: 'tò mò, khám phá', bpm: 98, key: 'D3', scale: LYDIAN, chords: [[0, 1, 0, 1], [5, 1, 4, 0]], lead: 'flute', parts: ['pizzArp', 'bass', 'harpDrops'] },
  'mo-mang': { about: 'mơ màng, bay bổng, bầu trời', bpm: 66, key: 'D3', scale: MAJOR, chords: [[0, 3, 5, 3], [1, 3, 0, 4]], lead: 'glock', parts: ['harpArp', 'violinPad', 'cello'] },
  'bi-an': { about: 'bí ẩn, đêm, vũ trụ', bpm: 64, key: 'A2', scale: DORIAN, chords: [[0, 3, 0, 6], [0, 5, 3, 0]], lead: 'flute', parts: ['harpArp', 'cello', 'violinPad'] },
  'hung': { about: 'hùng tráng, lịch sử, cao trào', bpm: 86, key: 'D3', scale: MINOR, chords: [[0, 5, 2, 6], [3, 0, 5, 6]], lead: 'horn', parts: ['celloPulse', 'violinPad', 'bass'] },
  'buon': { about: 'buồn, lắng', bpm: 60, key: 'C3', scale: MINOR, chords: [[0, 5, 3, 4], [0, 2, 5, 6]], lead: 'violins', parts: ['pianoSlow', 'cello'] },
  'tap-trung': { about: 'đều, gọn, công nghệ, thuật toán', bpm: 104, key: 'E3', scale: DORIAN, chords: [[0, 0, 3, 3], [5, 6, 0, 0]], lead: 'piano', parts: ['marimba', 'bass', 'violinPad'] },
};
export const MOOD_LIST = Object.entries(MOODS).map(([k, m]) => ({ name: k, about: m.about, bpm: m.bpm }));
const PART_INSTRUMENT = { pianoArp: 'piano', pianoSlow: 'piano', cello: 'cellos', celloPulse: 'cellos', violinPad: 'violins', marimba: 'marimba', pizzOff: 'pizz', pizzArp: 'pizz', bass: 'bass', harpArp: 'harp', harpDrops: 'harp' };
export const moodInstruments = (mood) => {
  const m = MOODS[mood];
  if (!m) throw Error(`Không có nhạc "${mood}". Có: ${Object.keys(MOODS).join(', ')}, hoặc tên một tệp nhạc`);
  return [m.lead, ...m.parts.map((p) => PART_INSTRUMENT[p])];
};

// lưới nhịp: nhạc tự co giãn một chút để kết đúng lúc phim hết, nên phách thật phải tính ở đây. Hàm này cũng chạy trong trình duyệt để hình bám nhạc, đừng dùng biến ngoài.
// ring: số giây ngân sau nhịp cuối, mặc định tới 3
// hợp âm kết rơi ngay sau tiếng nói cuối cùng, không bao giờ kết trước khi nói xong
export const musicGrid = ({ from, to, speech = [], bpm, ring: want }) => {
  const said = Math.max(0, ...speech.map((q) => q[1]).filter((x) => x < to)), wish = Math.min(want ?? 3, (to - from) * .2), ring = to - said < 7 ? Math.max(.9, Math.min(wish, to - said - .15)) : wish, bars = Math.max(1, Math.round((to - from - ring) / (240 / bpm))), bar = (to - from - ring) / bars;
  return { ring, bars, bar, beat: bar / 4 };
};
export const MOOD_BPM = Object.fromEntries(Object.entries(MOODS).map(([k, m]) => [k, m.bpm]));

// speech: các khoảng có lời [[a,b],...]; giai điệu chỉ hát khi không ai nói
export function compose(mood, { from, to, speech = [], seed = 1, bpm, key, lead = true, ring: want }) {
  const m = MOODS[mood], S = m.scale, out = [];
  let r = (seed * 2654435761) >>> 0 || 1;
  const rand = () => { r ^= r << 13; r >>>= 0; r ^= r >>> 17; r ^= r << 5; r >>>= 0; return r / 4294967296; };
  const { ring, bars, bar, beat } = musicGrid({ from, to, speech, bpm: bpm || m.bpm, ring: want });
  const root = midi(key || m.key), deg = (d) => root + S[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  const put = (inst, k, at, dur, v) => { const a = Math.max(from, at + (rand() - .5) * .014); out.push([inst, k, a, Math.min(dur, to - a), v * (.9 + .2 * rand())]); };
  const fit = (k, lo, hi) => { while (k < lo) k += 12; while (k > hi) k -= 12; return k; };
  const quiet = (a, b) => !speech.some(([x, y]) => a < y + .1 && b > x - .15);
  // câu nhạc hai ô nhịp, nhắc lại và biến tấu để tai nhận ra
  const shapes = [[0, 1.5, 2, 3], [0, 1, 2, 2.5, 3], [0, 2, 3], [.5, 1, 2, 3]], rhythm = [shapes[rand() * 4 | 0], shapes[rand() * 4 | 0]], curve = Array.from({ length: 10 }, () => (rand() * 5 | 0) - 2);
  let near = 7;
  for (let b = 0; b < bars; b++) {
    const t0 = from + b * bar, phrase = m.chords[(b >> 2) % 4 === 2 ? 1 : 0], last = b === bars - 1, d = last && bars > 2 ? 4 : phrase[b % 4], ch = [d, d + 2, d + 4], intro = b < 1 && bars > 5, grow = .8 + .2 * Math.min(1, b / 4);
    for (const p of m.parts) {
      const i = m.parts.indexOf(p);
      if (intro && i) continue;
      const inst = PART_INSTRUMENT[p];
      if (p === 'pianoArp' || p === 'harpArp') [0, 2, 4, 7, 9, 7, 4, 2].forEach((o, n) => put(inst, deg(d + o), t0 + n * beat / 2, beat * 1.6, (n ? .42 : .6) * grow));
      if (p === 'pianoSlow') { put(inst, fit(deg(d), 36, 47), t0, bar, .6); [2, 4, 7].forEach((o, n) => put(inst, deg(d + o), t0 + (n + 1) * beat, beat * 2.5, .42)); }
      if (p === 'cello') put(inst, fit(deg(d), 36, 50), t0, bar * .98, .5 * grow);
      if (p === 'celloPulse') for (let n = 0; n < 8; n++) put(inst, fit(deg(n === 6 ? d + 4 : d), 38, 52), t0 + n * beat / 2, beat * .34, (n % 4 ? .5 : .8) * grow);
      if (p === 'violinPad') { put(inst, fit(deg(d + 2), 62, 74), t0, bar * .98, .34 * grow); put(inst, fit(deg(d + 4), 67, 79), t0, bar * .98, .3 * grow); }
      if (p === 'marimba') [0, 4, 2, 4, 7, 4, 2, 4].forEach((o, n) => put(inst, fit(deg(d + o), 55, 79), t0 + n * beat / 2, beat * .8, (n % 4 ? .42 : .62) * grow));
      if (p === 'pizzOff') [1, 3].forEach((n) => ch.slice(1).forEach((o) => put(inst, fit(deg(o), 64, 78), t0 + n * beat, beat * .5, .42 * grow)));
      if (p === 'pizzArp') [0, 2, 4, 7, 4, 2].forEach((o, n) => put(inst, fit(deg(d + o), 60, 81), t0 + [0, .5, 1, 2, 2.5, 3][n] * beat, beat * .5, (n ? .45 : .62) * grow));
      if (p === 'bass') { put(inst, fit(deg(d), 36, 47), t0, beat * 1.5, .75 * grow); put(inst, fit(deg(d + 4), 38, 50), t0 + 2 * beat, beat * 1.2, .5 * grow); }
      if (p === 'harpDrops' && b % 2) [9, 11, 14].forEach((o, n) => put(inst, fit(deg(d + o), 72, 91), t0 + (3 + n / 3) * beat, beat * 2, .35));
    }
    if (!lead || intro || last) continue;
    const beats = rhythm[b % 2];
    beats.forEach((q, n) => {
      const a = t0 + q * beat, len = ((beats[n + 1] ?? 4) - q) * beat;
      if (!quiet(a, a + Math.min(len, beat))) return;
      let k = near + curve[(b % 2) * 5 + n];
      if (q === Math.floor(q) && q % 2 === 0) while (![0, 2, 4].includes((((k - d) % 7) + 7) % 7)) k--; // phách mạnh rơi vào nốt của hợp âm
      near = Math.max(5, Math.min(12, k));
      const [lo, hi] = { glock: [79, 98], flute: [72, 91], piano: [72, 88], violins: [67, 84], horn: [55, 72] }[m.lead];
      put(m.lead, fit(deg(k), lo, hi), a, len * .92, .62);
    });
  }
  // hợp âm chủ ngân tới hết
  const end = from + bars * bar, low = m.parts.some((p) => p.startsWith('cello')) ? 'cellos' : 'bass';
  if (moodInstruments(mood).includes(low)) put(low, fit(root, 36, 47), end, ring * .8, .6);
  const ringer = PART_INSTRUMENT[m.parts[0]] === 'cellos' ? 'violins' : PART_INSTRUMENT[m.parts[0]];
  [0, 2, 4, 7].forEach((o, n) => put(ringer, fit(deg(o), 60, 84), end + (ringer === 'violins' ? 0 : n * .07), ring * .8, .5));
  return out;
}
