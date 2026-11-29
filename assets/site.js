/* RS Detailing: shared behaviour for every page (loader, menus, cursor, smooth scroll, reveals, videos) */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.RS=window.RS||{p:0,lenis:null};

/* ---------- loader: rev counter ---------- */
const ld=$('#ld');
const L={target:0,shown:0,finished:false,cbs:[]};
window.RSLoader={progress(f){L.target=Math.max(L.target,Math.min(1,f))},onDone(cb){L.finished?cb():L.cbs.push(cb)}};
if(ld){
  const pctEl=ld.querySelector('.read span'),needle=$('#ldneedle'),arc=$('#ldprog'),leds=[...ld.querySelectorAll('.leds i')],gear=$('#ldgear');
  leds.forEach((l,i)=>{if(i>=9)l.classList.add('r')});
  const sp=ld.querySelector('.speed');for(let i=0;i<16;i++){const e=document.createElement('i');e.style.top=(5+Math.random()*90)+'%';e.style.width=(60+Math.random()*240)+'px';e.style.animationDuration=(.3+Math.random()*.6)+'s';e.style.animationDelay=(-Math.random())+'s';e.style.opacity=.1+Math.random()*.4;sp.appendChild(e)}
  const t0=performance.now(),minTime=+(ld.dataset.min||1800);let launched=false;
  function tick(now){
    if(!ld.isConnected||launched)return;
    const el=now-t0,cap=Math.min(1,el/minTime),goal=Math.min(L.target,cap);
    L.shown+=(goal-L.shown)*.07;if(goal>=1&&L.shown>.993)L.shown=1;
    /* the needle revs: small throttle blips on top of the progress */
    const blip=reduce||L.shown>=1?0:(Math.sin(now/90)*.012+Math.sin(now/37)*.008)*(1-L.shown);
    const v=Math.max(0,Math.min(1,L.shown*.94+blip+(L.shown>=1?.06:0)));
    needle.style.transform=`rotate(${-135+270*v}deg)`;
    arc.setAttribute('stroke-dasharray',`${(v*100).toFixed(2)} 100`);
    pctEl.textContent=Math.round(L.shown*100);
    const lit=Math.round(v*leds.length);leds.forEach((l,i)=>l.classList.toggle('on',i<lit));
    gear.textContent=L.shown<.04?'N':String(Math.min(6,1+Math.floor(L.shown*6)));
    if(L.shown>=1){launched=true;launch();return}
    requestAnimationFrame(tick);
  }
  function launch(){
    const finish=()=>{ld.remove();document.documentElement.classList.remove('loading');L.finished=true;L.cbs.forEach(f=>f());L.cbs=[]};
    needle.style.transform='rotate(140deg)';arc.setAttribute('stroke-dasharray','100 100');ld.classList.add('limit','shake');
    if(reduce||!window.gsap){ld.style.transition='opacity .5s';ld.style.opacity=0;setTimeout(finish,500);return}
    const tl=gsap.timeline({onComplete:finish,delay:.45});
    tl.call(()=>ld.classList.remove('shake'))
      .to(ld.querySelector('.dash'),{scale:1.08,duration:.12,ease:'power2.out'})
      .to(ld.querySelectorAll('.skid'),{scaleX:1,duration:.32,stagger:.05,ease:'power3.in'})
      .to(ld.querySelector('.dash'),{xPercent:120,opacity:0,skewX:-12,duration:.4,ease:'power4.in'},'-=.25')
      .to(ld.querySelector('.wipe'),{xPercent:260,duration:.7,ease:'power3.inOut'},'-=.15')
      .to(ld,{opacity:0,duration:.3},'-=.3');
  }
  document.documentElement.classList.add('loading');
  requestAnimationFrame(tick);
  if(!ld.hasAttribute('data-wait')){addEventListener('load',()=>window.RSLoader.progress(1));setTimeout(()=>window.RSLoader.progress(1),4000)}
}else{L.finished=true}

