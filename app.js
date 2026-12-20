import { STREAMS, ITEMS } from "./items.js";
import { t, pick, setLang, getLang, applyLang, VOICE } from "./i18n.js";
import { findNearby } from "./near.js";
import { startExtras } from "./extras.js";
import { drawML } from "./ml.js";
import "./install.js";
import "./tabs.js";
import "./landing.js";

const CLASSES = ["cardboard", "glass", "metal", "paper", "plastic", "trash"]; // same order as model/metrics.json
const MIN_CONFIDENCE = 0.7;
const $ = id => document.getElementById(id);

// ---- tally ----
let tally = {};
try { tally = JSON.parse(localStorage.getItem("bincheck")) || {}; } catch {}
function drawTally() {
  $("tally").innerHTML = Object.entries(STREAMS)
    .map(([k, color]) => `<div style="border-color:${color}"><b>${Number(tally[k]) || 0}</b>${t(k)}</div>`).join("");
}
function count(stream) {
  tally[stream] = (Number(tally[stream]) || 0) + 1;
  try { localStorage.setItem("bincheck", JSON.stringify(tally)); } catch {}
  drawTally();
}

// ---- result card ----
let current = null; // kept so the card can be redrawn in another language
function show(stream, title, note) {
  current = { stream, title, note, counted: false };
  drawResult();
  $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function drawResult() {
  if (!current) return;
  const { stream, title, note } = current, box = $("result");
  const lines = [title(), stream ? t(stream) : t("notSure"), note ? t(note) : t(stream + "Tip")];
  box.hidden = false;
  box.style.background = STREAMS[stream] || "#555";
  box.replaceChildren(...["span", "strong", "p"].map((tag, i) => Object.assign(document.createElement(tag), { textContent: lines[i] })));
  const add = (text, fn) => {
    const b = Object.assign(document.createElement("button"), { className: "btn", textContent: text, onclick: fn });
    box.append(b); return b;
  };
  add(t("listen"), () => speak(lines.join(". ")));
  if (!stream) return;
  const done = add(t(current.counted ? "counted" : "binned"), () => { current.counted = true; count(stream); drawResult(); });
  done.disabled = current.counted;
  add(t("drop"), findNearby);
}
function speak(text) {
  const lang = VOICE[getLang()], synth = window.speechSynthesis;
  const voices = synth ? synth.getVoices() : [];
  const voice = voices.find(v => v.lang.replace("_", "-").startsWith(lang.slice(0, 2)));
  if (!synth || (voices.length && !voice)) return alert(t("noVoice"));
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; if (voice) u.voice = voice;
  synth.speak(u);
}

// ---- search (matches any of the three languages) ----
const COMMON = ["Food leftovers", "Diaper", "Battery", "Medicine", "Chips packet"];
function drawMatches() {
  const q = $("search").value.trim().toLowerCase();
  const found = ITEMS.filter(i => q ? i.names.some(n => n.toLowerCase().includes(q)) : COMMON.includes(i.names[0]));
  $("matches").replaceChildren(...found.map(item => {
    const b = Object.assign(document.createElement("button"), { textContent: pick(item.names), onclick: () => show(item.stream, () => pick(item.names)) });
    b.style.borderColor = STREAMS[item.stream];
    return b;
  }));
  if (!found.length) $("matches").textContent = t("notListed");
}

// ---- photo model (runs on the device) ----
function toTensor(img, flip = false) {
  const c = document.createElement("canvas"); c.width = c.height = 224;
  const ctx = c.getContext("2d"); ctx.imageSmoothingQuality = "high";
  if (flip) { ctx.translate(224, 0); ctx.scale(-1, 1); }
  ctx.drawImage(img, 0, 0, 224, 224);
  const px = ctx.getImageData(0, 0, 224, 224).data, out = new Float32Array(3 * 224 * 224);
  const mean = [0.485, 0.456, 0.406], std = [0.229, 0.224, 0.225];
  for (let i = 0; i < 224 * 224; i++)
    for (let k = 0; k < 3; k++) out[k * 224 * 224 + i] = (px[i * 4 + k] / 255 - mean[k]) / std[k];
  return new ort.Tensor("float32", out, [1, 3, 224, 224]);
}
function scanText(key) { $("scanLabel").dataset.t = key; $("scanLabel").textContent = t(key); }

async function start() {
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = new URL("vendor/", location.href).href;
  const session = await ort.InferenceSession.create("model/waste.onnx");
  $("photo").disabled = false;
  scanText("take");

  $("photo").onchange = async () => {
    const file = $("photo").files[0];
    if (!file) return;
    const img = $("preview");
    img.src = URL.createObjectURL(file); img.hidden = false; $("result").hidden = true; current = null;
    $("stage").classList.add("scanning");
    try {
      await img.decode();
      const softmax = l => { const m = Math.max(...l), e = Array.from(l, v => Math.exp(v - m)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
      const a = softmax((await session.run({ image: toTensor(img) })).logits.data);
      const b = softmax((await session.run({ image: toTensor(img, true) })).logits.data); // mirror image
      const probs = a.map((v, i) => (v + b[i]) / 2), best = probs.indexOf(Math.max(...probs));
      const label = CLASSES[best], n = Math.round(probs[best] * 100);
      await new Promise(r => setTimeout(r, 700)); // let the scan animation play
      if (probs[best] < MIN_CONFIDENCE) show(null, () => t("cantTell"), "retry");
      else show("dry", () => t("looksLike", { x: t(label), n }), label === "trash" ? "trashTip" : undefined);
    } catch {
      show(null, () => t("cantTell"), "badImage");
    }
    $("stage").classList.remove("scanning");
    $("photo").value = "";
  };
}

for (const id of ["lang", "lang2"]) { $(id).value = getLang(); $(id).onchange = () => setLang($(id).value); }
$("nearButton").onclick = findNearby;
document.addEventListener("langchange", () => { $("lang").value = $("lang2").value = getLang(); drawTally(); drawMatches(); drawResult(); });
$("search").oninput = drawMatches;
window.speechSynthesis?.getVoices(); // voices load lazily
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
applyLang(); drawTally(); drawMatches(); startExtras(); drawML();
start().catch(() => scanText("modelFail"));
