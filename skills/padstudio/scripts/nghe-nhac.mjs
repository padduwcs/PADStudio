// Nghe hiểu một bài nhạc thay cho agent: nhịp, đầu ô nhịp, các đoạn êm và mạnh, từng tiếng trống, độ to theo thời gian.
// Không cần thư viện. Vào là mẫu âm một kênh, ra là số liệu cho hình bám theo.
const N = 2048, FPS = 100, CURVE = 50, NB = 24;

// ---- phổ
const WIN = Float64Array.from({ length: N }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / N)), COS = Float64Array.from({ length: N / 2 }, (_, i) => Math.cos(2 * Math.PI * i / N)), SIN = Float64Array.from({ length: N / 2 }, (_, i) => -Math.sin(2 * Math.PI * i / N)), REV = Uint16Array.from({ length: N }, (_, i) => { let r = 0; for (let b = 0; b < 11; b++) r |= (i >> b & 1) << (10 - b); return r; });
const re = new Float64Array(N), im = new Float64Array(N), mag = new Float64Array(N / 2);
function spectrum(a, at) {
  for (let i = 0; i < N; i++) { const s = at + i; re[REV[i]] = s >= 0 && s < a.length ? a[s] * WIN[i] : 0; }
  im.fill(0);
  for (let s = 2; s <= N; s *= 2) for (let h = s / 2, st = N / s, i = 0; i < N; i += s) for (let k = 0; k < h; k++) { const c = COS[k * st], d = SIN[k * st], x = i + k, y = x + h, u = re[y] * c - im[y] * d, v = re[y] * d + im[y] * c; re[y] = re[x] - u; im[y] = im[x] - v; re[x] += u; im[x] += v; }
  for (let k = 0; k < N / 2; k++) mag[k] = Math.hypot(re[k], im[k]) * 4 / N;
  return mag;
}

const pct = (l, p) => { const s = Float64Array.from(l).sort(); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : 0; };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x, r) => { const o = new Float64Array(x.length); let s = 0, n = 0; for (let i = -r; i < x.length; i++) { if (i + r < x.length) { s += x[i + r]; n++; } if (i - r - 1 >= 0) { s -= x[i - r - 1]; n--; } if (i >= 0) o[i] = s / n; } return o; };

// Năng lượng theo dải, mỗi 10 ms. Khung thứ i có tâm ở giây i/FPS.
function listen(a, SR) {
  const n = Math.floor(a.length / SR * FPS), hz = SR / N, edge = Array.from({ length: NB + 1 }, (_, b) => 40 * (15000 / 40) ** (b / NB));
  // dải thấp hẹp hơn một vạch phổ thì ít nhất cũng có một vạch
  const bins = edge.slice(0, NB).map((f, b) => { const p = Math.max(1, Math.round(f / hz)); return [p, Math.max(p + 1, Math.round(edge[b + 1] / hz))]; });
  const band = Array.from({ length: NB }, () => new Float32Array(n)), chroma = Array.from({ length: 12 }, () => new Float32Array(n)), pc = Array.from({ length: N / 2 }, (_, k) => { const f = k * hz; return f > 180 && f < 2200 ? ((Math.round(12 * Math.log2(f / 440)) % 12) + 12) % 12 : -1; }), loud = new Float32Array(n), w = Math.round(SR * .02);
  for (let i = 0; i < n; i++) {
    const c = Math.round(i * SR / FPS), m = spectrum(a, c - N / 2);
    bins.forEach(([p, q], b) => { let s = 0; for (let k = p; k < q; k++) s += m[k] * m[k]; band[b][i] = Math.sqrt(s); });
    for (let k = 1; k < N / 2; k++) if (pc[k] >= 0) chroma[pc[k]][i] += m[k] * m[k];
    let e = 0; for (let k = Math.max(0, c - w); k < Math.min(a.length, c + w); k++) e += a[k] * a[k]; loud[i] = Math.sqrt(e / (2 * w));
  }
  return { n, band, chroma, loud, edge };
}

