// Map tab. Each row: name,start,end (negative = BCE; 2026 = still going). Dates are approximate.
const LANES=[
["Religions","#8e5bb5","Hinduism,-1500,2026;Judaism,-1200,2026;Zoroastrianism,-1000,2026;Jainism,-600,2026;Buddhism,-500,2026;Confucianism,-500,2026;Taoism,-400,2026;Shinto,300,2026;Christianity,30,2026;Islam,610,2026;Sikhism,1500,2026;Protestantism,1517,2026;Baháʼí Faith,1863,2026;Ancient Egyptian religion,-3100,400;Mesopotamian religion,-3500,100;Ancient Greek religion,-800,400;Roman religion,-753,400;Norse mythology,200,1100;Maya religion,-750,1697;Aztec religion,1300,1521;Yoruba religion,500,2026;Manichaeism,240,1400;Catholic Church,30,2026;Eastern Orthodox Church,1054,2026;Shia Islam,632,2026;Sunni Islam,632,2026;Druze,1017,2026;Latter Day Saint movement,1830,2026;Rastafari,1930,2026"],
["Middle East","#c2702f","Sumer,-4500,-1900;Akkadian Empire,-2334,-2154;Babylonia,-1894,-539;Hittites,-1600,-1180;Phoenicia,-1200,-539;Kingdom of Israel (united monarchy),-1050,-930;Neo-Assyrian Empire,-911,-609;Achaemenid Empire,-550,-330;Parthian Empire,-247,224;Sasanian Empire,224,651;Umayyad Caliphate,661,750;Abbasid Caliphate,750,1258;Ottoman Empire,1299,1922;Safavid Iran,1501,1736;Iran,1925,2026;Saudi Arabia,1932,2026;Israel,1948,2026;Arabs,-850,2026;Kurds,600,2026;Armenia,-560,2026;Lebanon,1943,2026;Iraq,1932,2026"],
["Africa","#3f8f4e","Ancient Egypt,-3100,-30;Kingdom of Kush,-1070,350;Carthage,-814,-146;Nok culture,-1000,300;Kingdom of Aksum,100,940;Ghana Empire,700,1240;Great Zimbabwe,1100,1450;Mali Empire,1235,1670;Kingdom of Benin,1180,1897;Ethiopian Empire,1270,1974;Kingdom of Kongo,1390,1914;Songhai Empire,1464,1591;Zulu Kingdom,1816,1897;Scramble for Africa,1881,1914;Decolonisation of Africa,1951,1994;Berbers,-2000,2026;Bantu expansion,-1500,500;Swahili coast,800,1500;Nigeria,1960,2026;South Africa,1910,2026;Kenya,1963,2026;Morocco,789,2026"],
["Europe","#3b6fb6","Minoan civilization,-2700,-1450;Mycenaean Greece,-1750,-1050;Ancient Greece,-800,-146;Celts,-800,100;Roman Republic,-509,-27;Roman Empire,-27,476;Byzantine Empire,330,1453;Francia,481,843;Viking Age,793,1066;Kievan Rus',882,1240;Holy Roman Empire,962,1806;Kingdom of England,927,1707;Kingdom of France,987,1792;Spanish Empire,1492,1976;British Empire,1583,1997;Russian Empire,1721,1917;Soviet Union,1922,1991;European Union,1993,2026;Slavs,500,2026;Poland,966,2026;Portugal,1143,2026;Italy,1861,2026;Germany,1871,2026;Ireland,1922,2026"],
["South Asia","#b8434e","Indus Valley Civilisation,-3300,-1300;Vedic period,-1500,-500;Maurya Empire,-322,-185;Gupta Empire,320,550;Chola dynasty,848,1279;Delhi Sultanate,1206,1526;Vijayanagara Empire,1336,1646;Mughal Empire,1526,1857;British Raj,1858,1947;India,1947,2026;Pakistan,1947,2026;Bangladesh,1971,2026"],
["East and Southeast Asia","#b39322","Shang dynasty,-1600,-1046;Zhou dynasty,-1046,-256;Qin dynasty,-221,-206;Han dynasty,-202,220;Three Kingdoms of Korea,-57,668;Tang dynasty,618,907;Khmer Empire,802,1431;Goryeo,918,1392;Song dynasty,960,1279;Yuan dynasty,1271,1368;Majapahit,1293,1527;Joseon,1392,1897;Ming dynasty,1368,1644;Tokugawa shogunate,1603,1868;Qing dynasty,1644,1912;Empire of Japan,1868,1947;People's Republic of China,1949,2026"],
["Central Asia","#7a6a55","Scythians,-800,300;Xiongnu,-209,91;Huns,370,469;First Turkic Khaganate,552,603;Mongol Empire,1206,1368;Timurid Empire,1370,1507"],
["Americas","#1f8c8c","Caral-Supe civilization,-3000,-1800;Olmecs,-1600,-400;Maya civilization,-750,1697;Teotihuacan,-100,550;Ancestral Puebloans,100,1300;Mississippian culture,800,1600;Aztec Empire,1428,1521;Inca Empire,1438,1533;Iroquois,1450,2026;Colonial Brazil,1500,1815;Thirteen Colonies,1607,1776;United States,1776,2026;Haiti,1804,2026;Mexico,1821,2026;Brazil,1822,2026;Canada,1867,2026"],
["Oceania","#c2578f","Aboriginal Australians,-4500,2026;Lapita culture,-1600,-500;Tuʻi Tonga Empire,950,1865;Māori people,1300,2026;Kingdom of Hawaiʻi,1795,1893;Australia,1901,2026;New Zealand,1907,2026"],
["Crossroads: who met whom","#444a55","Hyksos rule in Egypt,-1650,-1550;Babylonian captivity,-586,-538;Greco-Persian Wars,-499,-449;Alexander reaches India,-327,-325;Silk Road,-130,1453;Jesus under Roman rule,-4,33;Spread of Buddhism to China,50,600;Islamic conquests,632,750;Al-Andalus,711,1492;Viking contact with North America,1000,1010;Crusades,1096,1291;Pax Mongolica,1260,1350;Mansa Musa's pilgrimage,1324,1325;Columbian exchange,1492,1800;Atlantic slave trade,1501,1867;Jesuit mission to Japan,1549,1639;Opium Wars,1839,1860"]
];
const MET={"Hyksos rule in Egypt":"People from western Asia ruled northern Egypt.","Babylonian captivity":"Judeans exiled to Babylon lived under Babylonian, then Persian, rule.","Greco-Persian Wars":"Greek city-states against the Persian Empire.","Alexander reaches India":"Greeks and Macedonians met the kingdoms of northwest India.","Silk Road":"Trade carried goods and faiths between China, Central Asia, Persia and the Mediterranean.","Jesus under Roman rule":"A Jewish teacher in Roman-ruled Judea, the starting point of Christianity.","Spread of Buddhism to China":"Monks and traders brought an Indian faith into Han China and after.","Islamic conquests":"Arab armies met the Byzantine and Sasanian empires.","Al-Andalus":"Muslims, Christians and Jews in Iberia, in times of both exchange and conflict.","Viking contact with North America":"Norse voyagers met Indigenous peoples.","Crusades":"Western Christians, Byzantines, Muslims and Jews, often violently.","Pax Mongolica":"Mongol rule eased travel across Asia, including Marco Polo's journey.","Mansa Musa's pilgrimage":"Mali's ruler crossed Cairo on the way to Mecca, spending much gold.","Columbian exchange":"Crops, animals, diseases and people moved between the Americas and the rest of the world.","Atlantic slave trade":"Millions of Africans were forcibly taken to the Americas.","Jesuit mission to Japan":"Catholic missionaries and Portuguese traders met Japan.","Opium Wars":"Britain, later with France, fought Qing China."};
(()=>{
const css=document.createElement("style");
css.textContent=`.nav[hidden]{display:none!important}#map{display:none}.map #map{display:block}.map #list,.map .nav,.map #now{display:none}
#scroll{overflow:auto;max-height:68vh}.lane{position:relative;border-top:1px solid #8886}.lane h3{position:sticky;left:0;display:inline-block;margin:0;font-size:.85rem;padding:2px 6px;background:var(--bg)}
.lane button,.tick{position:absolute;white-space:nowrap}.lane button{height:30px;border:0;border-radius:4px;padding:0;font-size:12px;text-align:left;color:#fff}
.lane button span{background:inherit;padding:2px 6px;border-radius:4px;display:inline-flex;align-items:center;gap:5px;height:30px}.lane button img{width:26px;height:26px;border-radius:50%;object-fit:cover;margin-left:-3px}#line{position:absolute;top:0;bottom:0;width:2px;background:var(--accent);pointer-events:none}#yr{padding:0;accent-color:var(--accent)}#then{font-size:.9rem}.tick{font-size:11px;color:var(--muted)}
#info{position:fixed;left:0;right:0;bottom:0;max-height:55vh;overflow:auto;background:var(--card);padding:14px 16px;box-shadow:0 -4px 20px #0006;display:none}#info img{height:150px}`;
document.head.append(css);
const map=document.createElement("div");map.id="map";
map.innerHTML=`<button id="out">− Zoom</button> <button id="in">+ Zoom</button><p class="y" id="yl">Pick a year to see who was around</p><input id="yr" type="range" min="-4500" max="2026" step="1" value="30" aria-label="Year"><div id="scroll"></div><div id="then"></div><div id="info"></div>`;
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
      ends[i]=left+Math.max(w,r.title.length*7+50);
      const b=document.createElement("button");
      b.style.cssText=`left:${left}px;width:${w}px;top:${24+i*34}px;background:${r.color}`;
      b.innerHTML=`<span style="background:${r.color}">${esc(r.title)}</span>`;
      if(pics[r.title])b.firstChild.insertAdjacentHTML("afterbegin",`<img alt="" src="${esc(pics[r.title])}">`);
      b.onclick=()=>show(r);d.append(b);
    });
    d.style.height=30+ends.length*34+"px";box.firstChild.append(d);
  });
  box.firstChild.style.position="relative";
  box.firstChild.insertAdjacentHTML("beforeend",`<div id="line" style="left:${x(+$("yr").value)}px"></div>`);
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
const pics={};
// small photos for the bars, 40 articles per request
async function loadPics(){
  for(let i=0;i<rows.length;i+=40){
    const names=rows.slice(i,i+40).map(r=>r.title);
    try{
      const d=(await(await fetch("https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=80&pilimit=50&redirects=1&titles="+encodeURIComponent(names.join("|")))).json()).query;
      const step=(list,t)=>list?.find(n=>n.from===t)?.to||t;
      names.forEach(n=>{const t=step(d.redirects,step(d.normalized,n));const p=Object.values(d.pages).find(p=>p.title===t);if(p?.thumbnail)pics[n]=p.thumbnail.source});
      render();
    }catch{}
  }
}
// everything going on in one year, plus nearby events from the cards
function year(){
  const y=+$("yr").value||1,line=$("line");
  $("yl").textContent="In "+fmt(y);
  const left=(y-START)*scale;line.style.left=left+"px";$("scroll").scrollLeft=left-150;
  const near=all.filter(e=>Math.abs(e.year-y)<=25).slice(0,40);
  $("then").innerHTML=LANES.map(([l])=>{const s=rows.filter(o=>o.lane===l&&o.year<=y&&o.end>=y);return s.length?`<p><b>${l}:</b> ${s.map(o=>esc(o.title)).join(", ")}</p>`:""}).join("")+
    (near.length?`<p><b>People and events within 25 years:</b> ${near.map(e=>`${esc(e.title)} (${fmt(e.year)})`).join(", ")}</p>`:"");
}
$("yr").oninput=year;
async function show(r){
  const p=$("info"),same=rows.filter(o=>o!==r&&o.year<r.end&&o.end>r.year);
  p.style.display="block";p.scrollTop=0;
  p.innerHTML=`<button id="close">Close</button><h2>${esc(r.title)}</h2><p class="y">${span(r)}</p><img alt=""><p>${esc(MET[r.title]||"")}</p><p id="more">Loading…</p>
  <a href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(r.title)}" target="_blank">Read more</a><h3>Existing at the same time</h3>`+
  LANES.map(([l])=>{const s=same.filter(o=>o.lane===l);return s.length?`<p><b>${l}:</b> ${s.map(o=>esc(o.title)).join(", ")}</p>`:""}).join("");
  $("close").onclick=()=>p.style.display="none";
  const img=p.querySelector("img"),more=$("more");
  try{const{src,text}=await photo(r);more.textContent=text||"";src?img.src=src:img.remove()}catch{more.textContent="Couldn’t load details.";img.remove()}
}
const chip=document.createElement("button");chip.textContent="🗺 Map";$("chips").prepend(chip);
chip.onclick=()=>{document.body.classList.add("map");[...$("chips").children].forEach(c=>c.className=c===chip?"on":"");render();year();scrollTo(0,0);if(!Object.keys(pics).length)loadPics()};
$("chips").addEventListener("click",e=>{if(e.target!==chip&&e.target.tagName==="BUTTON")document.body.classList.remove("map")});
$("in").onclick=()=>{scale=Math.min(scale*1.6,8);render()};
$("out").onclick=()=>{scale=Math.max(scale/1.6,.2);render()};
})();

