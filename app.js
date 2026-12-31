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
let activeBounds = null;
const imageCache = new Map();

function matchesTopic(ev, selected) {
  if (selected === "ALL") return true;
  const hay = `${ev.category || ""} ${ev.tradition || ""}`.toLowerCase();
  return ev.category === selected || ev.tradition === selected || hay.includes(selected.toLowerCase());
}

function getTopicItems(selected) {
  return allEvents
    .filter((ev) => matchesTopic(ev, selected))
    .sort((a, b) => a.year - b.year);
}

function syncTopicBounds() {
  const selected = traditionFilter.value;
  if (selected === "ALL") {
    activeBounds = null;
    return;
  }
  const items = getTopicItems(selected);
  if (!items.length) {
    activeBounds = null;
    return;
  }
  const minYear = Math.min(...items.map((e) => e.year));
  const maxYear = Math.max(...items.map((e) => e.endYear ?? e.year));
  activeBounds = {
    min: minYear,
    max: maxYear === minYear ? minYear + 1 : maxYear
  };
  slider.value = 0;
}

function sliderToYear(pos) {
  if (activeBounds) {
    const raw = Math.round(activeBounds.min + (pos / 1000) * (activeBounds.max - activeBounds.min));
    return raw === 0 ? 1 : raw;
  }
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

function yearToSlider(targetYear) {
  if (activeBounds) {
    const ratio = (targetYear - activeBounds.min) / (activeBounds.max - activeBounds.min);
    return Math.max(0, Math.min(1000, Math.round(ratio * 1000)));
  }
  const era = ERAS.find((e) => targetYear >= e.min && targetYear <= e.max) || ERAS[ERAS.length - 1];
  if (era.label === "Deep Time") {
    const startMag = Math.abs(era.min);
    const endMag = Math.abs(era.max);
    const ratio = Math.log(Math.max(1, Math.abs(targetYear)) / startMag) / Math.log(endMag / startMag);
    return Math.round(era.sliderStart + Math.max(0, Math.min(1, ratio)) * (era.sliderEnd - era.sliderStart));
  }
  const ratio = (targetYear - era.min) / (era.max - era.min);
  return Math.round(era.sliderStart + Math.max(0, Math.min(1, ratio)) * (era.sliderEnd - era.sliderStart));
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

function updateEraHighlights(currentYear, topicItems) {
  const buttons = eraButtons.querySelectorAll("button");
  ERAS.forEach((era, idx) => {
    const overlapsTopic =
      traditionFilter.value !== "ALL" &&
      topicItems.some((ev) => (ev.endYear ?? ev.year) >= era.min && ev.year <= era.max);
    const containsYear = currentYear >= era.min && currentYear <= era.max;
    buttons[idx].classList.toggle("active", containsYear || overlapsTopic);
  });
}

async function fetchThumbUrl(ev) {
  if (ev.image) return ev.image;
  const cleanTitle = ev.title.split("(")[0].split("—")[0].trim();
  if (imageCache.has(cleanTitle)) return imageCache.get(cleanTitle);
  const endpoint =
    "https://" +
    "en.wikipedia.org" +
    "/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=200&generator=search&gsrlimit=1&gsrsearch=" +
    encodeURIComponent(cleanTitle);
  try {
    const res = await fetch(endpoint);
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {});
    const src = pages[0]?.thumbnail?.source || "";
    imageCache.set(cleanTitle, src);
    return src;
  } catch {
    imageCache.set(cleanTitle, "");
    return "";
  }
}

function hydrateImages(items) {
  items.slice(0, 15).forEach(async (ev) => {
    const url = await fetchThumbUrl(ev);
    if (!url) return;
    const img = document.querySelector(`img[data-img-id="${CSS.escape(ev.id + "-" + ev.year)}"]`);
    if (img) {
      img.src = url;
      img.style.display = "block";
    }
  });
}

function render() {
  const selected = traditionFilter.value;
  const topicItems = getTopicItems(selected);
  const currentYear = sliderToYear(Number(slider.value));

  yearReadout.textContent = formatYear(currentYear);
  updateEraHighlights(currentYear, topicItems);

  const ranked = topicItems
    .map((ev) => ({ ...ev, distance: distanceToSpan(ev, currentYear) }))
    .sort((a, b) => a.distance - b.distance || a.year - b.year);

  const shown = selected === "ALL" ? ranked.slice(0, 12) : ranked;

  const activeEra = ERAS.find((e) => currentYear >= e.min && currentYear <= e.max);
  windowHint.textContent =
    selected === "ALL"
      ? `${activeEra ? activeEra.label + " era — s" : "S"}howing ${shown.length} closest entries to ${formatYear(currentYear)}.`
      : `Topic: ${selected} (${formatYear(activeBounds.min)} to ${formatYear(activeBounds.max)}) — showing all ${shown.length} matching entries sorted from ${formatYear(currentYear)}.`;

  eventsList.innerHTML = shown
    .map((ev) => {
      const key = `${ev.id}-${ev.year}`;
      return `
      <article class="card">
        <img class="thumb" data-img-id="${key}" alt="${ev.title.replace(/"/g, "&quot;")}" style="display:none;" />
        <div class="card-body">
          <div class="meta">
            <span class="badge">${ev.category || "Event"}</span>
            <span class="badge">${ev.tradition}</span>
            <span>${ev.distance === 0 ? `Active in ${formatYear(currentYear)}` : ev.displayDate}</span>
            <span>&bull; ${ev.region}</span>
          </div>
          <h2>${ev.title}</h2>
          <p>${ev.summary}</p>
        </div>
      </article>`;
    })
    .join("");

  hydrateImages(shown);
}

function setupEras() {
  ERAS.forEach((era) => {
    const btn = document.createElement("button");
    btn.textContent = era.label;
    btn.addEventListener("click", () => {
      const midpoint = Math.round((era.min + era.max) / 2);
      slider.value = yearToSlider(midpoint === 0 ? 1 : midpoint);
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
    ...new Set(
      allEvents.flatMap((e) => [
        e.category,
        ...(e.tradition ? e.tradition.split("/").map((s) => s.trim()) : [])
      ]).filter(Boolean)
    )
  ].sort();

  options.forEach((label) => {
    const opt = document.createElement("option");
    opt.value = label;
    opt.textContent = label;
    traditionFilter.appendChild(opt);
  });

  slider.addEventListener("input", render);
  traditionFilter.addEventListener("change", () => {
    syncTopicBounds();
    render();
  });
  render();
}

init();
