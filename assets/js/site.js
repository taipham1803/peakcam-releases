(function(){
'use strict';
// TODO_APPSTORE_URL: update this one constant when the real App Store link is known.
var APPSTORE_URL='https://apps.apple.com/app/peakcam';
document.querySelectorAll('[data-appstore]').forEach(function(a){a.href=APPSTORE_URL;});

// scroll reveal
var els=document.querySelectorAll('.reveal');
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
els.forEach(function(e,i){e.style.transitionDelay=(i%4)*70+'ms';io.observe(e);});}

// reduced motion: do not autoplay videos
if(reduce)document.querySelectorAll('video[autoplay]').forEach(function(v){v.removeAttribute('autoplay');v.pause();});

// before/after slider + picker
var cmp=document.getElementById('cmp');
if(cmp){
 var after=cmp.querySelector('.after'),handle=cmp.querySelector('.handle'),range=cmp.querySelector('input'),
 before=cmp.querySelector('.before'),label=document.getElementById('cmp-label');
 function set(v){after.style.clipPath='inset(0 0 0 '+v+'%)';handle.style.left=v+'%';}
 range.addEventListener('input',function(){set(range.value);});
 set(50);
 var stocks=[['golden-400','Golden 400'],['sunny-200','Sunny 200'],['chrome-classic','Chrome Classic'],['positive','Positive'],['tungsten-500','Tungsten 500'],['teal-night','Teal Night'],['instant-square','Instant Square'],['ccd-2003','CCD 2003'],['silver-400','Silver 400'],['pastel-100','Pastel 100'],['neon-800','Neon 800'],['vivid-50','Vivid 50']];
 var pick=document.getElementById('pick');
 stocks.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s[1];b.setAttribute('aria-pressed',i===0);
  b.addEventListener('click',function(){after.src='assets/samples/sample_0_'+s[0]+'.jpg';after.alt='Photo with the '+s[1]+' film look';label.textContent=s[1];
   pick.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});});
  pick.appendChild(b);});
}
})();
