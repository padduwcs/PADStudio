// The gliding move, and lens blur: what is in focus stays sharp and in place, what is far from it blurs, and forgetting g.lens() is explained.
// Downloads three.js.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const hh = fileURLToPath(new URL("../skills/padstudio/scripts/hh.mjs", import.meta.url));
const run = (...args) => new Promise((done) => execFile(process.execPath, [hh, ...args], { encoding: "utf8", timeout: 240000 }, (error, out, err) => done({ code: error ? error.code : 0, text: out + err })));

// two striped boards, near on the left and far on the right
const stage = `let g;
setup3d(async q=>{g=q;const{T}=g;LENS
 const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='#000';for(let i=0;i<64;i+=16)x.fillRect(i,0,8,64);
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(k)});
 for(const[n,X,Z,s]of[['near',-.6,0,1],['far',2.2,-10,3.5]]){const o=new T.Mesh(new T.PlaneGeometry(s,s),m);o.position.set(X,0,Z);g.add(n,o)}});
const row=(x0,x1)=>{const d=c.getImageData(x0*K,H/2*K,(x1-x0)*K,1).data,l=[];for(let i=0;i<d.length;i+=4)l.push(d[i]);return l};
const step=l=>{let s=0;for(let i=1;i<l.length;i++)s+=(l[i]-l[i-1])**2;return s};
film(t=>{
 // glide: passes every mark exactly, never overshoots, does not stop at a middle mark
 const G=[[0,0,5],[0,1,5],[0,3,2],[0,4,9]],v=glide(G.map((q,i)=>[t+(i-1)*.3,...q.slice(1)]));if(Math.abs(v[0]-1)>1e-6||Math.abs(v[1]-5)>1e-6)throw Error('glide misses a mark '+v);
 const at0=d=>glide(G.map((q,i)=>[t-d+(i-1)*.3,...q.slice(1)]));if(at0(.01)[0]-1<.02||1-at0(-.01)[0]<.02)throw Error('glide stops at a middle mark');for(let d=-.3;d<=.6;d+=.05){const q=at0(d);if(q[0]<-1e-9||q[0]>4+1e-9||q[1]<2-1e-9||q[1]>9+1e-9)throw Error('glide overshoots '+q)}
 c.fillStyle='#cfe3ee';c.fillRect(0,0,W,H);g.camera.fov=30;g.camera.position.set(0,0,5);g.camera.lookAt(0,0,0);g.camera.updateProjectionMatrix();g.camera.updateMatrixWorld();
 const a=g.P3(-1,0,0)[0],b=g.P3(-.2,0,0)[0],d=g.P3(1,0,-10)[0],e=g.P3(3.4,0,-10)[0];
 g.render();const N0=row(a,b),F0=row(d,e);
 for(const[focus,sharp,soft,k]of[[[0,0,0],0,1,'near'],[[0,0,-10],1,0,'far']]){c.fillRect(0,0,W,H);g.render({lens:{focus,open:.12,n:24}});
  const now=[row(a,b),row(d,e)],r=now.map((l,i)=>step(l)/step([N0,F0][i])),off=now[sharp].reduce((s,v,i)=>s+Math.abs(v-[N0,F0][sharp][i]),0)/now[sharp].length;
  if(r[sharp]<.6||off>14)throw Error('focus on '+k+': not sharp or moved '+r[sharp].toFixed(2)+' '+off.toFixed(1));
  if(r[soft]>.25)throw Error('focus on '+k+': the other board is not blurred '+r[soft].toFixed(2))}
 c.fillRect(0,0,W,H);g.camera.position.x=.1*t;g.camera.updateMatrixWorld();g.render()});`;
const root = mkdtempSync(join(tmpdir(), "padstudio-lens-"));
try {
  const film = (name, lens) => {
    const dir = join(root, name);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "film.json"), JSON.stringify({ title: "Lens", size: [1280, 720], voice: false, music: false, lines: [{ id: "a", dur: 1 }] }));
    writeFileSync(join(dir, "film.js"), stage.replace("LENS", lens));
    return dir;
  };
  const good = await run("shots", film("good", "await g.lens();"), "0.2", "0.6");
  assert.equal(good.code, 0, good.text);
  const bad = await run("shots", film("bad", ""), "0.2");
  assert.notEqual(bad.code, 0);
  assert.match(bad.text, /g\.lens\(\)/);
  console.log("ok lens");
} finally {
  rmSync(root, { recursive: true, force: true });
}
