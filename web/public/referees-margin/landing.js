// Referee’s Margin walkthrough and ornamental illustrations.
export function mountLanding(host) {

const listeners = new AbortController(), observers = [], timers = new Set(), frames = new Set();
const listen = (node, type, fn, opts) => node.addEventListener(type, fn, {...opts, signal:listeners.signal});
const observe = (fn,opts) => { const observer = new IntersectionObserver(fn,opts); observers.push(observer); return observer; };
const setTimeout = (fn,ms) => {const id = window.setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id);return id;};
const requestAnimationFrame = (fn) => {const id = window.requestAnimationFrame((t)=>{frames.delete(id);fn(t);});frames.add(id);return id;};
const $=(s,r=host)=>r.querySelector(s), $$=(s,r=host)=>[...r.querySelectorAll(s)];
const html=host;
const params=new URLSearchParams(location.search);
const mq=matchMedia('(prefers-reduced-motion: reduce)');
let reduced = mq.matches || params.get('motion')==='off';
function setReduced(v){reduced=v;html.classList.toggle('rm',v);const b=$('#motionToggle');b.textContent=v?'off':'on';b.setAttribute('aria-pressed',String(v));}
setReduced(reduced);
const isMobile=()=>matchMedia('(max-width:760px)').matches;

/* ================= Walkthrough ================= */
const walk=$('#walkthrough'), page=$('#page'), panels=$$('.panel',page);
const DUR=[2100,2600,3200,0]; // Reading time for explicitly requested playback only.
const LABELS=['The draft','Trace [2]','What was measured','Narrower claim'];
let step=0, shown=0, measuredStep=-1, scrollFrame=0, playing=false, timer=null, startedAt=0, progRAF=null;

// scope dots (11 tasks)
(function(){const g=$('#dots');const pts=[[57,58],[66,54],[75,58],[53,66],[62,65],[71,65],[80,66],[57,74],[66,73],[75,74],[66,60]];
 pts.forEach((p,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]-4);c.setAttribute('r',3.3);c.setAttribute('class','dot');c.style.setProperty('--i',i);g.appendChild(c);});})();

