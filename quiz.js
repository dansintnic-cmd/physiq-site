[].slice.call(document.querySelectorAll('.quiz')).forEach(function(q){var b=[].slice.call(q.querySelectorAll('button')),f=q.querySelector('.qf');
b.forEach(function(x){x.onclick=function(){b.forEach(function(y){y.classList.remove('yes','no')});var ok=x.hasAttribute('data-ok');x.classList.add(ok?'yes':'no');f.className='qf '+(ok?'yes':'no');f.textContent=x.getAttribute('data-fb')}})});
