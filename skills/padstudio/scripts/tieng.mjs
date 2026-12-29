// Tiếng động thu thật, giấy phép CC0: bốn gói của rubberduck trên OpenGameArt và bộ gõ của VSCO 2, chỉ tải gói được dùng; tiếng con vật, bước chân, nơi chốn (nhóm thu/) nằm sẵn trong assets/tieng-thu.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { settle } from './do-ngoai.mjs';

const OGA = 'https://opengameart.org/sites/default/files/';
const VSCO = 'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/440300901dfe9275fd84e0b7763af1f8443ae62e/VSCO 1 Percussion/';
const PACKS = {
  vat: { zip: OGA + '100-CC0-SFX_0.zip', sha: 'a5c135878c132f1c59cca54e60061c296cd0ac27ad031ca2c41b8cd5cab3c706' },
  nuoc: { zip: OGA + 'water-splash-slime-sfx.zip', sha: '7cd39abb49d4362a37ba18dc0e454c7dc1d08029d4e5b683149046bc237b2eba' },
  nen: { zip: OGA + 'sfx_loops.zip', sha: '9c013474c7e56192a0d1b2840535a1e1d8b93166948d4a9f7136bb6c3d5421cd' },
  do: { zip: OGA + '80-CC0-RPG-SFX_0.zip', sha: '1c2f06ff4e8563b5b8b745b23cf213c1474142a69bb82bd8f5e10d9b3f7a7bbd' },
};
const SINGLE = {
  'go/chuong-gio-len': 'varMetal/various/windchimes_asc1.wav', 'go/chuong-gio-xuong': 'varMetal/various/windchimes_desc1.wav', 'go/chuong-gio': 'varMetal/various/windchimes_random.wav',
  'go/chum-choe-dang-len': 'varMetal/Cymbals/susp/susp_hit_softmall_roll2_cresc.wav', 'go/chum-choe': 'varMetal/Cymbals/susp/susp_hit_softmall_mp.wav', 'go/chuong-ngua': 'varMetal/various/sleighbell1_shake1.wav',
  'go/cay-chuong': 'varMetal/various/bell_tree_scrape2.wav', 'go/cong': 'varMetal/Gong/gong_hit_f.wav', 'go/tam-giac': 'varMetal/triangle/1/triangle1_hit_mf_pt2.wav',
  'go/trong-lon_01': 'drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_ff_1.wav', 'go/trong-lon_02': 'drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_ff_2.wav', 'go/trong-lon-khe': 'drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_mf_1.wav',
  'go/trong-con_01': 'drums/snare/drum3_marching/snare3_f_1.wav', 'go/trong-con_02': 'drums/snare/drum3_marching/snare3_f_2.wav', 'go/trong-con-khe': 'drums/snare/drum3_marching/snare3_mp_1.wav', 'go/trong-con-don': 'drums/snare/drum2/snare2_nosnare_roll_ff_1.wav',
};

// danh mục có sẵn trong skill để tra và dò lỗi mà không cần tải: tên -> số giây
export const CATALOG = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/tieng.json'), 'utf8'));
export const isReal = (name) => name in CATALOG;

const get = async (url) => {
  const r = await fetch(encodeURI(url), { headers: { 'user-agent': 'explainer-video-tool/1.0' } }).catch((e) => { throw Error(`không tải được ${url}: ${e.cause?.code || e.message}`); });
  if (!r.ok) throw Error(`không tải được ${url}: mã ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
};

// đọc zip tối giản, chỉ lấy tệp âm thanh và bỏ mọi đường dẫn thư mục
function unzip(b, dir) {
  let e = b.length - 22;
  while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw Error('gói tiếng động hỏng');
  let p = b.readUInt32LE(e + 16);
  for (let n = b.readUInt16LE(e + 10); n--;) {
    const how = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20), nl = b.readUInt16LE(p + 28), at = b.readUInt32LE(p + 42);
    const name = path.posix.basename(b.toString('utf8', p + 46, p + 46 + nl)), from = at + 30 + b.readUInt16LE(at + 26) + b.readUInt16LE(at + 28), raw = b.subarray(from, from + size);
    if (/^[\w-]+\.ogg$/.test(name)) fs.writeFileSync(path.join(dir, name), how ? zlib.inflateRawSync(raw) : raw);
    p += 46 + nl + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
}

// trả về đường dẫn tệp của một tiếng, tải gói chứa nó nếu chưa có
export async function soundFile(name, home) {
  const [pack, one] = name.split('/'), dir = path.join(home, 'tieng', pack);
  if (pack === 'thu') return path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/tieng-thu', one + '.ogg');
  if (SINGLE[name]) {
    const f = path.join(dir, one + '.wav');
    if (!fs.existsSync(f)) { fs.mkdirSync(dir, { recursive: true }); const b = await get(VSCO + SINGLE[name]); const tmp = `${f}.${process.pid}.tai`; fs.writeFileSync(tmp, b); settle(tmp, f); }
    return f;
  }
  if (!fs.existsSync(dir)) {
    console.log(`tải gói tiếng "${pack}" (chỉ một lần)...`);
    const b = await get(PACKS[pack].zip);
    if (crypto.createHash('sha256').update(b).digest('hex') !== PACKS[pack].sha) throw Error(`gói tiếng "${pack}" không đúng bản đã kiểm, đã bỏ`);
    fs.mkdirSync(path.join(home, 'tieng'), { recursive: true });
    const tmp = fs.mkdtempSync(path.join(home, 'tieng', 'tai-'));
    try { unzip(b, tmp); settle(tmp, dir); } catch (e) { fs.rmSync(tmp, { recursive: true, force: true }); throw e; }
  }
  return path.join(dir, one + '.ogg');
}
