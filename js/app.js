(function(){
var PH=["assets/img/foto-1.jpg", "assets/img/foto-2.jpg", "assets/img/foto-3.jpg", "assets/img/foto-4.jpg", "assets/img/foto-5.jpg", "assets/img/foto-6.jpg", "assets/img/foto-7.jpg"], VD=["media/v1.mp4", "media/v2.mp4", "media/v3.mp4", "media/v4.mp4", "media/v5.mp4", "media/v6.mp4", "media/v7.mp4", "media/v8.mp4"], VP=["media/v1.jpg", "media/v2.jpg", "media/v3.jpg", "media/v4.jpg", "media/v5.jpg", "media/v6.jpg", "media/v7.jpg", "media/v8.jpg"];
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(q){return [].slice.call(document.querySelectorAll(q));}
$('img[data-ph]').forEach(function(i){i.src=PH[+i.getAttribute('data-ph')];});
var VU=VD;

/* vídeos: só carregam e tocam quando estão na tela (poucos decoders no celular) */
var vNear=null,vVis=null,hasIO='IntersectionObserver' in window;
if(hasIO&&!reduce){
  vNear=new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;
    if(x.isIntersecting){if(!v.getAttribute('src')){v.src=v.getAttribute('data-src');v.load();}}
    else if(v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load();}});},{rootMargin:'300px 0px'});
  vVis=new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;
    if(x.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();});},{threshold:.1});}

/* faixas (fotos e vídeos) – mesma velocidade em px/s */
var SPEED=reduce?0:42, marquees=[];
$('.mq').forEach(function(el){
  var isVid=el.classList.contains('vid'),dir=+el.getAttribute('data-dir'),src=isVid?VU:PH;
  var track=document.createElement('div');track.className='mq-track';el.appendChild(track);
  function addSet(){src.forEach(function(s,ix){var f=document.createElement('figure');
    if(isVid){var v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
      v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='none';v.disablePictureInPicture=true;v.poster=VP[ix];v.setAttribute('data-src',s);
      v.addEventListener('error',function(){if(!v.getAttribute('src'))return;v._r=(v._r||0)+1;if(v._r>4)return;
        setTimeout(function(){var u=v.getAttribute('data-src');v.removeAttribute('src');v.src=u;v.load();if(vVis){var p=v.play();if(p&&p.catch)p.catch(function(){});}},900*v._r);});
      v.addEventListener('canplay',function(){v._r=0;});
      f.appendChild(v);if(vNear){vNear.observe(v);vVis.observe(v);}else{v.preload='metadata';v.src=s;}}
    else{var i=document.createElement('img');i.src=s;i.alt='Eduarda Oliveira';i.draggable=false;f.appendChild(i);}
    track.appendChild(f);});}
  var m={el:el,track:track,dir:dir,set:0,pos:0,down:false,hold:0,sx:0,sp:0};
  function wrap(){if(m.set>0)m.pos=((m.pos%m.set)+m.set)%m.set;}
  function measure(){var n=src.length,g=0;while(track.children.length<n*2)addSet();
    m.set=track.children[n].offsetLeft-track.children[0].offsetLeft;
    while(m.set>0&&track.scrollWidth<m.set+el.clientWidth+60&&g++<8)addSet();
    if(!m.init&&m.set>0){m.init=1;m.pos=dir>0?0:m.set*.5;}wrap();}
  measure();
  window.addEventListener('load',measure);window.addEventListener('resize',measure);
  el.addEventListener('pointerdown',function(e){m.down=true;m.sx=e.clientX;m.sp=m.pos;try{el.setPointerCapture(e.pointerId);}catch(_){}});
  el.addEventListener('pointermove',function(e){if(!m.down)return;m.pos=m.sp-(e.clientX-m.sx);wrap();});
  function up(){if(m.down){m.down=false;m.hold=performance.now()+2200;}}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  marquees.push(m);
});

/* rolagem suave */
var lenis=null;
if(!reduce&&typeof Lenis!=='undefined'){try{lenis=new Lenis({lerp:.085,wheelMultiplier:.95,smoothWheel:true});}catch(e){lenis=null;}}
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
  var id=a.getAttribute('href'),t=id.length>1&&document.querySelector(id);if(!t)return;
  e.preventDefault();closeMenu();
  if(lenis)lenis.scrollTo(t,{offset:-68,duration:1.5});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
  try{history.replaceState(null,'',id);}catch(_){}});});

/* revelar conforme rola (acompanha o scroll) */
var sc=[];
function reg(q,type){$(q).forEach(function(e){var sib=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;
  sc.push({el:e,type:type,d:Math.min(sib,4),img:type==='clip'?e.querySelector('img'):null,k:''});});}
