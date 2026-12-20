// Landing page: animated network background and calls to action.
import { showTab } from "./tabs.js";
const $ = id => document.getElementById(id);
const COLORS = ["#b36bff", "#6c8bff", "#38f5a0", "#ff5fd2", "#22e4ff"];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv = $("plexus"), ctx = cv.getContext("2d");
let W = 0, H = 0, nodes = [], raf = 0;
const mouse = { x: -999, y: -999 };

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.round(Math.min(80, Math.max(28, (W * H) / 17000)));
  nodes = Array.from({ length: count }, () => ({
    x: W * (1 - Math.pow(Math.random(), 1.5)), y: Math.random() * H, // more nodes on the right, so the text stays readable
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1.2 + Math.random() * 2.2, c: COLORS[(Math.random() * COLORS.length) | 0]
  }));
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  const reach = Math.min(160, Math.max(110, W / 9));
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < reach) { ctx.strokeStyle = `rgba(170,150,255,${(1 - d / reach) * .5})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    const m = Math.hypot(a.x - mouse.x, a.y - mouse.y);
    if (m < reach * 1.3) { ctx.strokeStyle = `rgba(34,228,255,${(1 - m / (reach * 1.3)) * .7})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
  }
  for (const n of nodes) {
    ctx.globalAlpha = .18; ctx.fillStyle = n.c; ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 3, 0, 6.3); ctx.fill();
    ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.3); ctx.fill();
  }
}
function step() {
  for (const n of nodes) {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
  }
}
function frame() {
  if (!document.body.classList.contains("home")) { raf = 0; return; }
  step(); draw(); raf = requestAnimationFrame(frame);
}
function wake() {
  if (!document.body.classList.contains("home")) return;
  resize(); draw();
  if (!still && !raf) raf = requestAnimationFrame(frame);
}
window.addEventListener("resize", wake);
window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener("viewchange", wake);
wake();

document.querySelectorAll("[data-enter]").forEach(b => { b.onclick = () => showTab(b.dataset.enter); });
$("goFeatures").onclick = () => $("features").scrollIntoView({ behavior: still ? "auto" : "smooth" });