function rel(el){const pr=page.getBoundingClientRect(), r=el.getBoundingClientRect();return {x:r.left-pr.left,y:r.top-pr.top,w:r.width,h:r.height};}
function arrowHead(x,y,ang){const a1=ang+2.6,a2=ang-2.6,L=11;return `M${x+Math.cos(a1)*L},${y+Math.sin(a1)*L} L${x},${y} L${x+Math.cos(a2)*L},${y+Math.sin(a2)*L}`;}
function lastRect(el){const rs=el.getClientRects();const r=rs[rs.length-1] ?? el.getBoundingClientRect();const pr=page.getBoundingClientRect();return {x:r.left-pr.left,y:r.top-pr.top,w:r.width,h:r.height};}
function layoutThread(){
  if(isMobile()||$('[data-screen="landing"]').hidden) return;
  page.classList.add('measuring');
  const c=rel($('#cite2')), rb=rel($('.ref-title')), abL=lastRect($('#absB')), fc=rel($('#figC')), st=rel($('#stampD')), cn=rel($('#cnote'));
  const pA=rel($('.pA')), pB=rel($('.pB'));
  page.classList.remove('measuring');
  // t1: [2] chip -> gutter under panel A -> down into the reference title in B
  const x1=c.x+c.w/2, y1=c.y+c.h+3, gy=pA.y+pA.h+7, x2=rb.x+rb.w*.58, y2=rb.y-4;
  const t1=`M${x1},${y1} C${x1+2},${gy-4} ${x1-10},${gy} ${x1-48},${gy} L${x2+46},${gy+1} C${x2+8},${gy+1} ${x2},${gy+6} ${x2},${y2}`;
  // t2: end of the cobalt phrase -> gutter between B and C -> up -> into the figure title
  const sx=abL.x+abL.w+2, sy=abL.y+abL.h-4, gx=pB.x+pB.w+7, fx=fc.x-4, fy=fc.y+fc.h/2;
  const t2=`M${sx},${sy} C${sx+14},${sy+12} ${gx},${sy+16} ${gx},${sy-14} L${gx},${fy+22} C${gx},${fy+4} ${gx+4},${fy} ${fx},${fy}`;
  // t3: referee note in C -> straight down across the gutter -> onto the stamp
  const nx=cn.x+cn.w*.5, ny=cn.y+cn.h+3, tx=st.x+st.w*.42, ty=st.y-2;
  const t3=`M${nx},${ny} C${nx},${ny+16} ${tx},${ty-18} ${tx},${ty}`;
  [['#t1',t1],['#t2',t2],['#t3',t3]].forEach(([id,d])=>{const p=$(id);p.setAttribute('d',d);const L=p.getTotalLength();p.style.strokeDasharray=L;p.dataset.len=L;});
  $('#h1').setAttribute('d',arrowHead(x2,y2,Math.PI/2));
  $('#h2').setAttribute('d',arrowHead(fx,fy,0));
  $('#h3').setAttribute('d',arrowHead(tx,ty,Math.atan2(18,tx-nx||0.001)));
  const k=$('#k0');k.setAttribute('cx',x1);k.setAttribute('cy',y1);
  applyThread(false);
}
function applyThread(animate=true){
  ['#t1','#t2','#t3'].forEach((id,i)=>{const p=$(id);const L=+p.dataset.len||0;
    if(!animate){p.style.transition='none';}
    const revealed=reduced||shown>=i+1;
    p.style.strokeDashoffset = revealed ? 0 : L;
    if(!animate){p.getBoundingClientRect();p.style.transition='';}
    $('#h'+(i+1)).classList.toggle('on',revealed);
  });
  $('#k0').classList.toggle('on',reduced||shown>=1);
}
function render(animate=true){
  walk.dataset.step=step;
  walk.classList.toggle('ge1',step>=1);walk.classList.toggle('s1p',step>1);walk.classList.toggle('s2p',step>2);walk.classList.toggle('s3p',step>3);
  panels.forEach((p,i)=>{const visible=reduced||i<=shown;
    p.classList.toggle('is-active',i===step);
    p.classList.toggle('is-future',!visible);
    p.classList.toggle('on',visible);
  });
  $$('#steps button').forEach((b,i)=>{b.setAttribute('aria-current',i===step?'step':'false');b.querySelector('.prog').style.width=i<step?'100%':'0';});
  $('#midLabel').textContent=`${step+1} / 4 · ${LABELS[step]}`;
  $$('.minimap i').forEach((m,i)=>m.classList.toggle('on',i===step));
  applyThread(animate&&!reduced);
}
function viewStep(){
  // Use the actual panel positions, not a timer or a fraction of the entire comic.
  // The two columns can be read together when they enter the same row.
  if(scrollY<=0&&location.hash!=='#walkthrough')return 0;
  const readingEdge=innerHeight-Math.min(36,innerHeight*.045);
  let reached=0;
  panels.forEach((panel,i)=>{ if(panel.getBoundingClientRect().top<readingEdge) reached=i; });
  return reached;
}
function syncScroll(){
  if(playing) return;
  const reached=viewStep();
  if(reached===measuredStep) return;
  measuredStep=reached;step=reached;shown=Math.max(shown,step);
  render();setIcon();
}
function queueScroll(){
  if(scrollFrame) return;
  scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;syncScroll();});
}
function showStep(n){
  step=Math.max(0,Math.min(panels.length-1,n));
  shown=Math.max(shown,step);
  render();setIcon();
  // Deliberately avoid a second, asynchronous smooth scroll fighting the reader.
  panels[step].scrollIntoView({block:'nearest',behavior:'instant'});
  measuredStep=viewStep();
}
function setIcon(){ $('#playIcon').innerHTML = playing ? '<path d="M4 2 V14 M12 2 V14" stroke="currentColor" stroke-width="3"/>' : '<path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/>';
  $('#play').setAttribute('aria-label', playing?'Pause walkthrough':(step===3?'Replay walkthrough':'Play walkthrough')); }
