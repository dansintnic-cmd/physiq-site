(function(){var q=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},tabs=q('.grps [role=tab]'),pans=q('.lesn'),pick={};
function show(i,f){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});if(f)tabs[i].focus()}
tabs.forEach(function(t,i){t.onclick=function(){show(i);if(innerWidth<901)document.getElementById(t.getAttribute('aria-controls')).scrollIntoView({block:'start'})};
t.onkeydown=function(e){var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(d){e.preventDefault();show((i+d+tabs.length)%tabs.length,true)}}});
pans.forEach(function(p){var f=q('figure',p),n=0,c=p.querySelector('.fbar span'),b=p.querySelector('.pick'),g=p.getAttribute('data-g');
function go(d){n=(n+d+f.length)%f.length;f.forEach(function(x,i){x.hidden=i!==n});c.textContent=(n+1)+' of '+f.length}
p.querySelector('.prev').onclick=function(){go(-1)};p.querySelector('.next').onclick=function(){go(1)};
q('figure>div',p).forEach(function(x){x.onclick=function(){go(1)}});
b.onclick=function(){pick[g]=pick[g]===p?null:p;draw()}});
function draw(){pans.forEach(function(p){var g=p.getAttribute('data-g'),on=pick[g]===p,b=p.querySelector('.pick');b.setAttribute('aria-pressed',on);b.textContent=on?'Picked':'Pick this '+(g==='e'?'equation':'theory')+' lesson';document.getElementById('t-'+p.id).classList.toggle('got',on)});
q('.slot').forEach(function(s){var p=pick[s.getAttribute('data-g')];s.classList.toggle('on',!!p);s.querySelector('b').textContent=p?p.getAttribute('data-n'):'Not picked yet'});
var n=function(g){return pick[g]?pick[g].getAttribute('data-n'):''};
document.getElementById('reg').href='mailto:hello@physiq.uk?subject='+encodeURIComponent('PhysIQ free lessons')+'&body='+encodeURIComponent('Equation lesson: '+n('e')+'\r\nTheory lesson: '+n('t')+'\r\nSchool: \r\nYour role: \r\n');
document.getElementById('regt').textContent=pick.e&&pick.t?'Opens an email with both filled in. Add your school and send it.':pick.e?'Now pick a theory lesson.':pick.t?'Now pick an equation lesson.':'Pick one of each, then register.'}
function at(){var h=location.hash.slice(1);tabs.forEach(function(t,i){if(h&&t.getAttribute('aria-controls')===h){show(i);document.getElementById(h).scrollIntoView()}})}at();onhashchange=at})();
