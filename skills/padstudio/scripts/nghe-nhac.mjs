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

// ---- từng nốt nhạc: ở mỗi cao độ, chỗ âm lượng vọt lên là một nốt mới. Rõ nhất với piano, đàn gảy, nhạc cụ ít tiếng chồng nhau
const LO = 28, HI = 100, SPLIT = 57;
export function pickNotes(a, SR) {
  const M = HI - LO + 1, n = Math.floor(a.length / SR * FPS), E = Array.from({ length: M }, () => new Float32Array(n)), flux = new Float64Array(n), old = new Float64Array(N / 2);
  // nốt trầm nằm sát nhau trên phổ nên nghe bằng khung dài gấp đôi. Mỗi đỉnh phổ chỉ thuộc về một phím đàn
  for (const low of [false, true]) {
    const q = Math.max(1, Math.round(SR / (low ? 6000 : 12000))), sr = SR / q, x = new Float32Array(Math.floor(a.length / q)), hz = sr / N;
    for (let i = 0; i < x.length; i++) { let v = 0; for (let k = 0; k < q; k++) v += a[i * q + k]; x[i] = v / q; }
    for (let i = 0; i < n; i++) {
      const g = spectrum(x, Math.round(i * sr / FPS) - N / 2);
      for (let k = 3; k < N / 2 - 1; k++) if (g[k] > g[k - 1] && g[k] >= g[k + 1]) {
        const l = Math.log(g[k - 1] + 1e-9), c = Math.log(g[k] + 1e-9), r = Math.log(g[k + 1] + 1e-9), m = Math.round(69 + 12 * Math.log2((k + .5 * (l - r) / (l - 2 * c + r || 1)) * hz / 440));
        if (m >= LO && m <= HI && m < SPLIT === low && g[k] > E[m - LO][i]) E[m - LO][i] = g[k];
      }
      if (!low) for (let k = 1; k < N / 2; k++) { flux[i] += Math.max(0, g[k] - old[k]); old[k] = g[k]; }
    }
  }
  const most = new Float32Array(n), near = new Float32Array(n); for (let i = 0; i < n; i++) for (let m = 0; m < M; m++) most[i] = Math.max(most[i], E[m][i]);
  for (let i = 0; i < n; i++) for (let k = Math.max(0, i - 10); k < Math.min(n, i + 40); k++) near[i] = Math.max(near[i], most[k]);
  const top = pct(most, .98) || 1, raw = [];
  for (let m = 0; m < M; m++) {
    const e = E[m], w = m + LO < SPLIT ? 9 : 5, mean = (p, q) => { let s = 0; for (let k = p; k < q; k++) s += e[k] || 0; return s / (q - p); };
    const rise = new Float32Array(n); for (let i = w + 4; i < n - w - 8; i++) { const b = mean(i - w - 4, i - w), c = mean(i + w, i + w + 6); rise[i] = c > top * .02 && c > near[i] * .1 ? Math.log((c + top * .003) / (b + top * .003)) : 0; }
    for (let i = w; i < n - 20; i++) if (rise[i] > .5) {
      let b = i; while (i < n - 20 && rise[i] > .5) { if (rise[i] > rise[b]) b = i; i++; }
      // tiếng gõ đầu nốt vang khắp phổ rồi tắt ngay: nốt thật thì còn ngân
      const v = mean(b + w, b + w + 6), later = mean(b + w + 6, b + w + 12); if (later > v * .45) raw.push({ m, i: b, v, r: rise[b] });
    }
  }
  // hoạ âm: vang cùng lúc với một nốt trầm hơn, đúng khoảng cách hoạ âm và không to hơn mức hoạ âm thường có thì là tiếng của chính nốt trầm đó
  const HARM = { 12: .8, 19: .6, 24: .5, 28: .4, 31: .35, 34: .3, 36: .3, 38: .25, 40: .2 };
  const keep = raw.filter((h) => !raw.some((b) => Math.abs(b.i - h.i) <= 8 && h.v < b.v * (HARM[h.m - b.m] || (Math.abs(h.m - b.m) === 1 ? .5 : 0)))), loudest = pct(keep.map((h) => h.v), .95) || 1;
  // giờ vang lên lấy theo chỗ cả phổ tăng mạnh nhất gần đó: chính xác hơn từng cao độ
  return keep.map((h) => {
    let b = h.i; for (let k = Math.max(0, h.i - 7); k <= Math.min(n - 1, h.i + 7); k++) if (flux[k] > flux[b]) b = k;
    const next = Math.min(n, ...keep.filter((o) => o.m === h.m && o.i > h.i).map((o) => o.i)); let e = h.i + 12; while (e < next && E[h.m][e] > h.v * .16) e++;
    return [+(b / FPS + .022).toFixed(3), h.m + LO, +Math.min(1, h.v / loudest).toFixed(2), +((e - h.i) / FPS).toFixed(2)];
  }).sort((p, r) => p[0] - r[0] || p[1] - r[1]);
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
    hits: { bass: hits(bass, .12, .3), snare: hits(snare, .12, .4), hat: hits(hat, .07, .3) }, curves: { all: curve(loud, .97, .16), bass: curve(sum(0, 5), .97, .2), mid: curve(sum(6, 15), .97, .16), high: curve(sum(18, NB), .97, .24) }, spec, notes: pickNotes(a, SR) };
}

export const strength = (p) => p < .35 ? 'rất êm' : p < .55 ? 'êm' : p < .75 ? 'vừa' : p < .9 ? 'mạnh' : 'mạnh nhất';
export const tellSong = (s) => [`${s.D.toFixed(1)} giây, ${s.bpm} phách mỗi phút${s.steady ? '' : ' (nhịp co giãn, theo từng phách)'}; phách 1 ở giây ${s.beats[0].toFixed(2)}${s.sure < .25 ? ', CHƯA CHẮC phách nào là phách 1' : ''}`,
  ...s.parts.map((p) => `  ${p.id.padEnd(4)}${p.from.toFixed(2).padStart(7)} - ${p.to.toFixed(2).padEnd(7)}${String(p.bars).padStart(3)} ô  ${strength(p.power)}${p.rise > .1 ? ', dâng dần' : p.rise < -.1 ? ', lắng dần' : ''}`), ...(s.breaks.length ? ['chỗ ngắt trước khi nhạc vào lại: ' + s.breaks.map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(', ')] : [])].join('\n');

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
