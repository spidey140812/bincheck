// Renders model/ml_report.json (produced by training/evaluate.py) into the "How the AI works" section.
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? "", className: cls ?? "" });
const pct = v => Math.round(v * 100) + "%";
function table(head, rows) {
  const t = el("table"), h = t.createTHead().insertRow();
  head.forEach(x => h.append(el("th", x)));
  const b = t.createTBody();
  rows.forEach(r => { const tr = b.insertRow(); r.forEach(c => { const td = tr.insertCell(); if (c instanceof Node) td.append(c); else td.textContent = c; }); });
  return t;
}
export async function drawML() {
  const box = document.getElementById("mlBody");
  try {
    const r = await (await fetch("model/ml_report.json")).json(), names = r.classes;
    const now = r.conditions, was = r.baseline_conditions;
    const stat = document.getElementById("statAcc"); if (stat) stat.textContent = pct(now.original.accuracy);
    box.replaceChildren(
      el("h3", `Tested on ${r.n} photos the model never saw while training`),
      el("p", `${pct(now.original.accuracy)} correct overall. When it answers (confidence 70% or more) it is right ${pct(now.original.accuracy_when_answered)} of the time. Otherwise it says "not sure" instead of guessing.`),
      el("h3", "Does it still work on bad photos?"),
      table(["Condition", "First version", "Final version"], Object.keys(now).map(k => {
        const a = was[k].accuracy, b = now[k].accuracy, cell = el("b", pct(b));
        return [k, pct(a), cell];
      })),
      el("p", "The first version scored poorly on busy backgrounds because every training photo had a plain one. We found this by testing, then retrained with items pasted onto cluttered backgrounds."),
      el("h3", "What it confuses"),
      table(["Actual ↓ / Guess →", ...names.map(n => n.slice(0, 4))], r.confusion.map((row, i) =>
        [names[i], ...row.map((v, j) => { const s = el("span", v, i !== j && v >= 5 ? "bad" : ""); return s; })])),
      el("h3", "Why 70%?"),
      table(["Confidence needed", "Photos answered", "Correct when answered"], r.thresholds.map(x => [pct(x.t), pct(x.answered), pct(x.accuracy)])),
      el("p", "Limits: only six dry-waste classes, trained on one public dataset (TrashNet, 2,527 photos). It cannot tell if an item is clean or contaminated.")
    );
  } catch { box.textContent = "Results unavailable."; }
}
