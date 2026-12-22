(function(){
var H='d30f3cff2238cec953a9935d7042f81ab1137ef19c8d09c552cb9c352312723e';try{if(localStorage.getItem('piq-pass')===H)return}catch(e){}
var d=document.documentElement;d.style.visibility='hidden';
function show(){var o=document.createElement('div');o.setAttribute('role','dialog');o.setAttribute('aria-label','Enter the password');
o.style.cssText='visibility:visible;position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center;font:16px/1.5 Arial,sans-serif;color:#F4F4F4;padding:24px';
o.innerHTML='<form style="max-width:360px;width:100%"><p style="font:600 28px Arial,sans-serif;margin:0 0 8px">Phys<span style="color:#44D62C">IQ</span></p><p style="color:#A3A3A3;margin:0 0 20px">Early preview. Please enter the password you were given.</p><input type="password" autocomplete="current-password" aria-label="Password" style="width:100%;box-sizing:border-box;padding:12px;background:#0B0B0B;border:1px solid #2a2a2a;color:#F4F4F4;font-size:16px"><button style="margin-top:12px;width:100%;padding:12px;background:#44D62C;color:#000;border:0;font:600 16px Arial,sans-serif;cursor:pointer">Enter</button><p class="e" style="color:#ff8a8a;min-height:1.5em;margin:10px 0 0"></p></form>';
document.body.appendChild(o);var f=o.querySelector('form'),i=o.querySelector('input');i.focus();
f.onsubmit=function(ev){ev.preventDefault();crypto.subtle.digest('SHA-256',new TextEncoder().encode(i.value.trim().toLowerCase())).then(function(b){
var h=Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('');
if(h===H){try{localStorage.setItem('piq-pass',H)}catch(e){}o.remove();d.style.visibility=''}else{o.querySelector('.e').textContent='That password isn\u2019t right.'}})}}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
