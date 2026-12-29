// Plant one fault at a time and make sure `check` names it, and stays quiet on a clean film.
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hh = resolve(dirname(fileURLToPath(import.meta.url)), "../skills/padstudio/scripts/hh.mjs");
const work = mkdtempSync(join(tmpdir(), "padstudio-check-"));
const lines = [{ id: "a", text: "mot hai ba", dur: 1.2 }, { id: "b", text: "bon nam", dur: 0.8 }];
const scene = "cam([[0,0,3,9,.7],['end',.6,3,8,.7]]);backdrop('dusk');dust(40,'#ffffff',.5);";
const ball = "ball(0,1.2,1.2,COL.coral,{shadow:1});";

const cases = {
  "clean film": ["", scene + ball + "txt('xin chào',W/2,H*.25,90)", null],
  "balls side by side in depth": ["", scene + "ball(0,1,1,COL.coral);ball(.5,1,1,COL.mint,{z:-3})", null],
  "balls inside each other": ["", scene + "ball(-.4,1.2,1.2,COL.coral);ball(.4,1.2,1.2,COL.mint)", "VẬT LỒNG NHAU"],
  "block never in frame": ["", scene + ball + "box(30,31,1,{mat:'wood'})", "VẬT NGOÀI KHUNG"],
  "text under app buttons": ["", scene + ball + "txt('thấp quá',W/2,H*.93,70)", "CHỮ Ở VÙNG NÚT"],
  "arrow through text": ["", scene + ball + "arrow([W*.2,H*.25],[W*.8,H*.25],COL.ice,8);txt('lực nâng',W/2,H*.25,90)", "MŨI TÊN XUYÊN CHỮ"],
  "text over text": ["", scene + ball + "txt('một',W/2,H*.25,90);txt('hai',W/2+20,H*.25,90)", "CHỮ ĐÈ CHỮ"],
  "unknown sound": ["snd('boom','a');", scene + ball, "TIẾNG SAI TÊN"],
  "random while drawing": ["", scene + "ball(Math.random(),1,1,COL.coral)", "LỖI"],
  "short video without captions": ["", scene + ball, "THIẾU PHỤ ĐỀ TRÊN HÌNH", { for: "tiktok", voice: { engine: "files" }, lead: 0.5 }],
  "short video that starts late": ["", scene + ball + "caption()", "VÀO CHẬM", { for: "tiktok", lead: 2.5 }],
  "short video done right": ["", scene + ball + "caption()", null, { for: "tiktok", voice: { engine: "files" }, lead: 0.5 }],
  "scenes without words": ["", scene + "ball(0,1.2,1+.2*win('hai','ba'),COL.coral,{shadow:1});caption();if(at('mot')!==0||at('hai')!==1||at('end')!==3)throw Error('scenes do not touch: '+at('hai')+' '+at('end'))", null, { voice: { name: "Hải Đăng" }, tail: undefined, lines: [{ id: "mot", dur: 1 }, { id: "hai", dur: 1 }, { id: "ba", dur: 1 }] }],
  "picture follows the music": ["music('vui');", scene + "ball(0,1.2,1+.2*pulse(),COL.coral,{shadow:1});if(Math.abs(beatNow()-2)<1e-3&&Math.abs(t-beatAt(2))>1e-3)throw Error('beats disagree')", null],
  "music asked to run past the end": ["music('vui',{to:'end+2'});", scene + ball + "if(HH.beats.at(-1)>HH.D)throw Error('beats after the film: '+HH.beats.at(-1))", null],
  "beats of the user's own song": ["music('nhac.mp3',{bpm:120,first:.1});", scene + ball + "if(Math.abs(beatAt(3)-1.6)>1e-6)throw Error('beat 3 at '+beatAt(3))", null],
  "beats without music": ["", scene + ball + "pulse()", "LỖI"],
  "one shape on a flat ground": ["", "c.fillStyle='#123';c.fillRect(0,0,W,H);dot(300+t*90,900,120,'#ff8800')", "CHƯA KIỂM HÌNH"],
  "a hand-drawn shape that is named": ["", "c.fillStyle='#123';c.fillRect(0,0,W,H);dot(300+t*90,900,120,'#ff8800');mark('bong',180+t*90,780,240,240)", null],
  "half the film drawn by hand": ["", "c.fillStyle='#123';c.fillRect(0,0,W,H);dot(300+t*60,900,120,'#ff8800');if(t<2)mark('bong',180+t*60,780,240,240)", "CHƯA KIỂM HÌNH: giây 2.0", { tail: 5 }],
  "remembers the last frame": ["let n=0;", scene + "n+=7;ball(-1+(n%40)/20,1.2,.8,COL.coral)", "LỖI"],
  "soft light is not a memory": ["", "for(let i=0;i<9;i++)blob(W*(.1+.1*i)+30*Math.sin(t*3+i),H*(.2+.07*i),300+40*Math.sin(t*5+i),COL.amber,.3+.2*Math.sin(t*4+i));" + ball, null],
  "own library file and own font": ["", scene + ball + "txt(LOI,W/2,H*.25,90,'#ffffff',{font:'Chu rieng'});if(!document.fonts.check('80px \"Chu rieng\"'))throw Error('font not loaded')", null, { libs: ["rieng.js"], fonts: { "Chu rieng": "chu.ttf" }, font: "Chu rieng" }],
  "font nobody loaded": ["", scene + ball + "txt('xin',W/2,H*.25,90,'#ffffff',{font:'Khong Co'})", "LỖI"],
  "library nobody knows": ["", scene + ball, "LỖI", { libs: ["khong-co"] }],
  "acting never snaps": ["const s=act({x:0,p:[0,0],q:[[0,2],[4,6]]},[['a',1,{x:4,q:[[2,2],[4,8]]}],['a+.5',.6,{x:-2,p:[3,1]}],['b',.4,{x:1}]]);if(''+s(99).q!=='2,2,4,8')throw Error('nested lists: '+s(99).q);", scene + ball + "for(let d=-1.5;d<2;d+=.01)if(Math.abs(s(d).x-s(d-.01).x)>.35)throw Error('snaps at '+(t+d));if(s(99).x!==1||s(99).p[0]!==3)throw Error('wrong end')", null],
  "an instant change is there on its own frame": ["const s=act({x:0},[['a',0,{x:4}],['a+.5',0,{x:7},.2]]);", scene + ball + "const d=at('a')-t;if(s(d).x!==4||s(d-.01).x!==0||s(d+.5).x!==7)throw Error('late: '+s(d).x+' '+s(d-.01).x+' '+s(d+.5).x);", ""],
  "liquid drawn by the graphics card": ["const long=shader(`uniform vec3 col;uniform vec3 giot[4];uniform int n;vec4 draw(vec2 p){float d=1e4;for(int i=0;i<n;i++)d=smin(d,length(p-giot[i].xy)-giot[i].z,60.);return vec4(col,smoothstep(1.,-1.,d));}`);", scene + "c.fillStyle='#102030';c.fillRect(0,0,W,H);const x=W/2+60*Math.sin(t*2);c.drawImage(long({col:'#ff8000',n:2,giot:[[x,300,90],[x+120,300,60]]}),0,0,W,H);const px=(a,b)=>[...c.getImageData(a*K,b*K,1,1).data];if(px(x,300)[0]<240||px(x,300)[2]>20||px(x,300+170)[0]>30)throw Error('wrong place or colour '+px(x,300)+' '+px(x,470))", "CHƯA KIỂM HÌNH"],
  "a shader with a missing value": ["const s=shader('uniform float a;vec4 draw(vec2 p){return vec4(a);}');", scene + ball + "s({})", "LỖI"],
  "acting with an unknown part": ["act({x:0},[['a',1,{y:2}]]);", scene + ball, "LỖI"],
  "feet stay on the ground": ["", scene + ball + "for(let x=0;x<900;x+=2){const p=steps(x,100,40),q=steps(x+2,100,40);if(!p.some((f,i)=>f[1]===0&&q[i][1]===0&&f[0]===q[i][0])&&!p.some(f=>f[1]<4))throw Error('both feet slide at '+x)}const b=bend([0,0],[90,60],80,70);if(Math.abs(Math.hypot(b[1][0],b[1][1])-80)>1e-6||Math.abs(b[2][0]-90)>1e-6||Math.abs(Math.hypot(b[2][0]-b[1][0],b[2][1]-b[1][1])-70)>1e-6)throw Error('limb changes length')", null],
  "mouth follows the voice": ["", scene + ball + "const m=talk('a');if(t<at('a')||t>at('a$')+.01){if(m)throw Error('talks in silence')}else if(t>at('a')+.2&&t<at('a')+.8&&m<.6)throw Error('mouth shut at '+t+': '+m)", null, { voice: { engine: "files" }, tail: 2 }],
  "springs arrive and settle": ["const s=act({x:0},[['a',.5,{x:4},.3],['a+.3',.4,{x:-2},0]]);", scene + ball + "const v=spring('a+.2',.4,.3),w=spring('a+.2',.4),p=press('a+.3','a+.7');if(t<=at('a')+.2&&(v||w))throw Error('moves early');if(w>1||v>1.2)throw Error('overshoots '+v+' '+w);if(t>at('a')+1.2&&(Math.abs(v-1)>.02||Math.abs(p)>.02))throw Error('never settles '+v+' '+p);if(t>at('a')+.4&&t<at('a')+.7&&p!==1)throw Error('button not held '+p);for(let d=-1.5;d<2;d+=.01)if(Math.abs(s(d).x-s(d-.01).x)>.45)throw Error('spring snaps at '+(t+d));if(Math.abs(s(99).x+2)>1e-6)throw Error('wrong end');pointer(500,900,{nhan:p});pointer(700,900,{touch:1,nhan:p})", null],
  "path with moments out of order": ["", scene + ball + "glide([[0,1],['b',2],['a+.3',3]])", "LỖI"],
  "small words in an ordinary film": ["", scene + ball + "txt('ghi chú',W/2,H*.25,26)", "CHỮ NHỎ"],
  "small words in an interface film": ["", scene + ball + "txt('ghi chú',W/2,H*.25,26)", null, { ui: true }],
  "tiny words in an interface film": ["", scene + ball + "txt('ghi chú',W/2,H*.25,18)", "CHỮ NHỎ", { ui: true }],
  "interface panel slides away": ["", scene + ball + "txt('bảng chọn men',W/2+(W+300)*seg('a+.8','a+2'),H*.25,60)", null, { ui: true }],
  "interface words never whole": ["", scene + ball + "txt('bảng chọn men',W-60,H*.25,60)", "CHỮ RA NGOÀI", { ui: true }],
  "nothing drawn": ["", "c.fillStyle=mix('#112233','#334455',t/2);c.fillRect(0,0,W,H)", "KHUNG TRỐNG"],
  "Thai text wraps": ["", scene + ball + "wrap('นี่คือข้อความภาษาไทยที่ยาวมากและไม่มีช่องว่างระหว่างคำเลยสักนิด',W/2,H*.25,60,'#ffffff',W*.8)", null],
};

