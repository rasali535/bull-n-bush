(() => {
 const toggle=document.querySelector('.menu-toggle'),links=document.querySelector('.navlinks');
 if(toggle&&links){const closeMenu=()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');};toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});}
 document.querySelectorAll('a[href],button').forEach(el=>{if(el.tagName==='A'&&!el.getAttribute('href')){el.setAttribute('href','#');el.addEventListener('click',e=>e.preventDefault());}});
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const toast=document.querySelector('.toast');
 document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(toast){toast.textContent='Prototype only — nothing has been sent or stored. The live booking flow will be connected after Bull & Bush confirms its process.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),5000);}form.reset();}));
 const date=document.querySelector('input[type="date"]');if(date)date.min=new Date().toISOString().split('T')[0];
})();