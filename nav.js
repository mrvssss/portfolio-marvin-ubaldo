{
const nav = document.getElementById("topnav");
const onMain = document.body.dataset.page === "main";
const P = onMain ? "" : "main.html";
const CH = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 3.5l3 3 3-3"/></svg>';

const MENU = [
  { t: "Home", items: [
    { l: "Introduction", s: "Who I am and what I make", h: "index.html" },
    { l: "Showreel", s: "Sixty seconds of my work", h: "main.html#top" } ] },
  { t: "Work", items: [
    { l: "Featured SaaS", s: "HSI, QLegal, QLearn, NotarioPH", k: "featured" },
    { l: "Health & education", s: "DOH and NYC explainers", k: "health" },
    { l: "Events", s: "Pediatric convention package", k: "events" },
    { l: "Product & SaaS", s: "Launches, demos, walkthroughs", k: "product" },
    { l: "Government systems", s: "AMLC, PCIC, HSI", k: "gov" },
    { l: "Brand & social", s: "Profiles, logo stings, posts", k: "brand" } ] },
  { t: "About", items: [
    { l: "About me", s: "Background and numbers", h: P + "#about" },
    { l: "What I make", s: "Services I offer", h: P + "#services" } ] },
  { t: "Tools", items: [
    { l: "Tools behind the edit", s: "After Effects, Premiere, Resolve and more", h: P + "#stack" } ] },
  { t: "Contact", items: [
    { l: "Send an email", s: "marvinubaldo68@gmail.com", h: "https://mail.google.com/mail/?view=cm&fs=1&to=marvinubaldo68%40gmail.com" },
    { l: "LinkedIn", s: "Connect with me", h: "https://www.linkedin.com/in/marvin-ubaldo-82b9573a8" },
    { l: "WhatsApp", s: "+63 993 688 1270", h: "https://wa.me/639936881270" } ] }
];
const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const sub = it => it.k
  ? `<button type="button" data-k="${it.k}">${esc(it.l)}<small>${esc(it.s)}</small></button>`
  : `<a href="${esc(it.h)}">${esc(it.l)}<small>${esc(it.s)}</small></a>`;

nav.innerHTML = `
<div class="tn-bar">
  <a class="tn-brand" href="index.html"><b aria-hidden="true">M<i>.</i></b><span>Marvin Ubaldo</span></a>
  <ul class="tn-links">${MENU.map((m, i) => `
    <li class="tn-item"><button class="tn-lk" type="button" aria-expanded="false" aria-controls="dd${i}"><span class="t">${m.t}</span>${CH}</button>
      <div class="tn-dd" id="dd${i}">${m.items.map(sub).join("")}</div></li>`).join("")}
  </ul>
  <div class="tn-right">
    <div class="tn-search">
      <button class="si" type="button" aria-label="Search projects"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>
      <input type="search" placeholder="Search projects…" aria-label="Search projects" tabindex="-1">
      <kbd>ESC</kbd>
      <button class="sx" type="button" aria-label="Close search"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <a class="tn-hire" href="${P}#contact">Hire me</a>
    <button class="tn-menu" type="button" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div>
</div>
<div class="tn-sheet">
  <a href="index.html">Home<small>Intro</small></a>
  <a href="${P}#work">Work<small>Projects</small></a>
  <a href="${P}#about">About<small>Me</small></a>
  <a href="${P}#stack">Tools<small>Stack</small></a>
  <a href="${P}#contact">Contact<small>Hire me</small></a>
</div>`;

const items = [...nav.querySelectorAll(".tn-item")];
const closeAll = except => items.forEach(it => { if (it !== except) { it.classList.remove("open"); it.querySelector(".tn-lk").setAttribute("aria-expanded", "false"); } });
items.forEach(it => {
  const b = it.querySelector(".tn-lk");
  b.addEventListener("click", () => { const o = !it.classList.contains("open"); closeAll(it); it.classList.toggle("open", o); b.setAttribute("aria-expanded", o); });
});
document.addEventListener("click", e => { if (!nav.contains(e.target)) { closeAll(); nav.classList.remove("menu"); } });

/* category shortcuts */
const store = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
nav.querySelectorAll(".tn-dd [data-k]").forEach(b => b.addEventListener("click", () => {
  closeAll();
  if (onMain && window.pfFilter) { window.pfFilter(b.dataset.k); document.getElementById("work").scrollIntoView({ behavior: "smooth" }); }
  else { store("pf-k", b.dataset.k); location.href = "main.html#work"; }
}));

/* expanding search */
const box = nav.querySelector(".tn-search"), input = box.querySelector("input");
const open = () => { nav.classList.add("searching"); input.tabIndex = 0; setTimeout(() => input.focus(), 120); };
const close = () => { nav.classList.remove("searching"); input.value = ""; input.tabIndex = -1; if (onMain && window.pfSearch) window.pfSearch(""); };
box.querySelector(".si").addEventListener("click", () => nav.classList.contains("searching") ? input.focus() : open());
box.querySelector(".sx").addEventListener("click", close);
input.addEventListener("input", () => { if (onMain && window.pfSearch) window.pfSearch(input.value); });
input.addEventListener("keydown", e => {
  if (e.key === "Escape") { close(); box.querySelector(".si").focus(); }
  if (e.key === "Enter") {
    if (onMain) document.getElementById("work").scrollIntoView({ behavior: "smooth" });
    else { store("pf-q", input.value); location.href = "main.html#work"; }
  }
});
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
  if (e.key === "Escape") { closeAll(); nav.classList.remove("menu"); }
});

/* liquid glass refraction filter (Chromium supports url() in backdrop-filter) */
document.body.insertAdjacentHTML("afterbegin",'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg-refract" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="nb"/><feDisplacementMap in="SourceGraphic" in2="nb" scale="38" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
const isChromium=!!(navigator.userAgentData&&navigator.userAgentData.brands&&navigator.userAgentData.brands.some(b=>/Chromium/.test(b.brand)));
if(isChromium&&!matchMedia("(prefers-reduced-transparency:reduce)").matches)document.documentElement.classList.add("lgx");

/* lively background: extra light layers + cursor spotlight */
const sky=document.querySelector(".sky");
if(sky){
  const grain=sky.querySelector(".grain");
  ['<div class="aurora"></div>','<div class="stars"></div>','<div class="orb o4"></div>','<div class="orb o5"></div>','<div class="spot"></div>'].forEach(h=>grain?grain.insertAdjacentHTML("beforebegin",h):sky.insertAdjacentHTML("beforeend",h));
  if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
    let tx=innerWidth/2,ty=innerHeight*.3,x=tx,y=ty;
    addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;},{passive:true});
    (function loop(){x+=(tx-x)*.08;y+=(ty-y)*.08;sky.style.setProperty("--mx",x+"px");sky.style.setProperty("--my",y+"px");requestAnimationFrame(loop);})();
  }
}

/* mobile sheet */
const mb = nav.querySelector(".tn-menu");
mb.addEventListener("click", () => { const o = !nav.classList.contains("menu"); nav.classList.toggle("menu", o); mb.setAttribute("aria-expanded", o); });
nav.querySelectorAll(".tn-sheet a").forEach(a => a.addEventListener("click", () => nav.classList.remove("menu")));
}
