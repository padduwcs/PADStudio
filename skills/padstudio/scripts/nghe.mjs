// Nghe thay cho agent: đo từng câu đọc để tìm chỗ tai người nhận ra ngay, và gom số liệu để vẽ ảnh âm thanh.
const HOP = .01;
const mid = (l) => { const s = [...l].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };

// độ lớn theo từng 10 ms
export function levels(a, SR, hop = HOP) {
  const w = Math.round(hop * SR), o = new Float32Array(Math.floor(a.length / w));
  for (let i = 0; i < o.length; i++) { let e = 0; for (let k = i * w; k < (i + 1) * w; k++) e += a[k] * a[k]; o[i] = Math.sqrt(e / w); }
  return o;
}

// cao độ mỗi 20 ms (Hz), 0 là chỗ không có thanh: tự tương quan trên tín hiệu hạ mẫu
export function pitch(a, SR, lo = 70, hi = 420) {
  const q = Math.max(1, Math.round(SR / 8000)), r = SR / q, x = new Float32Array(Math.floor(a.length / q));
  for (let i = 0; i < x.length; i++) { let s = 0; for (let k = 0; k < q; k++) s += a[i * q + k]; x[i] = s / q; }
  const win = Math.round(r * .04), step = Math.round(r * .02), l0 = Math.floor(r / hi), l1 = Math.ceil(r / lo), out = [];
  let top = 0; for (const v of x) top = Math.max(top, Math.abs(v));
  for (let p = 0; p + win + l1 < x.length; p += step) {
    let e = 0; for (let i = 0; i < win; i++) e += x[p + i] ** 2;
    if (Math.sqrt(e / win) < top * .06) { out.push(0); continue; }
    const c = []; let best = 0;
    for (let l = l0; l <= l1; l++) { let s = 0, f = 0; for (let i = 0; i < win; i++) { s += x[p + i] * x[p + i + l]; f += x[p + i + l] ** 2; } const v = s / Math.sqrt(e * f + 1e-12); c.push(v); best = Math.max(best, v); }
    // đỉnh đầu tiên gần cao nhất, để không nhầm xuống nửa cao độ
    let k = -1; if (best > .6) for (let i = 1; i < c.length - 1; i++) if (c[i] > best * .92 && c[i] >= c[i - 1] && c[i] >= c[i + 1]) { k = i; break; }
    out.push(k < 0 ? 0 : r / (l0 + k));
  }
  return out;
}

// số đo của một câu: chỗ ngắt dài nhất, thời gian có tiếng, cao độ giữa
export function measure(a, SR) {
  const v = levels(a, SR), top = [...v].sort((x, y) => x - y)[Math.floor(v.length * .95)] || 0, gate = top * .05, gaps = [];
  let i = 0, j = v.length - 1;
  while (i < j && v[i] < gate) i++;
  while (j > i && v[j] < gate) j--;
  let from = -1, still = 0;
  for (let k = i; k <= j; k++) { if (v[k] < gate) { if (from < 0) from = k; } else if (from >= 0) { const d = (k - from) * HOP; if (d >= .12) { gaps.push([from * HOP, d]); still += d; } from = -1; } }
  const f = pitch(a, SR).filter(Boolean);
  return { len: a.length / SR, talk: (j - i + 1) * HOP - still, gaps, long: gaps.reduce((m, g) => (g[1] > m[1] ? g : m), [0, 0]), hz: f.length > 8 ? mid(f) : 0 };
}

// Số tiếng để ước lượng nhịp đọc. Lời có chữ số thì không đếm được máy đọc thành mấy tiếng.
export function units(say, lang = 'vi') {
  const s = say.replace(/\[[^\]]*\]/g, ' ');
  if (/\d/.test(s)) return 0;
  const n = lang === 'vi' ? (s.match(/[\p{L}\p{M}]+/gu) || []).length : (s.match(/\p{L}/gu) || []).length;
  return n >= (lang === 'vi' ? 8 : /[\u3040-\u30ff\u4e00-\u9fff\u0e00-\u0e7f]/.test(s) ? 12 : 35) ? n : 0;
}

