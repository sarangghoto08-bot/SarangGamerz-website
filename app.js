// Shared navigation and footer. Each navigation item opens a separate HTML page.
const navItems = [
  ["Home","index.html"],["Games","games.html"],["News","news.html"],
  ["Videos","videos.html"],["Community","community.html"],["About","about.html"],
  ["Support","support.html"],["Contact","contact.html"]
];
const current = location.pathname.split("/").pop() || "index.html";
document.getElementById("site-header").innerHTML = `
<header class="site-header"><a class="brand" href="index.html"><span class="brand-mark">SG</span><span>SARANG <b>GAMES</b></span></a>
<button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
<nav class="nav-links" aria-label="Main navigation">${navItems.map(([label,url])=>`<a href="${url}" ${current===url?'aria-current="page"':''}>${label}</a>`).join("")}</nav>
<a class="header-cta" href="contact.html">LET'S TALK ↗</a></header>`;
document.getElementById("site-footer").innerHTML = `
<footer class="site-footer"><div class="footer-top"><a class="brand" href="index.html"><span class="brand-mark">SG</span><span>SARANG <b>GAMES</b></span></a><p>PLAY · CREATE · DISCOVER</p></div>
<div class="footer-bottom"><span>© 2026 SARANG GAMES. ALL RIGHTS RESERVED.</span><div><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="support.html">Support</a></div></div></footer>`;
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click",()=>{const nav=document.querySelector(".nav-links");const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
const form=document.getElementById("contact-form");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);const email="YOUR_EMAIL@example.com";const subject=encodeURIComponent(data.get("subject"));const body=encodeURIComponent(`Name: ${data.get("name")}\nReply email: ${data.get("email")}\n\n${data.get("message")}`);if(email==="YOUR_EMAIL@example.com"){document.getElementById("form-note").textContent="First, replace YOUR_EMAIL@example.com in assets/app.js with your real email address.";return;}location.href=`mailto:${email}?subject=${subject}&body=${body}`;});}