if(!reduce){
  reg('section h2','fade');reg('.about>div:last-child>*','fade');
  reg('.svc>.n','fade');reg('.svc>div','fade');reg('.met-g>div','fade');
  reg('.contact p','fade');reg('.contact .cbtns','fade');reg('.contact .mail','fade');reg('#mq-fotos','fade');reg('#mq-videos','fade');
  reg('.phone-wrap','fade');reg('.pg','fade');reg('.plan','fade');reg('.why-l li','fade');reg('.svc-img','clip');reg('.about-img','clip');
}
function clamp(x){return x<0?0:x>1?1:x;}
function ease(t){return t*t*(3-2*t);}
var phoneWrap=document.querySelector('.phone-wrap'),phone=document.querySelector('.phone'),hero=document.querySelector('.hero .ph'),htxt=document.querySelector('.hero .txt');
function scrub(){
  var vh=window.innerHeight,sy=window.scrollY||0,maxS=Math.max(0,document.documentElement.scrollHeight-vh);
  for(var i=0;i<sc.length;i++){var o=sc[i],r=o.el.getBoundingClientRect();
    if(r.bottom<-vh*.5||r.top>vh*1.5){continue;}
    var full=Math.max(vh*.63,r.top+sy-maxS+24),start=Math.max(vh*.97-o.d*vh*.035,full+vh*.12);
    var p=clamp((start-r.top)/(start-full)),e=ease(p),k;
    if(o.type==='fade'){k=e.toFixed(3);if(k!==o.k){o.k=k;o.el.style.opacity=k;o.el.style.transform='translate3d(0,'+((1-e)*42).toFixed(1)+'px,0)';}}
    else{var q=((r.top+r.height/2)-vh/2)/(vh/2+r.height/2);q=q<-1?-1:q>1?1:q;
      o.el.style.clipPath='inset('+((1-e)*100).toFixed(2)+'% 0 0 0)';
      if(o.img)o.img.style.transform='translate3d(0,'+(q*-6).toFixed(2)+'%,0) scale(1.16)';}}
  if(phoneWrap&&phone&&!reduce){var pr=phoneWrap.getBoundingClientRect(),pq=((pr.top+pr.height/2)-vh/2)/(vh/2+pr.height/2);pq=pq<-1?-1:pq>1?1:pq;
    phone.style.setProperty('--ry',(20+pq*11).toFixed(2)+'deg');phone.style.setProperty('--rx',(4-pq*5).toFixed(2)+'deg');}
  if(hero&&!reduce){var y=window.scrollY||0,h=clamp(y/(vh*.9));
    hero.style.transform='translate3d(0,'+Math.round(h*60)+'px,0)';
    htxt.style.transform='translate3d(0,'+Math.round(h*-34)+'px,0)';htxt.style.opacity=(1-h*.9).toFixed(3);}
}
var last=performance.now();
function frame(now){var dt=Math.min((now-last)/1000,.05);last=now;
  if(lenis)lenis.raf(now);
  marquees.forEach(function(m){if(m.set<=0)return;
    if(!m.down&&now>m.hold&&SPEED){m.pos+=m.dir*SPEED*dt;if(m.pos>=m.set)m.pos-=m.set;else if(m.pos<0)m.pos+=m.set;}
    m.track.style.transform='translate3d('+(-m.pos).toFixed(2)+'px,0,0)';});
  scrub();requestAnimationFrame(frame);}
requestAnimationFrame(frame);

/* contadores */
function fmt(v,d){return v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});}
function count(el){var to=parseFloat(el.dataset.to),d=+el.dataset.dec,pre=el.dataset.pre||'',suf=el.dataset.suf||'',dur=2000,t0=null;
  function step(t){if(t0===null)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,4);el.textContent=pre+fmt(to*e,d)+suf;
    if(p<1)requestAnimationFrame(step);else{el.textContent=pre+fmt(to,d)+suf;el.classList.add('done');}}
  el.textContent=pre+fmt(0,d)+suf;requestAnimationFrame(step);}
var mvs=$('.mv[data-to]');
if('IntersectionObserver' in window&&!reduce){var o2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){count(x.target);o2.unobserve(x.target);}});},{threshold:.6});
  mvs.forEach(function(e){o2.observe(e);});}

/* ===== menu, modal, copiar e-mail ===== */
function lock(on){if(lenis){if(on)lenis.stop();else lenis.start();}else document.documentElement.style.overflow=on?'hidden':'';}
var menu=document.getElementById('menu'),burger=document.getElementById('burger'),menuOpen=false;
function openMenu(){var r=burger.getBoundingClientRect();menu.style.setProperty('--mx',(r.left+r.width/2)+'px');menu.style.setProperty('--my',(r.top+r.height/2)+'px');
  menu.classList.add('open');menu.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');menuOpen=true;lock(true);
  setTimeout(function(){var f=menu.querySelector('nav a');if(f&&menuOpen)f.focus({preventScroll:true});},450);}
