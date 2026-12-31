const ERAS = [
  { label: "Deep Time", min: -13800000000, max: -300000, sliderStart: 0, sliderEnd: 120 },
  { label: "Prehistory", min: -300000, max: -3500, sliderStart: 120, sliderEnd: 260 },
  { label: "Ancient", min: -3500, max: 500, sliderStart: 260, sliderEnd: 520 },
  { label: "Post-Classical", min: 500, max: 1500, sliderStart: 520, sliderEnd: 740 },
  { label: "Early Modern", min: 1500, max: 1800, sliderStart: 740, sliderEnd: 860 },
  { label: "Modern", min: 1800, max: 2026, sliderStart: 860, sliderEnd: 1000 }
];

const slider = document.getElementById("yearSlider");
const yearReadout = document.getElementById("yearReadout");
const eraButtons = document.getElementById("eraButtons");
const traditionFilter = document.getElementById("traditionFilter");
const windowHint = document.getElementById("windowHint");
const eventsList = document.getElementById("eventsList");

let allEvents = [];

function sliderToYear(pos) {
  const era = ERAS.find((e) => pos >= e.sliderStart && pos <= e.sliderEnd) || ERAS[ERAS.length - 1];
  const ratio = (pos - era.sliderStart) / (era.sliderEnd - era.sliderStart);
  if (era.label === "Deep Time") {
    const startMag = Math.abs(era.min);
    const endMag = Math.abs(era.max);
    return -Math.round(startMag * Math.pow(endMag / startMag, ratio));
  }
  const raw = Math.round(era.min + ratio * (era.max - era.min));
  return raw === 0 ? 1 : raw;
}

function formatYear(y) {
  if (y <= -1000000000) return `${(Math.abs(y) / 1e9).toFixed(2)} billion BCE`;
  if (y <= -1000000) return `${(Math.abs(y) / 1e6).toFixed(1)} million BCE`;
  if (y < 0) return `${Math.abs(y).toLocaleString()} BCE`;
  return `${y} CE`;
}

function distanceToSpan(ev, currentYear) {
  const end = ev.endYear ?? ev.year;
  if (currentYear >= ev.year && currentYear <= end) return 0;
  return Math.min(Math.abs(currentYear - ev.year), Math.abs(currentYear - end));
}

function getWindowRadius(year) {
  if (year < -300000) return 5000000000;
  if (year < -3500) return 15000;
  if (year < 500) return 450;
  return 200;
}

function render() {
  const currentYear = sliderToYear(Number(slider.value));
  const selected = traditionFilter.value;
  const radius = getWindowRadius(currentYear);

  yearReadout.textContent = formatYear(currentYear);

  const filtered = allEvents
    .filter((ev) => {
      if (selected === "ALL") return true;
      return ev.category === selected || ev.tradition === selected;
    })
    .map((ev) => ({ ...ev, distance: distanceToSpan(ev, currentYear) }))
    .sort((a, b) => a.distance - b.distance);

  const matches = filtered.filter((ev) => ev.distance <= radius);
  const shown = matches.length ? matches : filtered.slice(0, 5);

  windowHint.textContent = matches.length
    ? `Showing ${matches.length} active or nearby item(s) around ${formatYear(currentYear)}.`
    : `No entry right on ${formatYear(currentYear)} yet — showing the ${shown.length} closest entries.`;

  eventsList.innerHTML = shown
    .map(
      (ev) => `
      <article class="card">
        <div class="meta">
          <span class="badge">${ev.category || "Event"}</span>
          <span class="badge">${ev.tradition}</span>
          <span>${ev.distance === 0 ? `Active in ${formatYear(currentYear)}` : ev.displayDate}</span>
          <span>&bull; ${ev.region}</span>
        </div>
        <h2>${ev.title}</h2>
        <p>${ev.summary}</p>
      </article>`
    )
    .join("");
}

function setupEras() {
  ERAS.forEach((era) => {
    const btn = document.createElement("button");
    btn.textContent = era.label;
    btn.addEventListener("click", () => {
      slider.value = Math.round((era.sliderStart + era.sliderEnd) / 2);
      render();
    });
    eraButtons.appendChild(btn);
  });
}

async function init() {
  setupEras();
  const [baseRes, wikiRes] = await Promise.all([
    fetch("events.json"),
    fetch("wikidata_entries.json").catch(() => null)
  ]);
  const wikiData = wikiRes && wikiRes.ok ? await wikiRes.json() : [];
  allEvents = [...(await baseRes.json()), ...wikiData];

  const options = [
    ...new Set(allEvents.flatMap((e) => [e.category, e.tradition]).filter(Boolean))
  ].sort();

  options.forEach((label) => {
    const opt = document.createElement("option");
    opt.value = label;
    opt.textContent = label;
    traditionFilter.appendChild(opt);
  });

  slider.addEventListener("input", render);
  traditionFilter.addEventListener("change", render);
  render();
}

init();
