const defaultGames = [
  {id:"01",title:"SHADOW DISTRICT",genre:"OPEN WORLD • ACTION",description:"A sprawling city, hidden stories and choices that shape your journey. Explore a cinematic world where every street has a secret.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",platform:"PC • CONSOLE",status:"CONCEPT"},
  {id:"02",title:"LAST FRONTIER",genre:"ADVENTURE • SURVIVAL",description:"Travel beyond the familiar into a vast frontier. Discover mysterious places, meet unforgettable characters and write your own story.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",platform:"PC",status:"IN DEVELOPMENT"},
  {id:"03",title:"NEON RISING",genre:"RACING • FUTURE",description:"A high-energy vision of the future, where glowing streets and fearless drivers define the night.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",platform:"PC • CONSOLE",status:"COMING SOON"}
];
const trailers = [
  {title:"SHADOW DISTRICT",subtitle:"WORLD TEASER",image:defaultGames[0].image,video:"ysz5S6PUM-U"},
  {title:"LAST FRONTIER",subtitle:"CINEMATIC PREVIEW",image:defaultGames[1].image,video:"ScMzIvxBSi4"},
  {title:"NEON RISING",subtitle:"FIRST LOOK",image:defaultGames[2].image,video:"aqz-KE-bpKQ"}
];
const readGames = () => { try { return JSON.parse(localStorage.getItem("sg_games")) || defaultGames; } catch { return defaultGames; } };
const grid = document.getElementById("gameGrid");
function renderGames(){
  const games=readGames();
  grid.innerHTML=games.map((g,i)=>`<article class="game-card tilt-card" data-game="${g.id}">
    <div class="game-art" style="background-image:url('${safeAttr(g.image)}')"></div>
    <span class="game-number">0${i+1} / SARANG ORIGINAL</span>
    <div class="game-info"><div class="game-tag">${escapeHTML(g.genre)}</div><h3>${escapeHTML(g.title)}</h3><p>${escapeHTML(g.description.slice(0,105))}${g.description.length>105?"…":""}</p><span class="discover">DISCOVER GAME <span>↗</span></span></div>
  </article>`).join("");
  document.querySelectorAll("[data-game]").forEach(card=>card.addEventListener("click",()=>openGame(card.dataset.game)));
  initTilt();
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeAttr(s=""){return String(s).replace(/['"()\\]/g,"");}
function openGame(id){
  const g=readGames().find(x=>x.id===id); if(!g)return;
  document.getElementById("detailArt").style.backgroundImage=`url("${safeAttr(g.image)}")`;
  document.getElementById("detailGenre").textContent=g.genre;
  document.getElementById("detailTitle").textContent=g.title;
  document.getElementById("detailDescription").textContent=g.description;
  document.getElementById("detailStats").innerHTML=`<span><b>${escapeHTML(g.platform||"PC")}</b>PLATFORMS</span><span><b>${escapeHTML(g.status||"COMING SOON")}</b>STATUS</span>`;
  document.getElementById("gameModal").classList.add("open");
  document.getElementById("gameModal").setAttribute("aria-hidden","false");
}
function closeModal(){document.getElementById("gameModal").classList.remove("open");document.getElementById("gameModal").setAttribute("aria-hidden","true");}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.querySelector(".modal-backdrop").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
function renderTrailers(){
  const list=document.getElementById("trailerList");
  list.innerHTML=trailers.map((t,i)=>`<button class="trailer-item ${i===0?"active":""}" data-video="${t.video}"><span class="trailer-thumb" style="background-image:url('${t.image}')"></span><span><strong>${t.title}</strong><small>${t.subtitle}</small></span><span class="trailer-play">▶</span></button>`).join("");
  list.querySelectorAll("[data-video]").forEach(b=>b.addEventListener("click",()=>{
    list.querySelectorAll(".trailer-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");
    document.getElementById("trailerFrame").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.video)}?autoplay=1&rel=0" title="Game trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }));
}
function initTilt(){
  if(!window.matchMedia("(pointer:fine)").matches)return;
  document.querySelectorAll(".tilt-card").forEach(card=>{
    card.addEventListener("mousemove",e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-5px)`;
    });
    card.addEventListener("mouseleave",()=>card.style.transform="");
  });
}
const nav=document.getElementById("mainNav");
document.getElementById("mobileToggle").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("year").textContent=new Date().getFullYear();
renderGames();renderTrailers();