function tickProgress(){ if(!playing) return; const b=$$('#steps button')[step]; const d=DUR[step]; if(!d) return; const t=Math.min(1,(performance.now()-startedAt)/d); b.querySelector('.prog').style.width=(t*100)+'%'; progRAF=requestAnimationFrame(tickProgress);}
function schedule(){ clearTimeout(timer); cancelAnimationFrame(progRAF); if(!playing) return;
  if(step>=3){ playing=false; setIcon(); return; }
  startedAt=performance.now(); tickProgress();
  timer=setTimeout(()=>{ showStep(step+1); schedule(); }, DUR[step]); }
function go(n){ pause();showStep(n); }
function play(){
  if(playing) return;
  playing=true;
  showStep(step>=panels.length-1?0:step);
  schedule();
}
function pause(){
  if(!playing)return;
  playing=false;clearTimeout(timer);cancelAnimationFrame(progRAF);
  setIcon();render(false);
}
$('#prev').onclick=()=>go(step-1); $('#next').onclick=()=>go(step+1);
$$('#steps button').forEach(b=>b.onclick=()=>go(+b.dataset.go));
$('#play').onclick=()=>playing?pause():play();
$('#motionToggle').onclick=()=>{setReduced(!reduced); if(reduced) pause(); render(false);};
listen(walk,'keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key==='ArrowRight'){go(step+1);e.preventDefault();}
  if(e.key==='ArrowLeft'){go(step-1);e.preventDefault();}
});
listen(page,'focusin',e=>{
  const target=e.target.closest('[data-panel]');
  if(target&&+target.dataset.panel>shown){
    pause();step=shown=+target.dataset.panel;render(false);setIcon();
  }
});
listen(window,'scroll',queueScroll,{passive:true});
listen(window,'wheel',pause,{passive:true});
listen(window,'touchstart',e=>{if(!e.target.closest('.controls'))pause();},{passive:true});
listen(document,'keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)&&!(e.key===' '&&e.target.closest('button')))pause();});
listen(document,'visibilitychange',()=>{ if(document.hidden&&playing) pause(); });
function syncMobileChrome(){ $('#mid').hidden=!isMobile(); }
listen(window,'resize',()=>{syncMobileChrome();layoutThread();queueScroll();});

/* ================= Guided examples ================= */
(function lattice(){
  const g=$('#latG');
  const O=[52,206], a=134, dx=60, dy=-48;
  const P=(i,j,k)=>[O[0]+i*a+k*dx, O[1]-j*a+k*dy];
  const C=[]; for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)C.push([i,j,k]);
  const hidden=c=>c[0]===0&&c[1]===0&&c[2]===1; // back-bottom-left corner is behind the cube
  let s='';
  C.forEach(u=>C.forEach(v=>{ const diff=u.reduce((n,x,i)=>n+(x!==v[i]),0); if(diff!==1||u.join()>v.join()) return;
    const p=P(...u), q=P(...v), back=hidden(u)||hidden(v);
    s+=`<line class="edge${back?' back':''}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; }));
  const c0=P(.5,.5,.5);
  s+=`<line x1="${P(0,0,1)[0]}" y1="${P(0,0,1)[1]}" x2="${P(1,1,0)[0]}" y2="${P(1,1,0)[1]}" stroke="#2B41C4" stroke-width="1.2" stroke-dasharray="2 4"/>`;
  const order=[...C].sort((u,v)=>(v[2]-u[2])||(u[1]-v[1]));
  order.forEach((c,n)=>{ const p=P(...c);
    s+=`<circle class="atom corner" cx="${p[0]}" cy="${p[1]}" r="15"/>`;
    const ang=Math.atan2(c0[1]-p[1], c0[0]-p[0]), r=15, s0=ang-Math.PI/8, s1=ang+Math.PI/8;
    s+=`<path class="wedge" style="--i:${n}" d="M${p[0]},${p[1]} L${(p[0]+r*Math.cos(s0)).toFixed(1)},${(p[1]+r*Math.sin(s0)).toFixed(1)} A${r},${r} 0 0 1 ${(p[0]+r*Math.cos(s1)).toFixed(1)},${(p[1]+r*Math.sin(s1)).toFixed(1)} Z"/>`;
    const lx=p[0]-Math.cos(ang)*27, ly=p[1]-Math.sin(ang)*27+5;
    s+=`<text class="wtxt" style="--i:${n}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">1/8</text>`;
  });
  s+=`<circle class="atom center" cx="${c0[0]}" cy="${c0[1]}" r="17"/><text class="ctxt" x="${c0[0]+24}" y="${c0[1]+4}">×1</text>`;
  s+=`<text class="ctxt" x="${P(0,0,0)[0]+a/2}" y="${P(0,0,0)[1]+36}" text-anchor="middle">a ≈ 3.165 Å</text>`;
  g.innerHTML=s;
})();
$('#countBtn').onclick=function(){const on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);$('#exLattice').classList.toggle('counted',on);this.textContent=on?'Show positions':'Count shared atoms';};
$('#annoBtn').onclick=function(){const on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',on);$('#micro').classList.toggle('off',!on);};

/* ================= Scroll pen layer ================= */
function initPens(){
  // strip icons: make every stroke drawable
  $$('.sp svg rect').forEach(r=>{ const x=+r.getAttribute('x'),y=+r.getAttribute('y'),w=+r.getAttribute('width'),h=+r.getAttribute('height'); const pth=document.createElementNS('http://www.w3.org/2000/svg','path'); for(const a of r.attributes){ if(!['x','y','width','height'].includes(a.name)) pth.setAttribute(a.name,a.value);} pth.setAttribute('d',`M${x},${y} h${w} v${h} h${-w} Z`); r.replaceWith(pth); });
  $$('.sp').forEach((sp,k)=>{ $$('svg path, svg line, svg rect, svg circle',sp).forEach(el=>{ if(el.closest('.pen')) return; if(el.getAttribute('stroke-dasharray')) return; if(el.getAttribute('stroke')||el.closest('g[stroke]')){ el.setAttribute('pathLength','1'); el.style.setProperty('--i',k);} }); $$('svg text',sp).forEach(t=>t.style.setProperty('--i',k)); });
  const io=observe(es=>es.forEach(en=>{ if(!en.isIntersecting) return; const t=en.target; t.classList.add('in'); io.unobserve(t); onIn(t); }),{threshold:.22,rootMargin:'0px 0px -8% 0px'});
  $$('.watch').forEach(el=>{ if(reduced){ el.classList.add('in'); onIn(el); } else io.observe(el); });
}
function onIn(el){
  if(el.id==='method') $$('[data-count]',el).forEach(countUp);
  if(el.id==='exLattice'){ setTimeout(()=>{ const b=$('#countBtn'); if(b.getAttribute('aria-pressed')!=='true') b.click(); }, reduced?0:2200); }
  if(el.id==='exMicro'){ const r=$('.plate-clip'); if(r) r.setAttribute('height','717'); }
  if(el.id==='closing') layoutCloseArrow();
}
function countUp(b){ const to=+b.dataset.count, suf=b.dataset.suffix||''; if(reduced){b.textContent=to+suf;return;} const t0=performance.now()+700, D=1100;
  (function f(now){ const t=Math.max(0,Math.min(1,(now-t0)/D)); const e=1-Math.pow(1-t,3); b.textContent=Math.round(to*e)+suf; if(t<1) requestAnimationFrame(f); })(performance.now()); }
function layoutCloseArrow(){
  const svg=$('#closeArrow'); if(!svg) return; const box=$('.closing').getBoundingClientRect(); const em=$('.closing h2 em').getBoundingClientRect(); const btn=$('.closing .btn-ink').getBoundingClientRect();
  const x1=em.right-box.left+22, y1=em.top-box.top+em.height*.2, x2=btn.left-box.left-10, y2=btn.top-box.top+btn.height/2;
  const minx=Math.min(x1,x2)-20, miny=Math.min(y1,y2)-30;
  svg.style.left=minx+'px'; svg.style.top=miny+'px'; svg.setAttribute('width',Math.abs(x2-x1)+40); svg.setAttribute('height',Math.abs(y2-y1)+60);
  svg.setAttribute('viewBox',`0 0 ${Math.abs(x2-x1)+40} ${Math.abs(y2-y1)+60}`);
  const ax=x1-minx, ay=y1-miny, bx=x2-minx, by=y2-miny;
  if(isMobile()){ svg.style.display='none'; return; } svg.style.display='';
  $('#closeArrowP').setAttribute('d',`M${ax},${ay} C${ax+70},${ay-70} ${bx-90},${by-60} ${bx},${by}`);
  $('#closeArrowH').setAttribute('d',`M${bx-16},${by-8} L${bx},${by} L${bx-12},${by+12}`);
}
/* margin thread: follows the reader from Method to the closing call to action */
let mt=null;
function layoutMargin(){
  const svg=$('#mthread'); if(!svg||$('[data-screen="landing"]').hidden||innerWidth<1408){mt=null;return;}
  const host=$('[data-screen="landing"]').getBoundingClientRect(); const H=host.height; svg.setAttribute('height',H); svg.setAttribute('viewBox',`0 0 ${host.width} ${H}`);
  const left=$('#method .kicker').getBoundingClientRect().left-host.left; const x=left-40;
  const ks=['#method','#examples','#limits'].map(id=>{const k=$(id+' .kicker').getBoundingClientRect();return k.top-host.top+k.height/2;});
  const endEl=$('#closing h2').getBoundingClientRect(); const ey=endEl.top-host.top+endEl.height*.72;
  let d=`M${x},${ks[0]-90}`; let knots='';
  ks.forEach((ky,i)=>{
    d+=` C${x+10},${ky-60} ${x-10},${ky-36} ${x},${ky-22} C${x+24},${ky-20} ${x+24},${ky+20} ${x},${ky+20} C${x-24},${ky+20} ${x-22},${ky-14} ${x+2},${ky-16}`;
    const ny=(i<ks.length-1?ks[i+1]:ey); const m=(ky+ny)/2;
    d+=` C${x+14},${ky+60} ${x-16},${m-80} ${x},${m} S${x+12},${ny-90} ${x},${ny-(i<ks.length-1?24:0)}`;
    knots+=`<circle class="knot" cx="${x}" cy="${ky}" r="5" data-y="${ky}"/>`;
  });
  d+=` C${x},${ey+20} ${x+20},${ey+26} ${left-12},${ey+18}`;
  knots+=`<path class="tip" data-y="${ey}" d="M${left-24},${ey+8} L${left-8},${ey+18} L${left-25},${ey+27} Z" opacity="0"/>`;
  const p=$('#mtp'); p.setAttribute('d',d); $('#mtk').innerHTML=knots;
  const L=p.getTotalLength(); const samples=[]; for(let i=0;i<=240;i++){const l=L*i/240;samples.push([l,p.getPointAtLength(l).y]);}
  p.style.strokeDasharray=L; mt={p,L,samples,top:host.top+scrollY}; drawMargin();
}
function drawMargin(){
  if(!mt) return; const target=scrollY+innerHeight*.62-mt.top; let l=0;
  if(reduced) l=mt.L; else { for(const [len,y] of mt.samples){ if(y<=target) l=Math.max(l,len); else if(len>l+60) break; } }
  mt.p.style.strokeDashoffset=mt.L-l;
  $$('#mtk [data-y]').forEach(k=>{ const hit=+k.dataset.y<=target||reduced; k.classList.toggle('hit',hit); if(k.classList.contains('tip')) k.setAttribute('opacity',hit?1:0); });
}
let mtRAF=0; listen(window,'scroll',()=>{ if(mtRAF) return; mtRAF=requestAnimationFrame(()=>{mtRAF=0;drawMargin();}); },{passive:true});
listen(window,'resize',()=>{layoutMargin();layoutCloseArrow();});

$('#openFinding').addEventListener('click',e=>{
  if(reduced||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');
  setTimeout(()=>{location.assign(e.currentTarget?.href ?? $('#openFinding').href);},300);
});
listen(window,'pageshow',e=>{if(e.persisted)$('#wipe').classList.remove('go');});
listen(mq,'change',e=>{setReduced(e.matches);if(e.matches)pause();render(false);});
syncMobileChrome();initPens();
step=shown=viewStep();measuredStep=step;
render(false);setIcon();
walk.dataset.scrollReady='true';
document.fonts.ready.then(()=>{
 if(listeners.signal.aborted)return;
 layoutThread();layoutMargin();layoutCloseArrow();
 queueScroll();
});
return () => {listeners.abort();observers.forEach(o=>o.disconnect());timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);};

}
