// 3D characters: planted feet do not slide, moves blend the same in any frame order, a face cut by the frame is reported.
// Downloads one character and three.js.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const hh = fileURLToPath(new URL("../skills/padstudio/scripts/hh.mjs", import.meta.url));
const { findAsset } = await import(new URL("../skills/padstudio/scripts/do-3d.mjs", import.meta.url));
const run = (...args) => new Promise((done) => execFile(process.execPath, [hh, ...args], { encoding: "utf8", timeout: 240000 }, (error, out, err) => done({ code: error ? error.code : 0, text: out + err })));

assert.deepEqual((await findAsset("knight", "actors")).map((a) => a.id), ["knight"]);
assert.ok((await findAsset("people", "actors")).length > 5);

const stage = `let g,k;
setup3d(async q=>{g=q;k=await g.actor('knight',{high:1.8});g.sun({power:3});
 for(const n of ['Walking_A','Walking_Backwards','Running_A']){const S=k.stride(n),N=160,F=[],way=n.includes('Back')?-1:1;
  for(let i=0;i<=N;i++){const d=i/N*S;k.position.z=way*d;k.play([[0,n,{dist:d}]]);F.push(['toes.l','toes.r'].map(b=>k.spot(b)))}
  const low=Math.min(...F.flat().map(p=>p[1]))+.03;let slip=0,m=0;
  for(let i=1;i<=N;i++)for(const f of [0,1])if(F[i][f][1]<low&&F[i-1][f][1]<low){slip+=Math.abs(F[i][f][2]-F[i-1][f][2]);m++}
  if(!m||slip/m>.08*S/N)throw Error(n+': feet slide '+(slip/m/(S/N)).toFixed(2))}
 k.position.z=0});
film(t=>{c.fillStyle='#cfe3ee';c.fillRect(0,0,W,H);k.position.x=-1+.5*Math.min(t,2);k.rotation.y=Math.PI/2;
 k.play([[0,'Walking_A',{dist:k.position.x}],[2,'Idle'],[2.6,'Cheer',{once:1}],[3.4,'Idle']]).turn('head',-40*seg(2,2.4));
 g.look(LOOK);g.render()});`;
const root = mkdtempSync(join(tmpdir(), "padstudio-actor-"));
try {
  const good = join(root, "good"), cut = join(root, "cut");
  const film = (dir, look) => {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "film.json"), JSON.stringify({ title: "Actor", size: [640, 360], voice: false, music: false, lines: [{ id: "a", dur: 4 }] }));
    writeFileSync(join(dir, "film.js"), stage.replace("LOOK", look));
  };
  film(good, "[[0,0,8,6,[-.4,1,0],30]]");
  const got = await run("get", good, "knight");
  assert.equal(got.code, 0, got.text);
  cpSync(good, cut, { recursive: true });
  film(cut, "[[0,0,8,4,[k.position.x-1.75,1,0],30]]");
  const [a, b] = await Promise.all([run("check", good), run("check", cut)]);
  assert.equal(a.code, 0, a.text);
  assert.match(b.text, /MẶT BỊ CẮT: knight/, b.text);
} finally {
  rmSync(root, { recursive: true, force: true });
}
console.log("ok");
