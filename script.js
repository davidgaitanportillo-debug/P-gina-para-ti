const hearts = document.getElementById('hearts');
function makeHeart(){
  const el=document.createElement('span'); el.className='heart'; el.textContent=Math.random()>.5?'♡':'♥';
  el.style.left=Math.random()*100+'%'; el.style.fontSize=(12+Math.random()*18)+'px';
  const duration=9+Math.random()*8; el.style.animationDuration=duration+'s'; hearts.appendChild(el);
  setTimeout(()=>el.remove(),duration*1000);
}
for(let i=0;i<12;i++) setTimeout(makeHeart,i*350);
setInterval(makeHeart,900);

const modal=document.getElementById('giftModal');
document.getElementById('openGift').addEventListener('click',()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')});
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
document.getElementById('closeGift').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.getElementById('goLetter').addEventListener('click',()=>{closeModal();document.getElementById('carta').scrollIntoView({behavior:'smooth'})});

const letterButton=document.getElementById('letterButton');
const letterContent=document.getElementById('letterContent');
letterButton.addEventListener('click',()=>{
  const opening=letterContent.hidden; letterContent.hidden=!opening;
  letterButton.setAttribute('aria-expanded',String(opening));
  letterButton.querySelector('.letter-label').textContent=opening?'Cerrar la carta':'Toca para abrir la carta';
  if(opening) setTimeout(()=>letterContent.scrollIntoView({behavior:'smooth',block:'center'}),120);
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
