// Trang nghe thử nhạc nền, nhạc cụ và tiếng thật, mở bằng trình duyệt.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { mixAudio } from './mix.mjs';
import { MOOD_LIST, INSTRUMENT_NAMES } from './nhac.mjs';
import { CATALOG, soundFile } from './tieng.mjs';

export async function soundPage(home, load) {
  const dir = path.join(home, 'nghe-thu');
  fs.mkdirSync(dir, { recursive: true });
  const make = async (name, D, cues) => {
    const wav = path.join(dir, name + '.wav'), out = path.join(dir, name + '.mp3');
    await mixAudio({ D, cues, parts: [], out: wav, load, home });
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-16:TP=-1.5', '-b:a', '160k', out], { encoding: 'utf8', windowsHide: true });
    fs.rmSync(wav);
    if (r.status) throw Error('ffmpeg: ' + (r.error?.message || r.stderr));
    return name + '.mp3';
  };
  const row = (a, b, src) => `<div><b>${a}</b><span>${b}</span><audio controls preload="none" src="${src}"></audio></div>`, moods = [], tools = [], real = {};
  for (const m of MOOD_LIST) { moods.push(row(m.name, m.about, await make('nhac-' + m.name, 26, [{ s: '@music', mood: m.name, at: 0 }]))); console.log('  nhạc', m.name); }
  for (const i of INSTRUMENT_NAMES) tools.push(row(i, 'đô mi sol đô', await make('nhac-cu-' + i, 4, [{ s: '@play', inst: i, notes: { cellos: 'C3 E3 G3 C4', bass: 'C2 E2 G2 C3', horn: 'C3 E3 G3 C4' }[i] || 'C5 E5 G5 C6', at: .3, gap: .45 }])));
  for (const n of Object.keys(CATALOG)) (real[n.split('/')[0]] ??= []).push(`<button data-src="${path.relative(dir, await soundFile(n, home)).replaceAll('\\', '/')}">${n.split('/')[1]}</button>`);
  const title = { vat: 'Đồ vật (vat/...)', nuoc: 'Nước (nuoc/...)', nen: 'Âm nền kéo dài (nen/...)', do: 'Đồ dùng (do/...)', go: 'Bộ gõ (go/...)', thu: 'Con vật, bước chân, nơi chốn (thu/...)' }, page = path.join(dir, 'am-thanh.html');
  fs.writeFileSync(page, `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nghe thử nhạc và tiếng động</title><style>body{font:17px/1.5 system-ui,sans-serif;max-width:820px;margin:40px auto;padding:0 20px;color:#1d2433;background:#fbfaf7}h1{font-size:26px;margin:0}h2{font-size:18px;margin:34px 0 8px}p{color:#5a6275;margin:4px 0}div{display:grid;grid-template-columns:120px 1fr 320px;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #e6e2d8}span{color:#5a6275}audio{width:100%;height:36px}button{font:inherit;font-size:15px;margin:0 6px 6px 0;padding:6px 10px;border:1px solid #d5d0c3;border-radius:6px;background:#fff;color:inherit;cursor:pointer}button:hover,button:focus-visible{border-color:#b5651d}@media(max-width:640px){div{grid-template-columns:1fr 1fr}audio{grid-column:1/3}}</style><h1>Nghe thử nhạc và tiếng động</h1><p>Nói tên bạn thích cho AI, ví dụ “dùng nhạc mo-mang”.</p><h2>Nhạc nền</h2>${moods.join('')}<h2>Nhạc cụ</h2>${tools.join('')}${Object.entries(real).map(([k, l]) => `<h2>${title[k]}</h2>${l.join('')}`).join('')}<script>let a;document.onclick=e=>{const s=e.target.dataset.src;if(s){a?.pause();a=new Audio(s);a.play()}}</script></html>`);
  return page;
}
