(()=>{
const decode=value=>value.replaceAll('&amp;','&');
const index=document.querySelector('#work-index');
const all=window.PROJECTS||[];
const element=(tag,className,text)=>{const e=document.createElement(tag);if(className)e.className=className;if(text)e.textContent=text;return e};
const researchNames=new Set(['Behavioral Sentinels','Adaptive Memory & Personalization','FireGuard']);
if(document.body.dataset.workPage==='research'){
 const heading=element('h2','collection-heading','Papers');index.append(heading);
 const papers=[
 {title:'When Does Monitoring Long-Horizon Agents Lead to Better Performance?',description:'Monitoring an agent can change the behavior it is meant to measure. This work studies how active and passive monitoring interact with context compaction and deterministic state reconstruction, showing why monitoring and recovery need to be evaluated together.',pdf:'/papers/long-horizon-agent-monitoring.pdf',image:'/images/research/long-horizon-agent-monitoring.png'},
 {title:'PhaseMoE: Expert Reuse and Hybrid Execution for Small-Batch Mixture-of-Experts Inference',description:'PhaseMoE studies how expert-weight reuse and execution choices affect small-batch MoE inference. It develops bounded scheduling and implicit expert grouping, alongside a separately evaluated hybrid backend for very small batches.',pdf:'/papers/phasemoe.pdf',image:'/images/research/phasemoe.png'}
 ];
 papers.forEach(p=>{
 const article=element('article','publication');const cover=element('a','paper-cover');cover.href=p.pdf;cover.setAttribute('aria-label','Read '+p.title+' (PDF)');const img=element('img');img.src=p.image;img.alt='First page of '+p.title;img.loading='lazy';img.width=398;img.height=515;cover.append(img);
 const content=element('div','publication-copy');content.append(element('h3','publication-title',p.title),element('p','publication-summary',p.description));
 if(p.pdf.includes('long-horizon'))content.append(element('p','paper-acceptance','Accepted to the NewInML Workshop at NeurIPS 2026.'));
 const link=element('a','paper-link','Read paper');link.href=p.pdf;link.append(element('span',null,' ↗'));content.append(link);article.append(cover,content);index.append(article);
 });
 const other=element('section','other-research');other.append(element('h2','collection-heading','Other research'));
 all.filter(p=>['Adaptive Memory & Personalization','FireGuard'].includes(decode(p.n))).forEach(p=>{const article=element('article','research-note');article.append(element('h3',null,decode(p.n)),element('p',null,p.t));other.append(article)});index.append(other);
}else{
 const list=element('div','project-collection');
 all.filter(p=>!researchNames.has(decode(p.n))).forEach(p=>{
 const article=element('article','project-story');
 article.append(element('h2','project-name',decode(p.n)),element('p','project-summary',p.t));list.append(article);
 });index.append(list);
}
})();
