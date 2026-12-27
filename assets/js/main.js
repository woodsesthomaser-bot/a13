(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var C={w:1,b:2,d:2,i:1};var W=[['Wash','Hand wash only, in cool water, without rubbing'],['Wash','Machine wash at up to 30 °C, gentle cycle for delicates'],['Wash','Machine wash at up to 40 °C'],['Wash','Machine wash hot at up to 60 °C, good for towels and bedding'],['Wash','Do not wash; dry clean or spot clean only']],B=[['Bleach','Any bleach can be used when needed'],['Bleach','Only oxygen based, non chlorine bleach'],['Bleach','Do not bleach']],D=[['Dry','Tumble dry on a normal setting'],['Dry','Tumble dry on a low heat setting'],['Dry','Hang on a line to dry'],['Dry','Dry flat to keep the shape'],['Dry','Do not tumble dry']],I=[['Iron','Iron on a low heat, around 110 °C'],['Iron','Iron on a medium heat, around 150 °C'],['Iron','Iron on a high heat, around 200 °C'],['Iron','Do not iron; steam lightly if needed']];
function cl(){$('cl-l').innerHTML=[W[C.w],B[C.b],D[C.d],I[C.i]].map(function(x,i){return '<li style="animation-delay:'+(i*60)+'ms"><b>'+x[0]+':</b> '+x[1]+'</li>';}).join('');var n=C.w===0||C.d===3?'This sounds like a delicate garment such as wool or silk. Treat it gently and avoid wringing.':C.w===3?'A sturdy fabric such as cotton or linen. Wash similar colours together.':'An everyday garment. Washing inside out keeps colours fresher.';$('cl-n').textContent=n;}
function sym(id,k){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){C[k]=+x.dataset.v;[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cl();});});}
if($('cl-w')){sym('cl-w','w');sym('cl-b','b');sym('cl-d','d');sym('cl-i','i');cl();}
var FN=['Cotton','Linen','Wool','Silk','Polyester','Viscose'],ST=[[50,80,70,75,85],[35,95,85,60,65],[95,70,75,45,70],[60,75,50,30,95],[45,30,95,95,55],[40,70,40,45,85]],LB=['Warmth','Breathability','Durability','Easy care','Softness'],A=0,BB=1;
function cp(){$('cp-an').textContent=FN[A];$('cp-bn').textContent=FN[BB];$('cp-bars').innerHTML=LB.map(function(l,i){return '<div class="fn-bar"><i class="a" style="--v:'+ST[A][i]+'%"></i><span>'+l+'</span><i class="b" style="--v:'+ST[BB][i]+'%"></i></div>';}).join('');
 var wa=0,wb=0;ST[A].forEach(function(v,i){if(v>ST[BB][i])wa++;else if(v<ST[BB][i])wb++;});$('cp-x').textContent=A===BB?'Pick two different fibres to compare.':(wa>wb?FN[A]:FN[BB])+' wins on more measures, but choose by what matters most to you: '+(ST[A][0]>ST[BB][0]?FN[A]:FN[BB])+' is warmer, '+(ST[A][1]>ST[BB][1]?FN[A]:FN[BB])+' breathes better.';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('cp-a')){grp('cp-a',function(v){A=+v;},cp);grp('cp-b',function(v){BB=+v;},cp);cp();}
})();