// Câu lệch hẳn so với các câu cùng giọng: thiếu lời, thừa tiếng, ngắt lạ, lạc giọng.
// Ngưỡng lấy từ 9 phim thật đọc bằng VieNeu: nhịp lệch dưới 25%, cao độ dưới 13%, ngắt dưới 1,1 giây.
export function oddLines(parts, SR) {
  const all = parts.map(([at, a, id, , q = {}]) => ({ at, id, ...q, m: measure(a, SR) })), out = [], add = (kind, h, note, at = h.at) => out.push({ kind, who: h.id, note, at });
  for (const h of all) if (h.m.long[1] > 1.3) add('NGẮT LẠ', h, `im ${h.m.long[1].toFixed(1)} giây giữa câu`, h.at + h.m.long[0]);
  for (const who of new Set(all.map((h) => h.who))) {
    const l = all.filter((h) => h.who === who), told = l.filter((h) => h.units && h.m.talk > .5), rate = (h) => h.units / h.m.talk / (h.speed || 1), r0 = mid(told.map(rate)), sung = l.filter((h) => h.m.hz), hz = mid(sung.map((h) => h.m.hz));
    if (told.length >= 4) for (const h of told) {
      const k = rate(h) / r0;
      if (k > 1.32) add('ĐỌC HỤT', h, `ngắn hơn hẳn các câu khác cùng giọng (nhanh gấp ${k.toFixed(1)} lần), có thể bỏ mất chữ`);
      if (k < .72) add('ĐỌC DƯ', h, `dài hơn hẳn các câu khác cùng giọng (gấp ${(1 / k).toFixed(1)} lần), có thể lặp chữ hoặc thừa tiếng`);
    }
    if (sung.length >= 4) for (const h of sung) { const k = h.m.hz / hz; if (k > 1.28 || k < .78) add('LẠC GIỌNG', h, `${k > 1 ? 'cao' : 'trầm'} hơn hẳn các câu khác cùng giọng (${h.m.hz.toFixed(0)} so với ${hz.toFixed(0)} Hz)`); }
  }
  return out;
}

// Phổ của một khung 2048 mẫu, gom vào 24 dải Bark: tai chỉ bị che tiếng bởi thứ nằm cùng dải.
const N = 2048, WIN = Float32Array.from({ length: N }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / N)), COS = Float64Array.from({ length: N / 2 }, (_, i) => Math.cos(2 * Math.PI * i / N)), SIN = Float64Array.from({ length: N / 2 }, (_, i) => -Math.sin(2 * Math.PI * i / N)), REV = Uint16Array.from({ length: N }, (_, i) => { let r = 0; for (let b = 0; b < 11; b++) r |= (i >> b & 1) << (10 - b); return r; });
const bark = (f) => 13 * Math.atan(.00076 * f) + 3.5 * Math.atan((f / 7500) ** 2);
export function barkFrame(a, at, SR) {
  const re = new Float64Array(N), im = new Float64Array(N), o = new Float64Array(25);
  for (let i = 0; i < N; i++) re[REV[i]] = (a[at + i] || 0) * WIN[i];
  for (let s = 2; s <= N; s *= 2) for (let h = s / 2, st = N / s, i = 0; i < N; i += s) for (let k = 0; k < h; k++) { const c = COS[k * st], d = SIN[k * st], x = i + k, y = x + h, u = re[y] * c - im[y] * d, v = re[y] * d + im[y] * c; re[y] = re[x] - u; im[y] = im[x] - v; re[x] += u; im[x] += v; }
  for (let k = 1; k < N / 2; k++) { const f = k * SR / N; if (f > 40 && f < 15500) o[Math.min(24, bark(f) | 0)] += re[k] ** 2 + im[k] ** 2; }
  return o.map((v) => Math.sqrt(v * 2 / (.375 * N * N)));
}

