// Đồ dùng cho phim 3D: three.js (MIT) và đồ miễn phí của Poly Haven (CC0). Chỉ tải khi phim cần.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const VERSION = '0.188.0';
const INTEGRITY = 'sha512-GaivmqgAanchd5Jcw3qV2BY6HwWjkJsYDIuG7MHFNAiVFqrJJjgUtZR+wfCNNIfoWb7pFGcI5nywzfeyvCamYg==';
const API = 'https://api.polyhaven.com/';
const HEADERS = { 'user-agent': 'explainer-video-tool/1.0' };

export const THREE_DIR = (home) => path.join(home, 'three-' + VERSION);

const fetchBytes = async (url) => {
  const r = await fetch(url, { headers: HEADERS }).catch((e) => { throw Error(`không tải được ${url}: ${e.cause?.code || e.message}`); });
  if (!r.ok) throw Error(`không tải được ${url}: mã ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
};
const api = async (q) => JSON.parse(await fetchBytes(API + q));

export async function ensureThree(home) {
  const dir = THREE_DIR(home);
  if (fs.existsSync(path.join(dir, 'build/three.module.js'))) return;
  console.log('tải three.js (4,5 MB, chỉ một lần)...');
  const tgz = await fetchBytes(`https://registry.npmjs.org/three/-/three-${VERSION}.tgz`);
  if ('sha512-' + crypto.createHash('sha512').update(tgz).digest('base64') !== INTEGRITY) throw Error('three.js tải về không đúng bản gốc, đã bỏ');
  fs.mkdirSync(home, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(home, 'tai-'));
  try {
    fs.writeFileSync(path.join(tmp, 'three.tgz'), tgz);
    const r = spawnSync('tar', ['-xzf', 'three.tgz'], { cwd: tmp, encoding: 'utf8' });
    if (r.status) throw Error('không giải nén được three.js: ' + (r.error?.message || r.stderr));
    fs.renameSync(path.join(tmp, 'package'), dir);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const KIND = ['hdris', 'textures', 'models'];

export async function findAsset(words, type) {
  if (type && !KIND.includes(type)) throw Error('--type phải là ' + KIND.join(', '));
  const all = await api('assets' + (type ? '?t=' + type : ''));
  const ws = words.toLowerCase().split(/\s+/).filter(Boolean);
  return Object.entries(all).map(([id, a]) => {
    const name = (id + ' ' + a.name).toLowerCase(), tags = [...(a.tags || []), ...(a.categories || [])].join(' ').toLowerCase();
    const starts = (s, w) => s.split(/[\s_-]+/).some((x) => x.startsWith(w));
    const hits = ws.map((w) => (starts(name, w) ? 3 : starts(tags, w) ? 1 : 0));
    return { id, name: a.name, type: KIND[a.type], size: a.type === 2 && a.dimensions ? (a.dimensions[2] / 1000).toFixed(2) + ' m' : '', score: hits.includes(0) ? 0 : hits.reduce((p, q) => p + q, 0), pop: a.download_count || 0 };
  }).filter((a) => a.score).sort((p, q) => q.score - p.score || q.pop - p.pop).slice(0, 25);
}

// tên tệp do máy chủ gửi về nên phải nằm trong thư mục của món đồ
const inside = (dir, rel) => {
  const f = path.resolve(dir, rel);
  if (!f.startsWith(path.resolve(dir) + path.sep)) throw Error('đường dẫn lạ trong đồ 3D: ' + rel);
  return f;
};

export async function getAsset(film, id, res) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw Error(`tên đồ 3D "${id}" không hợp lệ`);
  const dir = path.join(film, 'do-3d', id), list = path.join(dir, 'nguon.json');
  if (fs.existsSync(list)) return `đã có ${id}`;
  const info = await api('info/' + id), all = await api('files/' + id), files = {}, todo = [];
  const pick = (o) => o && (o[res] || o[['2k', '1k', '4k'].find((k) => o[k])]);
  const want = (key, f, rel = path.posix.basename(new URL(f.url).pathname)) => { if (key) files[key] = rel; todo.push([rel, f]); };
  if (info.type === 0) want('hdri', pick(all.hdri).hdr);
  else if (info.type === 2) {
    const g = pick(all.gltf).gltf;
    want('gltf', g);
    for (const [rel, f] of Object.entries(g.include || {})) want(null, f, rel);
  } else {
    for (const [key, name] of [['diff', 'Diffuse'], ['nor', 'nor_gl'], ['arm', 'arm'], ...(all.arm ? [] : [['rough', 'Rough']])]) if (all[name]) want(key, pick(all[name]).jpg);
    if (!files.diff) throw Error(`${id} không có ảnh bề mặt dùng được`);
  }
  let bytes = 0;
  await Promise.all(todo.map(async ([rel, f]) => {
    const to = inside(dir, rel), b = await fetchBytes(f.url);
    if (f.md5 && crypto.createHash('md5').update(b).digest('hex') !== f.md5) throw Error('tệp tải về bị hỏng: ' + rel);
    bytes += b.length;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, b);
  }));
  fs.writeFileSync(list, JSON.stringify({ id, name: info.name, by: Object.keys(info.authors || {}), from: 'https://polyhaven.com/a/' + id, license: 'CC0', files }, null, 1));
  return `đã tải ${id} (${info.name}, ${(bytes / 1e6).toFixed(1)} MB, CC0)`;
}