// Chỗ có tiếng mới vang lên trong các dải [p,q): độ tăng của âm lượng tính theo log
function rises(band, n, p, q, ref) {
  const o = new Float64Array(n);
  for (let b = p; b < q; b++) { const x = band[b]; for (let i = 3; i < n; i++) o[i] += Math.max(0, Math.log1p(x[i] / ref * 60) - Math.log1p(x[i - 3] / ref * 60)); }
  const m = smooth(o, 40), r = o.map((v, i) => Math.max(0, v - m[i])), s = Math.sqrt(r.reduce((t, v) => t + v * v, 0) / Math.max(1, n)) || 1;
  return r.map((v) => v / s);
}

// ---- nhịp: đoán độ dài một phách, dò từng phách, rồi thử một lưới đều (nhạc làm bằng máy luôn đều tuyệt đối)
function tempo(on) {
  // nhạc lặp lại theo ô nhịp: phách đúng thì 4, 8, 16 phách cũng là chu kì lặp. Chỉ xét một phách thì tiếng đảo phách (3/4 phách) dễ thắng
  const x = smooth(on, 1), n = x.length, top = Math.min(n >> 1, FPS * 17), avg = x.reduce((s, v) => s + v, 0) / n, R = Float64Array.from({ length: top }, (_, l) => { let s = 0; for (let i = l; i < n; i++) s += (x[i] - avg) * (x[i - l] - avg); return s / (n - l); });
  const at = (p) => { const i = Math.round(p); let m = -1e9; for (let k = Math.max(1, i - 1); k <= i + 1; k++) if (k < top) m = Math.max(m, R[k]); return m === -1e9 ? null : m / R[0]; };
  let best = [-1e9, 120];
  for (let bpm = 60; bpm <= 190; bpm += .1) {
    const p = 60 / bpm * FPS; let v = 0, w = 0;
    for (const [k, q] of [[1, 1], [2, 1], [4, 1.6], [8, 1.6], [16, 1]]) { const r = at(k * p); if (r !== null) { v += q * r; w += q; } }
    v = v / w * Math.exp(-.5 * (Math.log2(bpm / 120) / 1) ** 2);
    if (v > best[0]) best = [v, bpm];
  }
  return best[1];
}
function track(on, bpm) {
  const P = 60 / bpm * FPS, n = on.length, C = new Float64Array(n), from = new Int32Array(n).fill(-1), sm = smooth(on, 1);
  for (let i = 0; i < n; i++) {
    let v = 0, q = -1;
    for (let j = Math.max(0, Math.round(i - 2 * P)); j <= i - P / 2; j++) { const s = C[j] - 60 * Math.log((i - j) / P) ** 2; if (s > v) { v = s; q = j; } }
    C[i] = sm[i] + v; from[i] = q;
  }
  let e = n - 1; for (let i = Math.max(0, Math.floor(n - P * 1.5)); i < n; i++) if (C[i] > C[e]) e = i;
  const o = []; for (; e >= 0; e = from[e]) o.unshift(e / FPS); return o;
}
function grid(on, bpm) {
  const n = on.length, sm = smooth(on, 1), at = (x) => { const i = Math.floor(x); return i >= 0 && i + 1 < n ? sm[i] + (sm[i + 1] - sm[i]) * (x - i) : 0; };
  const score = (P, f) => { let s = 0, k = 0; for (let x = f; x < n; x += P, k++) s += at(x); return s / k; };
  let P0 = 60 / bpm * FPS, best = [-1, P0, 0], step = Math.max(P0 * P0 / n / 2, 1e-5), span = P0 * .012;
  for (let P = P0 - span; P <= P0 + span; P += step) for (let f = 0; f < P; f += 1) { const v = score(P, f); if (v > best[0]) best = [v, P, f]; }
  for (let r = 0; r < 3; r++) { const [, P1, f1] = best, dp = step / 2 ** r, df = .5 / 2 ** r; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const P = P1 + dp * i / 4, f = f1 + df * j / 2, v = score(P, f); if (v > best[0]) best = [v, P, f]; } }
  // nhịp chẵn: phần lớn nhạc làm bằng máy có số nhịp tròn
  const near = Math.round(6000 / best[1]), Q = 6000 / near; if (Math.abs(Q - best[1]) * n / best[1] < 6) { let b = [-1, 0]; for (let f = 0; f < Q; f += .25) { const v = score(Q, f); if (v > b[0]) b = [v, f]; } if (b[0] > best[0] * .93) best = [b[0], Q, b[1]]; }
  const [v, P, f] = best, o = []; for (let x = f % P; x < n; x += P) o.push(x / FPS); return { beats: o, score: v };
}

