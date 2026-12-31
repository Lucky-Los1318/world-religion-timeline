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

function getWindowRadius(year) {
  if (year < -300000) return 5000000000;
  if (year < -3500) return 15000;
  if (year < 500) return 600;
  return 250;
}

function render() {
  const pos = Number(slider.value);
  const currentYear = sliderToYear(pos);
  const selectedTradition = traditionFilter.value;
  const radius = getWindowRadius(currentYear);

  yearReadout.textContent = formatYear(currentYear);

  const filtered = allEvents
    .filter((ev) => selectedTradition === "ALL" || ev.tradition === selectedTradition)
    .map((ev) => ({ ...ev, distance: Math.abs(ev.year - currentYear) }))
    .sort((a, b) => a.distance - b.distance);

  const nearby = filtered.filter((ev) => ev.distance <= radius);
  const shown = nearby.length ? nearby : filtered.slice(0, 4);

  windowHint.textContent = nearby.length
    ? `Showing ${nearby.length} milestone(s) closest to ${formatYear(currentYear)}.`
    : `No entry right on ${formatYear(currentYear)} yet — showing the ${shown.length} closest milestones.`;

  eventsList.innerHTML = shown
    .map(
      (ev) => `
      <article class="card">
        <div class="meta">
          <span class="badge">${ev.tradition}</span>
          <span>${ev.displayDate}</span>
          <span>&bull; ${ev.precision}</span>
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
  const res = await fetch("events.json");
  allEvents = await res.json();

  const traditions = [...new Set(allEvents.map((e) => e.tradition))].sort();
  traditions.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    traditionFilter.appendChild(opt);
  });

  slider.addEventListener("input", render);
  traditionFilter.addEventListener("change", render);
  render();
}

init();
