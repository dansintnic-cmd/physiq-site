(function(){var b=[].slice.call(document.querySelectorAll('.msw button'));
b.forEach(function(x){x.onclick=function(){b.forEach(function(z){var on=z===x;z.setAttribute('aria-pressed',on);document.getElementById(z.getAttribute('aria-controls')).hidden=!on})}});
[].slice.call(document.querySelectorAll('.mrev')).forEach(function(x){x.onclick=function(){var o=x.getAttribute('aria-expanded')!=='true';x.setAttribute('aria-expanded',o);x.textContent=o?'Hide the working':'Show the working';document.getElementById(x.getAttribute('aria-controls')).hidden=!o}})})();
