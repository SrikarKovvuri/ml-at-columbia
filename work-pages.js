(()=>{
const researchNames=new Set(['Behavioral Sentinels','Adaptive Memory & Personalization','FireGuard']);
const decode=value=>value.replaceAll('&amp;','&');
const isResearch=document.body.dataset.workPage==='research';
const index=document.querySelector('#work-index');
(window.PROJECTS||[]).filter(project=>researchNames.has(decode(project.n))===isResearch).forEach(project=>{
 const article=document.createElement('article');article.className='index-entry';
 const heading=document.createElement('div');const title=document.createElement('h2');title.textContent=decode(project.n);
 const type=document.createElement('p');type.className='work-type';type.textContent=project.n==='FireGuard'?'Published in Energies':isResearch?'Independent research':project.org==='Internal'?'Student-led project':project.org==='Four hospital collaborators'?'Clinical collaboration':'Industry project';
 heading.append(type,title);const description=document.createElement('p');description.className='work-description';description.textContent=project.t;article.append(heading,description);if(!isResearch){const topics=document.createElement('p');topics.className='project-topics';topics.textContent=project.tags.slice(0,3).join(' · ');article.append(topics)}index.append(article);
});
})();
