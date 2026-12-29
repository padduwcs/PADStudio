// The paint library: the same drawing always gives the same pixels, nothing appears outside what was drawn, a moving
// thing in oil leaves the rest of the painting untouched, and every() keeps a drawing between two redraws. No downloads.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const hh = fileURLToPath(new URL("../skills/padstudio/scripts/hh.mjs", import.meta.url));
const run = (...args) => new Promise((done) => execFile(process.execPath, [hh, ...args], { encoding: "utf8", timeout: 240000 }, (error, out, err) => done({ code: error ? error.code : 0, text: out + err })));

const film = `const px=k=>k.getContext('2d').getImageData(0,0,W,H).data,at4=(d,x,y)=>[...d.slice((Math.round(y)*W+Math.round(x))*4,(Math.round(y)*W+Math.round(x))*4+4)];
const must=(ok,what)=>{if(!ok)throw Error('paint: '+what)},same=(a,b)=>a.every((v,i)=>v===b[i]),sum=q=>q[0]+q[1]+q[2];
const disc=(x,y,r,col)=>k=>{k.fillStyle=col;k.beginPath();k.arc(x,y,r,0,7);k.fill()},A=disc(W*.3,H*.5,H*.2,'#c8402c');
{const g=px(paint.gouache(A)),a=at4(g,W*.3,H*.5),b=at4(g,W*.8,H*.5);must(a[3]===255&&a[0]>a[2]+60,'gouache keeps the colour');must(b[3]===0,'gouache leaves the rest empty');must(same(g,px(paint.gouache(A))),'gouache repeats itself')}
{const g=px(paint.wash(A)),a=at4(g,W*.3,H*.5),b=at4(g,W*.9,H*.1);must(a[3]>60&&a[0]>a[2],'wash keeps the colour');must(b[3]===0,'wash is see-through where nothing was drawn');const on=op=>at4(px(paint.layer(x=>{x.fillStyle='#e8d8b0';x.fillRect(0,0,W,H);x.globalCompositeOperation=op;x.drawImage(paint.wash(A),0,0)})),W*.8,H*.5);must(sum(on('source-over'))===232+216+176&&sum(on('multiply'))===232+216+176,'wash leaves the picture below alone');must(same(g,px(paint.wash(A))),'wash repeats itself')}
{const g=px(paint.wash(A,{paper:paint.paper('#fbf7ec')}));must(at4(g,W*.3,H*.5)[3]===255&&at4(g,W*.8,H*.5)[3]===0,'wash on paper is see-through around the shape')}
{const s=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,7);return p},g=px(paint.outline([s(W*.4,H*.5,H*.2),s(W*.4+H*.2,H*.5,H*.1)],{w:6}));must(at4(g,W*.4,H*.5)[3]===0&&at4(g,W*.4-H*.2-3,H*.5)[3]>99,'outline draws only the edge');must(at4(g,W*.4+H*.2,H*.5)[3]===0,'the shape in front hides the line behind it');
 const two=[s(W*.4,H*.5,H*.2),s(W*.4+H*.3,H*.5,H*.2)],q=px(paint.outline([{p:two,w:6,inside:x=>{x.fillStyle='#000';x.fillRect(0,H*.55,W,8);x.fillRect(0,H*.8,W,8)}}]));must(at4(q,W*.4+H*.2,H*.5)[3]===0&&at4(q,W*.4-H*.2-3,H*.5)[3]>99,'a group shares one outline');must(at4(q,W*.4,H*.55+4)[3]>99&&at4(q,W*.4,H*.8+4)[3]===0,'inside lines stay inside')}
{const p='#f0e8d8',g=px(paint.riso([A],{paper:p,shift:[[0,0]]})),a=at4(g,W*.3,H*.5),b=at4(g,W*.9,H*.5);must(sum(b)>600&&sum(a)<sum(b)-60,'riso prints ink only on the plate');must(same(g,px(paint.riso([A],{paper:p,shift:[[0,0]]}))),'riso repeats itself');let e='';try{paint.riso([A,A,A,A])}catch(x){e=x.message}must(/ba bản/.test(e),'riso refuses a fourth plate')}
const sky=k=>{const g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,'#35508a');g.addColorStop(1,'#f0b070');k.fillStyle=g;k.fillRect(0,0,W,H)},nen=paint.oil(sky),nenPx=px(nen);
{const m=px(paint.oil(A,{over:nen}));let far=0,near=0;for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const d=Math.hypot(x-W*.3,y-H*.5),o=(y*W+x)*4,e=Math.abs(m[o]-nenPx[o])+Math.abs(m[o+1]-nenPx[o+1])+Math.abs(m[o+2]-nenPx[o+2]);if(d>H*.2+16)far=Math.max(far,e);else if(d<H*.1)near=Math.max(near,e)}
 must(far===0,'oil changed the painting away from the moving thing by '+far);must(near>60,'oil did not paint the moving thing');must(same(m,px(paint.oil(A,{over:nen}))),'oil repeats itself');must(paint.oil(()=>{},{over:nen})===nen,'oil with nothing moving gives the painting back');let e='';try{paint.oil(A,{over:paint.paper()})}catch(x){e=x.message}must(/over/.test(e),'oil explains a wrong over')}
{const k=paint.layer(x=>{x.fill(paint.shape([[W*.2,H*.2,1],[W*.4,H*.2,1],[W*.4,H*.4,1],[W*.2,H*.4,1]]));x.fill(paint.tube([[W*.6,H*.3],[W*.8,H*.3]],[H*.1,H*.1]));paint.line(x,[[W*.1,H*.8],[W*.9,H*.8]],{w:8});paint.brush(x,[[W*.1,H*.65],[W*.9,H*.65]],{w:20})}),d=px(k);must(at4(d,W*.3,H*.3)[3]===255&&at4(d,W*.3,H*.45)[3]===0,'shape with sharp corners');must(at4(d,W*.7,H*.3)[3]===255&&at4(d,W*.7,H*.4)[3]===0,'tube');let n=0;for(let y=H*.76|0;y<H*.84;y++)n+=at4(d,W*.5,y)[3]>99;must(n>1&&n<16,'line is a line, got '+n)}
let dem=0;const be=paint.every(10,(s,k)=>{dem++;return paint.layer(disc(W*(.2+s*.5),H*.5,20,'#ffffff'))});
{const a=be(.31),b=be(.39),d=be(.41);must(a===b&&a!==d&&dem===2,'every keeps the drawing for its share of a second');must(at4(px(a),W*.35,H*.5)[3]===255,'every passes the time of the drawing');let g;paint.every(10,s=>{g=HH.t-s})(.37);must(g===0,'inside every the film clock is the time of the drawing')}
film(t=>{c.drawImage(nen,0,0);c.drawImage(be(),0,0)});`;
const root = mkdtempSync(join(tmpdir(), "padstudio-paint-"));
try {
  const make = (name, size) => {
    const dir = join(root, name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "film.json"), JSON.stringify({ title: "Paint", size, voice: false, music: false, libs: ["paint"], lines: [{ id: "a", dur: 1 }] }));
    writeFileSync(join(dir, "film.js"), film);
    return dir;
  };
  for (const size of [[640, 360], [360, 640]]) {
    const r = await run("shots", make(size.join("x"), size), "0.2", "0.7");
    assert.equal(r.code, 0, r.text);
  }
  console.log("ok paint");
} finally {
  rmSync(root, { recursive: true, force: true });
}
