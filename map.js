// Map tab. Each row: name,start,end (negative = BCE; 2026 = still going). Dates are approximate.
const LANES=[
["Religions","#8e5bb5","Hinduism,-1500,2026;Judaism,-1200,2026;Zoroastrianism,-1000,2026;Jainism,-600,2026;Buddhism,-500,2026;Confucianism,-500,2026;Taoism,-400,2026;Shinto,300,2026;Christianity,30,2026;Islam,610,2026;Sikhism,1500,2026;Protestantism,1517,2026;Baháʼí Faith,1863,2026"],
["Middle East","#c2702f","Sumer,-4500,-1900;Akkadian Empire,-2334,-2154;Babylonia,-1894,-539;Hittites,-1600,-1180;Phoenicia,-1200,-539;Kingdom of Israel (united monarchy),-1050,-930;Neo-Assyrian Empire,-911,-609;Achaemenid Empire,-550,-330;Parthian Empire,-247,224;Sasanian Empire,224,651;Umayyad Caliphate,661,750;Abbasid Caliphate,750,1258;Ottoman Empire,1299,1922;Safavid Iran,1501,1736;Iran,1925,2026;Saudi Arabia,1932,2026;Israel,1948,2026"],
["Africa","#3f8f4e","Ancient Egypt,-3100,-30;Kingdom of Kush,-1070,350;Carthage,-814,-146;Nok culture,-1000,300;Kingdom of Aksum,100,940;Ghana Empire,700,1240;Great Zimbabwe,1100,1450;Mali Empire,1235,1670;Kingdom of Benin,1180,1897;Ethiopian Empire,1270,1974;Kingdom of Kongo,1390,1914;Songhai Empire,1464,1591;Zulu Kingdom,1816,1897;Scramble for Africa,1881,1914;Decolonisation of Africa,1951,1994"],
["Europe","#3b6fb6","Minoan civilization,-2700,-1450;Mycenaean Greece,-1750,-1050;Ancient Greece,-800,-146;Celts,-800,100;Roman Republic,-509,-27;Roman Empire,-27,476;Byzantine Empire,330,1453;Francia,481,843;Viking Age,793,1066;Kievan Rus',882,1240;Holy Roman Empire,962,1806;Kingdom of England,927,1707;Kingdom of France,987,1792;Spanish Empire,1492,1976;British Empire,1583,1997;Russian Empire,1721,1917;Soviet Union,1922,1991;European Union,1993,2026"],
["South Asia","#b8434e","Indus Valley Civilisation,-3300,-1300;Vedic period,-1500,-500;Maurya Empire,-322,-185;Gupta Empire,320,550;Chola dynasty,848,1279;Delhi Sultanate,1206,1526;Vijayanagara Empire,1336,1646;Mughal Empire,1526,1857;British Raj,1858,1947;India,1947,2026;Pakistan,1947,2026;Bangladesh,1971,2026"],
["East and Southeast Asia","#b39322","Shang dynasty,-1600,-1046;Zhou dynasty,-1046,-256;Qin dynasty,-221,-206;Han dynasty,-202,220;Three Kingdoms of Korea,-57,668;Tang dynasty,618,907;Khmer Empire,802,1431;Goryeo,918,1392;Song dynasty,960,1279;Yuan dynasty,1271,1368;Majapahit,1293,1527;Joseon,1392,1897;Ming dynasty,1368,1644;Tokugawa shogunate,1603,1868;Qing dynasty,1644,1912;Empire of Japan,1868,1947;People's Republic of China,1949,2026"],
["Central Asia","#7a6a55","Scythians,-800,300;Xiongnu,-209,91;Huns,370,469;First Turkic Khaganate,552,603;Mongol Empire,1206,1368;Timurid Empire,1370,1507"],
["Americas","#1f8c8c","Caral-Supe civilization,-3000,-1800;Olmecs,-1600,-400;Maya civilization,-750,1697;Teotihuacan,-100,550;Ancestral Puebloans,100,1300;Mississippian culture,800,1600;Aztec Empire,1428,1521;Inca Empire,1438,1533;Iroquois,1450,2026;Colonial Brazil,1500,1815;Thirteen Colonies,1607,1776;United States,1776,2026;Haiti,1804,2026;Mexico,1821,2026;Brazil,1822,2026;Canada,1867,2026"],
["Oceania","#c2578f","Aboriginal Australians,-3500,2026;Lapita culture,-1600,-500;Tuʻi Tonga Empire,950,1865;Māori people,1300,2026;Kingdom of Hawaiʻi,1795,1893;Australia,1901,2026;New Zealand,1907,2026"]
];
(()=>{
const css=document.createElement("style");
css.textContent=`#map{display:none}.map #map{display:block}.map #list,.map .nav,.map #now{display:none}
#scroll{overflow:auto;max-height:68vh}.lane{position:relative;border-top:1px solid #8886}.lane h3{position:sticky;left:0;display:inline-block;margin:0;font-size:.85rem;padding:2px 6px;background:var(--bg)}
.lane button,.tick{position:absolute;white-space:nowrap}.lane button{height:24px;border:0;border-radius:4px;padding:0;font-size:12px;text-align:left;color:#fff}
.lane button span{background:inherit;padding:2px 5px;border-radius:4px}.tick{font-size:11px;color:var(--muted)}
#info{position:fixed;left:0;right:0;bottom:0;max-height:55vh;overflow:auto;background:var(--card);padding:14px 16px;box-shadow:0 -4px 20px #0006;display:none}#info img{height:150px}`;
document.head.append(css);
const map=document.createElement("div");map.id="map";
map.innerHTML=`<button id="out">− Zoom</button> <button id="in">+ Zoom</button><div id="scroll"></div><div id="info"></div>`;
$("list").before(map);
const rows=LANES.flatMap(([lane,color,list])=>list.split(";").map(r=>{const[n,a,b]=r.split(",");return{lane,color,title:n,year:+a,end:+b}}));
const span=r=>`${fmt(r.year)} to ${r.end>=2026?"today":fmt(r.end)}`;
const START=-4500;let scale=.8;
function render(){
  const x=y=>(Math.max(y,START)-START)*scale,W=x(2026)+200,box=$("scroll");
  let ticks="";for(let y=-4000;y<=2000;y+=500)ticks+=`<span class="tick" style="left:${x(y)}px">| ${y===0?"1 CE":fmt(y)}</span>`;
  box.innerHTML=`<div style="width:${W}px"><div style="position:sticky;top:0;height:18px;background:var(--bg);z-index:1">${ticks}</div></div>`;
  LANES.forEach(([lane])=>{
    const ends=[],d=document.createElement("div");d.className="lane";d.innerHTML=`<h3>${lane}</h3>`;
    rows.filter(r=>r.lane===lane).sort((a,b)=>a.year-b.year).forEach(r=>{
      const left=x(r.year),w=Math.max(x(r.end)-left,6);
      let i=ends.findIndex(e=>e<=left);if(i<0)i=ends.length;
      ends[i]=left+Math.max(w,r.title.length*7+14);
      const b=document.createElement("button");
      b.style.cssText=`left:${left}px;width:${w}px;top:${24+i*28}px;background:${r.color}`;
      b.innerHTML=`<span style="background:${r.color}">${esc(r.title)}</span>`;
      b.onclick=()=>show(r);d.append(b);
    });
    d.style.height=30+ends.length*28+"px";box.firstChild.append(d);
  });
  find();
}
// fades rows that don’t match and scrolls to the first match
function find(){
  const q=plain($("q").value.trim());let first;
  $("scroll").querySelectorAll("button").forEach(b=>{
    const hit=!q||plain(b.textContent).includes(q);
    b.style.opacity=hit?1:.15;
    if(q&&hit&&!first)first=b;
  });
  first?.scrollIntoView({block:"nearest",inline:"center"});
}
$("q").addEventListener("input",()=>{if(document.body.classList.contains("map"))find()});
async function show(r){
  const p=$("info"),same=rows.filter(o=>o!==r&&o.year<r.end&&o.end>r.year);
  p.style.display="block";p.scrollTop=0;
  p.innerHTML=`<button id="close">Close</button><h2>${esc(r.title)}</h2><p class="y">${span(r)}</p><img alt=""><p id="more">Loading…</p>
  <a href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(r.title)}" target="_blank">Read more</a><h3>Existing at the same time</h3>`+
  LANES.map(([l])=>{const s=same.filter(o=>o.lane===l);return s.length?`<p><b>${l}:</b> ${s.map(o=>esc(o.title)).join(", ")}</p>`:""}).join("");
  $("close").onclick=()=>p.style.display="none";
  const img=p.querySelector("img"),more=$("more");
  try{const{src,text}=await photo(r);more.textContent=text||"";src?img.src=src:img.remove()}catch{more.textContent="Couldn’t load details.";img.remove()}
}
const chip=document.createElement("button");chip.textContent="🗺 Map";$("chips").prepend(chip);
chip.onclick=()=>{document.body.classList.add("map");[...$("chips").children].forEach(c=>c.className=c===chip?"on":"");render();scrollTo(0,0)};
$("chips").addEventListener("click",e=>{if(e.target!==chip&&e.target.tagName==="BUTTON")document.body.classList.remove("map")});
$("in").onclick=()=>{scale=Math.min(scale*1.6,8);render()};
$("out").onclick=()=>{scale=Math.max(scale/1.6,.2);render()};
})();