// Topic tabs: each shows the cards whose name, text or tradition matches
(()=>{
const TOPICS={
"Christianity":"christ|jesus|apostle|church|gospel|protestant|catholic",
"Judaism":"jew|judai|israel|hebrew|temple|david|solomon|moses",
"Islam":"islam|muslim|muhammad|caliph|ottoman|mughal",
"Hinduism":"hindu|vedic|veda","Buddhism":"buddh",
"Angels":"angel|seraph|cherub|lucifer|gabriel|michael|raphael|enoch",
"Apostles":"apostle",
"Discoveries":"found 1\\d\\d\\d|now:|scroll|codex|stele|papyrus",
"Vikings":"viking|norse|cnut|rollo|leif|lindisfarne|harald|heathen",
"Egypt":"egypt|pharaoh","Rome":"roman|rome|caesar|augustus",
"Africa":"africa|egypt|kush|aksum|mali|songhai|zulu|ethiopia|benin|carthage",
"Asia":"china|chinese|india|japan|korea|khmer|mongol|persia",
"Americas":"maya|aztec|inca|olmec|america|united states|mexico"};
let topic=null;const base=draw;
draw=function(){
  if(!topic)return base();
  const keep=all,re=new RegExp("\\b(?:"+topic+")","i");
  all=all.filter(e=>re.test(`${e.title} ${e.summary} ${e.tradition||""}`));
  base();all=keep;
};
$("q").addEventListener("input",()=>{if(topic&&!document.body.classList.contains("map"))draw()});
$("chips").addEventListener("click",e=>{if(e.target.tagName==="BUTTON")topic=null},true);
for(const[name,words]of Object.entries(TOPICS)){
  const b=document.createElement("button");b.textContent=name;
  b.onclick=()=>{topic=words;type="All";document.body.classList.remove("map");
    [...$("chips").children].forEach(c=>c.className=c===b?"on":"");draw();scrollTo(0,0)};
  $("chips").append(b);
}
})();