// ---- tiếng trống: đỉnh của độ tăng, cao hơn hẳn chung quanh
function peaks(x, gap, low) {
  const o = [], env = smooth(x, 60), top = pct(x.filter((v) => v > 0), .97) || 1;
  for (let i = 2; i < x.length - 2; i++) if (x[i] >= x[i - 1] && x[i] > x[i + 1] && x[i] > env[i] * 1.8 && x[i] > top * low) { const q = o.at(-1), s = Math.min(1, x[i] / top); if (q && i / FPS - q[0] < gap) { if (s > q[1]) o[o.length - 1] = [i / FPS, s]; } else o.push([i / FPS, s]); }
  return o;
}

// ---- các đoạn: so từng ô nhịp với nhau, chỗ trước và sau khác hẳn là ranh giới
function sections(bars, F, D) {
  const n = bars.length, sim = (a, b) => { let s = 0, p = 0, q = 0; for (let k = 0; k < a.length; k++) { s += a[k] * b[k]; p += a[k] * a[k]; q += b[k] * b[k]; } return s / Math.sqrt(p * q + 1e-9); };
  if (n < 6) return [[0, n]];
  const S = F.map((a) => F.map((b) => sim(a, b))), nov = Array.from({ length: n }, (_, i) => {
    let best = 0;
    for (const w of [4, 8]) { let s = 0, k = 0; for (let a = 1; a <= w; a++) for (let b = 1; b <= w; b++) { const p = i - a, q = i + a - 1, r = i - b, u = i + b - 1; if (p < 0 || r < 0 || q >= n || u >= n) continue; s += (S[p][r] + S[q][u]) / 2 - S[p][u]; k++; } if (k >= 4) best += s / k / 2; }
    return best;
  });
  const cut = [0], floor = Math.max(.04, pct(nov, .6)), order = nov.map((v, i) => [v, i]).filter(([v, i]) => i >= 2 && i <= n - 2 && v > floor && v >= nov[i - 1] && v >= (nov[i + 1] ?? 0)).sort((a, b) => b[0] - a[0]);
  for (const [, i] of order) if (cut.every((c) => Math.abs(c - i) >= 4) && n - i >= 2) cut.push(i);
  cut.sort((a, b) => a - b);
  return cut.map((c, i) => [c, cut[i + 1] ?? n]);
}

