const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{
  const isOpen=menuButton.getAttribute('aria-expanded')==='true';
  menuButton.setAttribute('aria-expanded',String(!isOpen));
  menuButton.setAttribute('aria-label',isOpen?'Abrir menú':'Cerrar menú');
  nav.classList.toggle('open',!isOpen);
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label','Abrir menú');
  nav.classList.remove('open');
}));
document.querySelectorAll('.service-toggle').forEach(button=>button.addEventListener('click',()=>{
  const isOpen=button.getAttribute('aria-expanded')==='true';
  const details=document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded',String(!isOpen));
  details.hidden=isOpen;
  button.closest('.service-card').classList.toggle('open',!isOpen);
}));
document.addEventListener('pointerdown',event=>{
  if(event.button!==0||!event.target.closest('a,button'))return;
  const wave=document.createElement('span');
  wave.className='click-wave';
  wave.style.setProperty('--click-x',`${event.clientX}px`);
  wave.style.setProperty('--click-y',`${event.clientY}px`);
  document.body.appendChild(wave);
  wave.addEventListener('animationend',()=>wave.remove(),{once:true});
});
const typingSegments=[...document.querySelectorAll('[data-text]')];
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reducedMotion){
  typingSegments.forEach(segment=>segment.textContent=segment.dataset.text);
}else{
  const wait=milliseconds=>new Promise(resolve=>setTimeout(resolve,milliseconds));
  (async()=>{
    for(const segment of typingSegments){
      for(const character of segment.dataset.text){
        segment.textContent+=character;
        await wait(105);
      }
      await wait(170);
    }
  })();
}
document.querySelector('#year').textContent=new Date().getFullYear();