/* ---------- menus ---------- */
const nav=$('#nav'),mega=$('#mega'),mbtn=$('#megaBtn');
let megaT=0;
function setMega(o){if(!mega)return;mega.classList.toggle('open',o);mbtn.setAttribute('aria-expanded',o);if(o)nav.classList.add('solid');else onScroll()}
if(mbtn){mbtn.addEventListener('click',()=>setMega(!mega.classList.contains('open')));
  const li=mbtn.parentElement;
  if(matchMedia('(hover:hover)').matches){li.addEventListener('mouseenter',()=>{clearTimeout(megaT);setMega(true)});
    [li,mega].forEach(e=>e.addEventListener('mouseleave',()=>{megaT=setTimeout(()=>setMega(false),220)}));mega.addEventListener('mouseenter',()=>clearTimeout(megaT))}
  addEventListener('keydown',e=>{if(e.key==='Escape'){setMega(false);setMob(false)}});
  $$('#mega .mi').forEach((m,i)=>m.style.transitionDelay=(.05+i*.04)+'s')}
const mob=$('#mob');
function setMob(o){if(!mob)return;mob.classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
if(mob){$('#burger').addEventListener('click',()=>setMob(true));mob.querySelector('.x').addEventListener('click',()=>setMob(false));mob.addEventListener('click',e=>{if(e.target.closest('a'))setMob(false)})}
let lastY=0;
function onScroll(){if(!nav)return;const y=scrollY,film=$('.film');
  const solidAt=film?film.getBoundingClientRect().bottom<innerHeight*.5:y>60;
  if(!(mega&&mega.classList.contains('open')))nav.classList.toggle('solid',solidAt);
  const past=film?film.getBoundingClientRect().bottom<0:y>innerHeight*.6;
  if(past&&y>lastY+2&&!(mega&&mega.classList.contains('open')))nav.classList.add('hide');if(y<lastY-2)nav.classList.remove('hide');lastY=y}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- cursor: an alloy wheel that rolls with the distance travelled ---------- */
const cur=$('#cur');
if(cur&&matchMedia('(pointer:fine)').matches){
  document.body.classList.add('hidecur');
  const whl=cur.querySelector('svg'),lbl=$('#curlbl'),tc=$('#trail'),tx=tc.getContext('2d');
  let mx=innerWidth/2,my=innerHeight/2,x=mx,y=my,rot=0,pts=[];
  const fit=()=>{tc.width=innerWidth;tc.height=innerHeight};fit();addEventListener('resize',fit);
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
  document.addEventListener('pointerover',e=>{const t=e.target.closest('a,button,[data-cursor],input,select,textarea');
    cur.classList.toggle('big',!!t&&!t.matches('input,select,textarea'));const l=t&&t.dataset?t.dataset.cursor:'';lbl.textContent=l||'';cur.classList.toggle('lab',!!l)});
  (function loop(){const dx=mx-x,dy=my-y;x+=dx*.22;y+=dy*.22;const d=Math.hypot(dx*.22,dy*.22);rot+=(dx>=0?1:-1)*d/(Math.PI*38)*360;
    cur.style.transform=`translate(${x}px,${y}px)`;whl.style.transform=`rotate(${rot}deg)`;
    if(d>.6&&!reduce){pts.push({x,y,a:1,ang:Math.atan2(dy,dx)});if(pts.length>60)pts.shift()}
    tx.clearRect(0,0,tc.width,tc.height);
    for(const p of pts){p.a*=.94;if(p.a<.02)continue;tx.save();tx.translate(p.x,p.y);tx.rotate(p.ang);tx.fillStyle=`rgba(212,17,30,${p.a*.35})`;tx.fillRect(-3,-11,6,3);tx.fillRect(-3,8,6,3);tx.restore()}
    pts=pts.filter(p=>p.a>.02);requestAnimationFrame(loop)})();
}

/* ---------- Instagram reels: play only while visible ---------- */
const blobbed=new WeakMap();
function blobify(v){if(blobbed.has(v))return blobbed.get(v);const src=v.dataset.src;if(!src){blobbed.set(v,Promise.resolve());return blobbed.get(v)}
  const p=fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{v.src=URL.createObjectURL(b)}).catch(()=>{v.src=src});blobbed.set(v,p);return p}
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){blobify(v).then(()=>v.play().catch(()=>{}))}else v.pause()}),{threshold:.2,rootMargin:'200px 0px'});
$$('video[data-auto]').forEach(v=>io.observe(v));
$$('.reel .snd').forEach(b=>b.addEventListener('click',()=>{const v=b.parentElement.querySelector('video');v.muted=!v.muted;b.textContent=v.muted?'Sound':'Mute';if(!v.muted)v.play().catch(()=>{})}));