let failed = 0;
const one = async ([name, [outside, inside, expected, extra]]) => {
  const dir = join(work, name.replaceAll(" ", "-"));
  mkdirSync(dir);
  if (extra?.libs?.[0] === "rieng.js") { writeFileSync(join(dir, "rieng.js"), "const LOI='xin chào';"); copyFileSync(resolve(hh, "../../assets/fonts/manrope-variable.ttf"), join(dir, "chu.ttf")); }
  writeFileSync(join(dir, "film.json"), JSON.stringify({ size: [1080, 1920], voice: false, tail: 0.4, lines, ...extra }));
  writeFileSync(join(dir, "film.js"), `${outside}film(t=>{${inside}});`);
  if (extra?.voice) {
    mkdirSync(join(dir, "clips"));
    for (const l of lines) spawnSync("ffmpeg", ["-v", "error", "-f", "lavfi", "-i", "sine=d=" + l.dur, join(dir, "clips", l.id + ".wav")]);
  }
  let out = "";
  const status = await new Promise((done) => {
    const p = spawn(process.execPath, [hh, "check", dir], { timeout: 90000 });
    for (const s of [p.stdout, p.stderr]) s.setEncoding("utf8").on("data", (d) => (out += d));
    p.on("close", done);
  });
  const good = expected ? out.includes(expected) && (status === 0 || !expected.startsWith("CHƯA KIỂM")) : status === 0 && out.includes("SẠCH");
  console.log(good ? "ok  " : "FAIL", name);
  if (!good) { failed++; console.log(out); }
};
try {
  const todo = Object.entries(cases);
  await Promise.all(Array.from({ length: Math.min(6, Math.max(1, availableParallelism() >> 1)) }, async () => { while (todo.length) await one(todo.shift()); }));
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
if (failed) { console.error(failed + " failed"); process.exit(1); }
