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
const featured=[
 {name:'Online Reindexing for OpenSearch',kind:'Industry collaboration',description:'Keeping vector search available while reindexing tens of millions of documents, with parallel workers and concurrent reads and writes.'},
 {name:'Autoresearch Agent',kind:'Industry collaboration',description:'An agent that proposes model and prompt improvements, runs experiments, and evaluates results against a baseline.'},
 {name:'Grid Contingency Agent',kind:'Industry collaboration',description:'Turning natural language requests into power grid contingency analyses by connecting an agent to engineering tools.'},
 {name:'Coding-Agent Harness',kind:'Student-led project',description:'An autonomous coding agent that explores a repository, reproduces bugs, writes patches, and tests its own changes.'},
 {name:'Behavioral Sentinels',kind:'Independent research',description:'Studying failure prediction and recovery in long-running agents across 8,894 LLM trajectories and 22 monitoring designs.'},
 {name:'Adaptive Memory & Personalization',kind:'Independent research',description:'Exploring how models retain useful information and adapt over time through selective memory and continual learning.'}
];
const grid=document.querySelector('.current-work-grid');
if(grid)featured.forEach(item=>{
 const project=data.find(p=>p.n.replaceAll('&amp;','&')===item.name);if(!project)return;
 const card=document.createElement('article');card.className='current-work-card';
 const identity=document.createElement('div');identity.className='project-identity';
 // Partner logos are supplied through explicit project data, never inferred from placements.
 if(project.partnerLogo){const logo=document.createElement('img');logo.src=project.partnerLogo;logo.alt=project.partnerName||project.org;logo.loading='lazy';identity.append(logo)}
 else {identity.hidden=true}
 const kind=document.createElement('p');kind.className='project-kind';kind.textContent=item.kind;
 const title=document.createElement('h3');title.textContent=item.name;
 const description=document.createElement('p');description.className='project-description';description.textContent=item.description;
 card.append(identity,kind,title,description);grid.append(card);
});
})();
