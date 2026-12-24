// Sở thích của người dùng, để ngoài skill nên cập nhật skill không mất. Càng cụ thể càng được ưu tiên:
// lời dặn cho phim này > padstudio.json của thư mục > so-thich.json của máy > mặc định của skill.
import fs from 'node:fs';
import path from 'node:path';

const FILES = { font: ['.ttf', '.otf', '.woff2'], logo: ['.png', '.jpg', '.jpeg', '.webp', '.svg'] };
const APPLY = ['voice', 'mix', 'lang', 'safe', 'fps', 'for'];
const readJson = (f, die) => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { die(`${f} hỏng: ${e.message}`); } };

export function makePrefs({ HOME, die }) {
  const machine = path.join(HOME, 'so-thich.json');
  // thư mục gần nhất, tính từ chỗ đặt phim trở lên, có padstudio.json
  const findFolder = (from) => {
    for (let d = path.resolve(from); ; d = path.dirname(d)) {
      if (fs.existsSync(path.join(d, 'padstudio.json'))) return path.join(d, 'padstudio.json');
      if (d === path.dirname(d)) return null;
    }
  };
  // gộp hai nơi; notes của cả hai đều giữ, phần của thư mục đứng sau nên được ưu tiên khi trái nhau
  function load(from) {
    const out = {}, notes = [];
    for (const [where, f] of [['toàn máy', machine], ['thư mục', findFolder(from)]]) {
      if (!f || !fs.existsSync(f)) continue;
      const { notes: n = [], ...rest } = readJson(f, die);
      for (const [k, v] of Object.entries(rest)) out[k] = { v: FILES[k] ? path.resolve(path.dirname(f), v) : v, where };
      for (const v of n) notes.push({ v, where });
    }
    return { set: out, notes };
  }

  function command([action = 'show', key, ...rest], here) {
    const f = here ? path.join(path.resolve(here === true ? '.' : here), 'padstudio.json') : machine, where = here ? 'thư mục ' + path.dirname(f) : 'toàn máy';
    if (action === 'show') {
      const { set, notes } = load(here && here !== true ? here : '.'), l = [...Object.entries(set).map(([k, q]) => `${k}: ${typeof q.v === 'string' ? q.v : JSON.stringify(q.v)}  (${q.where})`), ...notes.map((q) => `- ${q.v}  (${q.where})`)];
      return console.log(l.length ? l.join('\n') : 'chưa lưu sở thích nào');
    }
    const now = fs.existsSync(f) ? readJson(f, die) : {}, value = rest.join(' ');
    if (action === 'set') {
      if (!key || !value) die('cách dùng: prefs set voice "Trúc Ly" [--here thư_mục]');
      let v;
      try { v = JSON.parse(value); } catch { v = value; }
      if (key === 'size' && typeof v === 'string') { v = v.split('x').map(Number); if (v.length !== 2 || v.some((n) => !(n > 0) || n % 2)) die('size phải dạng 1080x1920, số chẵn'); }
      if (FILES[key]) {
        const src = path.resolve(String(v)), ext = path.extname(src).toLowerCase();
        if (!fs.existsSync(src) || !FILES[key].includes(ext)) die(`${key} phải là tệp ${FILES[key].join(', ')} có thật: ${src}`);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        v = key + '-rieng' + ext;
        if (path.join(path.dirname(f), v) !== src) fs.copyFileSync(src, path.join(path.dirname(f), v));
      }
      now[key] = v;
    } else if (action === 'note') {
      const text = [key, ...rest].filter(Boolean).join(' ');
      if (!text) die('cách dùng: prefs note "luôn kết bằng một câu hỏi"');
      now.notes = [...(now.notes || []).filter((n) => n !== text), text];
    } else if (action === 'unset') {
      if (key in now) delete now[key];
      else {
        const text = [key, ...rest].join(' ').toLowerCase(), left = (now.notes || []).filter((n) => !n.toLowerCase().includes(text));
        if (!key || left.length === (now.notes || []).length) die(`không thấy "${text}" trong sở thích của ${where}`);
        now.notes = left;
      }
      if (now.notes && !now.notes.length) delete now.notes;
    } else if (action === 'clear') { for (const k of Object.keys(now)) delete now[k]; }
    else die('prefs chỉ có: show, set, note, unset, clear');
    if (!Object.keys(now).length) { fs.rmSync(f, { force: true }); return console.log(`${where}: không còn sở thích nào`); }
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, JSON.stringify(now, null, 1) + '\n');
    console.log(`đã lưu cho ${where}: ${f}`);
  }

  // đưa sở thích vào film.json của phim mới; trả về những điều chỉ người viết phim mới làm được
  function apply(film, dir, flags) {
    const { set, notes } = load(path.dirname(dir)), told = [];
    for (const k of APPLY) if (set[k] && !(k === 'lang' && flags.lang)) film[k] = set[k].v;
    if (set.size && !flags.size) film.size = set.size.v;
    for (const k of Object.keys(FILES)) {
      if (!set[k]) continue;
      if (!fs.existsSync(set[k].v)) { told.push(`${k}: không còn tệp ${set[k].v}`); continue; }
      const name = path.basename(set[k].v);
      fs.copyFileSync(set[k].v, path.join(dir, name));
      if (k === 'font') film.font = name; else { film.images = [...(film.images || []), name]; told.push(`logo: đã chép ${name}, dùng img['${name}']`); }
    }
    for (const [k, q] of Object.entries(set)) if (!APPLY.includes(k) && !FILES[k] && k !== 'size') told.push(`${k}: ${typeof q.v === 'string' ? q.v : JSON.stringify(q.v)}`);
    return [...told, ...notes.map((n) => n.v)];
  }
  return { command, apply, load };
}
