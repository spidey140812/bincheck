// Install button, QR code for opening on a phone, and drag-and-drop photos for laptops.
import { REPO_URL } from "./config.js";
const $ = id => document.getElementById(id);
let deferred = null;
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;

function showInstall(visible) { ["installTop", "installBtn"].forEach(id => { $(id).hidden = !visible; }); }
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; showInstall(!standalone); });
window.addEventListener("appinstalled", () => { deferred = null; showInstall(false); });
async function install() {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice.catch(() => {});
  deferred = null; showInstall(false);
}
$("installTop").onclick = install; $("installBtn").onclick = install;

if (window.qrcode && /^https?:/.test(location.href)) {
  const q = qrcode(0, "M"); q.addData(location.href.split("#")[0]); q.make();
  $("qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); // markup comes from the bundled QR library
}
if (/^https:\/\/github\.com\//.test(REPO_URL)) {
  const a = $("codeLink"); a.href = REPO_URL.replace(/\/$/, "") + "/archive/refs/heads/main.zip"; a.hidden = false;
}

const sec = $("scanSec");
sec.addEventListener("dragover", e => { e.preventDefault(); sec.classList.add("over"); });
sec.addEventListener("dragleave", () => sec.classList.remove("over"));
sec.addEventListener("drop", e => {
  e.preventDefault(); sec.classList.remove("over");
  const f = e.dataTransfer.files[0], input = $("photo");
  if (!f || !f.type.startsWith("image/") || input.disabled) return;
  const dt = new DataTransfer(); dt.items.add(f); input.files = dt.files;
  input.dispatchEvent(new Event("change"));
});
