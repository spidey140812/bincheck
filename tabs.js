// Routing: a landing page, then one section at a time (bottom bar on phones, top row on laptops).
const NAMES = ["scan", "bins", "scrap", "quiz", "ai", "app"];
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;

function push(hash) {
  if (location.hash !== "#" + hash) { try { history.pushState(null, "", "#" + hash); } catch {} }
}
export function showHome(save = true) {
  document.body.classList.add("home");
  if (save) push("home");
  window.scrollTo({ top: 0 });
  document.dispatchEvent(new Event("viewchange"));
}
export function showTab(name, scroll = true, save = true) {
  if (!NAMES.includes(name)) name = "scan";
  document.body.classList.remove("home");
  document.querySelectorAll(".tabpanel").forEach(p => { p.hidden = p.dataset.tab !== name; });
  document.querySelectorAll(".tabs button").forEach(b => {
    if (b.dataset.go === name) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  if (save) push(name);
  if (scroll) window.scrollTo({ top: 0 });
  document.dispatchEvent(new Event("viewchange"));
}
function route() {
  const h = location.hash.slice(1);
  if (!h || h === "home") showHome(false); else showTab(h, false, false);
}
document.querySelectorAll(".tabs button").forEach(b => { b.onclick = () => showTab(b.dataset.go); });
const logo = document.querySelector("main h1");
logo.setAttribute("role", "link"); logo.tabIndex = 0; logo.style.cursor = "pointer";
logo.onclick = () => showHome();
logo.onkeydown = e => { if (e.key === "Enter") showHome(); };
window.addEventListener("popstate", route);
if (!location.hash && standalone) showTab("scan", false, false); // installed app opens straight into the scanner
else route();
