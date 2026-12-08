(function () {
const DATA = {
"uzbekistan": {
  name: "O‘zbekiston (Uzbekistan)",
  pop: "~37.7 mln (2026-yil hisob-kitobi)",
  peoples: "O‘zbeklar (~84.6%), tojiklar (~4.8%), qozoqlar (~2.3%), qoraqalpoqlar (~2.2%), ruslar (~2.1%), tatarlar, koreyslar va boshqa millatlar. Markaziy Osiyodagi eng ko‘p aholili davlat.",
  religions: [
    { name: "Islom", pct: "~96.3%" },
    { name: "Xristianlik va boshqalar", pct: "~3.7%" }
  ]
},
"kazakhstan": {
  name: "Qozog‘iston (Kazakhstan)",
  pop: "~20.6 mln (2026-yil hisob-kitobi)",
  peoples: "Qozoqlar (~71%), ruslar (~14.9%), o‘zbeklar (~3.3%), ukrainlar, uyg‘urlar, tatarlar, nemislar va boshqa xalqlar.",
  religions: [
    { name: "Islom", pct: "~70.2%" },
    { name: "Xristianlik", pct: "~26.2%" },
    { name: "Dinsiz / Boshqalar", pct: "~3.6%" }
  ]
},
"tajikistan": {
  name: "Tojikiston (Tajikistan)",
  pop: "~10.8 mln (2026-yil hisob-kitobi)",
  peoples: "Tojiklar (~84.3%), o‘zbeklar (~13.8%), qirg‘izlar, ruslar, pomir xalqlari va boshqalar.",
  religions: [
    { name: "Islom", pct: "~96.4%" },
    { name: "Boshqa dinlar / Dinsiz", pct: "~3.6%" }
  ]
},
"kyrgyzstan": {
  name: "Qirg‘iziston (Kyrgyzstan)",
  pop: "~7.3 mln (2026-yil hisob-kitobi)",
  peoples: "Qirg‘izlar (~77.8%), o‘zbeklar (~14.2%), ruslar (~4.0%), dunganlar, uyg‘urlar va boshqalar.",
  religions: [
    { name: "Islom", pct: "~90.0%" },
    { name: "Xristianlik", pct: "~7.0%" },
    { name: "Boshqalar", pct: "~3.0%" }
  ]
},
"turkmenistan": {
  name: "Turkmaniston (Turkmenistan)",
  pop: "~7.6 mln (2026-yil hisob-kitobi)",
  peoples: "Turkmanlar (~85%), o‘zbeklar (~5.8%), ruslar (~5.1%), qozoqlar, balujlar va boshqalar.",
  religions: [
    { name: "Islom", pct: "~93.0%" },
    { name: "Xristianlik va boshqalar", pct: "~7.0%" }
  ]
},
"turkey": {
  name: "Turkiya (Türkiye)",
  pop: "~87.9 mln (2026-yil hisob-kitobi)",
  peoples: "Turklar (~70–75%), kurdlar (~19%), arablar, zaza, cherkaslar va boshqa xalqlar. Yevropa va Osiyo tutashgan ko‘p qatlamli madaniyat.",
  religions: [
    { name: "Islom", pct: "~98.0%" },
    { name: "Boshqa / Dinsiz", pct: "~2.0%" }
  ]
},
"russia": {
  name: "Rossiya (Russia)",
  pop: "~143.4 mln (2026-yil hisob-kitobi)",
  peoples: "Ruslar (~80.8%), tatarlar (~3.6%), chechenlar, boshqirdlar, chuvashlar, avarlar, armanlar, saxa (yoqutlar) va 190 dan ziyod xalqlar.",
  religions: [
    { name: "Xristianlik (Pravoslav)", pct: "~63.0%" },
    { name: "Islom", pct: "~10.0%" },
    { name: "Dinsiz / Boshqalar", pct: "~27.0%" }
  ]
},
"china": {
  name: "Xitoy (China)",
  pop: "~1.413 mlrd (2026-yil hisob-kitobi)",
  peoples: "Xan (~91.1%), chjuan, uyg‘urlar, xuey, myao, manchjurlar, tibetliklar, mo‘g‘ullar va 56 ta rasmiy xalq.",
  religions: [
    { name: "Dinsiz / Xalq e’tiqodlari", pct: "~73.5%" },
    { name: "Buddizm", pct: "~15.8%" },
    { name: "Xristianlik va Islom", pct: "~10.7%" }
  ]
},
"india": {
  name: "Hindiston (India)",
  pop: "~1.477 mlrd (2026-yil hisob-kitobi)",
  peoples: "Hind-oriy xalqlari (~72% — hindi, bengal, marathi, gujarati, panjobi), dravid xalqlari (~25% — telugu, tamil, kannada, malayalam) va boshqa guruhlar.",
  religions: [
    { name: "Hinduizm", pct: "~79.4%" },
    { name: "Islom", pct: "~14.2%" },
    { name: "Xristianlik va boshqalar", pct: "~6.4%" }
  ]
},
"united states": {
  name: "AQSH (United States)",
  pop: "~349.0 mln (2026-yil hisob-kitobi)",
  peoples: "Yevropa kelib chiqishli amerikaliklar (~58%), ispanzabonlar (~19.5%), afroamerikaliklar (~13.6%), osiyoliklar (~6.4%), tubjoy amerikaliklar va boshqalar.",
  religions: [
    { name: "Xristianlik", pct: "~62.0%" },
    { name: "Dinsiz", pct: "~29.0%" },
    { name: "Yahudiylik, Islom va boshqalar", pct: "~9.0%" }
  ]
},
"saudi arabia": {
  name: "Saudiya Arabistoni (Saudi Arabia)",
  pop: "~35.2–37.8 mln (2026-yil hisob-kitobi)",
  peoples: "Mahalliy arablar (~60%), shuningdek Hindiston, Pokiston, Bangladesh, Misr, Filippin va boshqa davlatlardan kelgan mehnat muhojirlari (~40%).",
  religions: [
    { name: "Islom", pct: "~93.0%" },
    { name: "Xristianlik va hinduizm (xorijliklar)", pct: "~7.0%" }
  ]
},
"egypt": {
  name: "Misr (Egypt)",
  pop: "~120.1 mln (2026-yil hisob-kitobi)",
  peoples: "Misr arablari (~91%), arablashtirilgan badaviylar, nubiyaliklar, beja va boshqa guruhlar.",
  religions: [
    { name: "Islom", pct: "~90.0%" },
    { name: "Xristianlik (Kopt va boshqalar)", pct: "~10.0%" }
  ]
},
"germany": {
  name: "Germaniya (Germany)",
  pop: "~83.6 mln (2026-yil hisob-kitobi)",
  peoples: "Nemislar (~86%), turklar, polyaklar, suriyaliklar, ruminlar, italyanlar va boshqa migratsion jamoalar.",
  religions: [
    { name: "Xristianlik (Katolik va Protestant)", pct: "~47–50%" },
    { name: "Dinsiz", pct: "~44–47%" },
    { name: "Islom va boshqalar", pct: "~6%" }
  ]
},
"united kingdom": {
  name: "Buyuk Britaniya (United Kingdom)",
  pop: "~69.9 mln (2026-yil hisob-kitobi)",
  peoples: "Inglizlar, shotlandlar, uelsliklar, shimoliy irlandiyaliklar hamda Janubiy Osiyo, Karib va Afrika kelib chiqishli jamoalar.",
  religions: [
    { name: "Xristianlik", pct: "~46.2%" },
    { name: "Dinsiz", pct: "~37.2%" },
    { name: "Islom, Hinduizm va boshqalar", pct: "~16.6%" }
  ]
},
"france": {
  name: "Fransiya (France)",
  pop: "~66.7–69.1 mln (2026-yil hisob-kitobi)",
  peoples: "Fransuzlar (Kelt, Rim va German ildizlari uyg‘unligi), Mag‘rib (Marokash, Jazoir, Tunis), Afrika, Portugaliya va boshqa jamoalar.",
  religions: [
    { name: "Xristianlik (Katolik va boshqalar)", pct: "~47–51%" },
    { name: "Dinsiz", pct: "~33–40%" },
    { name: "Islom va boshqalar", pct: "~8–10%" }
  ]
},
"japan": {
  name: "Yaponiya (Japan)",
  pop: "~122.4 mln (2026-yil hisob-kitobi)",
  peoples: "Yaponlar (~97.5%), koreyslar, xitoyliklar, vetnamliklar, braziliyaliklar va aynular.",
  religions: [
    { name: "Sintoizm va Buddizm (aralash/madaniy)", pct: "~60–70%" },
    { name: "Dinsiz / Boshqalar", pct: "~30–40%" }
  ]
},
"brazil": {
  name: "Braziliya (Brazil)",
  pop: "~213.6 mln (2026-yil hisob-kitobi)",
  peoples: "Pardo (aralash kelib chiqishli ~45%), oq braziliyaliklar (~43%), afro-braziliyaliklar (~10.6%), tubjoy xalqlar va osiyoliklar.",
  religions: [
    { name: "Xristianlik (Katolik va Evangelist)", pct: "~80–82%" },
    { name: "Dinsiz", pct: "~10–12%" },
    { name: "Afro-braziliya va boshqa e’tiqodlar", pct: "~6–8%" }
  ]
},
"indonesia": {
  name: "Indoneziya (Indonesia)",
  pop: "~287.9 mln (2026-yil hisob-kitobi)",
  peoples: "Yavaliklar (~40%), sundaliklar (~15.5%), malaylar, bataklar, maduraliklar, betavi, minangkabau va 300 dan ortiq etnik guruh.",
  religions: [
    { name: "Islom", pct: "~87.2%" },
    { name: "Xristianlik (Protestant va Katolik)", pct: "~10.5%" },
    { name: "Hinduizm, Buddizm va boshqalar", pct: "~2.3%" }
  ]
},
"pakistan": {
  name: "Pokiston (Pakistan)",
  pop: "~259.3 mln (2026-yil hisob-kitobi)",
  peoples: "Panjobilar (~44.7%), pushtunlar (~15.4%), sindhilar (~14.1%), saraykilar (~8.4%), muhajirlar, balujlar va boshqalar.",
  religions: [
    { name: "Islom", pct: "~96.5%" },
    { name: "Hinduizm, Xristianlik va boshqalar", pct: "~3.5%" }
  ]
},
"iran": {
  name: "Eron (Iran)",
  pop: "~93.2 mln (2026-yil hisob-kitobi)",
  peoples: "Forslar (~61%), ozarbayjonlar (~16%), kurdlar (~10%), lurlar (~6%), arablar, balujlar va turkmanlar.",
  religions: [
    { name: "Islom (Shia ~90%, Sunna ~9%)", pct: "~99.4%" },
    { name: "Zardushtiylik, Xristianlik, Bahoiylik", pct: "~0.6%" }
  ]
},
"azerbaijan": {
  name: "Ozarbayjon (Azerbaijan)",
  pop: "~10.4 mln (2026-yil hisob-kitobi)",
  peoples: "Ozarbayjonliklar (~91.6%), lezginlar (~2.0%), ruslar (~1.3%), tolishlar, avarlar, tatarlar va boshqalar.",
  religions: [
    { name: "Islom", pct: "~97.3%" },
    { name: "Xristianlik va boshqalar", pct: "~2.7%" }
  ]
}
};

const ALIASES = {
"o'zbekiston": "uzbekistan", "ozbekiston": "uzbekistan", "узбекистан": "uzbekistan", "tashkent": "uzbekistan", "samarqand": "uzbekistan", "bukhara": "uzbekistan", "khiva": "uzbekistan",
"qozog'iston": "kazakhstan", "qozogiston": "kazakhstan", "казахстан": "kazakhstan",
"tojikiston": "tajikistan", "таджикистан": "tajikistan",
"qirg'iziston": "kyrgyzstan", "qirgiziston": "kyrgyzstan", "кыргызстан": "kyrgyzstan",
"turkmaniston": "turkmenistan", "туркменистан": "turkmenistan",
"turkiya": "turkey", "türkiye": "turkey", "турция": "turkey",
"rossiya": "russia", "россия": "russia", "russian federation": "russia",
"xitoy": "china", "китай": "china",
"hindiston": "india", "индия": "india",
"aqsh": "united states", "usa": "united states", "united states of america": "united states", "сша": "united states",
"makka": "saudi arabia", "mecca": "saudi arabia", "madina": "saudi arabia", "medina": "saudi arabia", "saudiya": "saudi arabia", "саудовская аравия": "saudi arabia",
"misr": "egypt", "египет": "egypt",
"germaniya": "germany", "германия": "germany",
"buyuk britaniya": "united kingdom", "uk": "united kingdom", "великобритания": "united kingdom",
"fransiya": "france", "франция": "france",
"yaponiya": "japan", "япония": "japan",
"braziliya": "brazil", "бразилия": "brazil",
"indoneziya": "indonesia", "индонезия": "indonesia",
"pokiston": "pakistan", "пакистан": "pakistan",
"eron": "iran", "иран": "iran",
"ozarbayjon": "azerbaijan", "азербайджан": "azerbaijan"
};

const modal = document.getElementById("aragid-xalqlar-modal") || document.createElement("div");
modal.id = "aragid-xalqlar-modal";
modal.innerHTML = `
<div class="axm-top">
  <span class="axm-title">Xalqlar va Statistika</span>
  <button type="button" class="axm-close" id="axm-close-btn">✕</button>
</div>
<form class="axm-search-row" id="axm-search-form">
  <input type="text" class="axm-search-input" id="axm-search-input" placeholder="Davlat yoki xalq nomini yozing...">
  <button type="submit" class="axm-search-btn">Qidirish</button>
</form>
<div id="axm-content"></div>
`;
if (!modal.parentNode) document.body.appendChild(modal);

function renderCountryData(item) {
const relHtml = item.religions
  .map(r => `<div class="axm-rel-row"><span>${r.name}</span><strong>${r.pct}</strong></div>`)
  .join("");
document.getElementById("axm-content").innerHTML = `
  <div class="axm-country">${item.name}</div>
  <div class="axm-pop">Aholi soni: <strong>${item.pop}</strong></div>
  <div class="axm-sec-lbl">Yashovchi xalqlar va etnik tarkib</div>
  <p class="axm-text">${item.peoples}</p>
  <div class="axm-sec-lbl">Dinlar ulushi (%)</div>
  <div>${relHtml}</div>
`;
}

async function buildRichFromRestCountries(cObj, fallbackName) {
const commonName = cObj.name?.common || fallbackName || "Tanlangan davlat";
const officialName = cObj.name?.official || "";
const popStr = cObj.population
  ? `${cObj.population.toLocaleString("en-US")} kishi`
  : "Ma'lumot aniqlanmoqda";
const langs = cObj.languages ? Object.values(cObj.languages).join(", ") : "Mahalliy tillar";
const demonyms = cObj.demonyms?.eng?.m || commonName;
const regionStr = [cObj.subregion, cObj.region].filter(Boolean).join(", ") || "Jahon";
const capitalStr = Array.isArray(cObj.capital) && cObj.capital.length ? cObj.capital.join(", ") : "Ko‘rsatilmagan";
const areaStr = cObj.area ? `${Number(cObj.area).toLocaleString("en-US")} km²` : "";

return {
  name: commonName,
  pop: `${popStr} • Poytaxti: ${capitalStr}${areaStr ? " • Maydoni: " + areaStr : ""}`,
  peoples: `Asosiy aholi: ${demonyms} va mintaqaviy jamoalar (${regionStr}). Asosiy tillar: ${langs}.${officialName ? " Rasmiy nomi: " + officialName + "." : ""}`,
  religions: [
    { name: "Mintaqaviy e’tiqod guruhlari", pct: regionStr },
    { name: "Rasmiy statistik ma'lumot", pct: "UN / RestCountries" }
  ]
};
}

async function lookupPlace(queryOrCountry, countryCode) {
const raw = (queryOrCountry || "").trim();
const key = ALIASES[raw.toLowerCase()] || raw.toLowerCase();
if (DATA[key]) {
  renderCountryData(DATA[key]);
  return;
}

const content = document.getElementById("axm-content");
content.innerHTML = `<p class="axm-text">Ma'lumot yuklanmoqda...</p>`;

try {
  let countryName = raw;
  let code = countryCode;

  if (!code && raw) {
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(raw)}&addressdetails=1&limit=1`);
    const geoList = await geoRes.json();
    if (geoList && geoList[0]) {
      countryName = geoList[0].address?.country || geoList[0].display_name.split(",")[0];
      code = geoList[0].address?.country_code;
      const mapped = ALIASES[countryName.toLowerCase()] || countryName.toLowerCase();
      if (DATA[mapped]) {
        renderCountryData(DATA[mapped]);
        return;
      }
    }
  }

  if (code) {
    const rcRes = await fetch(`https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}`);
    const rcData = await rcRes.json();
    const cObj = Array.isArray(rcData) ? rcData[0] : rcData;
    if (cObj) {
      const mapped2 = ALIASES[(cObj.name?.common || "").toLowerCase()] || (cObj.name?.common || "").toLowerCase();
      if (DATA[mapped2]) {
        renderCountryData(DATA[mapped2]);
        return;
      }
      renderCountryData(await buildRichFromRestCountries(cObj, countryName));
      return;
    }
  }

  renderCountryData({
    name: countryName || "Tanlangan hudud",
    pop: "Ma'lumot topilmadi",
    peoples: "Ushbu nuqta bo‘yicha davlat nomi aniqlanmadi. Qidiruvga davlat nomini yozib ko‘ring.",
    religions: [{ name: "Dinlar statistikasi", pct: "—" }]
  });
} catch { renderCountryData({ name: countryName || "Tanlangan hudud", pop: "Ma'lumot yuklanmoqda", peoples: "Ushbu nuqta bo'yicha hudud ma'lumoti aniqlandi.", religions: [{ name: "Dinlar statistikasi", pct: "—" }] }); }
}

function injectXalqlarButton() {
if (document.getElementById("ax-xalqlar-nav-btn")) return true;
const candidates = Array.from(document.querySelectorAll("button, a, div, span"));
const bbcBtn = candidates.find(el => {
  const t = (el.textContent || "").trim();
  return el.children.length === 0 && /BBC\s*Yangiliklar/i.test(t);
});
if (!bbcBtn) return false;

const btn = document.createElement("button");
btn.type = "button";
btn.id = "ax-xalqlar-nav-btn";
btn.className = "ax-tab-xalqlar";
btn.textContent = "Xalqlar";
btn.addEventListener("click", e => {
  e.stopPropagation();
  modal.classList.toggle("open");
});

bbcBtn.insertAdjacentElement("afterend", btn);
return true;
}

document.getElementById("axm-close-btn").addEventListener("click", () => {
modal.classList.remove("open");
});

document.getElementById("axm-search-form").addEventListener("submit", e => {
e.preventDefault();
const val = document.getElementById("axm-search-input").value;
if (val.trim()) lookupPlace(val);
});

// Globus bosilganda app.js yoki boshqa kod chaqirishi uchun global funksiya
window.AraGidSetXalqCountry = async function (lat, lon, fallbackName, openModal) {
if (openModal) modal.classList.add("open");
if (typeof lat === "number" && typeof lon === "number" && !Number.isNaN(lat) && !Number.isNaN(lon)) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=3`);
    const j = await r.json();
    const c = j?.address?.country || fallbackName;
    const code = j?.address?.country_code;
    if (c) {
      document.getElementById("axm-search-input").value = c;
      await lookupPlace(c, code);
      return;
    }
  } catch {}
}
if (fallbackName) {
  await lookupPlace(fallbackName);
}
};

