// INFOMORA interactions: sticky header shadow, mobile menu, hero slider, scroll reveal, forms
const header=document.getElementById('siteHeader');
addEventListener('scroll',()=>header&&header.classList.toggle('scrolled',scrollY>10),{passive:true});
const mb=document.getElementById('menuBtn'),nav=document.getElementById('mainNav');
if(mb)mb.addEventListener('click',()=>{nav.classList.toggle('open');mb.classList.toggle('open');});
// hero slider
const slides=[...document.querySelectorAll('.hero-slide')];
if(slides.length){
  const dots=[...document.querySelectorAll('.hero-dots button')];
  const bar=document.getElementById('heroBar');
  let cur=0,timer,start;
  const DUR=6000;
  function show(n){
    slides[cur].classList.remove('active');dots[cur]&&dots[cur].classList.remove('on');
    cur=(n+slides.length)%slides.length;
    slides[cur].classList.add('active');dots[cur]&&dots[cur].classList.add('on');
    restart();
  }
  function restart(){
    cancelAnimationFrame(timer);start=performance.now();
    const tick=t=>{const p=Math.min(1,(t-start)/DUR);if(bar)bar.style.width=(p*100)+'%';
      if(p<1)timer=requestAnimationFrame(tick);else show(cur+1);};
    timer=requestAnimationFrame(tick);
  }
  document.getElementById('heroNext').addEventListener('click',()=>show(cur+1));
  document.getElementById('heroPrev').addEventListener('click',()=>show(cur-1));
  dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));
  const hero=document.getElementById('hero');
  hero.addEventListener('mouseenter',()=>cancelAnimationFrame(timer));
  hero.addEventListener('mouseleave',restart);
  restart();
}
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// forms
const nf=document.getElementById('newsForm');
if(nf)nf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsMsg').textContent='Welcome to INFOMORA. Your first Morning Briefing arrives tomorrow at 7am.';nf.reset();});
const cf=document.getElementById('contactForm');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('contactMsg').textContent='Thank you. Your message has been received by the INFOMORA newsroom.';cf.reset();});
