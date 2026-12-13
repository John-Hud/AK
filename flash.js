(function(){
function f(id){if(!id)return;var e=document.getElementById(id);if(!e||!e.classList.contains('card'))return;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash');setTimeout(function(){e.classList.remove('flash')},2600)}
window.addEventListener('load',function(){setTimeout(function(){f(location.hash.slice(1))},450)});
window.addEventListener('hashchange',function(){setTimeout(function(){f(location.hash.slice(1))},300)});
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(a){var id=a.getAttribute('href').slice(1);setTimeout(function(){f(id)},400)}});
})();