function closeMenu(){if(!menuOpen)return;menu.classList.remove('open');menu.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');menuOpen=false;lock(false);try{burger.focus({preventScroll:true});}catch(_){}}
burger.addEventListener('click',openMenu);document.getElementById('menuClose').addEventListener('click',closeMenu);

var modal=document.getElementById('waModal'),waName=document.getElementById('waName'),waGo=document.getElementById('waGo'),picks=$('#waSvc .pick'),modalOpen=false,lastF=null,waSvc='';
var SVC={'Modelo':' de modelo','Criação de conteúdo':' de criação de conteúdo','Parcerias e divulgações':' de parcerias e divulgações','Outro assunto':''};
function waCheck(){var n=waName.value.trim(),ok=n.length>=2&&!!waSvc;
  if(ok){waGo.href='https://wa.me/5585989171717?text='+encodeURIComponent('Olá, Eduarda! Tudo bem? Gostaria de saber mais informações sobre o seu serviço'+(SVC[waSvc]||'')+'. Meu nome é '+n+'.');
    waGo.setAttribute('aria-disabled','false');waGo.removeAttribute('tabindex');}
  else{waGo.removeAttribute('href');waGo.setAttribute('aria-disabled','true');waGo.setAttribute('tabindex','-1');}}
waName.addEventListener('input',waCheck);
picks.forEach(function(b){b.addEventListener('click',function(){waSvc=b.getAttribute('data-v');picks.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});waCheck();
  try{if(navigator.vibrate)navigator.vibrate(12);}catch(_){}});});
waGo.addEventListener('click',function(e){if(waGo.getAttribute('aria-disabled')!=='false'){e.preventDefault();}});
/* teclado do celular: o modal acompanha a área visível */
function vvFit(){var v=window.visualViewport;if(!v||!modalOpen)return;
  modal.style.setProperty('--vvh',v.height+'px');modal.style.setProperty('--vvt',v.offsetTop+'px');
  var kb=(window.innerHeight-v.height)>120;modal.classList.toggle('kb',kb);
  if(kb){var f=document.activeElement;if(f&&modal.contains(f)&&f!==document.body){setTimeout(function(){try{f.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(_){}},80);}}}
if(window.visualViewport){visualViewport.addEventListener('resize',vvFit);visualViewport.addEventListener('scroll',vvFit);}
waName.addEventListener('focus',function(){setTimeout(vvFit,350);});
function openModal(){lastF=document.activeElement;modal.hidden=false;void modal.offsetWidth;modal.classList.add('open');modalOpen=true;lock(true);waCheck();vvFit();
  setTimeout(function(){if(modalOpen)waName.focus({preventScroll:true});},320);}
function closeModal(){if(!modalOpen)return;modal.classList.remove('open');modalOpen=false;lock(false);
  setTimeout(function(){if(!modalOpen){modal.hidden=true;modal.classList.remove('kb');modal.style.removeProperty('--vvh');modal.style.removeProperty('--vvt');}},380);try{if(lastF)lastF.focus({preventScroll:true});}catch(_){}}
document.getElementById('waOpen').addEventListener('click',openModal);
$('#waModal [data-close]').forEach(function(b){b.addEventListener('click',closeModal);});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){closeMenu();closeModal();return;}
  if(e.key==='Tab'&&modalOpen){var f=[].filter.call(modal.querySelectorAll('button,input,select,a[href]'),function(x){return !x.disabled&&x.offsetParent!==null;});
    if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
var mc=document.getElementById('mailCopy'),mt=document.getElementById('mailTxt'),mcT=null;
function mcDone(msg,ok){mc.textContent=msg;mc.classList.toggle('ok',!!ok);clearTimeout(mcT);mcT=setTimeout(function(){mc.textContent='Copiar e-mail';mc.classList.remove('ok');},2400);}
function mcFail(){try{var r=document.createRange();r.selectNodeContents(mt);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);}catch(_){}mcDone('Selecionado: copie manualmente',false);}
function mcFallback(t){try{var ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);var ok=document.execCommand('copy');document.body.removeChild(ta);if(ok)mcDone('E-mail copiado!',true);else mcFail();}catch(e){mcFail();}}
mc.addEventListener('click',function(){var t=mt.textContent.trim();
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){mcDone('E-mail copiado!',true);},function(){mcFallback(t);});}else mcFallback(t);});
})();
