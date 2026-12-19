/* 경북크린 T&K - motion (2026-12) */
(function(){
  var head=document.querySelector('header');
  function onScroll(){ if(head) head.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js-anim');

  /* 1. scroll reveal with stagger inside each group */
  var groups=[
    'section h2','section .sub, section .lead',
    '#service .svc','.cases > *','#faq .svc','.steps > *','.trust li','.certs > *','.certlist',
    '.cgrid > *','.scope > *','.points > li','.two > .panel','.photos > img','.faq details',
    '.related a','.facts > p','.sub section .two > div > p'
  ];
  var seen=new Set();
  groups.forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(el){
      if(seen.has(el) || el.closest('.hero')) return;
      seen.add(el);
      var sib=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
      el.style.setProperty('--i', Math.min(sib,8));
      el.setAttribute('data-rv','');
    });
  });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  },{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  seen.forEach(function(el){ io.observe(el); });
  /* safety: never leave content hidden */
  setTimeout(function(){ seen.forEach(function(el){ var r=el.getBoundingClientRect(); if(r.top<window.innerHeight) el.classList.add('in'); }); },2500);

  /* 2. before/after sliders sweep once when they come into view */
  var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;};
  var cio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return; cio.unobserve(e.target);
      var c=e.target, r=c.querySelector('input[type=range]'); if(!r) return;
      var touched=false; ['pointerdown','keydown','touchstart'].forEach(function(ev){ r.addEventListener(ev,function(){touched=true;},{once:true}); });
      var keys=[50,82,18,50], seg=700, start=null, delay=250+(Array.prototype.indexOf.call(document.querySelectorAll('.cmp'),c)%3)*180;
      function frame(ts){
        if(touched) return;
        if(start===null) start=ts+delay;
        var t=ts-start; if(t<0){ requestAnimationFrame(frame); return; }
        var k=Math.floor(t/seg); if(k>=keys.length-1){ r.value=50; r.dispatchEvent(new Event('input')); return; }
        var p=ease((t%seg)/seg); r.value=keys[k]+(keys[k+1]-keys[k])*p; r.dispatchEvent(new Event('input'));
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  },{threshold:0.55});
  document.querySelectorAll('.cmp').forEach(function(c){ cio.observe(c); });
})();