export function hearSong(a, SR) {
  const D = a.length / SR, { n, band, chroma, loud } = listen(a, SR);
  if (D < 4 || pct(loud, .9) < 1e-4) throw Error('bài nhạc quá ngắn hoặc không có tiếng');
  const ref = pct(band.flatMap((x) => Array.from(x.filter((_, i) => i % 7 === 0))), .98) || 1;
  const all = rises(band, n, 0, NB, ref), bass = rises(band, n, 0, 5, ref), snare = rises(band, n, 14, 20, ref), hat = rises(band, n, 21, NB, ref);
  const on = all.map((v, i) => v + .5 * bass[i] + .4 * snare[i]);
  const guess = tempo(on), free = track(on, guess), even = grid(on, guess);
  // dò từng phách mà đa số vẫn rơi đúng lưới đều (hoặc đúng nửa phách) thì nhạc đều; không thì theo từng phách
  const sm = smooth(on, 1), EP = even.beats[1] - even.beats[0], fit = free.filter((x) => { const k = (x - even.beats[0]) / EP * 2; return Math.abs(k - Math.round(k)) * EP / 2 < .035; }).length / Math.max(1, free.length);
  const freeScore = free.reduce((s, x) => s + sm[Math.min(n - 1, Math.round(x * FPS))], 0) / Math.max(1, free.length), steady = fit > .6 || even.score > freeScore * .75;
  let beats = steady ? even.beats : free;
  // phách 1 của ô bốn phách: chỗ hoà âm đổi và tiếng trầm vào; lệch nhau ít thì báo là chưa chắc
  const mean = (x, p, q) => { let s = 0, k = 0; for (let i = Math.max(0, Math.round(p * FPS)); i < Math.min(n, Math.round(q * FPS)); i++) { s += x[i]; k++; } return s / Math.max(1, k); };
  // thử cả nửa phách, vì tiếng gõ đảo phách dễ kéo lưới lệch nửa nhịp
  const shift = (h) => (h ? beats.map((x, i) => (x + (beats[i + 1] ?? 2 * x - beats[i - 1])) / 2) : beats), near = (x, t, r = 3) => { const k = Math.round(t * FPS); let m = 0; for (let i = Math.max(0, k - r); i <= Math.min(n - 1, k + r); i++) m = Math.max(m, x[i]); return m; };
  const tone = (p, q) => { const v = chroma.map((x) => Math.sqrt(mean(x, p, q))), m = Math.hypot(...v) || 1; return v.map((x) => x / m); }, tries = [];
  for (const h of [0, 1]) {
    const l = shift(h), P = (beats.at(-1) - beats[0]) / (beats.length - 1), sum = [0, 0, 0, 0], cnt = [0, 0, 0, 0];
    l.forEach((x, i) => { if (x < 2 * P || x + 2 * P > D) return; const far = (d) => { const u = tone(x - d * P, x - .03), v = tone(x + .03, x + d * P); return Math.min(.5, 1 - u.reduce((s, w, k) => s + w * v[k], 0)); }; sum[i % 4] += far(.5) * 5 + far(1.5) * 6 + Math.min(4, near(bass, x)) * .35 + Math.min(4, near(on, x)) * .1 - Math.min(4, near(snare, x)) * .1; cnt[i % 4]++; });
    sum.forEach((v, i) => tries.push({ h, i, v: v / Math.max(1, cnt[i]) }));
  }
  tries.sort((x, y) => y.v - x.v);
  const sure = cl((tries[0].v - tries[1].v) / Math.max(.05, Math.abs(tries[0].v)) * 2.5);
  beats = shift(tries[0].h).map((x) => Math.max(0, x - .005)).slice(tries[0].i);
  // đủ chỗ cho cả một ô nhịp phía trước thì thêm vào, để beatAt(0) là phách 1 đầu tiên của bài
  for (let P = beats[1] - beats[0]; beats[0] - 4 * P > -.06;) beats.unshift(...[4, 3, 2, 1].map((k) => Math.max(0, beats[0] - k * P)));
  const bars = beats.filter((x, i) => i % 4 === 0 && x < D - .3);
  // đặc điểm của từng ô nhịp: to nhỏ theo dải và hoà âm
  const raw = bars.map((b, i) => band.map((x) => Math.log1p(mean(x, b, bars[i + 1] ?? D) / ref * 60))), avg = band.map((_, k) => raw.reduce((s, r) => s + r[k], 0) / raw.length), dev = band.map((_, k) => Math.sqrt(raw.reduce((s, r) => s + (r[k] - avg[k]) ** 2, 0) / raw.length) + .15);
  const cr = bars.map((b, i) => { const v = chroma.map((x) => Math.sqrt(mean(x, b, bars[i + 1] ?? D))), m = Math.hypot(...v) || 1; return v.map((x) => x / m); }), ca = cr[0].map((_, k) => cr.reduce((s, r) => s + r[k], 0) / cr.length);
  const F = bars.map((_, i) => [...raw[i].map((v, k) => (v - avg[k]) / dev[k] / Math.sqrt(NB)), ...cr[i].map((v, k) => (v - ca[k]) * 1.2)]);
  // độ mạnh: to nhỏ cộng với số tiếng trống và tiếng trầm, vì nhạc đã ép âm lượng thì chỗ êm và chỗ mạnh to gần bằng nhau
  const low = band[0].map((_, i) => band[0][i] + band[1][i] + band[2][i] + band[3][i] + band[4][i]), push = bars.map((b, i) => { const e = bars[i + 1] ?? D; return [mean(loud, b, e), mean(low, b, e), mean(all, b, e)]; }), hi = [0, 1, 2].map((k) => pct(push.map((p) => p[k]), .92) || 1), power = push.map((p) => cl(.45 * p[0] / hi[0] + .35 * p[1] / hi[1] + .2 * p[2] / hi[2]));
  const cuts = sections(bars, F, D), made = [], parts = cuts.map(([p, q]) => {
    const c = F[0].map((_, k) => F.slice(p, q).reduce((s, r) => s + r[k], 0) / (q - p)), m = Math.hypot(...c) || 1, same = made.map((o) => [o.c.reduce((s, v, k) => s + v * c[k], 0) / m / o.m, o]).sort((x, y) => y[0] - x[0])[0];
    let o = same && same[0] > .72 ? same[1] : null; if (!o) made.push(o = { c, m, name: String.fromCharCode(65 + Math.min(25, made.length)), k: 0 });
    const w = power.slice(p, q), h = Math.max(1, w.length >> 1), av = (l) => l.reduce((s, v) => s + v, 0) / l.length;
    return { id: o.name + ++o.k, from: +(p ? bars[p] : 0).toFixed(3), to: +(bars[q] ?? D).toFixed(3), bars: q - p, power: +av(w).toFixed(2), rise: +(av(w.slice(-h)) - av(w.slice(0, h))).toFixed(2) };
  });
  // chỗ ngắt: vài ô nhịp rút hết tiếng trầm giữa đoạn đang mạnh, thường ngay trước lúc nhạc ập vào lại
  const breaks = []; parts.forEach((p) => { for (let i = bars.findIndex((b) => b >= p.from - .01); i >= 0 && i < bars.length && bars[i] < p.to - .01; i++) if (p.power > .45 && power[i] < p.power * .62 && (bars[i + 1] ?? D) < D - 2) { const q = breaks.at(-1), e = +(bars[i + 1] ?? D).toFixed(3); if (q && Math.abs(q[1] - bars[i]) < .01) q[1] = e; else breaks.push([+bars[i].toFixed(3), e]); } });
  // đường cong cho hình: lên nhanh, xuống chậm; 50 số mỗi giây, mỗi số 0..99
  const curve = (x, p, fall) => { const top = pct(x, p) || 1, m = Math.floor(D * CURVE), o = new Array(m); let v = 0; for (let i = 0; i < m; i++) { const k = Math.min(n - 1, Math.round(i * FPS / CURVE)), y = cl(Math.max(x[k], x[Math.min(n - 1, k + 1)]) / top); v = Math.max(y, v - (v - y) * fall); o[i] = Math.round(v * 99); } return o; };
  const sum = (p, q) => band[0].map((_, i) => { let s = 0; for (let b = p; b < q; b++) s += band[b][i] ** 2; return Math.sqrt(s); });
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', spec = band.map((x) => curve(x, .985, .22).filter((_, i) => i % 2 === 0).map((v) => B64[Math.round(v / 99 * 63)]).join(''));
  const gap = beats.length > 1 ? (beats.at(-1) - beats[0]) / (beats.length - 1) : .5, hits = (x, g, l) => peaks(x, g, l).map(([s, v]) => [+s.toFixed(3), +v.toFixed(2)]);
  return { v: 1, fit: +fit.toFixed(2), D: +D.toFixed(3), bpm: +(60 / gap).toFixed(2), steady, sure: +sure.toFixed(2), beats: beats.map((x) => +x.toFixed(3)), parts, breaks, power: power.map((x) => +x.toFixed(2)), bars: bars.map((x) => +x.toFixed(3)),
    hits: { bass: hits(bass, .12, .3), snare: hits(snare, .12, .4), hat: hits(hat, .07, .3) }, curves: { all: curve(loud, .97, .16), bass: curve(sum(0, 5), .97, .2), mid: curve(sum(6, 15), .97, .16), high: curve(sum(18, NB), .97, .24) }, spec };
}

