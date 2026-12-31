(function(){var T=PIQ.T,R=PIQ.R,tr=document.getElementById('track'),inf=document.getElementById('tinfo'),why=document.getElementById('rwhy'),
tk={},links=[['P2','P7'],['P51','P52'],['P51','P8'],['P52','P8'],['P6','P8']],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
[].slice.call(tr.querySelectorAll('.tk')).forEach(function(b){tk[b.dataset.id]=b;b.onclick=function(){tr.classList.add('picked');pick(b.dataset.id);if(inf.getBoundingClientRect().top>innerHeight-120)inf.scrollIntoView({block:'end',behavior:calm?'auto':'smooth'})}});
function pick(id){var need={},open={};links.forEach(function(l){if(l[1]===id)need[l[0]]=1;if(l[0]===id)open[l[1]]=1});
Object.keys(tk).forEach(function(k){var b=tk[k],s=k===id?'on':need[k]?'need':open[k]?'open':'';b.classList.remove('on','need','open');if(s)b.classList.add(s);b.setAttribute('aria-pressed',k===id);b.querySelector('u').textContent=need[k]?'Teach first':open[k]?'Leads to':''});
var t=T[id];inf.innerHTML='<div class="tt"><b>'+t.c+'</b><h3>'+t.t+'</h3><em class="'+t.k+'">'+t.r+'</em></div><dl><div><dt>Teach first</dt><dd>'+t.n+'</dd></div><div><dt>Leads to</dt><dd>'+t.o+'</dd></div><div><dt>Lessons</dt><dd>'+t.l+'</dd></div><div><dt>Hours</dt><dd>'+t.h+'</dd></div><div class="wd"><dt>Required practicals</dt><dd>'+t.p+'</dd></div></dl>'}
function route(r){var was={};Object.keys(tk).forEach(function(k){was[k]=tk[k].getBoundingClientRect()});
tr.innerHTML='';R[r][0].forEach(function(g){var d=document.createElement('div');d.className='yr';d.style.setProperty('--n',g[1].length);d.innerHTML='<b>'+g[0]+'</b><div></div>';g[1].forEach(function(k){d.lastChild.appendChild(tk[k])});tr.appendChild(d)});
why.textContent=R[r][1];if(calm||!tr.animate)return;
Object.keys(tk).forEach(function(k){var a=was[k],b=tk[k].getBoundingClientRect();tk[k].animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)'},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)'})})}
[].slice.call(document.querySelectorAll('.rts button')).forEach(function(b){b.onclick=function(){if(b.getAttribute('aria-pressed')==='true')return;[].slice.call(document.querySelectorAll('.rts button')).forEach(function(x){x.setAttribute('aria-pressed',x===b)});route(b.dataset.r)}});
pick('P52')})();
