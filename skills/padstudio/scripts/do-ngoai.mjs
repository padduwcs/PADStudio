// Đồ mượn từ bên ngoài: thư viện vẽ và phông chữ. Phiên bản khoá cứng, giấy phép cho dùng thương mại, chỉ tải khi phim cần.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const HEADERS = { 'user-agent': 'explainer-video-tool/1.0' };
export const fetchBytes = async (url) => {
  const r = await fetch(url, { headers: HEADERS }).catch((e) => { throw Error(`không tải được ${url}: ${e.cause?.code || e.message}`); });
  if (!r.ok) throw Error(`không tải được ${url}: mã ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
};

// đưa đồ vừa tải vào chỗ dùng chung. Hai phim cùng tải một thứ thì phim xong sau dùng luôn bản của phim xong trước
export const settle = (from, to) => {
  try { fs.renameSync(from, to); } catch (e) {
    if (!fs.existsSync(to)) throw e;
    fs.rmSync(from, { recursive: true, force: true });
  }
};

// tải một gói npm về máy, so với dấu kiểm đã ghi sẵn rồi mới dùng
export async function ensurePackage(home, { name, version, integrity }, probe, note) {
  const dir = path.join(home, `${name}-${version}`);
  if (fs.existsSync(path.join(dir, probe))) return dir;
  console.log(`tải ${note} (chỉ một lần)...`);
  const tgz = await fetchBytes(`https://registry.npmjs.org/${name}/-/${name}-${version}.tgz`);
  if ('sha512-' + crypto.createHash('sha512').update(tgz).digest('base64') !== integrity) throw Error(`${name} tải về không đúng bản gốc, đã bỏ`);
  fs.mkdirSync(home, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(home, 'tai-'));
  try {
    fs.writeFileSync(path.join(tmp, 'goi.tgz'), tgz);
    const r = spawnSync('tar', ['-xzf', 'goi.tgz'], { cwd: tmp, encoding: 'utf8' });
    if (r.status) throw Error(`không giải nén được ${name}: ` + (r.error?.message || r.stderr));
    settle(path.join(tmp, 'package'), dir);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return dir;
}

// Thư viện gọi bằng tên trong "libs" của film.json. Thêm một thư viện: ghi phiên bản, dấu kiểm (npm view <gói> dist.integrity), tệp chạy được bằng thẻ script, và một dòng trong THIRD_PARTY.md
const LIBS = {
  paint: { at: '/s/engine/tranh.js', about: 'dựng hình cong, ống thuôn, viền (tranh-ve.md); màu bột, màu nước, in ít màu, sơn, giấy, nét tay (chat-lieu.md); có sẵn, không phải tải' },
  rough: { name: 'roughjs', version: '4.6.6', file: 'bundled/rough.js', about: 'nét vẽ tay, tô gạch: rough.canvas, rough.generator (luôn đặt seed)', integrity: 'sha512-ZUz/69+SYpFN/g/lUlo2FXcIjRkSu3nDarreVdGGndHEBJ6cXPdKguS8JGxwj5HA5xIbVKSmLgr5b3AWxtRfvQ==' },
  'd3-array': { name: 'd3-array', version: '3.2.5', file: 'dist/d3-array.min.js', about: 'gom nhóm, thống kê số liệu: d3.rollup, d3.bin...', integrity: 'sha512-Th8qGXoBalmWsstpkuhmBuTsBQIFqYOJtjlBvNVvBfJ8E3uYusBUwUR8HU20U0qKKQkgCvKyR1YjiozWadk5QA==' },
  'd3-geo': { name: 'd3-geo', version: '3.1.2', file: 'dist/d3-geo.min.js', needs: ['d3-array'], about: 'phép chiếu bản đồ, đường bay trên mặt cầu: d3.geoPath, d3.geoOrthographic...', integrity: 'sha512-5R8ZgDQorIxmauv7R6gpE/ndz+Z0qAZssigq0aXFdvPHdY41RqtW02jrRUQAL724NdPABYXo1+gQEGBBr7uKNg==' },
  topojson: { name: 'topojson-client', version: '3.1.0', file: 'dist/topojson-client.min.js', about: 'đọc dữ liệu bản đồ TopoJSON', integrity: 'sha512-605uxS6bcYxGXw9qi62XyrV6Q3xwbndjachmNxu8HWTtVPxZfEJN9fd/SZS1Q54Sn2y0TMyMxFj/cJINqGHrKw==' },
};
export const LIB_LIST = Object.entries(LIBS).map(([k, v]) => `${k}: ${v.about}`);

// trả về địa chỉ các tệp cần nạp, đúng thứ tự: thư viện trong bảng (/l/...) hoặc tệp .js trong thư mục phim (/f/...)
export async function prepareLibs(home, filmDir, names = []) {
  const urls = [], add = async (n) => {
    if (/\.js$/.test(n)) {
      const f = path.resolve(filmDir, n);
      if (!f.startsWith(path.resolve(filmDir) + path.sep) || !fs.existsSync(f)) throw Error(`"libs": không thấy ${n} trong thư mục phim`);
      return void (urls.includes('/f/' + n) || urls.push('/f/' + n));
    }
    const q = LIBS[n];
    if (!q) throw Error(`"libs": không có thư viện "${n}". Có sẵn:\n${LIB_LIST.map((x) => '  ' + x).join('\n')}\nThư viện khác: tải bản chạy bằng thẻ script vào thư mục phim rồi ghi tên tệp .js`);
    if (q.at) return void (urls.includes(q.at) || urls.push(q.at));
    for (const k of q.needs || []) await add(k);
    await ensurePackage(home, q, q.file, `${q.name} ${q.version}`);
    const u = `/l/${q.name}-${q.version}/${q.file}`;
    if (!urls.includes(u)) urls.push(u);
  };
  for (const n of names) await add(n);
  return urls;
}

// Phông chữ của Google Fonts, giấy phép OFL. Tệp nằm trong thư mục font/ của phim nên phim không phụ thuộc mạng.
const FONTS_AT = 'https://raw.githubusercontent.com/google/fonts/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/';
export const readFonts = (film) => { const f = path.join(film, 'font/fonts.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; };

// đọc METADATA.pb: chọn tệp chữ đứng; phông biến thiên thì một tệp đủ mọi độ đậm
export function pickFont(meta) {
  const name = /^name:\s*"([^"]+)"/m.exec(meta)?.[1], subsets = [...meta.matchAll(/^subsets:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const upright = [...meta.matchAll(/^fonts\s*\{([\s\S]*?)^\}/gm)].map((m) => m[1]).filter((b) => /style:\s*"normal"/.test(b)).map((b) => ({ w: +/weight:\s*(\d+)/.exec(b)[1], file: /filename:\s*"([^"]+)"/.exec(b)[1] }));
  const wght = [...meta.matchAll(/^axes\s*\{([\s\S]*?)^\}/gm)].map((m) => m[1]).find((b) => /tag:\s*"wght"/.test(b));
  const files = {};
  if (wght && upright.length) files[`${parseInt(/min_value:\s*([\d.]+)/.exec(wght)[1])} ${parseInt(/max_value:\s*([\d.]+)/.exec(wght)[1])}`] = upright[0].file;
  else for (const { w, file } of upright) if (upright.length < 3 || [400, 700, 800].includes(w)) files[w] = file;
  return { name, subsets, files };
}
export async function getFont(film, name, lang = 'vi') {
  const id = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!id) throw Error('thiếu tên phông');
  const meta = await fetchBytes(FONTS_AT + id + '/METADATA.pb').catch((e) => { throw /404/.test(e.message) ? Error(`Google Fonts không có phông "${name}" dùng tự do; kiểm lại tên ở fonts.google.com`) : e; });
  const q = pickFont(String(meta)), dir = path.join(film, 'font', id);
  if (!q.name || !Object.keys(q.files).length) throw Error(`không đọc được thông tin phông "${name}"`);
  fs.mkdirSync(dir, { recursive: true });
  const entry = {};
  await Promise.all([...Object.entries(q.files), [null, 'OFL.txt']].map(async ([w, file]) => {
    if (path.basename(file) !== file) throw Error('tên tệp phông lạ: ' + file);
    const to = file.replace(/[^\w.-]/g, '_');
    fs.writeFileSync(path.join(dir, to), await fetchBytes(FONTS_AT + id + '/' + encodeURIComponent(file)));
    if (w) entry[w] = `font/${id}/${to}`;
  }));
  fs.writeFileSync(path.join(film, 'font/fonts.json'), JSON.stringify({ ...readFonts(film), [q.name]: entry }, null, 1));
  const missing = lang === 'vi' && !q.subsets.includes('vietnamese');
  return `đã có phông "${q.name}", độ đậm ${Object.keys(entry).join(', ')}. Cả phim: "font": "${q.name}" trong film.json; một dòng chữ: txt(...,{font:'${q.name}'})${missing ? '\nCẢNH BÁO: phông này không có dấu tiếng Việt, chữ có dấu sẽ rơi sang phông khác. Chọn phông khác nếu phim có chữ Việt.' : ''}`;
}