// Tìm chỗ nối: ở giây x thì nhảy tới đâu trong bài mà nghe như chưa cắt. So 5 giây quanh x với cả bài, rồi chỉnh theo từng dạng sóng.
export function joins(a, SR, x) {
  const { n, band } = listen(a, SR), ref = pct(band.flatMap((b) => Array.from(b.filter((_, i) => i % 7 === 0))), .98) || 1, W = 250, c = Math.round(x * FPS), i0 = Math.max(4, c - W), m = Math.min(n, c + W) - i0;
  if (m < W) throw Error('--join phải nằm trong bài');
  const f = band.map((b) => Float32Array.from(b, (v) => Math.log1p(v / ref * 60))), rows = [];
  const like = (o, st) => { let s = 0, p = 0, q = 0; for (const b of f) { let ma = 0, mb = 0, k = 0; for (let i = 0; i < m; i += st) { ma += b[i0 + i]; mb += b[i0 + o + i]; k++; } ma /= k; mb /= k; for (let i = 0; i < m; i += st) { const u = b[i0 + i] - ma, v = b[i0 + o + i] - mb; s += u * v; p += u * u; q += v * v; } } return s / Math.sqrt(p * q || 1); };
  for (let o = -i0; o + i0 + m < n; o++) if (Math.abs(o) > 300) rows.push([o, like(o, 5)]);
  rows.sort((p, q) => q[1] - p[1]);
  const best = [];
  for (const [o] of rows) { if (best.every((b) => Math.abs(b.o - o) > 40)) best.push({ o, r: like(o, 1) }); if (best.length === 5) break; }
  // khớp dạng sóng trong ±30 ms, lấy một mẫu trong sáu cho nhanh
  return best.map(({ o, r }) => { const st = 6, L = SR, p0 = Math.round(x * SR - L / 2); let bk = 0, bs = -1; for (let k = -Math.round(.03 * SR); k <= .03 * SR; k += st) { let s = 0, p = 0, q = 0; const p1 = p0 + Math.round(o / FPS * SR) + k; for (let i = 0; i < L; i += st) { const u = a[p0 + i] || 0, v = a[p1 + i] || 0; s += u * v; p += u * u; q += v * v; } s /= Math.sqrt(p * q || 1); if (s > bs) { bs = s; bk = k; } } return { to: +(x + o / FPS + bk / SR).toFixed(3), like: +r.toFixed(2), wave: +bs.toFixed(2) }; }).sort((p, q) => q.like + q.wave - p.like - p.wave);
}

