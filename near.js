// Nearest bins and recycling points, from OpenStreetMap (volunteer-mapped, so coverage varies).
import { t } from "./i18n.js";
import { showTab } from "./tabs.js";
const $ = id => document.getElementById(id);
const KINDS = { waste_basket: "Litter bin", recycling: "Recycling point", waste_disposal: "Garbage container", waste_transfer_station: "Waste transfer station" };
let map, layer, last = [], key = "";
const say = k => { key = k; $("nearStatus").textContent = k ? t(k) : ""; };
document.addEventListener("langchange", () => { say(key); $("points").replaceChildren(...last.map(row)); });

function metres(a, b, c, d) {
  const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
}
const accepts = tags => Object.keys(tags).filter(k => k.startsWith("recycling:") && tags[k] === "yes")
  .map(k => k.slice(10).replaceAll("_", " ")).join(", ");

function row(p) {
  const li = document.createElement("li"), title = document.createElement("b"), info = document.createElement("span"), go = document.createElement("a");
  title.textContent = p.tags.name || KINDS[p.tags.amenity] || "Waste point";
  info.textContent = t("away", { d: p.dist < 1000 ? Math.round(p.dist) + " m" : (p.dist / 1000).toFixed(1) + " km" }) + (accepts(p.tags) ? ` · ♻ ${accepts(p.tags)}` : "");
  go.textContent = t("directions"); go.target = "_blank"; go.rel = "noopener";
  go.href = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`;
  li.append(title, info, go);
  return li;
}

async function search(lat, lon) {
  const q = `[out:json][timeout:20];nwr(around:5000,${lat},${lon})["amenity"~"^(${Object.keys(KINDS).join("|")})$"];out center 200;`;
  const res = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: new URLSearchParams({ data: q }) });
  if (!res.ok) throw new Error(res.status);
  return (await res.json()).elements
    .map(e => ({ tags: e.tags || {}, lat: e.lat ?? e.center.lat, lon: e.lon ?? e.center.lon }))
    .filter(p => p.tags.access !== "private")
    .map(p => ({ ...p, dist: metres(lat, lon, p.lat, p.lon) }))
    .sort((a, b) => a.dist - b.dist).slice(0, 8);
}

export function findNearby() {
  const button = $("nearButton");
  showTab("bins");
  if (!navigator.geolocation) return say("noGeo");
  say("finding"); button.disabled = true;
  navigator.geolocation.getCurrentPosition(async ({ coords: { latitude: lat, longitude: lon } }) => {
    const note = $("report");
    note.href = `https://www.openstreetmap.org/note/new#map=19/${lat}/${lon}`; note.hidden = false;
    say("searching");
    try {
      const points = last = await search(lat, lon);
      $("points").replaceChildren(...points.map(row));
      say(points.length ? "distNote" : "noBins");
      if (window.L) {
        $("map").hidden = false;
        if (!map) {
          map = L.map("map");
          L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors" }).addTo(map);
          layer = L.layerGroup().addTo(map);
        }
        map.invalidateSize(); layer.clearLayers();
        L.circleMarker([lat, lon], { radius: 9, color: "#c62828", fillOpacity: 1 }).bindPopup("You").addTo(layer);
        points.forEach(p => L.circleMarker([p.lat, p.lon], { radius: 8, color: "#1565c0", fillOpacity: .8 }).bindPopup(row(p).firstChild).addTo(layer));
        map.fitBounds([[lat, lon], ...points.map(p => [p.lat, p.lon])], { padding: [30, 30], maxZoom: 17 });
      }
    } catch {
      say("mapFail");
    }
    button.disabled = false;
  }, () => { say("allowLoc"); button.disabled = false; },
  { enableHighAccuracy: true, timeout: 15000 });
}