// Tiếng động nghe rõ tới đâu: dB so với mọi thứ khác trong cùng dải, cùng lúc. Lấy khung rõ thứ nhì để một chớp ngắn không tính.
export function clarity(own, rest, SR) {
  const s = [0, 0];
  for (let i = 0; i + N / 2 < own.length; i += N / 2) {
    const x = barkFrame(own, i, SR);
    if (!x.some((v) => v > .0006)) continue;
    const y = barkFrame(rest, i, SR);
    let m = 0;
    x.forEach((v, b) => { if (v > .0006) m = Math.max(m, v / Math.max(y[b], .0003)); });
    s.push(m); s.sort((p, q) => q - p); s.length = 2;
  }
  return 20 * Math.log10(Math.max(s[1], 1e-4));
}

// Gom các tiếng cùng tên kêu liền nhau; cả cụm chìm quá nửa mới tính, vì tiếng lẻ trong một chuỗi thì không đáng
function sunkenRuns(tries) {
  const runs = [];
  for (const q of [...tries].sort((a, b) => a.at - b.at)) { const r = runs.findLast((x) => x.who === q.who && q.at - x.all.at(-1).at < 2); if (r) r.all.push(q); else runs.push({ who: q.who, all: [q] }); }
  return runs.map((r) => ({ ...r, lost: r.all.filter((q) => q.clear < -6) })).filter((r) => r.lost.length * 2 > r.all.length);
}
export const sunken = (tries) => sunkenRuns(tries).map((r) => ({ kind: 'TIẾNG CHÌM', who: r.who + (r.all.length > 1 ? ` (${r.lost.length}/${r.all.length} tiếng)` : ''), note: 'gần như không nghe ra; dời sang chỗ không có lời, đổi tiếng khác, hoặc bỏ', at: r.all[0].at }));
// Nâng cả cụm bị chìm lên vừa đủ nghe, không quá g 1.5. Trả về hệ số cho từng tiếng, theo thứ tự trong tries.
export function lifts(tries) {
  const k = tries.map(() => 1);
  for (const r of sunkenRuns(tries)) { const need = 10 ** ((2 - mid(r.lost.map((q) => q.clear))) / 20); for (const q of r.all) k[tries.indexOf(q)] = Math.max(1, Math.min(need, 1.5 / Math.max(q.g, .01))); }
  return k;
}