// Nhảy từ quanh giây a sang quanh giây b (hai đoạn đã chọn sẵn): hai bên phải cùng chỗ trong ô nhịp, và ít tiếng hát nhất ở cả hai phía
export function leaps(s, a, b) {
  const P = (s.beats.at(-1) - s.beats[0]) / (s.beats.length - 1), near = (x) => s.beats.map((t, i) => [t, i]).filter(([t]) => Math.abs(t - x) < 4.5 * P), sing = (t, d) => { let m = 0; for (let k = 0; k <= 8; k++) m = Math.max(m, s.curves.mid[Math.round((t + d * k * .02) * 50)] || 0); return m / 99; }, out = [];
  for (const [x, i] of near(a)) for (const [y, j] of near(b)) if ((j - i) % 4 === 0) out.push({ from: x, to: y, busy: +(Math.max(sing(x, -1), sing(y, -1)) * .5 + sing(x, 1) * .5).toFixed(2), far: Math.abs(x - a) + Math.abs(y - b), beat: i % 4 + 1 });
  return out.sort((p, q) => p.busy + p.far * .03 - q.busy - q.far * .03).slice(0, 3);
}

// Chớp sáng: hơn 3 lần trong một giây trên từ 1/4 khung trở lên là mức có thể gây co giật (theo WCAG 2.3.1). Trả về chỗ dày nhất.
export function flashes(len, xuong, n0, fps) {
  const w = Math.max(1, Math.round(fps * .05)), ev = [];
  for (let i = 0, last = 0; i < len.length; i++) { let u = 0, v = 0; for (let k = Math.max(0, i - w + 1); k <= i; k++) { u += len[k] || 0; v += xuong[k] || 0; } const d = u >= .25 && u >= v ? 1 : v >= .25 ? -1 : 0; if (d && d !== last) { ev.push(i); last = d; } }
  let best = null; ev.forEach((a, i) => { const k = ev.filter((x) => x >= a && x < a + fps).length; if (k > 6 && (!best || k > best.k)) best = { k, t: (n0 + a) / fps }; });
  return best && { t: best.t, times: Math.floor(best.k / 2) };
}

