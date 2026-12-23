(function(){var d=document.documentElement,t;d.classList.add('js');try{t=localStorage.getItem('kv-theme')}catch(e){}
if(!t)t=window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.setAttribute('data-theme',t)})();
