document.getElementById('today').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
const mb=document.getElementById('menuBtn'),nav=document.getElementById('mainNav');
if(mb)mb.addEventListener('click',()=>nav.classList.toggle('open'));
const nf=document.getElementById('newsForm');
if(nf)nf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsMsg').textContent='Welcome to INFOMORA. Your first Morning Briefing arrives tomorrow at 7am.';nf.reset();});
const cf=document.getElementById('contactForm');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('contactMsg').textContent='Thank you. Your message has been received by the INFOMORA newsroom.';cf.reset();});
