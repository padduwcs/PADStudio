// Trộn giọng, nhạc và tiếng động. Tiếng tổng hợp nằm ngay đây; tiếng thu thật ở tieng.mjs, nhạc ở nhac.mjs.
import fs from 'node:fs';
import {loadInstruments,strike,reverb,compose,moodInstruments,midi,INSTRUMENT_NAMES,MOOD_LIST} from './nhac.mjs';
import {isReal,soundFile,CATALOG} from './tieng.mjs';
import {oddLines,clarity,sunken,lifts,levels as loud} from './nghe.mjs';
export const SR=48000;const TAU=2*Math.PI;
const noise=(n,seed)=>{const a=new Float32Array(n);let s=seed*2654435761>>>0||1;for(let i=0;i<n;i++){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;a[i]=s/2147483648-1}return a};
const biq=(x,type,f)=>{const w=TAU*Math.min(f,SR*.45)/SR,cs=Math.cos(w),al=Math.sin(w)/1.4142,k=type==='lo'?[(1-cs)/2,1-cs]:[(1+cs)/2,-(1+cs)],a0=1+al,b0=k[0]/a0,b1=k[1]/a0,a1=-2*cs/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;const y=new Float32Array(x.length);for(let i=0;i<x.length;i++){const v=b0*x[i]+b1*x1+b0*x2-a1*y1-a2*y2;x2=x1;x1=x[i];y2=y1;y1=v;y[i]=v}return y};
const band=(x,lo,hi)=>biq(biq(x,'hi',lo),'lo',hi);
const gen=(d,f)=>{const n=Math.ceil(d*SR),a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=f(i/SR);return a};
const lpf=(a,b,u)=>a+(b-a)*u;
const HIT={
 pluck:({f=523.25,d=.9})=>gen(d,u=>(Math.sin(TAU*f*u)+.35*Math.sin(2*TAU*f*u)+.12*Math.sin(3*TAU*f*u))*Math.exp(-u*6/d*.9)*Math.min(1,u*400)*Math.min(1,(d-u)*50)),
 bell:({f=880,d=1.8})=>gen(d,u=>(Math.sin(TAU*f*u)+.5*Math.sin(TAU*f*2.76*u)*Math.exp(-u*4)+.25*Math.sin(TAU*f*5.4*u)*Math.exp(-u*9))*Math.exp(-u*3)*Math.min(1,u*600)*Math.min(1,(d-u)*50)),
 drop:({f=560,d=.16})=>gen(d,u=>Math.sin(TAU*(f*u+f*3*u*u))*Math.exp(-u*26)*Math.min(1,u*900)),
 tick:({f=2200})=>gen(.05,u=>Math.sin(TAU*f*u)*Math.exp(-u*120)),
 thud:({f=70,d=.5})=>{const z=biq(noise(Math.ceil(d*SR),5),'lo',500);return gen(d,u=>(Math.sin(TAU*(f*u+f*.12*(1-Math.exp(-u*18))))+.5*(z[u*SR|0]||0)*Math.exp(-u*30))*Math.exp(-u*9)*Math.min(1,u*500))},
 whoosh:({d=.7,lo=300,hi=3500})=>{const n=Math.ceil(d*SR),a=band(noise(n,9),lo,hi);for(let i=0;i<n;i++)a[i]*=Math.sin(Math.PI*i/n)**2*2;return a},
 thunder:({d=6,far=.5})=>{const n=Math.ceil(d*SR),r=biq(noise(n,21),'lo',lpf(260,90,far)),k=band(noise(n,33),180,lpf(2600,500,far)),roll=[0,.5,1.1,1.9,2.6].map((x,i)=>[x*(1+far*.5),[1,.7,.85,.5,.35][i]]);return gen(d,u=>{const i=u*SR|0;let e=0;for(const[x,g]of roll)if(u>x)e+=g*Math.min(1,(u-x)*lpf(60,6,far))*Math.exp(-(u-x)*1.5);return(r[i]*2.2*e+k[i]*.55*(1-far*.7)*Math.exp(-u*5)*Math.min(1,u*300))*Math.min(1,(d-u)*1.2)})},
 chord:({notes=[261.63,329.63,392,523.25],d=2.4})=>gen(d,u=>notes.reduce((s,f)=>s+Math.sin(TAU*f*u)+.35*Math.sin(2*TAU*f*u),0)/2*Math.exp(-u*2.3)*Math.min(1,u*300)*Math.min(1,(d-u)*20))};
