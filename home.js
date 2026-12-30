(function(){var t=[].slice.call(document.querySelectorAll('.kitb button'));
function go(i,f){t.forEach(function(b,j){var on=i===j;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById('p'+j).hidden=!on});if(f)t[i].focus()}
t.forEach(function(b,i){b.onclick=function(){go(i)};b.onkeydown=function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();go((i+(k==='ArrowRight'?1:t.length-1))%t.length,true)}}})})();
