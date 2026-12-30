// Đoạn video đặt vào phim: tách thành từng khung ảnh trong out/, để hình ở giây nào cũng lấy ra được ngay và luôn giống nhau.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const MAX = 6e8; // mỗi tab giữ mọi khung (còn nén) trong RAM
const run = (exe, args) => spawnSync(exe, args, { encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true });

export function prepareClips(dir, names = [], size) {
  const clips = {};
  for (const name of new Set(names)) {
    const full = path.resolve(dir, name);
    if (!full.startsWith(path.resolve(dir) + path.sep) || !fs.existsSync(full)) throw Error(`"videos": không thấy ${name} trong thư mục phim`);
    const s = fs.statSync(full), key = [s.size, Math.round(s.mtimeMs), ...size, 1].join('-');
    const sub = 'out/doan-' + name.replace(/[^\p{L}\d]+/gu, '_'), to = path.join(dir, sub), note = path.join(to, 'doan.json');
    let q;
    try { q = JSON.parse(fs.readFileSync(note, 'utf8')); } catch { /* chưa tách */ }
    if (q?.key !== key) {
      const look = run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,width,height,pix_fmt,avg_frame_rate,color_space:stream_tags=alpha_mode', '-of', 'json', full]);
      const v = look.status === 0 && JSON.parse(look.stdout).streams?.[0];
      if (!v) throw Error(`"videos": không đọc được hình trong ${name}`);
      const [a, b] = (v.avg_frame_rate || '').split('/').map(Number), fps = Math.min(60, Math.max(1, a / b || 25));
      const webm = Object.values(v.tags || {}).includes('1'), alpha = webm || /^(yuva|rgba|argb|bgra|abgr|gbrap|ya)/.test(v.pix_fmt), ext = alpha ? 'png' : 'jpg';
      // JPEG hiểu màu theo bt601; phim HD không ghi hệ màu thì là bt709
      const known = { bt709: 'bt709', smpte170m: 'bt601', bt470bg: 'bt601', bt2020nc: 'bt2020' }[v.color_space], from = known || (v.height >= 720 ? 'bt709' : 'bt601');
      const w = Math.min(v.width, 2 * Math.max(...size)), color = /^yuv/.test(v.pix_fmt) ? `:in_color_matrix=${from}` : '';
      fs.rmSync(to, { recursive: true, force: true });
      fs.mkdirSync(to, { recursive: true });
      const r = run('ffmpeg', ['-v', 'error', ...(webm ? ['-c:v', v.codec_name === 'vp8' ? 'libvpx' : 'libvpx-vp9'] : []), '-i', full, '-an', '-vf', `fps=${fps},scale=${w}:-1:flags=lanczos${color}${alpha ? ',format=rgba' : ':out_color_matrix=bt601:out_range=pc,format=yuvj444p'}`, ...(alpha ? [] : ['-q:v', '2']), '-start_number', '0', path.join(to, '%d.' + ext)]);
      const files = fs.readdirSync(to), n = files.length;
      if (r.status || !n) throw Error(`"videos": không tách được ${name}: ${r.stderr}`);
      q = { key, sub, ext, n, fps, bytes: files.reduce((m, f) => m + fs.statSync(path.join(to, f)).size, 0) };
      fs.writeFileSync(note, JSON.stringify(q));
    }
    clips[name] = q;
  }
  const all = Object.values(clips).reduce((m, q) => m + q.bytes, 0);
  if (all > MAX) throw Error(`"videos": các đoạn chiếm ${(all / 1e6).toFixed(0)} MB RAM mỗi tab. Cắt lấy phần dùng tới, hoặc thu nhỏ, rồi chạy lại`);
  return clips;
}
