(()=>{
const track=document.querySelector('.club-track'),prev=document.querySelector('#photo-prev'),next=document.querySelector('#photo-next'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const originals=Array.from(track.children);originals.forEach(el=>{const clone=el.cloneNode(true);clone.setAttribute('aria-hidden','true');track.append(clone)});
let paused=false,holdUntil=0,frame=0,last=0,inView=true,carry=0;
function span(){return track.children[originals.length].offsetLeft-track.children[0].offsetLeft;}
function controls(){if(prev)prev.disabled=false;if(next)next.disabled=false;}
function move(dir){holdUntil=performance.now()+3500;const width=track.querySelector('figure').getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap);if(dir<0&&track.scrollLeft<width)track.scrollLeft+=span();track.scrollBy({left:dir*width,behavior:reduced.matches?'instant':'smooth'});}
function tick(t){frame=0;const dt=last?Math.min(t-last,50):0;last=t;if(!paused&&t>holdUntil&&!reduced.matches&&inView&&!document.hidden){carry+=dt*.032;const pixels=Math.floor(carry);carry-=pixels;track.scrollLeft+=pixels;const cycle=span();if(cycle&&track.scrollLeft>=cycle)track.scrollLeft-=cycle;}if(!reduced.matches&&inView&&!document.hidden)frame=requestAnimationFrame(tick);}
function start(){if(!frame&&!reduced.matches&&inView&&!document.hidden){last=0;frame=requestAnimationFrame(tick)}}
prev?.addEventListener('click',()=>move(-1));next?.addEventListener('click',()=>move(1));track.addEventListener('mouseenter',()=>paused=true);track.addEventListener('mouseleave',()=>{paused=false;start()});track.addEventListener('focusin',()=>paused=true);track.addEventListener('focusout',()=>{paused=false;start()});['pointerdown','wheel','touchstart'].forEach(evt=>track.addEventListener(evt,()=>holdUntil=performance.now()+3500,{passive:true}));
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)start();else{cancelAnimationFrame(frame);frame=0}},{threshold:.05}).observe(track);document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(frame);frame=0;start()});reduced.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;start()});controls();start();
const data=window.PROJECTS||[];
const researchNames=new Set(['Behavioral Sentinels','Adaptive Memory & Personalization','FireGuard']);
const decode=text=>text.replaceAll('&amp;','&');
function renderWork(project){
 const card=document.createElement('article');card.className='current-work-card';
 const kind=document.createElement('p');kind.className='project-kind';
 kind.textContent=project.n==='FireGuard'?'Published in Energies':project.org==='Internal research'?'Independent research':project.org==='Internal'?'Student-led project':project.org==='Four hospital collaborators'?'Clinical collaboration':'Industry project';
 const title=document.createElement('h3');title.textContent=decode(project.n);
 const description=document.createElement('p');description.className='project-description';description.textContent=project.t;
 card.append(kind,title,description);return card;
}
const projects=document.querySelector('#current-projects'),research=document.querySelector('#current-research');
if(projects&&research){
 ['Online Reindexing for OpenSearch','Autoresearch Agent'].forEach(name=>{const project=data.find(p=>decode(p.n)===name);if(project)projects.append(renderWork(project))});
 const project=data.find(p=>p.n==='Behavioral Sentinels');
 if(project){const card=renderWork({...project,t:'When do long-running AI agents begin to fail, and can we detect it before they do? We study failure prediction and recovery across 8,894 LLM trajectories and 22 monitoring designs.'});research.append(card)}
}
})();