/* ---------- forms ---------- */
$$('form.rsform').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const n=f.querySelector('[name=name]').value.trim(),m=f.querySelector('[name=email]').value.trim(),ok=f.querySelector('.ok');
  if(!n||!/^\S+@\S+\.\S+$/.test(m)){ok.textContent='Add your name and a valid e-mail so we can reply.';return}
  ok.textContent=`Thanks, ${n}. This preview does not send requests yet: call +41 79 386 84 48 or write to info@rsdetailing.ch.`}));

/* ---------- smooth scroll and scroll animations ---------- */
function motion(){
  const show=()=>{$$('.rv').forEach(e=>{e.style.opacity=1;e.style.transform='none'});$$('.statement .w').forEach(w=>w.style.opacity=1);$$('.steps .st').forEach(s=>s.classList.add('in'))};
  if(!window.gsap||!window.ScrollTrigger){show();window.pageMotion&&window.pageMotion(false);return}
  gsap.registerPlugin(ScrollTrigger);
  if(!reduce&&window.Lenis){const lenis=new Lenis({duration:1.15,smoothWheel:true,wheelMultiplier:.9});window.RS.lenis=lenis;
    lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    if(document.documentElement.classList.contains('loading'))lenis.stop();window.RSLoader.onDone(()=>lenis.start());
    $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const el=document.querySelector(id);if(!el)return;e.preventDefault();setMega(false);lenis.scrollTo(el,{offset:id==='#top'?0:-10,duration:1.6})}))}
  if(reduce){show();window.pageMotion&&window.pageMotion(false);return}
  $$('.rv').forEach(el=>{const g=el.closest('.rv-group'),i=g?[...g.children].indexOf(el):0;
    gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',delay:i*.1,scrollTrigger:{trigger:g||el,start:'top 88%'}})});
  $$('.par img,.par video').forEach(img=>gsap.fromTo(img,{yPercent:-10},{yPercent:10,ease:'none',scrollTrigger:{trigger:img.closest('section,header'),start:'top bottom',end:'bottom top',scrub:true}}));
  $$('[data-par]').forEach(el=>gsap.fromTo(el,{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('.steps .st').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 85%',once:true,onEnter:()=>s.classList.add('in')}));
  $$('.steps').forEach(g=>gsap.from(g.children,{y:70,opacity:0,stagger:.12,duration:1,ease:'power3.out',scrollTrigger:{trigger:g,start:'top 85%'}}));
  const h=$('.phero h1');
  if(h){h.innerHTML=h.textContent.split(' ').map(w=>`<span class="wd">${w.split('').map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
    window.RSLoader.onDone(()=>gsap.from('.phero h1 .ch',{yPercent:110,opacity:0,rotate:6,stagger:.035,duration:.9,ease:'power4.out'}));
    window.RSLoader.onDone(()=>gsap.from('.phero .crumb,.phero p,.phero .act,.phero .price-tag',{y:30,opacity:0,stagger:.1,duration:.9,delay:.3,ease:'power3.out'}));
    gsap.to('.phero .bg',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.phero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.phero .in',{yPercent:-30,opacity:0,ease:'none',scrollTrigger:{trigger:'.phero',start:'center center',end:'bottom top',scrub:true}})}
  const nx=$('.nextsvc b');if(nx)gsap.from(nx,{xPercent:-12,opacity:0,ease:'none',scrollTrigger:{trigger:'.nextsvc',start:'top bottom',end:'center center',scrub:true}});
  const bl=$('#biglogo');if(bl)gsap.from(bl,{yPercent:40,opacity:0,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});
  window.pageMotion&&window.pageMotion(true);
  addEventListener('load',()=>ScrollTrigger.refresh());
}
if(document.readyState==='complete')motion();else addEventListener('load',motion);
})();
/* theme toggle */
document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const r=document.documentElement,n=r.dataset.theme==='light'?'dark':'light';r.dataset.theme=n;try{localStorage.setItem('rs-theme',n)}catch(e){}}));
