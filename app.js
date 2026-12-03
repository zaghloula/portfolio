(function(){
'use strict';
var DATA={
 warmth:['Admin dashboard with stat cards and recent activity','Employee management table with search and department filter','Leave requests with approve and reject buttons','Employee portal salary page with payslip history'],
 faq:['Login page','User dashboard','AI chat screen with a conversation','Admin dashboard'],
 tibsa:['Landing page','Admin dashboard with charts','Website scanner tool page','User dashboard'],
 flower:['Home page with a bouquet banner','Product listing with photos, prices and stock','Gifts page banner','Gifts catalogue'],
 sd:['Login page','User dashboard with recent documents','Documents list with upload, edit, download and delete','Admin panel with users and documents']
};
var NAMES={warmth:'Warmth HR Dashboard',faq:'AI University FAQ Assistant',tibsa:'TIBSA Platform',flower:'Flower Shop',sd:'Secure Docs'};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* gallery markup */
$$('.project').forEach(function(p,pi){
  var k=p.dataset.p,box=$('.shots',p),alts=DATA[k];
  var h='<div class="frame" tabindex="0" role="button" aria-label="Open screenshot larger"><div class="bar"><i></i><i></i><i></i></div><div class="view"><img src="img/'+k+'-1.webp" alt="'+alts[0]+'" width="1440" height="900"'+(pi?' loading="lazy"':'')+' decoding="async"></div></div><div class="thumbs">';
  alts.forEach(function(a,i){h+='<button type="button" class="'+(i?'':'on')+'" aria-label="Show screenshot '+(i+1)+': '+a+'"><img src="img/'+k+'-'+(i+1)+'-t.webp" alt="" width="480" height="300" loading="lazy"></button>'});
  box.innerHTML=h+'</div>';
  var cur=0,frame=$('.frame',box),view=$('.view',box),btns=$$('.thumbs button',box);
  function show(i){
    if(i===cur)return;cur=i;
    var old=$('img',view),n=new Image();n.alt=alts[i];n.width=1440;n.height=900;n.className='out';n.src='img/'+k+'-'+(i+1)+'.webp';
    n.onload=function(){view.appendChild(n);void n.offsetWidth;n.classList.remove('out');old.classList.add('out');setTimeout(function(){old.remove()},650)};
    btns.forEach(function(b,j){b.classList.toggle('on',j===i)});
  }
  btns.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
  p._get=function(){return cur};p._show=show;
  frame.addEventListener('click',function(){openLB(k,cur)});
  frame.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openLB(k,cur)}});
  /* gentle tilt */
  if(!reduce&&window.matchMedia('(hover:hover)').matches){
    frame.addEventListener('mousemove',function(e){var r=frame.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;frame.style.transform='perspective(1200px) rotateY('+(x*5)+'deg) rotateX('+(-y*4)+'deg) translateY(-6px)'});
    frame.addEventListener('mouseleave',function(){frame.style.transform=''});
  }
});

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(function(el){if(!el.closest('.hero'))io.observe(el)});

/* progress, nav state */
var bar=$('#bar'),nav=$('#nav'),ticking=false;
function onScroll(){
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight,y=window.scrollY;
  bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
  nav.classList.toggle('stuck',y>40);
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

var links=$$('.nav nav a');
var secs=['work','about','contact'].map(function(id){return document.getElementById(id)});
function active(){
  var mid=window.scrollY+window.innerHeight*.4,cur='';
  secs.forEach(function(s){if(s.offsetTop<=mid)cur=s.id});
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur='contact';
  links.forEach(function(a){a.classList.toggle('on',a.dataset.s===cur)});
}
window.addEventListener('scroll',active,{passive:true});window.addEventListener('resize',active);active();

/* spotlight */
var spot=$('#spot');
if(!reduce&&window.matchMedia('(hover:hover)').matches){
  var sx=0,sy=0,tx=0,ty=0;
  window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;spot.style.opacity=1});
  (function loop(){sx+=(tx-sx)*.12;sy+=(ty-sy)*.12;spot.style.transform='translate('+sx+'px,'+sy+'px)';requestAnimationFrame(loop)})();
}
$('#y').textContent=new Date().getFullYear();

/* lightbox */
var lb=$('#lb'),lbi=$('#lb-img'),lbc=$('#lb-cap'),lk='warmth',li=0,last=null;
function paint(){lbi.src='img/'+lk+'-'+(li+1)+'.webp';lbi.alt=DATA[lk][li];lbc.textContent=NAMES[lk]+' · '+DATA[lk][li]+'  ('+(li+1)+'/4)'}
function openLB(k,i){lk=k;li=i;last=document.activeElement;paint();lb.hidden=false;void lb.offsetWidth;lb.classList.add('open');document.body.style.overflow='hidden';$('.lb-x',lb).focus()}
function closeLB(){lb.classList.remove('open');document.body.style.overflow='';setTimeout(function(){lb.hidden=true},300);var p=$('.project[data-p="'+lk+'"]');if(p)p._show(li);if(last)last.focus()}
function step(d){li=(li+d+4)%4;paint()}
$('.lb-x',lb).addEventListener('click',closeLB);
$('.prev',lb).addEventListener('click',function(){step(-1)});
$('.next',lb).addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLB()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLB();else if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1)});
var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)step(d<0?1:-1);x0=null});
})();
