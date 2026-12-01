// Archive uses the same public project records as the resume.
(function(){
 const root=document.getElementById("archiveGrid"),filters=document.getElementById("archiveFilters");
 if(!root||!filters)return;
 const categories=["전체","데이터 분석","AI/ML","AI Agent","데이터 수집","애플리케이션","학습"];
 let selected="전체";
 function draw(){
  root.replaceChildren();filters.replaceChildren();
  categories.forEach(cat=>{
   const b=document.createElement("button");b.type="button";b.className="archive-filter";b.textContent=cat;
   b.setAttribute("aria-pressed",String(selected===cat));b.onclick=()=>{selected=cat;draw();};filters.append(b);
  });
  CAREER_PROJECTS.filter(p=>selected==="전체"||p.categories.includes(selected)).forEach(p=>{
   const card=document.createElement("article");card.className="project-card archive-card";
   const add=(tag,cls,value)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=value;card.append(e);return e};
   add("div","mini-label",p.categories.join(" / "));
   add("h3","",p.title);
   add("p","archive-period",projectMetadata(p));
   add("p","",p.stack);
   add("strong","archive-result",p.result);
   add("p","archive-note",p.note);
   root.append(card);
   if(p.url){const a=add("a","project-card-link",p.note.includes("비공개 저장소")?"GitHub 기록 (권한 필요) ↗":"GitHub 기록 ↗");a.href=p.url;a.target="_blank";a.rel="noopener noreferrer";}
  });
 }
 draw();
 // Add authoritative metadata to all selected cards, including role-specific renderers.
 const old=render;
 function sync(){
  const cards=document.querySelectorAll("#projectGrid .project-card");
  cards.forEach(c=>{
   c.querySelectorAll(".career-project-meta").forEach(x=>x.remove());
   const h=c.querySelector("h3"),p=h&&projectRecord(h.textContent);if(!p)return;
   c.querySelectorAll(".period-chip").forEach(x=>x.remove());
   const meta=document.createElement("p");meta.className="career-project-meta archive-period";meta.textContent=projectMetadata(p);h.after(meta);
  });
  const tags=document.getElementById("mainProjectTags");
  if(tags){tags.querySelectorAll(".career-project-meta").forEach(x=>x.remove());
   const p=projectRecord(document.getElementById("mainProjectName").textContent) || (currentVersion()==="ai"?CAREER_PROJECTS.find(x=>x.id==="vessel"):currentVersion()==="fde"?CAREER_PROJECTS.find(x=>x.id==="office"):currentVersion()==="strategy"?CAREER_PROJECTS.find(x=>x.id==="olist"):null);
   if(p){const m=document.createElement("span");m.className="meta-chip career-project-meta";m.textContent=projectMetadata(p);tags.prepend(m);}
  }
 }
 render=function(key){old(key);sync();};sync();
})();
