[].slice.call(document.querySelectorAll('.rout,.bus')).forEach(function(r){var b=[].slice.call(r.querySelectorAll('button'));
function open(x,o){var y=x.getBoundingClientRect().top;b.forEach(function(z){var on=o&&z===x;z.setAttribute('aria-expanded',on);document.getElementById(z.getAttribute('aria-controls')).hidden=!on});r.classList.toggle('op',o);if(x.offsetParent)scrollBy({top:x.getBoundingClientRect().top-y,behavior:'instant'})}
b.forEach(function(x){x.onclick=function(){open(x,x.getAttribute('aria-expanded')!=='true')}});
[].slice.call(document.querySelectorAll('.bsw button')).forEach(function(k){k.onclick=function(){[].slice.call(document.querySelectorAll('.bsw button')).forEach(function(z){z.setAttribute('aria-pressed',z===k)});
r.classList.toggle('co',k.getAttribute('data-c')==='C');var c=r.querySelector('[aria-expanded=true]');if(c&&!c.offsetParent)open(document.getElementById('bs5'),true)}})});