export const strength = (p) => p < .35 ? 'rất êm' : p < .55 ? 'êm' : p < .75 ? 'vừa' : p < .9 ? 'mạnh' : 'mạnh nhất';
export const tellSong = (s) => [`${s.D.toFixed(1)} giây, ${s.bpm} phách mỗi phút${s.steady ? '' : ' (nhịp co giãn, theo từng phách)'}; phách 1 ở giây ${s.beats[0].toFixed(2)}${s.sure < .4 ? ', CHƯA CHẮC phách nào là phách 1' : ''}`,
  ...s.parts.map((p) => `  ${p.id.padEnd(4)}${p.from.toFixed(2).padStart(7)} - ${p.to.toFixed(2).padEnd(7)}${String(p.bars).padStart(3)} ô  ${strength(p.power)}${p.rise > .1 ? ', dâng dần' : p.rise < -.1 ? ', lắng dần' : ''}`), ...(s.breaks.length ? ['chỗ ngắt trước khi nhạc vào lại: ' + s.breaks.map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(', ')] : [])].join('\n');

export const tellNotes = (notes, parts) => [`${notes.length} nốt nghe được:`, ...parts.map((p) => { const l = notes.filter((n) => n[0] >= p.from && n[0] < p.to), t = [...new Set(l.map((n) => Math.round(n[0] * 20)))].length, k = l.map((n) => n[1]).sort((a, b) => a - b); return `  ${p.id.padEnd(4)}${(t / (p.to - p.from)).toFixed(1).padStart(5)} lần có tiếng mỗi giây, phím ${k[Math.floor(k.length * .05)] ?? '-'} tới ${k[Math.floor(k.length * .95)] ?? '-'}`; })].join('\n');

// Hình có đáp lại nhạc không: hình đổi ngay sau mỗi tiếng nhiều hơn ngay trước nó bao nhiêu, trừ đi mức tình cờ (đo lại với giờ bị xê dịch).
// doi: độ đổi của từng khung kể từ khung n0
export function answers(doi, n0, fps, ev) {
  if (!ev || fps < 24) return '';
  const n = doi.length, at = (i) => doi[Math.max(1, Math.min(n - 1, i))] ?? 0, f = (s) => Math.round(s * fps), a = f(-.133), b = f(-.05), c = f(.14); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const rise = (T) => { const s = new Float64Array(c - a + 2); for (const t of T) { const i = Math.round(t * fps) - n0; let m = 0; for (let k = f(-.25); k <= f(.5); k++) m += at(i + k); m /= f(.5) - f(-.25) + 1; for (let k = a; k <= c + 1; k++) s[k - a] += at(i + k) / (m + .02) / T.length; } let u = 0, v = 0; for (let k = a; k <= b; k++) u += s[k - a] / (b - a + 1); for (let k = -1; k <= c; k++) v = Math.max(v, fps > 40 ? (s[k - a] + s[k - a + 1]) / 2 : s[k - a]); return v - u; };
  const score = (T) => { let r = 0; for (let q = 0; q < 24; q++) r += rise(T.map((t) => t + (rnd() < .5 ? -1 : 1) * (.07 + .35 * rnd()))) / 24; return Math.round(100 * (rise(T) - r)); }, say = (v) => `${v}% ${v >= 25 ? 'rõ' : v >= 15 ? 'vừa' : v >= 6 ? 'YẾU' : 'KHÔNG THEO'}`, inside = (T, p, q) => T.filter((t) => t >= p && t < q && t > n0 / fps + .3 && t < (n0 + n) / fps - .6), rows = [];
  for (const [k, T0] of Object.entries(ev.loai)) { const T = inside(T0, 0, 1e9); if (T.length < 8) continue; rows.push(`  ${k.padEnd(11)} ${say(score(T))}` + ev.parts.map((p) => [p, inside(T0, p.from, p.to)]).filter(([, l]) => l.length >= 8).map(([p, l]) => `; ${Math.max(p.from, n0 / fps).toFixed(0)}-${Math.min(p.to, (n0 + n) / fps).toFixed(0)} giây ${say(score(l))}`).join('')); }
  return rows.length ? 'HÌNH ĐÁP LẠI NHẠC (hình đổi nhiều hơn bao nhiêu đúng lúc tiếng vang lên; 15% là vừa, 25% là rõ):\n' + rows.join('\n') : '';
}