// Ảnh âm thanh, chạy trong trình duyệt: mỗi hàng một đoạn phim, trục đứng là độ to (dB)
export function soundPicture({ from, to, step, lanes, lines, cues, notes }) {
  const rows = Math.max(1, Math.min(7, Math.ceil((to - from) / 20))), sec = (to - from) / rows, Wd = 1500, L = 56, H1 = 212, s = document.createElement('canvas');
  s.width = Wd; s.height = 40 + rows * H1;
  const x = s.getContext('2d'), txt = (t, a, b, col, f = '600 15px Manrope', al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(t, a, b); };
  x.fillStyle = '#fbfaf7'; x.fillRect(0, 0, s.width, s.height);
  const LOOK = [['voice', 'giọng', 'rgba(37,99,200,.55)'], ['music', 'nhạc', 'rgba(224,150,20,.6)'], ['sfx', 'tiếng động', 'rgba(20,150,110,.75)']];
  let lx = L; for (const [, name, col] of LOOK) { x.fillStyle = col; x.fillRect(lx, 12, 18, 14); txt(name, lx + 24, 24, '#1d2433'); lx += 130; }
  txt('chữ đỏ: lỗi máy đo được, tiếng bị chìm', lx, 24, '#c81e1e');
  for (let r = 0; r < rows; r++) {
    const a = from + r * sec, b = a + sec, y0 = 40 + r * H1, top = y0 + 30, bot = top + 118, X = (t) => L + (t - a) / sec * (Wd - L - 10), Y = (v) => bot - Math.max(0, Math.min(1, (20 * Math.log10(Math.max(v, 1e-6)) + 54) / 46)) * (bot - top);
    x.save(); x.beginPath(); x.rect(L, y0, Wd - L - 10, H1); x.clip();
    for (const l of lines) if (l.to > a && l.from < b) { const p = Math.max(L, X(l.from)), q = Math.min(Wd - 10, X(l.to)); x.fillStyle = '#e3ebfa'; x.fillRect(p, y0 + 4, q - p, 22); x.save(); x.beginPath(); x.rect(p, y0 + 4, q - p, 22); x.clip(); txt(l.id + ': ' + l.text, p + 5, y0 + 20, '#1d3a78', '600 14px Manrope'); x.restore(); }
    x.strokeStyle = '#e4dfd4'; for (const d of [-40, -28, -16]) { const y = Y(10 ** (d / 20)); x.beginPath(); x.moveTo(L, y); x.lineTo(Wd, y); x.stroke(); }
    for (const [k, , col] of LOOK) { x.beginPath(); x.moveTo(L, bot); const i0 = Math.max(0, Math.floor(a / step)), i1 = Math.min(lanes[k].length, Math.ceil(b / step)); for (let i = i0; i < i1; i++) x.lineTo(X((i + .5) * step), Y(lanes[k][i])); x.lineTo(X(i1 * step), bot); x.closePath(); x.fillStyle = col; x.fill(); }
    const ends = [0, 0, 0];
    for (const q of cues) if (q.at >= a && q.at < b) { const p = X(q.at), bad = q.clear < -6, w = (x.font = '600 12px Manrope', x.measureText(q.name).width), k = ends.findIndex((e) => e < p); x.fillStyle = bad ? '#c81e1e' : '#148060'; x.fillRect(p, bot, 2, 6); if (k >= 0) { txt(q.name, p, bot + 18 + k * 13, bad ? '#c81e1e' : '#3d5a50', '600 12px Manrope'); ends[k] = p + w + 8; } }
    let last = -1e9, up = 0;
    for (const n of notes) if (n.at >= a && n.at < b) { const p = Math.min(X(n.at), Wd - 170); up = p - last < 170 ? up + 15 : 0; last = p; x.fillStyle = '#c81e1e'; x.fillRect(X(n.at), top, 2, bot - top); txt(n.kind, p + 5, top + 13 + up % 60, '#c81e1e', '800 13px Manrope'); }
    x.restore();
    for (let t = Math.ceil(a / 2) * 2; t < b; t += 2) { x.fillStyle = '#b9b2a2'; x.fillRect(X(t), bot, 1, 4); }
    txt(a.toFixed(0) + 's', L - 8, y0 + 20, '#5a6275', '700 15px Manrope', 'right'); txt('to', L - 8, top + 12, '#8a8f9c', '600 12px Manrope', 'right'); txt('nhỏ', L - 8, bot, '#8a8f9c', '600 12px Manrope', 'right');
  }
  return s.toDataURL('image/jpeg', .88).slice(23);
}

// độ to của từng câu, 30 mẫu mỗi giây, thành chuỗi chữ số 0-9 để miệng nhân vật mấp máy theo giọng thật
export const mouths = (parts, sr = 48000) => Object.fromEntries(parts.map(([, a, id]) => {
  const n = Math.ceil(a.length / sr * 30), w = sr / 30, e = Array.from({ length: n }, (_, i) => {
    let s = 0; const p = Math.floor(i * w), q = Math.min(a.length, Math.floor(p + w));
    for (let j = p; j < q; j++) s += a[j] * a[j];
    return Math.sqrt(s / Math.max(1, q - p));
  });
  const top = [...e].sort((x, y) => x - y)[Math.floor(n * .92)] || 1;
  return [id, e.map((x) => Math.round(9 * Math.min(1, Math.max(0, x / top - .08) / .92))).join('')];
}));