const VOL={pluck:.1,bell:.06,drop:.06,tick:.05,thud:.3,thunder:.55,whoosh:.12,chord:.11,flow:.12,rain:1,wind:1,pad:1,hum:1,file:.25};
// tiếng nền kéo dài: n mẫu, seed khác nhau cho hai tai
const BED={rain:(n,s)=>{const a=band(noise(n,s),500,7000),b=band(noise(n,s+1),120,500);return a.map((v,i)=>v*.05+b[i]*.05)},
 wind:(n,s)=>{const a=band(noise(n,s),120,700);return a.map((v,i)=>{const u=i/SR;return v*.09*(.55+.3*Math.sin(TAU*.11*u+s)+.15*Math.sin(TAU*.27*u))})},
 flow:(n,s,{lo=250,hi=1500})=>{const a=band(noise(n,s),lo,hi);return a.map((v,i)=>{const u=i/SR;return v*(1+.5*Math.sin(TAU*5.3*u+3*Math.sin(TAU*.9*u)))})},
 hum:(n,s,{f=60})=>Float32Array.from({length:n},(_,i)=>{const u=i/SR;return .03*(Math.sin(TAU*f*u)+.5*Math.sin(TAU*2*f*u+.3)+.25*Math.sin(TAU*3*f*u))}),
 pad:(n,s,{notes=[130.81,196,261.63,329.63]})=>{const a=new Float32Array(n);notes.forEach((f,k)=>{for(let i=0;i<n;i++){const u=i/SR;a[i]+=.008*Math.sin(TAU*f*u+.6*Math.sin(TAU*.13*u+k+s*.2))}});return a}};
export const SOUNDS = Object.keys(VOL);

// f và notes nhận cả tần số (Hz) lẫn tên nốt như play(): 440 hay 'A4'
const hz = (v) => (typeof v === 'string' && !/^[\d.]+$/.test(v) ? 440 * 2 ** ((midi(v) - 69) / 12) : +v);
const tuned = (q) => ({ ...q, ...(q.f === undefined ? {} : { f: hz(q.f) }), ...(q.notes === undefined || q.s[0] === '@' ? {} : { notes: [].concat(typeof q.notes === 'string' ? q.notes.trim().split(/[\s+]+/) : q.notes).map(hz) }) });
// lỗi viết sai tên trong film.js, tìm được mà không cần tải gì
export function cueProblem(q) {
  if (q.s === '@music') return /\.\w{2,4}$/.test(q.mood) || MOOD_LIST.some((m) => m.name === q.mood) ? '' : `không có nhạc "${q.mood}"; có: ${MOOD_LIST.map((m) => m.name).join(', ')}, hoặc tên tệp nhạc`;
  if (q.s === '@play') {
    if (!INSTRUMENT_NAMES.includes(q.inst)) return `không có nhạc cụ "${q.inst}"; có: ${INSTRUMENT_NAMES.join(', ')}`;
    try { q.notes.trim().split(/\s+/).forEach((n) => n === '-' || n.split('+').forEach(midi)); } catch (e) { return e.message; }
    return '';
  }
  if (SOUNDS.includes(q.s) || isReal(q.s)) {
    try { const t = tuned(q), bad = ['at', 'to', 'g', 'pan', 'd', 'f', 'rate', 'in', 'out', 'lo', 'hi', 'far'].find((k) => t[k] !== undefined && !Number.isFinite(+t[k])) || (t.notes?.some((v) => !(v > 0)) && 'notes'); return bad ? `tiếng "${q.s}": ${bad} không phải là số` : ''; } catch (e) { return e.message; }
  }
  const near = Object.keys(CATALOG).filter((n) => n.split('/')[0] === q.s.split('/')[0]);
  return `không có tiếng "${q.s}"; có: ${near.length ? [...new Set(near.map((n) => n.replace(/_\d+$/, '_..')))].join(', ') : SOUNDS.join(', ') + ', hoặc tiếng thật (lệnh sounds)'}`;
}