// Extra cards: year,Wikipedia title. Text and photos load from Wikipedia.
const EXTRA={
War:"-1457,Battle of Megiddo (15th century BC);-1274,Battle of Kadesh;-1184,Trojan War;-701,Assyrian siege of Jerusalem;-499,Greco-Persian Wars;-480,Battle of Salamis;-479,Battle of Plataea;-431,Peloponnesian War;-371,Battle of Leuctra;-333,Battle of Issus;-264,First Punic War;-218,Second Punic War;-202,Battle of Zama;-149,Third Punic War;-73,Third Servile War;-58,Gallic Wars;-49,Caesar's civil war;9,Battle of the Teutoburg Forest;208,Battle of Red Cliffs;378,Battle of Adrianople;410,Sack of Rome (410);451,Battle of the Catalaunian Plains;636,Battle of the Yarmuk;751,Battle of Talas;878,Battle of Edington;1071,Battle of Manzikert;1187,Battle of Hattin;1258,Siege of Baghdad (1258);1274,Mongol invasions of Japan;1314,Battle of Bannockburn;1337,Hundred Years' War;1415,Battle of Agincourt;1455,Wars of the Roses;1492,Granada War;1519,Spanish conquest of the Aztec Empire;1532,Spanish conquest of the Inca Empire;1571,Battle of Lepanto;1588,Spanish Armada;1592,Japanese invasions of Korea (1592–1598);1618,Thirty Years' War;1642,English Civil War;1683,Battle of Vienna;1701,War of the Spanish Succession;1756,Seven Years' War;1775,American Revolutionary War;1791,Haitian Revolution;1803,Napoleonic Wars;1805,Battle of Trafalgar;1810,Mexican War of Independence;1812,War of 1812;1846,Mexican–American War;1853,Crimean War;1857,Indian Rebellion of 1857;1861,American Civil War;1870,Franco-Prussian War;1879,Anglo-Zulu War;1896,Battle of Adwa;1898,Spanish–American War;1899,Second Boer War;1904,Russo-Japanese War;1910,Mexican Revolution;1917,Russian Revolution;1936,Spanish Civil War;1937,Second Sino-Japanese War;1947,Indo-Pakistani war of 1947–1948;1950,Korean War;1954,Algerian War;1955,Vietnam War;1967,Six-Day War;1973,Yom Kippur War;1979,Soviet–Afghan War;1980,Iran–Iraq War;1990,Gulf War;1991,Yugoslav Wars;1994,Rwandan genocide;2001,War in Afghanistan (2001–2021);2003,Iraq War;2011,Syrian civil war;2022,Russian invasion of Ukraine",
Empire:"1492,Spanish Empire;1415,Portuguese Empire;1583,British Empire;1534,French colonial empire;1602,Dutch Empire;1721,Russian Empire",
Civilization:"-2560,Stonehenge;-447,Parthenon;-220,Great Wall of China;-100,Petra;80,Colosseum;126,Pantheon, Rome;537,Hagia Sophia;691,Dome of the Rock;1150,Angkor Wat;1450,Machu Picchu;1506,St. Peter's Basilica;1653,Taj Mahal;1440,Printing press;1760,Industrial Revolution;1969,Apollo 11",
Ruler:"-1279,Ramesses II;-605,Nebuchadnezzar II;-559,Cyrus the Great;-268,Ashoka;-100,Julius Caesar;306,Constantine the Great;434,Attila;527,Justinian I;871,Alfred the Great;1187,Saladin;1206,Genghis Khan;1260,Kublai Khan;1429,Joan of Arc;1479,Isabella I of Castile;1509,Henry VIII;1520,Suleiman the Magnificent;1556,Akbar;1643,Louis XIV;1762,Catherine the Great;1804,Napoleon;1816,Shaka"};
const more=unique;
unique=function(){
  for(const[type,list]of Object.entries(EXTRA))for(const r of list.split(";")){
    const i=r.indexOf(","),title=r.slice(i+1);
    if(!all.some(e=>plain(e.title)===plain(title)))all.push({type,title,wiki:title,year:+r.slice(0,i),summary:""});
  }
  more();
};

