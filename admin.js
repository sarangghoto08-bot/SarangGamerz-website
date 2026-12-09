const defaults=[
{id:"01",title:"SHADOW DISTRICT",genre:"OPEN WORLD • ACTION",description:"A sprawling city, hidden stories and choices that shape your journey. Explore a cinematic world where every street has a secret.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",platform:"PC • CONSOLE",status:"CONCEPT"},
{id:"02",title:"LAST FRONTIER",genre:"ADVENTURE • SURVIVAL",description:"Travel beyond the familiar into a vast frontier. Discover mysterious places, meet unforgettable characters and write your own story.",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",platform:"PC",status:"IN DEVELOPMENT"},
{id:"03",title:"NEON RISING",genre:"RACING • FUTURE",description:"A high-energy vision of the future, where glowing streets and fearless drivers define the night.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",platform:"PC • CONSOLE",status:"COMING SOON"}];
const KEY="sg_games";
function getGames(){try{return JSON.parse(localStorage.getItem(KEY))||defaults}catch{return defaults}}
function saveGames(g){localStorage.setItem(KEY,JSON.stringify(g))}
const $=id=>document.getElementById(id);
const loginScreen=$("loginScreen"),dashboard=$("dashboard");
$("loginForm").addEventListener("submit",e=>{
 e.preventDefault();
 if($("username").value==="admin" && $("password").value==="Sarang@123"){
  sessionStorage.setItem("sg_admin_demo","yes");showDashboard();
 }else{$("loginError").textContent="Incorrect username or password. Try the demo credentials shown above.";}
});
function showDashboard(){loginScreen.classList.add("hidden");dashboard.classList.remove("hidden");render();}
if(sessionStorage.getItem("sg_admin_demo")==="yes")showDashboard();
$("logoutBtn").addEventListener("click",()=>{sessionStorage.removeItem("sg_admin_demo");dashboard.classList.add("hidden");loginScreen.classList.remove("hidden");$("password").value="";});
$("gamesNav").addEventListener("click",()=>$("manager").scrollIntoView({behavior:"smooth"}));
$("addGameBtn").addEventListener("click",()=>openEditor());
$("cancelEdit").addEventListener("click",closeEditor);
function render(){
 const games=getGames();$("totalGames").textContent=games.length;$("featuredGames").textContent=games.length;
 $("gameRows").innerHTML=games.map(g=>`<tr><td>${esc(g.title)}</td><td>${esc(g.genre)}</td><td>${esc(g.status||"COMING SOON")}</td><td><div class="row-actions"><button data-edit="${esc(g.id)}">EDIT</button><button class="delete" data-delete="${esc(g.id)}">DELETE</button></div></td></tr>`).join("")||'<tr><td colspan="4">No games yet. Add your first game.</td></tr>';
 document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>openEditor(b.dataset.edit)));
 document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>removeGame(b.dataset.delete)));
}
function openEditor(id){
 const g=id?getGames().find(x=>x.id===id):null;
 $("editor").classList.remove("hidden");$("editorTitle").textContent=g?"EDIT GAME":"ADD NEW GAME";
 $("gameId").value=g?.id||"";$("gameTitle").value=g?.title||"";$("gameGenre").value=g?.genre||"";$("gameImage").value=g?.image||"";$("gamePlatform").value=g?.platform||"PC";$("gameStatus").value=g?.status||"COMING SOON";$("gameDescription").value=g?.description||"";
 $("editor").scrollIntoView({behavior:"smooth",block:"start"});
}
function closeEditor(){$("editor").classList.add("hidden");$("gameForm").reset();$("gameId").value="";}
$("gameForm").addEventListener("submit",e=>{
 e.preventDefault();
 const games=getGames(),id=$("gameId").value||String(Date.now());
 const item={id,title:$("gameTitle").value.trim(),genre:$("gameGenre").value.trim(),image:$("gameImage").value.trim(),platform:$("gamePlatform").value.trim()||"PC",status:$("gameStatus").value.trim()||"COMING SOON",description:$("gameDescription").value.trim()};
 if(!/^https?:\/\//i.test(item.image)){alert("Please enter a valid image URL beginning with https:// or http://");return;}
 const index=games.findIndex(x=>x.id===id);if(index>=0)games[index]=item;else games.push(item);
 saveGames(games);closeEditor();render();alert("Saved. Refresh the public website in this same browser to see the changes.");
});
function removeGame(id){if(!confirm("Delete this game from the local catalogue?"))return;saveGames(getGames().filter(g=>g.id!==id));render();}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