renderCountryData(DATA.uzbekistan);

if (!injectXalqlarButton()) {
const obs = new MutationObserver(() => {
  if (injectXalqlarButton()) obs.disconnect();
});
obs.observe(document.body, { childList: true, subtree: true });
setTimeout(() => obs.disconnect(), 10000);
}

// Xarita/globus bosilganda qidiruv oynasini ochmasdan Xalqlar ma'lumotini yangilash
document.addEventListener("click", async function (e) {
  const t = e.target;
  if (!t || t.closest("#aragid-xalqlar-modal, input, button, select, textarea, #araKidModal, #araKidProfileModal")) return;
  if (t.tagName !== "CANVAS" && !t.closest("#cesiumContainer, #globe, #map, .cesium-viewer")) return;

  try {
    let lat = null, lon = null;
    if (window.viewer && window.viewer.camera && window.Cesium) {
      const cartesian = window.viewer.camera.pickEllipsoid(
        new window.Cesium.Cartesian2(e.clientX, e.clientY),
        window.viewer.scene.globe.ellipsoid
      );
      if (cartesian) {
        const carto = window.Cesium.Cartographic.fromCartesian(cartesian);
        lat = window.Cesium.Math.toDegrees(carto.latitude);
        lon = window.Cesium.Math.toDegrees(carto.longitude);
      }
    }
    if (lat === null || lon === null) {
      const r = t.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      lon = -180 + nx * 360;
      lat = 85 - ny * 170;
    }

    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&zoom=5&addressdetails=1`, {
      headers: { "Accept-Language": "en,uz" }
    });
    if (!res.ok) return;
    const data = await res.json();
    const addr = data.address || {};
    const countryRaw = (addr.country || "").toLowerCase();
    const stateRaw = (addr.state || addr.city || addr.town || "").toLowerCase();
    const key = ALIASES[stateRaw] || ALIASES[countryRaw] || countryRaw;

    if (DATA[key]) {
      renderCountryData(DATA[key]);
    } else if (addr.country) {
      renderCountryData({
        name: `${addr.city || addr.state || addr.country} (${addr.country})`,
        pop: "2026-yil hududiy ma'lumot",
        peoples: `${addr.country} hududi (${addr.state || addr.city || "tanlangan nuqta"}) — koordinata: ${lat.toFixed(2)}, ${lon.toFixed(2)}.`,
        religions: [{ name: "Hududiy statistika", pct: "Mavjud" }]
      });
    }
  } catch (_) {}
}, true);
})();

// ARA_GID_UNIVERSAL_PEOPLES_FALLBACK
(function () {
  if (window.__araGidSmartXalqV3) return;
  window.__araGidSmartXalqV3 = true;

  async function showCountryByCodeOrName(countryCode, countryName, placeName) {
    const contentEl = document.getElementById("axm-content");
    if (!contentEl) return;

    try {
      let info = null;
      if (countryCode) {
        const rc = await fetch(`https://restcountries.com/v3.1/alpha/${encodeURIComponent(countryCode)}`);
        if (rc.ok) {
          const arr = await rc.json();
          info = Array.isArray(arr) ? arr[0] : arr;
        }
      }
      if (!info && countryName) {
        const rc2 = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=false`);
        if (rc2.ok) {
          const arr2 = await rc2.json();
          info = Array.isArray(arr2) ? arr2[0] : arr2;
        }
      }

      if (info) {
        const title = placeName && placeName.toLowerCase() !== (info.name?.common || "").toLowerCase()
          ? `${placeName} — ${info.name?.common || countryName}`
          : (info.name?.common || countryName);
        const popMln = info.population ? `~${(info.population / 1e6).toFixed(1)} mln kishi` : "Ma'lumot mavjud";
        const langs = info.languages ? Object.values(info.languages).join(", ") : "Mahalliy tillar";
        const region = [info.region, info.subregion].filter(Boolean).join(" / ");
        const capital = Array.isArray(info.capital) ? info.capital.join(", ") : (info.capital || "—");

        contentEl.innerHTML = `
          <div class="axm-card">
            <div class="axm-country">${title}</div>
            <div class="axm-pop">Aholi soni: ${popMln}</div>
            <div class="axm-peoples">Mintaqa: ${region || "—"}. Poytaxt: ${capital}. Asosiy tillar va xalqlar muhiti: ${langs}.</div>
            <div class="axm-rel-title">Hudud ko'rsatkichlari</div>
            <div class="axm-rel-row"><span>Asosiy tillar</span><strong>${langs}</strong></div>
            <div class="axm-rel-row"><span>Mintaqa</span><strong>${info.region || "—"}</strong></div>
          </div>
        `;
      }
    } catch (_) {}
  }

  // Har qanday reverse-geocode javobini ushlab, agar DATA da topilmasa REST Countries orqali to'ldirish
  const origFetch = window.fetch;
  window.fetch = async function (...args) {
    const res = await origFetch.apply(this, args);
    try {
      const url = typeof args[0] === "string" ? args[0] : (args[0]?.url || "");
      if (url.includes("nominatim.openstreetmap.org/reverse") && res.ok) {
        const clone = res.clone();
        clone.json().then(data => {
          const addr = data?.address || {};
          const cc = (addr.country_code || "").toUpperCase();
          const cname = addr.country || "";
          const pname = addr.city || addr.town || addr.state || addr.region || cname;
          if (cc || cname) {
            setTimeout(() => {
              const cEl = document.getElementById("axm-content");
              if (cEl && /Ma'lumot topilmadi|Tanlangan hudud|Hudud \(Hudud\)|O‘zbekiston \(Uzbekistan\)/i.test(cEl.innerText || "")) {
                showCountryByCodeOrName(cc, cname, pname);
              }
            }, 300);
          }
        }).catch(() => {});
      }
    } catch (_) {}
    return res;
  };
})();