// Intersections and country stories. Each item: year~Wikipedia title~what happened
(()=>{
const STORY={
"Ireland":["#2e8b57","-3200~Newgrange~Great passage tomb built|432~Saint Patrick~Traditional date of Patrick’s mission|563~Columba~Irish monk Columba founds Iona|795~History of Ireland (800–1169)~Viking raids begin|1014~Battle of Clontarf~Brian Boru’s forces win; he is killed|1169~Anglo-Norman invasion of Ireland~Anglo-Normans arrive|1541~Crown of Ireland Act 1542~Henry VIII is made King of Ireland|1649~Cromwellian conquest of Ireland~Cromwell’s brutal conquest|1690~Battle of the Boyne~William III defeats James II|1801~Acts of Union 1800~Union with Great Britain takes effect|1845~Great Famine (Ireland)~Famine brings mass death and emigration|1916~Easter Rising~Rebellion in Dublin|1922~Irish Free State~Free State founded|1949~Republic of Ireland~Republic declared|1968~The Troubles~Conflict in Northern Ireland|1998~Good Friday Agreement~Peace agreement"],
"India":["#d9822b","-2600~Indus Valley Civilisation~Planned cities flourish|-1500~Vedas~Early Vedic texts take shape|-500~The Buddha~The Buddha teaches (dates debated)|-322~Maurya Empire~Maurya Empire founded|-261~Kalinga War~Ashoka’s war, before he embraced Buddhism|320~Gupta Empire~Gupta age of science and art|1206~Delhi Sultanate~Sultanate founded|1498~Vasco da Gama~Portuguese arrive by sea|1526~First Battle of Panipat~Mughal rule begins|1632~Taj Mahal~Taj Mahal begun|1757~Battle of Plassey~East India Company gains Bengal|1857~Indian Rebellion of 1857~Uprising against Company rule|1919~Jallianwala Bagh massacre~British troops fire on a crowd|1930~Salt March~Gandhi’s protest march|1947~Partition of India~Independence and partition|1950~Constitution of India~India becomes a republic"],
"Native Americans":["#a0522d","-13000~Peopling of the Americas~People are living in the Americas (date debated)|1050~Cahokia~Great city near today’s St. Louis|1450~Iroquois~Haudenosaunee Confederacy (date debated)|1492~Voyages of Christopher Columbus~Columbus reaches the Caribbean|1521~Fall of Tenochtitlan~Aztec capital falls|1607~Powhatan~Powhatan people meet Jamestown settlers|1680~Pueblo Revolt~Pueblo peoples drive out Spain|1763~Pontiac's War~Resistance to British rule|1812~Tecumseh~Tecumseh’s confederacy fights the US|1838~Trail of Tears~Forced removal of the Cherokee and others|1876~Battle of the Little Bighorn~Lakota and Cheyenne victory|1890~Wounded Knee Massacre~US troops kill many Lakota|1924~Indian Citizenship Act~US citizenship granted|1973~Wounded Knee Occupation~Protest for Native rights"],
"Spanish Empire":["#b8860b","1469~Catholic Monarchs~Isabella and Ferdinand marry|1492~Granada War~Granada falls; Columbus sails|1494~Treaty of Tordesillas~Spain and Portugal divide claims|1519~Hernán Cortés~Cortés lands in Mexico|1532~Francisco Pizarro~Pizarro captures the Inca ruler|1565~St. Augustine, Florida~St. Augustine founded|1571~Manila~Spain founds colonial Manila|1588~Spanish Armada~Armada fails against England|1700~War of the Spanish Succession~Bourbons take the throne|1810~Spanish American wars of independence~Colonies fight for independence|1898~Spanish–American War~Cuba, Puerto Rico and the Philippines lost"],
"British Empire":["#c0392b","1497~John Cabot~Cabot reaches North America for England|1600~East India Company~East India Company chartered|1607~Jamestown, Virginia~First lasting English colony in America|1655~Invasion of Jamaica~England takes Jamaica|1707~Acts of Union 1707~Great Britain formed|1763~Treaty of Paris (1763)~Big gains after the Seven Years’ War|1776~American Revolution~Thirteen Colonies declare independence|1788~First Fleet~Colony begins in Australia|1833~Slavery Abolition Act 1833~Slavery abolished in much of the empire|1840~Treaty of Waitangi~Treaty with Māori chiefs|1842~British Hong Kong~Hong Kong ceded|1858~British Raj~Crown takes over India|1882~Anglo-Egyptian War~Britain occupies Egypt|1899~Second Boer War~War in South Africa|1997~Handover of Hong Kong~Hong Kong returned to China"]};
const ITEMS=Object.entries(STORY).flatMap(([n,[color,list]])=>list.split("|").map(r=>{const[y,wiki,text]=r.split("~");return{n,color,year:+y,wiki,text,title:wiki}}));
const css=document.createElement("style");
css.textContent=`.it{border-left:6px solid;background:var(--card);border-radius:8px;padding:8px 10px;margin:8px 0;overflow:hidden}.it img{float:right;width:72px;height:72px;object-fit:cover;margin:0 0 4px 8px}.it a{margin:4px 0 0;font-size:.85rem}#weave h2{margin:22px 0 4px}#weave summary{padding:6px 0;color:var(--accent)}`;
document.head.append(css);
const box=document.createElement("div");box.id="weave";box.hidden=true;$("list").before(box);
const lazy=new IntersectionObserver(es=>es.forEach(async e=>{
  if(!e.isIntersecting)return;lazy.unobserve(e.target);
  const img=e.target.querySelector("img");
  try{const{src}=await photo({title:e.target.dataset.w});if(src){img.src=src;return}}catch{}
  img.remove();
}),{rootMargin:"300px"});
const existed=(a,b)=>LANES.map(([l,,list])=>{const s=list.split(";").map(r=>r.split(",")).filter(r=>+r[1]<b&&+r[2]>=a).map(r=>r[0]);return s.length?`<p><b>${l}:</b> ${esc(s.join(", "))}</p>`:""}).join("");
// one block per period: 500 years before 1000 CE, one century after
function render(only){
  const groups=new Map();
  for(const i of ITEMS.filter(i=>!only||i.n===only).sort((a,b)=>a.year-b.year)){
    const size=i.year<1000?500:100,a=Math.floor(i.year/size)*size;
    if(!groups.has(a))groups.set(a,[a+size,[]]);
    groups.get(a)[1].push(i);
  }
  box.innerHTML="";
  for(const[a,[b,items]]of groups){
    const others=only?ITEMS.filter(i=>i.n!==only&&i.year>=a&&i.year<b):[];
    const cards=all.filter(e=>e.year>=a&&e.year<b);
    const s=document.createElement("section");
    s.innerHTML=`<h2>${fmt(a||1)} to ${fmt(b)}</h2>`+items.map(i=>`<div class="it" style="border-color:${i.color}" data-w="${esc(i.wiki)}"><img alt=""><b>${fmt(i.year)} · ${esc(i.n)}</b><br>${esc(i.text)}<br><a href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(i.wiki)}" target="_blank">Read more</a></div>`).join("")+
      (others.length?`<p><b>Meanwhile:</b> ${others.map(i=>`${esc(i.n)}: ${esc(i.text)} (${fmt(i.year)})`).join("; ")}</p>`:"")+
      `<details><summary>Who else existed then</summary>${existed(a,b)}</details>`+
      (cards.length?`<details><summary>Wars, people and events (${cards.length})</summary><p>${cards.map(e=>`${esc(e.title)} (${fmt(e.year)})`).join("; ")}</p></details>`:"");
    box.append(s);s.querySelectorAll(".it").forEach(d=>lazy.observe(d));
  }
}
const set=on=>{box.hidden=!on;$("list").hidden=on;document.querySelector(".nav").hidden=on;$("now").hidden=on;$("q").hidden=on};
$("chips").addEventListener("click",e=>{if(e.target.tagName==="BUTTON")set(false)},true);
const tabs=[["🔗 Intersections",null],...Object.keys(STORY).map(n=>[n,n])].map(([label,only])=>{
  const t=document.createElement("button");t.textContent=label;
  t.onclick=()=>{document.body.classList.remove("map");[...$("chips").children].forEach(c=>c.className=c===t?"on":"");set(true);render(only);scrollTo(0,0)};
  return t;
});
$("chips").prepend(...tabs);
})();
