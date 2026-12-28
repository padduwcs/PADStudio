// Trang nghe thử lời hát: bài nhạc chạy, chữ sáng theo; thanh kéo cho cả bài sớm hay trễ. Máy dò giờ từng chữ rất đều nhưng không tự biết mình lệch bao nhiêu, nên con số này do tai người quyết định.
export function lyricPage(song, { lines, shift = 0 }) {
  const data = JSON.stringify(lines).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nghe lời</title><style>
body{font:20px/1.5 system-ui,sans-serif;max-width:820px;margin:0 auto;padding:0 20px 60vh;color:#1d2433;background:#fbfaf7}
header{position:sticky;top:0;background:#fbfaf7;padding:18px 0 14px;border-bottom:1px solid #e6e2d8}h1{font-size:22px;margin:0 0 4px}p{color:#5a6275;margin:0 0 10px;font-size:16px}
audio{width:100%;height:40px}label{display:flex;gap:14px;align-items:center;font-size:16px;margin-top:10px}input{flex:1;accent-color:#c2410c}output{min-width:190px;font-weight:700;font-variant-numeric:tabular-nums}
button{font:inherit;font-size:15px;padding:4px 12px;border:1px solid #cfc9ba;border-radius:8px;background:#fff;cursor:pointer}button[aria-pressed=true]{background:#1d2433;color:#fff}
div{padding:8px 0;cursor:pointer}span{color:#8b8f9a}span.on{color:#c2410c}</style>
<header><h1>Chữ có khớp tiếng hát không?</h1><p>Bấm một câu để nghe từ đó. Chữ lên trễ thì kéo sang trái, lên sớm thì kéo sang phải, tới khi khớp rồi báo lại con số.</p>
<audio controls src="../${encodeURIComponent(song)}"></audio><label>sớm hơn<input type="range" min="-.5" max=".5" step=".01" value="${shift}">trễ hơn<output></output><button aria-pressed="false">nghe chậm</button></label></header><main></main>
<script>const L=${data},a=document.querySelector('audio'),r=document.querySelector('input'),o=document.querySelector('output'),b=document.querySelector('button'),m=document.querySelector('main'),S=[];
for(const l of L){const d=document.createElement('div');d.onclick=()=>{a.currentTime=Math.max(0,l.words[0][1]+ +r.value-.8);a.play()};l.words.forEach(([w,t])=>{const s=document.createElement('span');s.textContent=w;d.append(s,' ');S.push([s,t,d])});m.append(d)}
const say=()=>{const v=+r.value;o.textContent=v?(v<0?'sớm hơn ':'trễ hơn ')+Math.abs(v).toFixed(2)+' giây':'giữ nguyên'};r.oninput=say;say();
b.onclick=()=>{const on=a.playbackRate===1;a.playbackRate=on?.6:1;b.setAttribute('aria-pressed',on)};let last=null;
(function f(){const t=a.currentTime- +r.value;let d=null;for(const[s,x,q]of S){const on=t>=x;s.className=on?'on':'';if(on)d=q}if(d!==last&&!a.paused){last=d;d?.scrollIntoView({block:'center',behavior:'smooth'})}requestAnimationFrame(f)})()</script></html>`;
}
