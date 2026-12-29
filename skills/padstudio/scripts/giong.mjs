// Giọng đọc: mỗi câu có thể một giọng, chỉ đọc lại câu đã đổi. Ba nguồn có sẵn: VieNeu (tiếng Việt), Piper (nhiều ngôn ngữ), lệnh ngoài hoặc tệp tự thu.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { units } from './nghe.mjs';

// mô hình giọng nằm cùng chỗ với mọi thứ khác của skill, gỡ skill chỉ cần xoá một thư mục
const STYLE = { tu_nhien: 'tự nhiên', doc_truyen: 'kể chuyện', tin_tuc: 'tin tức' };

export function makeVoices({ HOME, SKILL, SR, conf, die, run, decode, pyExe }) {
  const win = process.platform === 'win32', PIPER = path.join(HOME, 'piper'), piperPy = path.join(PIPER, 'venv', win ? 'Scripts/python.exe' : 'bin/python');
  const modelHome = () => conf.hf || process.env.HF_HOME || path.join(HOME, 'hf');
  const catalog = JSON.parse(fs.readFileSync(path.join(SKILL, 'assets/giong.json'), 'utf8'));

  // giọng riêng người dùng đã lưu theo tên
  const OWN = path.join(HOME, 'giong-rieng'), ownFile = path.join(OWN, 'giong.json'), own = () => (fs.existsSync(ownFile) ? JSON.parse(fs.readFileSync(ownFile, 'utf8')) : {}), same = (a, b) => a.normalize().toLowerCase() === b.normalize().toLowerCase();
  function addOwn(name, file) {
    if (!name || !file) die('cách dùng: voices add "Giọng của tôi" toi.wav');
    if (catalog.some((v) => same(v[0], name))) die(`"${name}" trùng tên giọng có sẵn, hãy đặt tên khác`);
    if (!fs.existsSync(file)) die('không thấy ' + path.resolve(file));
    const len = decode(path.resolve(file)).length / SR;
    if (len < 3) die(`đoạn thu chỉ dài ${len.toFixed(1)} giây; cần 5-15 giây, một người nói, phòng yên tĩnh`);
    fs.mkdirSync(OWN, { recursive: true });
    const list = own(), to = crypto.createHash('md5').update(fs.readFileSync(file)).digest('hex').slice(0, 10) + '.wav', r = run('ffmpeg', ['-v', 'error', '-y', '-i', path.resolve(file), '-t', '20', '-ac', '1', '-ar', String(SR), path.join(OWN, to)]);
    if (r.status) die('không đọc được đoạn thu: ' + r.stderr);
    for (const k of Object.keys(list)) if (same(k, name)) delete list[k];
    fs.writeFileSync(ownFile, JSON.stringify({ ...list, [name]: to }, null, 1));
    console.log(`đã lưu giọng "${name}". Dùng: "voice": "${name}"`);
  }
  function removeOwn(name) {
    const list = own(), k = Object.keys(list).find((x) => same(x, name || ''));
    if (!k) die(`không có giọng riêng "${name}". Có: ${Object.keys(list).join(', ') || 'chưa có giọng nào'}`);
    const f = list[k];
    delete list[k];
    fs.writeFileSync(ownFile, JSON.stringify(list, null, 1));
    if (!Object.values(list).includes(f)) fs.rmSync(path.join(OWN, f), { force: true });
    console.log(`đã xoá giọng "${k}"`);
  }

  // "Trúc Ly" hoặc {engine,name,...}; tên dạng en_US-... là giọng Piper
  const spec = (v, base) => {
    if (v === false || v === null) return { engine: 'none' };
    const o = typeof v === 'string' ? { name: v } : { ...v };
    const mine = o.name && !o.sample && !o.engine && Object.entries(own()).find(([k]) => same(k, o.name));
    if (mine) o.sample = path.join(OWN, mine[1]);
    if (!o.engine) o.engine = o.cmd ? 'cmd' : /^[a-z]{2,3}_[A-Z]{2}-/.test(o.name || '') ? 'piper' : o.name || o.sample ? 'vieneu' : base?.engine || 'vieneu';
    return o;
  };

  function read({ dir, film }) {
    const base = film.voice === undefined ? { engine: 'vieneu' } : spec(film.voice), cd = path.join(dir, 'clips'), todo = [];
    const items = film.lines.map((l) => {
      const v = l.voice === undefined ? base : spec(l.voice, base), say = l.say || l.text, speed = l.speed ?? v.speed ?? base.speed ?? 1, pitch = l.pitch ?? v.pitch ?? 0;
      if (!(Math.abs(pitch) <= 8)) die(`câu "${l.id}": pitch là số nửa cung, từ -8 đến 8`);
      if (!['vieneu', 'piper', 'cmd', 'files', 'none'].includes(v.engine)) die(`câu "${l.id}": engine phải là vieneu, piper, cmd, files hoặc none`);
      if (v.engine === 'none' || v.engine !== 'files' && !say?.trim()) return { l };
      const own = ['wav', 'mp3', 'm4a', 'ogg'].map((x) => path.join(cd, l.id + '.' + x)).find((f) => fs.existsSync(f));
      if (v.engine === 'files') { if (!own && !say?.trim()) return { l }; if (!own) die(`thiếu clips/${l.id}.wav`); return { l, f: own, speed, pitch, who: ['files', v.name, ...(l.phone ? ['phone'] : [])].join('|') }; }
      let mark = null;
      if (v.sample) { const s = path.resolve(dir, v.sample); if (!fs.existsSync(s)) die('không thấy mẫu giọng ' + s); mark = crypto.createHash('md5').update(fs.readFileSync(s)).digest('hex'); }
      const key = [v.engine, v.name, v.cmd, v.seed, l.take, say, ...(mark ? [mark] : [])];
      const f = path.join(cd, `${l.id}-${crypto.createHash('md5').update(JSON.stringify(key)).digest('hex').slice(0, 8)}.wav`);
      if (!fs.existsSync(f)) todo.push({ v, text: say, out: f });
      return { l, f, speed, pitch, who: [v.engine, v.name, v.sample, pitch, ...(l.phone ? ['phone'] : [])].join('|') };
    });
    if (todo.length) {
      fs.mkdirSync(cd, { recursive: true });
      console.log(`đọc ${todo.length} câu mới...`);
      const vn = todo.filter((q) => q.v.engine === 'vieneu');
      if (vn.length) vieneu(vn.map((q) => ({ text: q.text, out: q.out, name: q.v.name, sample: q.v.sample && path.resolve(dir, q.v.sample) })));
      for (const q of todo) {
        if (q.v.engine === 'piper') piper(q);
        if (q.v.engine === 'cmd') {
          const txt = q.out + '.txt', fill = { text_file: txt, out: q.out, voice: q.v.name || '' };
          fs.writeFileSync(txt, q.text);
          const a = q.v.cmd.map((x) => x.replace(/\{(text_file|out|voice)\}/g, (_, k) => fill[k]).replace('{text}', () => q.text)), r = run(a[0], a.slice(1), { cwd: dir, input: q.v.stdin ? q.text : undefined });
          fs.rmSync(txt);
          if (r.status || !fs.existsSync(q.out)) die('lệnh đọc giọng hỏng: ' + (r.error?.message || r.stderr || r.stdout));
        }
      }
    }
    let p = film.lead;
    const T = {}, parts = [], fast = [];
    for (const { l, f, speed, pitch, who } of items) {
      const s = l.text || '', cjk = (s.match(/[\u3040-\u30ff\u4e00-\u9fff]/g) || []).length, words = s.split(/\s+/).filter(Boolean).length;
      let len;
      if (f) {
        let a = decode(f, speed, pitch, l.phone), i = 0, j = a.length - 1;
        while (i < j && Math.abs(a[i]) < .012) i++;
        while (j > i && Math.abs(a[j]) < .012) j--;
        a = a.subarray(Math.max(0, i - 1200), j + 3600);
        parts.push([p, a, l.id, f, { who, speed, units: units(l.say || s, film.lang ?? 'vi') }]);
        len = a.length / SR;
        if ((film.lang ?? 'vi') === 'vi' && words > 4 && words / len > 5.6) fast.push({ kind: 'ĐỌC NHANH', who: l.id, note: `${(words / len).toFixed(1)} tiếng mỗi giây; đặt "speed" thấp hơn hoặc cắt bớt lời`, at: p });
      } else len = l.dur ?? Math.max(1.4, cjk ? cjk / 4.5 : words / 2.8 + .3);
      T[l.id] = [+p.toFixed(3), +(p + len).toFixed(3)];
      p += len + (l.gap ?? (f || s.trim() ? .6 : 0)); // đoạn không lời thì nối liền nhau
    }
    const D = +(film.duration ?? (film.lines.length ? T[film.lines.at(-1).id][1] + film.tail : 10)).toFixed(3), timing = { D, lines: T };
    const last = parts.at(-1)?.[2], end = last ? D - T[last][1] : 9;
    if (end < 1.8 && !film.hardEnd) fast.push({ kind: 'KẾT CỤT', who: last, note: `phim tắt ${end.toFixed(1)} giây sau tiếng nói cuối; để "tail" 2-3,5 giây cho hình và nhạc kết trọn, hoặc "hardEnd": true nếu cố ý`, at: D - end });
    fs.writeFileSync(path.join(dir, 'timing.json'), JSON.stringify(timing));
    return { timing, parts, fast };
  }

  function vieneu(items) {
    const py = pyExe();
    if (!py) die('chưa cài giọng tiếng Việt. Chạy: node hh.mjs doctor --voice, hoặc đặt "voice": false');
    const env = { ...process.env, PYTHONUTF8: '1', HF_HOME: modelHome() };
    const r = run(py, [path.join(SKILL, 'scripts/vieneu_doc.py')], { env, input: JSON.stringify({ items }), stdio: ['pipe', 'inherit', 'pipe'] });
    if (r.status) die('VieNeu hỏng:\n' + (r.stderr || '').slice(-1500));
  }

  function piper({ v, text, out }) {
    if (!v.name) die('giọng Piper cần "name", ví dụ en_US-lessac-medium; xem: node hh.mjs voices en');
    if (!fs.existsSync(piperPy) || !fs.existsSync(path.join(PIPER, 'giong', v.name + '.onnx'))) die(`chưa có giọng ${v.name}. Chạy: node hh.mjs doctor --voice ${v.name}`);
    const txt = out + '.txt';
    fs.writeFileSync(txt, text.replace(/\s*\n\s*/g, ' '));
    const r = run(piperPy, ['-m', 'piper', '-m', v.name, '--data-dir', path.join(PIPER, 'giong'), '-f', out, '--input-file', txt], { env: { ...process.env, PYTHONUTF8: '1' } });
    fs.rmSync(txt);
    if (r.status || !fs.existsSync(out)) die('Piper hỏng:\n' + (r.error?.message || r.stderr || '').slice(-1500));
    console.log('  ' + v.name + ': ' + text);
  }

  const findPython = () => ['python3', 'python', 'py'].find((x) => run(x, ['-c', 'import sys;sys.exit(sys.version_info<(3,10))']).status === 0) || die('cần Python 3.10 trở lên để cài giọng đọc');
  const install = (dir, exe, ...pk) => {
    if (!fs.existsSync(exe) && run(findPython(), ['-m', 'venv', dir], { stdio: 'inherit' }).status) die('không tạo được môi trường Python');
    if (run(exe, ['-m', 'pip', 'install', '-q', ...pk], { stdio: 'inherit' }).status) die('pip cài hỏng');
  };
  function installPiper(name) {
    if (!/^[a-z]{2,3}_[A-Z]{2}-[\w-]+$/.test(name)) die(`tên giọng "${name}" sai; xem danh sách: node hh.mjs voices en`);
    const store = path.join(PIPER, 'giong');
    fs.mkdirSync(store, { recursive: true });
    if (!fs.existsSync(piperPy) || run(piperPy, ['-c', 'import piper']).status) { console.log('đang cài Piper...'); install(path.join(PIPER, 'venv'), piperPy, 'piper-tts==1.3.0'); }
    if (!fs.existsSync(path.join(store, name + '.onnx')) && run(piperPy, ['-m', 'piper.download_voices', name, '--download-dir', store], { stdio: 'inherit' }).status) die('không tải được giọng ' + name);
    console.log('sẵn sàng: "voice": "' + name + '"');
  }

  // danh sách giọng; demo: đọc thử từng giọng rồi mở được bằng trình duyệt
  async function list(lang, demo) {
    if (!lang || lang === 'vi') {
      for (const k of Object.keys(own())) console.log(`${k.padEnd(15)} giọng riêng`);
      for (const g of ['nữ', 'nam']) for (const v of catalog.filter((x) => x[1] === g)) console.log(`${v[0].padEnd(15)} ${g}, ${v[2]}, ${STYLE[v[3]]}`);
      if (!demo) return console.log('\nnghe thử tất cả: node hh.mjs voices --demo\nngôn ngữ khác: node hh.mjs voices en');
      const dir = path.join(HOME, 'nghe-thu'), say = typeof demo === 'string' ? demo : 'Xin chào! Hôm nay, chúng ta cùng tìm hiểu vì sao bầu trời lại có màu xanh nhé.', id = crypto.createHash('md5').update(say).digest('hex').slice(0, 6);
      fs.mkdirSync(dir, { recursive: true });
      const items = catalog.map((v, i) => ({ v, file: `${id}-${i}.wav` })), todo = items.filter((q) => !fs.existsSync(path.join(dir, q.file)));
      if (todo.length) vieneu(todo.map((q) => ({ text: say, name: q.v[0], out: path.join(dir, q.file) })));
      const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
      fs.writeFileSync(path.join(dir, 'index.html'), `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nghe thử giọng đọc</title><style>body{font:17px/1.5 system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;color:#1d2433;background:#fbfaf7}h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:32px 0 6px}p{color:#5a6275;margin:0}div{display:grid;grid-template-columns:150px 1fr 300px;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #e6e2d8}span{color:#5a6275}audio{width:100%;height:36px}@media(max-width:620px){div{grid-template-columns:1fr 1fr}audio{grid-column:1/3}}</style><h1>Nghe thử giọng đọc</h1><p>“${esc(say)}”</p>${['nữ', 'nam'].map((g) => `<h2>Giọng ${g}</h2>` + items.filter((q) => q.v[1] === g).map((q) => `<div><b>${q.v[0]}</b><span>${q.v[2]}, ${STYLE[q.v[3]]}</span><audio controls preload="none" src="${q.file}"></audio></div>`).join('')).join('')}</html>`);
      return console.log('\nmở bằng trình duyệt để nghe:', path.join(dir, 'index.html'));
    }
    const r = await fetch('https://huggingface.co/rhasspy/piper-voices/resolve/main/voices.json').catch(() => null);
    if (!r?.ok) die('không tải được danh sách giọng Piper');
    const all = Object.values(await r.json()), hit = all.filter((v) => [v.language.family, v.language.code].includes(lang) || v.language.name_english.toLowerCase() === lang.toLowerCase());
    if (!hit.length) return console.log('chưa có giọng cho', lang + '. Có:', [...new Set(all.map((v) => v.language.family))].sort().join(' '));
    for (const v of hit) console.log(`${v.key.padEnd(34)} ${v.language.name_english} (${v.language.country_english})${v.num_speakers > 1 ? `, ${v.num_speakers} người` : ''}`);
    console.log('\ncài một giọng: node hh.mjs doctor --voice <tên>   nghe thử: https://rhasspy.github.io/piper-samples');
  }

  return { read, list, addOwn, removeOwn, modelHome, installListen: () => { if (!pyExe()) die('cài giọng tiếng Việt trước: doctor --voice'); install('', pyExe(), 'faster-whisper'); console.log('đang tải mô hình nghe...'); if (run(pyExe(), [path.join(SKILL, 'scripts/nghe.py'), 'vi'], { env: { ...process.env, PYTHONUTF8: '1', HF_HOME: modelHome() }, stdio: 'inherit' }).status) die('không tải được mô hình nghe'); }, installPiper, installVieneu: () => { const v = path.join(HOME, 'venv'); console.log('đang cài VieNeu-TTS vào', v); install(v, path.join(v, win ? 'Scripts/python.exe' : 'bin/python'), 'vieneu', 'soundfile'); } };
}
