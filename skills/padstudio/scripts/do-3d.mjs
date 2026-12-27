// Đồ dùng cho phim 3D: three.js (MIT) và đồ miễn phí của Poly Haven (CC0). Chỉ tải khi phim cần.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ensurePackage, fetchBytes } from './do-ngoai.mjs';

const VERSION = '0.188.0';
const INTEGRITY = 'sha512-GaivmqgAanchd5Jcw3qV2BY6HwWjkJsYDIuG7MHFNAiVFqrJJjgUtZR+wfCNNIfoWb7pFGcI5nywzfeyvCamYg==';
const API = 'https://api.polyhaven.com/';

export const THREE_DIR = (home) => path.join(home, 'three-' + VERSION);

const api = async (q) => JSON.parse(await fetchBytes(API + q));

export const ensureThree = (home) => ensurePackage(home, { name: 'three', version: VERSION, integrity: INTEGRITY }, 'build/three.module.js', 'three.js, 4,5 MB');

const KIND = ['hdris', 'textures', 'models'];

// nhân vật có khung xương và 76 động tác sẵn, KayKit của Kay Lousberg (CC0), khoá theo bản
const KAYKIT = 'https://raw.githubusercontent.com/KayKit-Game-Assets/';
const pack = (repo, commit, dir, names) => names.map((n) => [n.toLowerCase(), { file: n + '.glb', url: `${KAYKIT}${repo}/${commit}/addons/${dir}/Characters/gltf/${n}.glb` }]);
export const ACTORS = Object.fromEntries([
  ...pack('KayKit-Character-Pack-Adventures-1.0', '672074b73ba276876a19e8816ecdc5241817ab47', 'kaykit_character_pack_adventures', ['Barbarian', 'Knight', 'Mage', 'Rogue', 'Rogue_Hooded']),
  ...pack('KayKit-Character-Pack-Skeletons-1.0', '15b62b9bad122f72926c10fb14d622c73819fa54', 'kaykit_character_pack_skeletons', ['Skeleton_Mage', 'Skeleton_Minion', 'Skeleton_Rogue', 'Skeleton_Warrior']),
]);

export async function findAsset(words, type) {
  const people = Object.keys(ACTORS).filter((k) => words.toLowerCase().split(/\s+/).some((w) => w && (k.split('_').some((x) => x.startsWith(w)) || /^(character|people|person|human|actors?|rigged)$/.test(w)))).map((k) => ({ id: k, name: 'nhân vật có khung xương, dùng g.actor', type: 'actors', size: '' }));
  if (type === 'actors') return people;
  if (type && !KIND.includes(type)) throw Error('--type phải là ' + KIND.join(', ') + ', actors');
  const all = await api('assets' + (type ? '?t=' + type : ''));
  const ws = words.toLowerCase().split(/\s+/).filter(Boolean);
  return [...people, ...Object.entries(all).map(([id, a]) => {
    const name = (id + ' ' + a.name).toLowerCase(), tags = [...(a.tags || []), ...(a.categories || [])].join(' ').toLowerCase();
    const starts = (s, w) => s.split(/[\s_-]+/).some((x) => x.startsWith(w));
    const hits = ws.map((w) => (starts(name, w) ? 3 : starts(tags, w) ? 1 : 0));
    return { id, name: a.name, type: KIND[a.type], size: a.type === 2 && a.dimensions ? (a.dimensions[2] / 1000).toFixed(2) + ' m' : '', score: hits.includes(0) ? 0 : hits.reduce((p, q) => p + q, 0), pop: a.download_count || 0 };
  }).filter((a) => a.score).sort((p, q) => q.score - p.score || q.pop - p.pop).slice(0, 25)];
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
  if (ACTORS[id]) {
    const q = ACTORS[id], b = await fetchBytes(q.url);
    if (b.toString('latin1', 0, 4) !== 'glTF') throw Error('tệp tải về bị hỏng: ' + q.file);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, q.file), b);
    fs.writeFileSync(list, JSON.stringify({ id, name: q.file, by: ['Kay Lousberg'], from: 'https://kaylousberg.com', license: 'CC0', files: { gltf: q.file } }, null, 1));
    return `đã tải ${id} (KayKit, ${(b.length / 1e6).toFixed(1)} MB, CC0). Dùng: g.actor('${id}')`;
  }
  const info = await api('info/' + id), all = await api('files/' + id), files = {}, todo = [];
  const pick = (o) => o && (o[res] || o[['2k', '1k', '4k'].find((k) => o[k])]);
  const want = (key, f, rel = path.posix.basename(new URL(f.url).pathname)) => { if (key) files[key] = rel; todo.push([rel, f]); };
  if (info.type === 0) want('hdri', pick(all.hdri).hdr);
  else if (info.type === 2) {
    if (!all.gltf) throw Error(`${id} không có bản glTF nên không dùng được; chọn món khác bằng lệnh find`);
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
