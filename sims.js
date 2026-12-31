(function(){var v=[].slice.call(document.querySelectorAll('video')),b=document.querySelector('.simstop'),off=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=[];
function run(){v.forEach(function(x,i){if(!off&&seen[i]){if(x.ended)return;var p=x.play();if(p)p.catch(function(){})}else x.pause()});b.textContent=off?'Play the clips':'Pause the clips'}
b.removeAttribute('aria-pressed');b.onclick=function(){off=!off;run()};
var o=new IntersectionObserver(function(e){e.forEach(function(t){seen[v.indexOf(t.target)]=t.isIntersecting});run()},{threshold:.25});v.forEach(function(x){o.observe(x)});run()})();
