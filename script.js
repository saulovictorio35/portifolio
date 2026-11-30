(function(){
  var root=document.documentElement, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||reduce) return;
  root.classList.add('js');
  var sel=['.bar','.hero-text > *','.photo-wrap','.placar','.sec-head','.about .text > p','.mine','.tl li','.case > div > *:not(.case-body)','.case-body > p','.block','.reel figure','.strip-head','.extras-h','.skills > div','.gear li','.strip','.contact .wrap > *','.contact > *','.fine'];
  var els=[].slice.call(document.querySelectorAll(sel.join(',')));
  var seen=new Set();
  els=els.filter(function(e){if(seen.has(e))return false;seen.add(e);return !els.some(function(o){return o!==e&&e.contains(o)&&false})});
  els.forEach(function(e){
    var sibs=[].slice.call(e.parentNode.children).filter(function(c){return c.classList.contains('rv-c')||seen.has(c)});
    var i=Math.min(sibs.indexOf(e),4);
    e.classList.add('rv'); e.style.setProperty('--d',(i*0.08)+'s');
  });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});

  /* Carrosséis: avançam uma foto a cada 3s; pausam quando a pessoa toca, passa o mouse ou foca */
  [].forEach.call(document.querySelectorAll('.strip'),function(strip,n){
    var paused=false, visible=false, timer=null;
    var go=function(){
      if(paused||!visible) return;
      var imgs=strip.querySelectorAll('img'), x=strip.scrollLeft, next=null;
      for(var i=0;i<imgs.length;i++){ if(imgs[i].offsetLeft-strip.offsetLeft>x+8){next=imgs[i];break} }
      var atEnd=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-4;
      strip.scrollTo({left:(atEnd||!next)?0:next.offsetLeft-strip.offsetLeft,behavior:'smooth'});
    };
    var hold=function(){paused=true}, free=function(){clearTimeout(timer);timer=setTimeout(function(){paused=false},4000)};
    ['mouseenter','focusin','touchstart','pointerdown','wheel'].forEach(function(t){strip.addEventListener(t,hold,{passive:true})});
    ['mouseleave','focusout','touchend','pointerup'].forEach(function(t){strip.addEventListener(t,free,{passive:true})});
    new IntersectionObserver(function(es){visible=es[0].isIntersecting},{threshold:.4}).observe(strip);
    setInterval(go,2800+n*400);
  });
})();
