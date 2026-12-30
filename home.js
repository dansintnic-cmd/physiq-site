[].slice.call(document.querySelectorAll('.kit')).forEach(function(k){var t=[].slice.call(k.querySelectorAll('.kitb button'));
function go(i,f){t.forEach(function(b,j){var on=i===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(f)t[i].focus()}
t.forEach(function(b,i){b.onclick=function(){go(i)};b.onkeydown=function(e){var x=e.key;if(x==='ArrowRight'||x==='ArrowLeft'){e.preventDefault();go((i+(x==='ArrowRight'?1:t.length-1))%t.length,true)}}})});