const rms = (a, i = 0, j = a.length) => { let e = 0; for (let k = i; k < j; k++) e += a[k] * a[k]; return Math.sqrt(e / Math.max(1, j - i)); };
// mức to nhất trong các đoạn ngắn: gần với cách tai nghe tiếng động
const loudest = (a, w = 2400) => { let m = 0; for (let i = 0; i < a.length; i += w) m = Math.max(m, rms(a, i, Math.min(a.length, i + w))); return m; };
// số lần đỉnh sóng bị cắt phẳng (nhiều mẫu liền nhau cùng nằm sát mức cao nhất) trong mỗi giây
const flatTops = (a, pk) => { let c = 0, run = 0; for (const v of a) { if (Math.abs(v) > pk * .998) { if (++run === 6) c++; } else run = 0; } return c / (a.length / SR); };
const db = (x) => 20 * Math.log10(Math.max(x, 1e-6));

// parts: [giây bắt đầu, mẫu âm, id câu]; levels: âm lượng riêng {voice, music, sfx}
export async function mixAudio({ D, cues, parts, out, load, load2 = (f) => { const a = load(f); return [a, a]; }, home, levels = {}, lifted }) {
  if (!cues.length && !parts.length) return null;
  const n = Math.ceil(D * SR), pair = () => [new Float32Array(n), new Float32Array(n)], music = pair(), sfx = pair(), hall = pair(), voice = new Float32Array(n), files = {}, notes = [];
  for (const q of cues) { const p = cueProblem(q); if (p) throw Error(p); }
  cues = cues.map(tuned);
  const spans = parts.map(([at, a]) => [at, at + a.length / SR]), songs = cues.filter((q) => q.s === '@music');
  await loadInstruments([...songs.filter((q) => !/\.\w{2,4}$/.test(q.mood)).flatMap((q) => moodInstruments(q.mood)), ...cues.filter((q) => q.s === '@play').map((q) => q.inst)], home, load);

  // tiếng kéo dài: vào dần, tắt dần, và đường âm lượng env
  const lay = ([L, R], a, b, q, g, from, to) => {
    const i0 = Math.max(0, Math.round(from * SR)), m = Math.min(n, Math.round(to * SR)) - i0, e = q.env && [...q.env].sort((x, y) => x[0] - y[0]), fi = q.in ?? (q.s === '@music' && q.skip ? .02 : .4), fo = q.out ?? .5, p = q.pan || 0, gl = Math.min(1, 1 - p) * g, gr = Math.min(1, 1 + p) * g;
    let k = 0;
    for (let i = 0; i < m && i < a.length; i++) {
      const u = i / SR;
      let v = Math.min(1, fi ? u / fi : 1, fo ? (m / SR - u) / fo : 1);
      if (e) { const x = from + u; while (k < e.length - 1 && x > e[k + 1][0]) k++; const s = e[k], z = e[Math.min(k + 1, e.length - 1)]; v *= x <= s[0] ? s[1] : x >= z[0] ? z[1] : s[1] + (z[1] - s[1]) * (x - s[0]) / (z[0] - s[0]); }
      L[i0 + i] += a[i] * v * gl;
      R[i0 + i] += b[i] * v * gr;
    }
  };
  // lặp một đoạn thu cho đủ dài, nối chồng để không nghe chỗ cắt
  const loop = (a, m) => {
    if (a.length >= m) return a.subarray(0, m);
    const o = new Float32Array(m), x = Math.min(SR * .4 | 0, a.length >> 2), step = a.length - x;
    for (let at = 0; at < m; at += step) for (let i = 0; i < a.length && at + i < m; i++) o[at + i] += a[i] * Math.min(1, at ? i / x : 1, (a.length - i) / x);
    return o;
  };

  // mỗi tiếng động vẽ riêng ra solo rồi mới cộng vào bản chung, để đo xem nó có bị chìm không
  const solo = pair(), tries = [], join = (q, into, last) => {
    const i0 = Math.max(0, Math.round((q.at - .5) * SR)), i1 = Math.min(n, Math.round(last * SR)), from = q.to === undefined ? q.at - .05 : Math.max(q.at - .05, (q.at + Math.min(D, q.to)) / 2 - 1.5), a = Math.max(0, Math.round(from * SR)), b = Math.min(n, a + 3 * SR);
    if (b > a) tries.push({ q, a, own: Float32Array.from({ length: b - a }, (_, i) => (solo[0][a + i] + solo[1][a + i]) / 2) });
    for (let c = 0; c < 2; c++) { for (let i = i0; i < i1; i++) { if (!Number.isFinite(solo[c][i])) throw Error(`tiếng "${q.inst || q.s}" ở giây ${q.at.toFixed(1)} tính ra số hỏng, sẽ làm cả phim mất tiếng ở đó; xem lại các tham số`); into[c][i] += solo[c][i]; } solo[c].fill(0, i0, i1); }
  };
  // tiếng nền ngắn mà có tiếng lẻ nổi lên (một con chim, một cú gõ) thì nghe lại vài lần là tai nhận ra, dù ở nhiều cảnh; mưa, máy chạy đều thì không
  const beds = new Map(), again = (a, q, who) => {
    const w = SR / 10, e = [], b = beds.get(who) || { at: q.at, heard: 0, len: a.length / SR };
    if (!b.heard) { for (let i = 0; i + w <= a.length; i += w) e.push(db(rms(a, i, i + w))); e.sort((x, y) => x - y); b.uneven = e.length > 9 && e[e.length * .9 | 0] - e[e.length * .1 | 0] > 12; }
    const before = b.heard;
    b.heard += Math.min(D, q.to) - q.at;
    beds.set(who, b);
    return before; // số giây của đoạn thu này đã phát ở các cảnh trước
  };
  let seed = 7;
  // một bài ghép từ nhiều đoạn nối nhau: cả chuỗi chung một độ to, không thì chỗ nối nhảy to nhỏ
  const chain = new Map(), isFile = (q) => /\.\w{2,4}$/.test(q.mood), until = (q) => Math.min(D, q.to ?? D);
  for (const q of songs.filter(isFile).sort((x, y) => x.at - y.at)) { const c = [...new Set(chain.values())].find((l) => l[0].mood === q.mood && Math.abs(q.at - until(l.at(-1))) < .5) || []; c.push(q); chain.set(q, c); }
  const level = (l) => Math.max(...[0, 1].map((ch) => { let e = 0, m = 0; for (const q of l) { const x = load2(q.mood)[ch], i0 = Math.round((q.skip || 0) * SR), i1 = Math.min(x.length, i0 + Math.round((until(q) - q.at) * SR)); for (let i = i0; i < i1; i++) e += x[i] * x[i]; m += i1 - i0; } return Math.sqrt(e / Math.max(1, m)); }));
  for (const q of cues) {
    seed += 10;
    const g = q.g ?? 1, p = q.pan || 0, end = Math.min(D, q.to ?? D);
    if (q.s === '@music') {
      const t = pair();
      if (/\.\w{2,4}$/.test(q.mood)) { const [a, b] = load2(q.mood).map((x) => { const y = x.subarray(Math.round((q.skip || 0) * SR)); if (!y.length) throw Error(`${q.mood}: skip dài hơn cả bài`); return loop(y, Math.ceil((end - q.at) * SR)); }); lay(t, a, b, { in: q.skip ? .25 : .02, out: 2.5, ...q }, 1, q.at, end); }
      else {
        for (const [inst, k, at, dur, v] of compose(q.mood, { ...q, from: q.at, to: end, speech: spans })) strike(...t, inst, k, at, dur, v);
        reverb(...t, { wet: .24 });
        const all = t.map((c) => c.slice()); t.forEach((c) => c.fill(0));
        lay(t, all[0], all[1], { in: 0, out: q.out ?? 1.8, env: q.env }, 1, 0, end);
      }
      const a = Math.round(q.at * SR), b = Math.round(end * SR), k = (parts.length ? .05 : .1) * g / Math.max(1e-6, chain.get(q)?.length > 1 ? level(chain.get(q)) : Math.max(rms(t[0], a, b), rms(t[1], a, b)));
      for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) music[c][i] += t[c][i] * k;
      continue;
    }
    if (q.s === '@play') {
      q.notes.trim().split(/\s+/).forEach((x, i) => { if (x !== '-') for (const y of x.split('+')) strike(...solo, q.inst, midi(y), q.at + i * (q.gap ?? .14), q.d ?? 1.2, .75 * g, p); });
      join(q, hall, D);
      continue;
    }
    if (isReal(q.s)) {
      const f = await soundFile(q.s, home), key = q.s + '@' + (q.rate || 1);
      if (!files[key]) { const a = load(f, q.rate || 1), k = .1 / Math.max(1e-6, loudest(a)); files[key] = a.map((v) => v * k); }
      let a = files[key];
      if (q.to !== undefined) { const before = again(a, q, q.s), x = q.s.startsWith('thu/') && a.length > 10 * SR ? Math.round(before * SR) % a.length : 0; if (x) { const o = new Float32Array(a.length); o.set(a.subarray(x)); o.set(a.subarray(0, x), a.length - x); a = o; } /* nền dài: cảnh sau nghe tiếp, không quay lại con chim đầu tiên */ a = loop(a, Math.ceil((end - q.at) * SR)); lay(solo, a, a, q, g * .3, q.at, end); } else lay(solo, a, a, { ...q, in: 0, out: .02 }, g, q.at, Math.min(D, q.at + a.length / SR));
      join(q, sfx, Math.max(end, q.at) + .1);
      continue;
    }
    // tệp riêng không có `to` là một tiếng chạm: vào ngay, dài bằng tệp, về cùng độ to với tiếng thật
    if (q.s === 'file' && q.to === undefined) {
      const ab = q.rate ? [load(q.src, q.rate)] : load2(q.src), k = .1 / Math.max(1e-6, ...ab.map((x) => loudest(x))), len = ab[0].length / SR;
      lay(solo, ab[0], ab[1] || ab[0], { ...q, in: q.in ?? 0, out: q.out ?? .02 }, g * k, q.at, Math.min(D, q.at + len));
      join(q, sfx, q.at + len + .1);
      continue;
    }
    const vol = g * VOL[q.s];
    if (HIT[q.s]) { const a = HIT[q.s](q); lay(solo, a, a, { pan: p, in: 0, out: 0 }, vol, q.at, q.at + a.length / SR); join(q, sfx, q.at + a.length / SR + .1); continue; }
    const m = Math.round((end - q.at) * SR);
    if (m <= 0) continue;
    if (q.s === 'file') { const ab = (q.rate ? [load(q.src, q.rate)] : load2(q.src)).map((x, i) => (i || again(x, q, q.src), loop(x, m))); lay(solo, ab[0], ab[1] || ab[0], q, vol, q.at, end); } else lay(solo, BED[q.s](m, seed, q), BED[q.s](m, seed + 3, q), q, vol, q.at, end);
    join(q, sfx, end + .1);
  }
  if (cues.some((q) => q.s === '@play')) reverb(...hall, { wet: .22 });

  // mọi câu về cùng độ lớn, nên nhiều giọng nghe vẫn đều
  const heard = parts.map(([at, a, id]) => {
    const pk = a.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    let e = 0, c = 0;
    for (const v of a) if (Math.abs(v) > pk * .06) { e += v * v; c++; }
    const lvl = Math.sqrt(e / Math.max(1, c)), k = .13 / Math.max(lvl, .004), i0 = Math.round(at * SR);
    for (let i = 0; i < a.length && i0 + i < n; i++) voice[i0 + i] += a[i] * k;
    return { id, at, len: a.length / SR, lvl, flat: flatTops(a, pk) };
  });

  const L = new Float32Array(n), R = new Float32Array(n), rest = new Float32Array(n), song = new Float32Array(n), hits = new Float32Array(n), duck = new Float32Array(n), up = 1 / (SR * .08), dn = 1 / (SR * .35), V = levels.voice ?? 1, M = levels.music ?? 1, X = levels.sfx ?? 1;
  let q = 0;
  for (let i = 0; i < n; i++) {
    q = Math.max(0, Math.min(1, q + (Math.abs(voice[i]) > .012 ? (1 - q) * up * 6 : -q * dn)));
    const m = M * (1 - .6 * q), x = X * (1 - .4 * q), l = music[0][i] * m + (sfx[0][i] + hall[0][i]) * x, r = music[1][i] * m + (sfx[1][i] + hall[1][i]) * x;
    rest[i] = (l + r) / 2;
    song[i] = (music[0][i] + music[1][i]) / 2 * m;
    hits[i] = rest[i] - song[i];
    duck[i] = x;
    L[i] = l + voice[i] * V;
    R[i] = r + voice[i] * V;
  }

  const heardCues = tries.map(({ q, a, own }) => { const mine = own.map((v, i) => v * duck[a + i]); return { at: q.at, who: q.inst || q.s, g: q.g ?? 1, clear: clarity(mine, mine.map((v, i) => rest[a + i] + voice[a + i] * V - v), SR) }; });
  // tiếng động bị chìm thì tự nâng lên vừa đủ nghe rồi trộn lại một lần
  if (lifted === undefined) {
    const up = lifts(heardCues), k = new Map(tries.map(({ q }, i) => [q, up[i]])), count = up.filter((v) => v > 1.05).length;
    if (count) return mixAudio({ D, cues: cues.map((q) => (k.get(q) > 1.05 ? { ...q, g: (q.g ?? 1) * k.get(q) } : q)), parts, out, load, load2, home, levels, lifted: count });
  }

  // nghe bằng số: những lỗi tai người nhận ra ngay
  const over = L.reduce((s, v, i) => s + (Math.abs(v) > 1.1 || Math.abs(R[i]) > 1.1 ? 1 : 0), 0) / n;
  if (over > .0005) notes.push({ kind: 'TIẾNG BỊ VỠ', who: 'bản trộn', note: `${(over * 100).toFixed(2)}% thời gian quá to; giảm g của tiếng động`, at: L.findIndex((v) => Math.abs(v) > 1.1) / SR });
  for (const h of heard) {
    const a = Math.round(h.at * SR), b = Math.min(n, a + Math.round(h.len * SR)), w = 2400;
    let ev = 1e-9, er = 1e-9; // chỉ đo lúc đang phát ra tiếng nói, không tính chỗ ngắt
    for (let i = a; i < b; i += w) { const v = rms(voice, i, Math.min(b, i + w)); if (v > .03) { ev += v * v; er += rms(rest, i, Math.min(b, i + w)) ** 2; } }
    const gap = db(Math.sqrt(ev) * V) - db(Math.sqrt(er));
    if (h.lvl < .012) notes.push({ kind: 'GIỌNG QUÁ NHỎ', who: h.id, note: 'bản thu gốc rất nhỏ, kéo to lên sẽ lộ tiếng ồn', at: h.at });
    if (h.flat > 4) notes.push({ kind: 'GIỌNG BỊ VỠ', who: h.id, note: 'bản thu gốc bị cắt đỉnh, nên thu lại', at: h.at });
    if (gap < 8) notes.push({ kind: 'NHẠC LẤN GIỌNG', who: h.id, note: `giọng chỉ to hơn nền ${gap.toFixed(1)} dB, nên từ 8; giảm g của nhạc hoặc tiếng nền lúc này`, at: h.at });
  }
  notes.push(...oddLines(parts, SR));
  notes.push(...sunken(heardCues));
  for (const [who, b] of beds) if (b.uneven && b.heard > b.len * 2.5) notes.push({ kind: 'LẶP LỘ', who, note: `đoạn thu chỉ ${b.len.toFixed(0)} giây mà cả phim phát ${Math.round(b.heard)} giây, người nghe sẽ nhận ra; dùng bản dài hơn, hoặc để một nền đều rất khẽ rồi rải tiếng lẻ cách nhau không đều`, at: b.at });
  let from = 0;
  for (let i = 0; i <= n; i += 4800) {
    const still = i < n && rms(L, i, Math.min(n, i + 4800)) < .0012;
    if (!still) { if ((i - from) / SR >= 2.5) notes.push({ kind: 'IM LẶNG', who: 'cả phim', note: `${((i - from) / SR).toFixed(1)} giây không có tiếng gì`, at: from / SR }); from = i + 4800; }
  }

  const b = Buffer.alloc(44 + n * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.tanh(L[i] * 1.15) * .9 * 32767 | 0, 44 + i * 4); b.writeInt16LE(Math.tanh(R[i] * 1.15) * .9 * 32767 | 0, 46 + i * 4); }
  fs.writeFileSync(out, b);
  return { notes, voice: parts.length ? db(rms(voice)) : null, back: db(rms(rest)), cues: heardCues, lifted: lifted || 0, lanes: { voice: loud(voice.map((v) => v * V), SR, .05), music: loud(song, SR, .05), sfx: loud(hits, SR, .05) } };
}