// Ảnh bài nhạc, chạy trong trình duyệt: mỗi hàng khoảng 30 giây, màu nền là đoạn, ba đường là trầm, giữa, cao, vạch dưới là tiếng trống
export function songPicture({ D, bars, parts, hits, curves, from, to }) {
  const rows = Math.max(1, Math.min(8, Math.ceil((to - from) / 30))), sec = (to - from) / rows, Wd = 1500, L = 50, RH = 190, s = document.createElement('canvas'); s.width = Wd; s.height = 36 + rows * RH;
  const x = s.getContext('2d'), txt = (t, a, b, col, f = '600 14px Manrope', al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(t, a, b); }, names = [...new Set(parts.map((p) => p.id[0]))], tint = (id) => `hsl(${names.indexOf(id[0]) * 67 % 360} 60% 91%)`;
  x.fillStyle = '#fbfaf7'; x.fillRect(0, 0, Wd, s.height);
  const LOOK = [['bass', 'trầm', '#c2410c'], ['mid', 'giữa (giọng, đàn)', '#1d4ed8'], ['high', 'cao', '#0f766e']], ROW = [['bass', 'trống trầm', '#c2410c'], ['snare', 'vỗ', '#1d4ed8'], ['hat', 'lách cách', '#0f766e']];
  let lx = L; for (const [, n, c] of LOOK) { x.fillStyle = c; x.fillRect(lx, 14, 18, 4); txt(n, lx + 24, 21, '#1d2433'); lx += 170; } txt('ba hàng vạch dưới: trống trầm, vỗ, lách cách. Vạch dọc: đầu ô nhịp, số là giây', lx, 21, '#5a6275');
  for (let r = 0; r < rows; r++) {
    const a = from + r * sec, b = a + sec, y0 = 36 + r * RH, top = y0 + 24, bot = top + 100, X = (t) => L + (t - a) / sec * (Wd - L - 10);
    x.save(); x.beginPath(); x.rect(L, y0, Wd - L - 10, RH); x.clip();
    for (const p of parts) if (p.to > a && p.from < b) { x.fillStyle = tint(p.id); x.fillRect(X(p.from), y0 + 2, X(p.to) - X(p.from) - 2, RH - 26); txt(p.id + '  mạnh ' + Math.round(p.power * 100), Math.max(L, X(p.from)) + 6, y0 + 18, '#1d2433', '800 14px Manrope'); }
    bars.forEach((t, i) => { if (t < a || t > b) return; x.fillStyle = i % 4 ? 'rgba(0,0,0,.08)' : 'rgba(0,0,0,.28)'; x.fillRect(X(t), top, 1, bot - top + 36); });
    for (const [k, , c] of LOOK) { x.strokeStyle = c; x.lineWidth = 1.6; x.beginPath(); for (let i = Math.max(0, Math.floor(a * 50)); i < Math.min(curves[k].length, b * 50); i++) x.lineTo(X(i / 50), bot - curves[k][i] / 99 * (bot - top)); x.stroke(); }
    ROW.forEach(([k, , c], j) => { for (const [t, v] of hits[k]) if (t >= a && t < b) { x.globalAlpha = .25 + .75 * v; x.fillStyle = c; x.fillRect(X(t), bot + 4 + j * 11, 2.5, 9); } }); x.globalAlpha = 1; x.restore();
    for (let i = 0; i < bars.length; i += 4) if (bars[i] >= a && bars[i] < b) txt(bars[i].toFixed(1), X(bars[i]), y0 + RH - 8, '#5a6275', '600 12px Manrope');
  }
  return s.toDataURL('image/jpeg', .9).slice(23);
}
