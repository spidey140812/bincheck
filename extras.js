// Scrap value, sorting quiz and shared overflow reports.
import { t, pick } from "./i18n.js";
import { ITEMS, STREAMS } from "./items.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? "", className: cls ?? "" });

// ---- scrap: ₹ per kg, https://www.thekabadiwala.com/scrap-rates/Hyderabad ----
const RATES = [
  [["Newspaper", "अख़बार", "వార్తాపత్రిక"], 12], [["Cardboard carton", "गत्ता", "అట్ట"], 4], [["Notebooks", "कॉपी", "నోట్‌బుక్‌లు"], 10],
  [["PET bottles", "PET बोतलें", "PET సీసాలు"], 15], [["Mixed plastic", "मिला-जुला प्लास्टिक", "మిశ్రమ ప్లాస్టిక్"], 8], [["Drink cans", "ड्रिंक कैन", "డ్రింక్ క్యాన్లు"], 90],
  [["Tin", "टिन", "టిన్"], 20], [["Iron", "लोहा", "ఇనుము"], 25], [["E-waste", "ई-कचरा", "ఈ-వ్యర్థాలు"], 20]
];
function drawValue() {
  const kg = Math.max(0, Number($("kg").value) || 0);
  $("value").textContent = t("about", { n: Math.round(kg * RATES[$("material").selectedIndex][1]) });
}
function drawScrap() {
  const i = Math.max(0, $("material").selectedIndex);
  $("material").replaceChildren(...RATES.map(([n, r]) => el("option", `${pick(n)} (₹${r}/kg)`)));
  $("material").selectedIndex = i;
  drawValue();
}

// ---- quiz ----
let quiz = null;
function drawQuiz() {
  const box = $("quiz");
  const button = (text, fn) => { const b = el("button", text, "btn"); b.onclick = fn; return b; };
  if (!quiz) return box.replaceChildren(button(t("quizStart"), () => {
    quiz = { items: [...ITEMS].sort(() => Math.random() - 0.5).slice(0, 5), i: 0, score: 0, answer: null }; drawQuiz();
  }));
  if (quiz.i === 5) return box.replaceChildren(el("p", t("score", { n: quiz.score })), button(t("quizStart"), () => { quiz = null; drawQuiz(); }));
  const item = quiz.items[quiz.i], choices = el("div", "", "choices");
  for (const [stream, color] of Object.entries(STREAMS)) {
    const b = button(t(stream), () => { quiz.answer = stream; quiz.score += stream === item.stream; drawQuiz(); });
    b.style.background = color; b.disabled = quiz.answer !== null;
    if (quiz.answer && stream !== item.stream) b.style.opacity = .3;
    choices.append(b);
  }
  box.replaceChildren(el("p", t("quizQ", { x: pick(item.names) })), choices);
  if (quiz.answer) box.append(el("p", quiz.answer === item.stream ? t("right") : t("wrong", { x: t(item.stream) })),
    button(t("next"), () => { quiz.i++; quiz.answer = null; drawQuiz(); }));
}

// ---- overflow reports ----
const api = (query, options = {}) => fetch(`${SUPABASE_URL}/rest/v1/reports${query}`, {
  ...options, headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, "Content-Type": "application/json" }
}).then(r => { if (!r.ok) throw new Error(r.status); return r; });

let reports = [], status = "";
function drawReports() {
  $("repStatus").textContent = status ? t(status) : "";
  $("reportList").replaceChildren(...reports.map(r => {
    const li = el("li"), a = el("a", t("see"));
    a.href = `https://www.openstreetmap.org/?mlat=${Number(r.lat)}&mlon=${Number(r.lon)}#map=18/${Number(r.lat)}/${Number(r.lon)}`;
    a.target = "_blank"; a.rel = "noopener";
    li.append(el("b", t("repItem", { d: new Date(r.created_at).toLocaleDateString("en-IN") })), a);
    return li;
  }));
}
async function loadReports(after = "") {
  const since = new Date(Date.now() - 7 * 864e5).toISOString();
  try {
    reports = await (await api(`?select=lat,lon,created_at&created_at=gte.${since}&order=created_at.desc&limit=10`)).json();
    status = after || (reports.length ? "" : "repNone");
  } catch { status = "repFail"; }
  drawReports();
}
function sendReport() {
  const button = $("repButton");
  if (!navigator.geolocation) { status = "noGeo"; return drawReports(); }
  button.disabled = true;
  navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    try {
      await api("", { method: "POST", body: JSON.stringify({ lat: +coords.latitude.toFixed(5), lon: +coords.longitude.toFixed(5) }) });
      await loadReports("repSent"); // stays disabled: one report per visit
    } catch { status = "repFail"; button.disabled = false; drawReports(); }
  }, () => { status = "allowLoc"; button.disabled = false; drawReports(); }, { enableHighAccuracy: true, timeout: 15000 });
}

export function startExtras() {
  $("material").onchange = drawValue; $("kg").oninput = drawValue;
  drawScrap(); drawQuiz();
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    $("reports").hidden = false; $("repButton").onclick = sendReport; loadReports();
  }
  document.addEventListener("langchange", () => { drawScrap(); drawQuiz(); drawReports(); });
}
