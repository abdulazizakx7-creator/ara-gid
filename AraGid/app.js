const PLACES_DATA = [
  // Ziyoratgohlar va muqaddas manzillar
  {
    name: "Makka (Al-Masjid al-Haram)",
    wiki: "Mecca",
    lat: 21.4225,
    lng: 39.8262,
    category: "Muqaddas shahar",
    detail: "Makka вЂ” Arabiston yarimorolining g'arbiy qismida, Hijoz mintaqasida joylashgan qadimiy shahar va islom olamining eng muqaddas markazi. Markazida Ka'ba joylashgan Al-Masjid al-Haram majmuasi qad rostlagan. Tarixiy jihatdan shahar qadimgi savdo karvon yo'llari kesishmasida rivojlangan, VII asrda islom tarixining boshlanish maskani bo'lgan va bugungi kunda yil davomida millionlab ziyoratchilarni qabul qiluvchi yirik diniy-ma'rifiy hamda shaharsozlik markazi hisoblanadi."
  },
  {
    name: "Madina (Al-Masjid an-Nabawi)",
    wiki: "Medina",
    lat: 24.4672,
    lng: 39.6111,
    category: "Muqaddas shahar",
    detail: "Madina вЂ” Arabiston yarimorolining g'arbida, unumdor voha hududida joylashgan tarixiy shahar. Islom tarixida hijratdan keyin davlat va madaniy hayot markaziga aylangan. Shahar markazida Payg'ambar masjidi (Al-Masjid an-Nabawi) va uning atrofidagi tarixiy masjidlar, qabriston va madaniy yodgorliklar jamlangan bo'lib, ziyorat va islom sivilizatsiyasi tarixini o'rganishda alohida o'rin tutadi."
  },
  {
    name: "Qutayba ibn Muslim ziyoratgohi (Andijon)",
    wiki: "Qutayba ibn Muslim",
    lat: 40.7303,
    lng: 72.6104,
    category: "Ziyoratgoh (Andijon viloyati)",
    detail: "Qutayba ibn Muslim ziyoratgohi Andijon viloyati Jalaquduq tumanidagi Qilichmozor qishlog'ida joylashgan. VIII asr boshlarida Xuroson va Movarounnahr hududlariga yurishlar olib borgan sarkarda Qutayba ibn Muslim nomi bilan bog'liq ushbu maskan mahalliy tarixiy xotira, ziyorat madaniyati va me'moriy obodonlashtirish an'analarini o'zida mujassam etgan. Majmua hududida maqbara va ziyoratchilar uchun yaratilgan zamonaviy infratuzilma mavjud."
  },

  // Dunyo bo'yicha 20 ta eng mashhur muzey
  {
    name: "Luvr muzeyi (Parij, Fransiya)",
    wiki: "Louvre",
    lat: 48.8606,
    lng: 2.3376,
    category: "Jahon muzeyi (1/20)",
    detail: "1792-yilda tashkil etilgan Luvr dunyodagi eng yirik va eng ko'p tashrif buyuriladigan san'at hamda tarix muzeyidir. Avval qirollik qarorgohi bo'lgan saroy majmuasi va shisha piramida kirish qismi bilan tanilgan. Kolleksiyasida Qadimgi Sharq, Misr, Yunon-Rim san'ati, o'rta asr haykaltaroshligi va Uyg'onish davri asarlari ('Mona Liza', 'Samofrakiyalik Nika', 'Milodiy Venera') saqlanadi."
  },
  {
    name: "Britaniya muzeyi (London, Buyuk Britaniya)",
    wiki: "British Museum",
    lat: 51.5194,
    lng: -0.127,
    category: "Jahon muzeyi (2/20)",
    detail: "1753-yilda asos solingan Britaniya muzeyi insoniyat tarixi va madaniyatiga bag'ishlangan eng yirik jamoat muzeylaridan biridir. Unda 8 millionga yaqin eksponat jamlangan bo'lib, Rozetta toshi, Parfenon frizlari, Qadimgi Misr, Mesopotamiya, Afrika va Osiyo sivilizatsiyalariga oid noyob arxeologik topilmalar namoyish etiladi."
  },
  {
    name: "Davlat Ermitaj muzeyi (Sankt-Peterburg, Rossiya)",
    wiki: "Hermitage Museum",
    lat: 59.9398,
    lng: 30.3146,
    category: "Jahon muzeyi (3/20)",
    detail: "1764-yilda Yekaterina II tomonidan asos solingan Ermitaj Qishki saroy va bir nechta tarixiy binolarni o'z ichiga olgan ulkan muzey majmuasidir. 3 milliondan ortiq eksponatga ega to'plamda Yevropa tasviriy san'ati (Rembrandt, Rubens, Leonardo da Vinchi), antik davr yodgorliklari va Sharq xalqlari madaniyati namunalari o'rin olgan."
  },
  {
    name: "Metropoliten san'at muzeyi (Nyu-York, AQSh)",
    wiki: "Metropolitan Museum of Art",
    lat: 40.7794,
    lng: -73.9632,
    category: "Jahon muzeyi (4/20)",
    detail: "1870-yilda tashkil etilgan Metropoliten muzeyi (The Met) Markaziy bog' bo'yida joylashgan bo'lib, 5000 yillik jahon san'atini qamrab oladi. Unda Misr ibodatxonasi (Dendur ibodatxonasi), Amerika va Yevropa rangtasviri, islom san'ati galereyalari, qurol-yarog' va liboslar instituti ekspozitsiyalari mavjud."
  },
  {
    name: "Katta Misr muzeyi (Giza, Misr)",
    wiki: "Grand Egyptian Museum",
    lat: 29.9953,
    lng: 31.1197,
    category: "Jahon muzeyi (5/20)",
    detail: "Giza piramidalari yaqinida barpo etilgan Katta Misr muzeyi (GEM) qadimgi Misr sivilizatsiyasiga bag'ishlangan eng ulkan arxeologik majmualardan biridir. Muzeyning eng muhim qismlaridan biri fir'avn Tutanxamon xazinasining to'liq jamlanmasini va monumentar haykallarni zamonaviy ko'rgazma zallarida taqdim etishga qaratilgan."
  },
  {
    name: "Prado muzeyi (Madrid, Ispaniya)",
    wiki: "Museo del Prado",
    lat: 40.4138,
    lng: -3.6921,
    category: "Jahon muzeyi (6/20)",
    detail: "1819-yilda ochilgan Prado muzeyi Ispaniya va Yevropa san'atining eng boy xazinalaridan biridir. Unda Diyego Velaskes ('Las Meninas'), Fransisko Goyya, El Greko, shuningdek Bosx, Titsian va Rubens asarlarining beqiyos to'plami saqlanadi."
  },
  {
    name: "Uffitsi galereyasi (Florentsiya, Italiya)",
    wiki: "Uffizi",
    lat: 43.7678,
    lng: 11.2553,
    category: "Jahon muzeyi (7/20)",
    detail: "XVI asrda Jorjo Vazari loyihasi asosida qurilgan Uffitsi binosi dastlab ma'muriy idoralar uchun mo'ljallangan, keyinchalik Medichilar kolleksiyasi asosida jahonning eng muhim Uyg'onish davri san'at muzeyiga aylangan. Sandro Botticelli ('Veneraning tug'ilishi'), Leonardo da Vinchi, Mikelanjelo va Raffael asarlari bilan mashhur."
  },
  {
    name: "Vatikan muzeylari (Vatikan)",
    wiki: "Vatican Museums",
    lat: 41.9065,
    lng: 12.4536,
    category: "Jahon muzeyi (8/20)",
    detail: "XVI asr boshlarida Papa Yuliy II tashabbusi bilan shakllana boshlagan Vatikan muzeylari cherkov va jahon san'ati tarixidagi eng noyob kolleksiyalarni birlashtiradi. Kartalar galereyasi, Rafael xonalari va Sikstin kapellasi freskalari tashrif buyuruvchilar e'tiborini tortadi."
  },
  {
    name: "Zamonaviy san'at muzeyi вЂ” MoMA (Nyu-York, AQSh)",
    wiki: "Museum of Modern Art",
    lat: 40.7614,
    lng: -73.9776,
    category: "Jahon muzeyi (9/20)",
    detail: "1929-yilda tashkil etilgan MoMA XIX asr oxiridan hozirgi kungacha bo'lgan zamonaviy va hozirgi zamon san'ati, arxitektura, dizayn, fotografiya va kino yo'nalishlarida yetakchi markazdir. Vinsent van Gog ('Yulduzli tun'), Klod Mone, Pablo Pikasso va Endi Uorxol asarlari saqlanadi."
  },
  {
    name: "Reyksmyuseum (Amsterdam, Niderlandiya)",
    wiki: "Rijksmuseum",
    lat: 52.36,
    lng: 4.8852,
    category: "Jahon muzeyi (10/20)",
    detail: "Niderlandiyaning milliy san'at va tarix muzeyi bo'lib, XVII asr 'Oltin asr' golland rangtasviri, dengizchilik tarixi, dekorativ-amaliy san'at va Osiyo san'ati bo'limlari bilan mashhur. Rembrandtning 'Tungi navbatchilik' kartinasi va Yan Vermeer asarlari alohida o'rin tutadi."
  },
  {
    name: "Pergamon muzeyi (Berlin, Germaniya)",
    wiki: "Pergamon Museum",
    lat: 52.5212,
    lng: 13.3969,
    category: "Jahon muzeyi (11/20)",
    detail: "Berlinning Muzeylar orolida joylashgan Pergamon muzeyi monumental antik va Yaqin Sharq me'moriy yodgorliklarini yopiq zallarda namoyish etishi bilan tanilgan. Unda islom san'ati muzeyi, Yaqin Sharq antik yodgorliklari va klassik antik davr ekspozitsiyalari jamlangan."
  },
  {
    name: "Xitoy milliy muzeyi (Pekin, Xitoy)",
    wiki: "National Museum of China",
    lat: 39.9055,
    lng: 116.4014,
    category: "Jahon muzeyi (12/20)",
    detail: "Tyananmen maydoni sharqida joylashgan Xitoy milliy muzeyi maydoni va eksponatlar ko'lami jihatidan dunyodagi eng yirik muzeylardan biridir. Unda qadimgi Xitoy bronza buyumlari, keramika, xattotlik, tangalar va davlatchilik tarixiga oid 1,4 milliondan ortiq yodgorlik saqlanadi."
  },
  {
    name: "Tokio milliy muzeyi (Tokio, Yaponiya)",
    wiki: "Tokyo National Museum",
    lat: 35.7188,
    lng: 139.7765,
    category: "Jahon muzeyi (13/20)",
    detail: "1872-yilda tashkil etilgan Tokio milliy muzeyi Yaponiyadagi eng qadimiy va eng yirik muzeydir. Ueno bog'ida joylashgan majmuada yapon qilichlari (katana), samuray sovutlari, ukiyo-e gravyuralari, buddist haykallari hamda boshqa Osiyo mamlakatlari madaniy merosi namoyish etiladi."
  },
  {
    name: "Smitsonian tabiiy tarix muzeyi (Vashington, AQSh)",
    wiki: "National Museum of Natural History",
    lat: 38.8913,
    lng: -77.0261,
    category: "Jahon muzeyi (14/20)",
    detail: "1910-yilda ochilgan ushbu muzey tabiat tarixi, geologiya, antropologiya va biologik xilma-xillikni o'rganish hamda namoyish etish bo'yicha yetakchi ilmiy-ma'rifiy markazlardan biridir. Unda dinozavr skeletlari, qimmatbaho toshlar va minerallar (jumladan 'Umum' olmosi) hamda inson evolyutsiyasi zallari bor."
  },
  {
    name: "Akropol muzeyi (Afina, Gretsiya)",
    wiki: "Acropolis Museum",
    lat: 37.9684,
    lng: 23.7285,
    category: "Jahon muzeyi (15/20)",
    detail: "Afina Akropoli etagida joylashgan zamonaviy me'moriy bino qadimgi Afina arxaik va klassik davr haykaltaroshligi, kundalik hayot buyumlari va Parfenon topilmalarini tabiiy yorug'lik ostida namoyish etadi. Zallardan bevosita Akropol tepaligiga ko'rinish ochiladi."
  },
  {
    name: "Orse muzeyi (Parij, Fransiya)",
    wiki: "MusГ©e d'Orsay",
    lat: 48.86,
    lng: 2.3266,
    category: "Jahon muzeyi (16/20)",
    detail: "Sena daryosi bo'yidagi 1900-yilgi sobiq temir yo'l vokzali binosida joylashgan Orse muzeyi 1848вЂ“1914-yillar oralig'idagi G'arb san'atiga bag'ishlangan. Impressionizm va postimpressionizm ustalarining вЂ” Mone, Dega, Renuar, Sezann, Van Gog va Gogenning eng mashhur asarlari shu yerda saqlanadi."
  },
  {
    name: "Viktoriya va Albert muzeyi вЂ” V&A (London, Buyuk Britaniya)",
    wiki: "Victoria and Albert Museum",
    lat: 51.4966,
    lng: -0.1722,
    category: "Jahon muzeyi (17/20)",
    detail: "1852-yilda tashkil etilgan V&A amaliy san'at, dizayn va moda yo'nalishidagi dunyodagi eng yirik muzeydir. Unda kulolchilik, gilamchilik, zargarlik, mebelsozlik, teatr san'ati va islom dunyosi amaliy san'atiga oid millionlab buyumlar jamlangan."
  },
  {
    name: "Guggenheim muzeyi (Bilbao, Ispaniya)",
    wiki: "Guggenheim Museum Bilbao",
    lat: 43.2686,
    lng: -2.934,
    category: "Jahon muzeyi (18/20)",
    detail: "1997-yilda ochilgan Bilbao Guggenheim muzeyi me'mor Frenk Geri loyihalashtirgan titan qoplamali egri chiziqli binosi bilan XX asr oxiri me'morchiligining ramziga aylangan. Muzey zamonaviy haykaltaroshlik va installyatsiyalar markazi sifatida shahar iqtisodiy-madaniy yangilanishiga katta hissa qo'shgan."
  },
  {
    name: "San-Paulu san'at muzeyi вЂ” MASP (San-Paulu, Braziliya)",
    wiki: "SГЈo Paulo Museum of Art",
    lat: -23.5614,
    lng: -46.6559,
    category: "Jahon muzeyi (19/20)",
    detail: "Lina Bo Bardi loyihasi asosida qizil ustunlar ustiga ko'tarilgan o'ziga xos binoda joylashgan MASP Lotin Amerikasidagi eng muhim san'at muzeylaridan biridir. Unda Yevropa va Braziliya rangtasviri asarlari shaffof oynali stendlar yordamida an'anaviy devor to'siqlarisiz namoyish etiladi."
  },
  {
    name: "Milliy saroy muzeyi (Taypey, Tayvan)",
    wiki: "National Palace Museum",
    lat: 25.1024,
    lng: 121.5485,
    category: "Jahon muzeyi (20/20)",
    detail: "Taypeydagi Milliy saroy muzeyi imperatorlik davrlaridan saqlanib qolgan Xitoy san'ati va tarixiy yodgorliklarining eng boy to'plamlaridan biriga ega. Unda nefrit (jade) o'ymakorligi, Sun va Min sulolalari chinni buyumlari, qadimgi qo'lyozmalar va saroy arxivi materiallari namoyish etiladi."
  }
];

let currentSelection = null;
let dotTimer = null;
let mapInstance = null;

function initStarfield() {
  const canvas = document.getElementById("starfieldCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resizeAndSeed() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(260, Math.floor((canvas.width * canvas.height) / 5500));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.45 + 0.35,
      a: Math.random() * 0.75 + 0.25,
      da: (Math.random() - 0.5) * 0.015
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.a += s.da;
      if (s.a < 0.2) { s.a = 0.2; s.da *= -1; }
      if (s.a > 1) { s.a = 1; s.da *= -1; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(248, 250, 252, " + s.a.toFixed(2) + ")";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resizeAndSeed();
  window.addEventListener("resize", resizeAndSeed);
  draw();
}

function flashRedDotAt(x, y) {
  const dot = document.getElementById("clickRedDot");
  if (!dot || typeof x !== "number" || typeof y !== "number") return;
  dot.style.left = x + "px";
  dot.style.top = y + "px";
  dot.classList.add("active");
  if (dotTimer) clearTimeout(dotTimer);
  dotTimer = setTimeout(() => dot.classList.remove("active"), 1100);
}

function appendBubble(text, role) {
  const log = document.getElementById("gidChatLog");
  if (!log) return null;
  const div = document.createElement("div");
  div.className = "chat-bubble " + role;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

async function fetchWikiThumb(wikiTitle) {
  try {
    const res = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(wikiTitle));
    if (!res.ok) return null;
    const data = await res.json();
    return (data && data.thumbnail && data.thumbnail.source) || (data && data.originalimage && data.originalimage.source) || null;
  } catch (_) {
    return null;
  }
}

async function reverseGeocode(lat, lng) {
  try {
    const url = "https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=" + lat + "&lon=" + lng + "&zoom=10&accept-language=uz,en";
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data.address || {};
    const label = addr.city || addr.town || addr.village || addr.county || addr.state || addr.country || data.display_name;
    return label ? String(label).split(",").slice(0, 2).join(", ") : null;
  } catch (_) {
    return null;
  }
}

async function fetchModernRealPhotos(queryName, wikiHint) {
  const clean = String(wikiHint || queryName || "").split("(")[0].split(",")[0].trim();
  if (!clean) return [];
  const photos = [];
  const seen = new Set();

  for (const lang of ["en", "uz", "ru"]) {
    try {
      const sRes = await fetch("https://" + lang + ".wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(clean) + "&format=json&origin=*");
      const sData = await sRes.json();
      const title = (wikiHint && lang === "en")
        ? wikiHint
        : (sData && sData.query && sData.query.search && sData.query.search[0] && sData.query.search[0].title);
      if (!title) continue;
      const sumRes = await fetch("https://" + lang + ".wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title));
      const sumData = await sumRes.json();
      const imgUrl = (sumData && sumData.originalimage && sumData.originalimage.source) || (sumData && sumData.thumbnail && sumData.thumbnail.source);
      if (imgUrl && !seen.has(imgUrl)) {
        seen.add(imgUrl);
        photos.push({ url: imgUrl, caption: (sumData.title || title) + " (" + lang.toUpperCase() + ")" });
      }
      if (photos.length >= 2) break;
    } catch (_) {}
  }

  try {
    const cUrl = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=" + encodeURIComponent(clean + " photo") + "&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json&origin=*";
    const cRes = await fetch(cUrl);
    const cData = await cRes.json();
    const pages = (cData && cData.query && cData.query.pages) ? Object.values(cData.query.pages) : [];
    for (const p of pages) {
      const info = p && p.imageinfo && p.imageinfo[0];
      const url = (info && info.thumburl) || (info && info.url);
      if (!url || seen.has(url) || /\.(svg|tif|tiff)$/i.test(url)) continue;
      seen.add(url);
      photos.push({ url: url, caption: String((p && p.title) || "Wikimedia Commons").replace(/^File:/i, "") });
      if (photos.length >= 3) break;
    }
  } catch (_) {}

  return photos;
}

function buildDetailedLocalAnalysis(placeObj) {
  const lat = Number(placeObj.lat).toFixed(4);
  const lng = Number(placeObj.lng).toFixed(4);
  const lines = [
    placeObj.name + (placeObj.category ? " вЂ” " + placeObj.category : ""),
    "Koordinatalar: " + lat + ", " + lng
  ];
  if (placeObj.detail) {
    lines.push("", placeObj.detail);
  }
  return lines.join("\n");
}

async function askDeepAnalysis(question) {
  if (!currentSelection) return;
  const name = currentSelection.name;
  const lat = Number(currentSelection.lat);
  const lng = Number(currentSelection.lng);
  const promptText = question || (name + " haqida juda batafsil tarixiy, madaniy, me'moriy va geografik tahlil bering.");

  if (question) appendBubble(question, "user");

  if (!question && currentSelection.detail) {
    appendBubble(buildDetailedLocalAnalysis(currentSelection), "ai");
  }

  const pending = appendBubble(question ? "Javob tayyorlanmoqda..." : "API orqali qo'shimcha tahlil yuklanmoqda...", "ai");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: promptText, place: name, lat: lat, lng: lng })
    });
    const data = await res.json();
    if (res.ok && data && data.reply) {
      if (pending) pending.textContent = data.reply;
      return;
    }
    if (!question && currentSelection.detail) {
      if (pending) pending.remove();
      return;
    }
    if (pending) pending.textContent = buildDetailedLocalAnalysis(currentSelection);
  } catch (_) {
    if (!question && currentSelection.detail) {
      if (pending) pending.remove();
      return;
    }
    if (pending) pending.textContent = buildDetailedLocalAnalysis(currentSelection);
  }
}

async function openGidModal() {
  if (!currentSelection) return;
  const modal = document.getElementById("gidModal");
  const titleEl = document.getElementById("gidPlaceTitle");
  const metaEl = document.getElementById("gidPlaceMeta");
  const photosGrid = document.getElementById("gidPhotosGrid");
  const chatLog = document.getElementById("gidChatLog");

  if (titleEl) titleEl.textContent = currentSelection.name;
  if (metaEl) {
    const cat = currentSelection.category ? (currentSelection.category + " вЂў ") : "";
    metaEl.textContent = cat + "Koordinata: " + Number(currentSelection.lat).toFixed(4) + ", " + Number(currentSelection.lng).toFixed(4);
  }
  if (chatLog) chatLog.innerHTML = "";
  if (photosGrid) photosGrid.innerHTML = '<div class="photo-empty">Zamonaviy fotosuratlar yuklanmoqda...</div>';
  if (modal) modal.classList.add("open");

  const photos = await fetchModernRealPhotos(currentSelection.name, currentSelection.wiki);
  if (photosGrid) {
    if (!photos.length) {
      photosGrid.innerHTML = '<div class="photo-empty">Ushbu nuqta uchun ochiq manbadan rasm topilmadi.</div>';
    } else {
      photosGrid.innerHTML = "";
      photos.forEach((p) => {
        const card = document.createElement("div");
        card.className = "gid-photo-card";
        const img = document.createElement("img");
        img.src = p.url;
        img.alt = p.caption;
        img.loading = "lazy";
        img.onerror = () => card.remove();
        const cap = document.createElement("div");
        cap.className = "gid-photo-cap";
        cap.textContent = p.caption;
        card.appendChild(img);
        card.appendChild(cap);
        photosGrid.appendChild(card);
      });
    }
  }

  askDeepAnalysis("");
}

async function onLocationChosen(placeObj, screenX, screenY) {
  const matched = PLACES_DATA.find((item) => item.name === placeObj.name) || {};
  currentSelection = {
    name: placeObj.name,
    lat: Number(placeObj.lat),
    lng: Number(placeObj.lng),
    wiki: placeObj.wiki || matched.wiki || "",
    category: placeObj.category || matched.category || "",
    detail: placeObj.detail || matched.detail || ""
  };
  flashRedDotAt(screenX, screenY);

  const btn = document.getElementById("gidRectBtn");
  if (btn) btn.classList.add("visible");

  if (!currentSelection.name || currentSelection.name.startsWith("Koordinata:")) {
    const resolved = await reverseGeocode(currentSelection.lat, currentSelection.lng);
    if (resolved) {
      currentSelection.name = resolved;
    }
  }

  const modal = document.getElementById("gidModal");
  if (modal && modal.classList.contains("open")) {
    openGidModal();
  }
}

function initFastGlobe() {
  const container = document.getElementById("globeMap");
  if (!container || typeof window.maplibregl === "undefined") return;

  const map = new window.maplibregl.Map({
    container: "globeMap",
    center: [45, 28],
    zoom: 1.85,
    pitch: 20,
    bearing: 0,
    fadeDuration: 0,
    renderWorldCopies: false,
    style: {
      version: 8,
      projection: { type: "globe" },
      sources: {
        satellite: {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          ],
          tileSize: 256,
          maxzoom: 18
        }
      },
      layers: [
        {
          id: "satellite-layer",
          type: "raster",
          source: "satellite",
          minzoom: 0,
          maxzoom: 22
        }
      ]
    }
  });

  mapInstance = map;

  for (const pin of PLACES_DATA) {
    const el = document.createElement("div");
    el.className = "globe-round-pin";
    el.title = pin.name;

    const img = document.createElement("img");
    img.alt = pin.name;
    img.loading = "lazy";
    el.appendChild(img);

    fetchWikiThumb(pin.wiki).then((src) => {
      if (src) img.src = src;
    });

    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const rect = el.getBoundingClientRect();
      map.flyTo({ center: [pin.lng, pin.lat], zoom: 6.5, pitch: 25, duration: 900 });
      onLocationChosen(pin, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });

    new window.maplibregl.Marker({ element: el })
      .setLngLat([pin.lng, pin.lat])
      .addTo(map);
  }

  map.on("click", (e) => {
    const lat = e.lngLat.lat;
    const lng = e.lngLat.lng;
    onLocationChosen(
      { name: "Koordinata: " + lat.toFixed(4) + ", " + lng.toFixed(4), lat: lat, lng: lng },
      e.point.x,
      e.point.y
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  initFastGlobe();

  document.querySelectorAll(".quick-places button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const place = {
        name: btn.dataset.place,
        wiki: btn.dataset.wiki,
        lat: parseFloat(btn.dataset.lat),
        lng: parseFloat(btn.dataset.lng)
      };
      const rect = btn.getBoundingClientRect();
      if (mapInstance) {
        mapInstance.flyTo({ center: [place.lng, place.lat], zoom: 6.5, pitch: 25, duration: 900 });
      }
      onLocationChosen(place, rect.left + rect.width / 2, rect.bottom + 24);
    });
  });

  const gidBtn = document.getElementById("gidRectBtn");
  if (gidBtn) {
    gidBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openGidModal();
    });
  }

  const closeBtn = document.getElementById("closeGidModal");
  const modal = document.getElementById("gidModal");
  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  }

  const askForm = document.getElementById("gidAskForm");
  const askInput = document.getElementById("gidAskInput");
  if (askForm && askInput) {
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = askInput.value.trim();
      if (!q) return;
      askInput.value = "";
      askDeepAnalysis(q);
    });
  }
});

// ARA_GID_RIGHT_SINGLE_SEARCH_V23
(function () {
  function initRightSearch() {
    const form = document.getElementById("rightPlaceSearchForm");
    const input = document.getElementById("rightPlaceSearchInput");
    const dropdown = document.getElementById("rightSearchDropdown");
    if (!form || !input || !dropdown) return;

    let timer = null;
    let latestResults = [];

    function selectPlace(item) {
      dropdown.classList.remove("open");
      input.value = item.name;
      if (typeof mapInstance !== "undefined" && mapInstance && typeof item.lat === "number" && typeof item.lng === "number") {
        mapInstance.flyTo({ center: [item.lng, item.lat], zoom: 7.5, pitch: 25, duration: 900 });
      }
      if (typeof onLocationChosen === "function") {
        const rect = form.getBoundingClientRect();
        onLocationChosen(item, rect.left + rect.width / 2, rect.bottom + 14);
      }
    }

    function showDropdown(items) {
      latestResults = items;
      dropdown.innerHTML = "";
      if (!items.length) {
        dropdown.classList.remove("open");
        return;
      }
      items.forEach((item) => {
        const div = document.createElement("div");
        div.className = "right-search-item";
        div.textContent = item.name;
        if (item.category) {
          const sub = document.createElement("span");
          sub.className = "right-search-sub";
          sub.textContent = item.category;
          div.appendChild(sub);
        }
        div.addEventListener("click", () => selectPlace(item));
        dropdown.appendChild(div);
      });
      dropdown.classList.add("open");
    }

    async function searchPlace(queryText) {
      const q = String(queryText || "").trim();
      if (!q) {
        dropdown.classList.remove("open");
        return null;
      }
      const lower = q.toLowerCase();
      const base = (typeof PLACES_DATA !== "undefined" && Array.isArray(PLACES_DATA)) ? PLACES_DATA : [];
      const localHits = base.filter((p) =>
        p.name.toLowerCase().includes(lower) ||
        (p.category && p.category.toLowerCase().includes(lower)) ||
        (p.detail && p.detail.toLowerCase().includes(lower))
      ).slice(0, 6);

      let combined = [...localHits];

      if (q.length >= 2) {
        try {
          const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=uz,en&q=" + encodeURIComponent(q);
          const res = await fetch(url);
          if (res.ok) {
            const geo = await res.json();
            const remoteHits = (geo || []).map((g) => ({
              name: String(g.display_name || q).split(",").slice(0, 2).join(", "),
              lat: parseFloat(g.lat),
              lng: parseFloat(g.lon),
              category: "Dunyo xaritasi"
            }));
            combined = [...combined, ...remoteHits].slice(0, 7);
          }
        } catch (_) {}
      }

      showDropdown(combined);
      return combined[0] || null;
    }

    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => searchPlace(input.value), 250);
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const first = latestResults[0] || await searchPlace(input.value);
      if (first) {
        selectPlace(first);
      }
    });

    document.addEventListener("click", (e) => {
      if (!form.contains(e.target)) {
        dropdown.classList.remove("open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRightSearch);
  } else {
    initRightSearch();
  }
})();

// ARA_GID_MUSEUM_INSIDE_TOUR_V24
(function () {
  const MUSEUM_TOURS = {
    "Mecca": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Masjid_al-Haram",
      note: "Al-Masjid al-Haram va Ka'ba majmuasining ichki va tashqi panoramik fotosuratlar arxivi."
    },
    "Medina": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Al-Masjid_an-Nabawi",
      note: "Al-Masjid an-Nabawi majmuasi va ichki me'moriy zallari arxivi."
    },
    "Qutayba ibn Muslim": {
      tourUrl: "https://uz.wikipedia.org/wiki/Qutayba_ibn_Muslim_maqbarasi",
      note: "Andijon viloyati Jalaquduq tumanidagi Qutayba ibn Muslim ziyoratgohi tarixi va ko'rinishi."
    },
    "Louvre": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Louvre",
      note: "Luvr muzeyi ichki zallari, galereyalari va mashhur eksponatlari."
    },
    "British Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_British_Museum",
      note: "Britaniya muzeyi Katta hovlisi va ichki ko'rgazma zallari."
    },
    "Hermitage Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Hermitage_Museum",
      note: "Davlat Ermitaj muzeyi saroy zallari va oltin interyerlari."
    },
    "Metropolitan Museum of Art": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Metropolitan_Museum_of_Art",
      note: "Metropoliten san'at muzeyi ichki zallari va galereyalari."
    },
    "Grand Egyptian Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Grand_Egyptian_Museum",
      note: "Katta Misr muzeyi atriumi va fir'avnlar xazinasi zallari."
    },
    "Museo del Prado": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Museo_del_Prado",
      note: "Prado muzeyi markaziy galereyasi va tasviriy san'at zallari."
    },
    "Uffizi": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Uffizi",
      note: "Uffitsi galereyasi koridorlari va Uyg'onish davri zallari."
    },
    "Vatican Museums": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Vatican_Museums",
      note: "Vatikan muzeylari вЂ” Kartalar galereyasi, spiral zinapoya va zallar."
    },
    "Museum of Modern Art": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Museum_of_Modern_Art_(New_York_City)",
      note: "MoMA zamonaviy san'at muzeyi ichki ko'rgazma zallari."
    },
    "Rijksmuseum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Rijksmuseum_Amsterdam",
      note: "Reyksmyuseum Shon-sharaf galereyasi va ichki zallari."
    },
    "Pergamon Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Pergamonmuseum",
      note: "Pergamon muzeyi вЂ” Ishtar darvozasi va Pergamon mehrobi zallari."
    },
    "National Museum of China": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_National_Museum_of_China",
      note: "Xitoy milliy muzeyi markaziy zali va tarixiy ekspozitsiyalari."
    },
    "Tokyo National Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Tokyo_National_Museum",
      note: "Tokio milliy muzeyi Honkan binosi va samuray merosi zallari."
    },
    "National Museum of Natural History": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_National_Museum_of_Natural_History",
      note: "Smitsonian tabiiy tarix muzeyi Rotunda zali va eksponatlari."
    },
    "Acropolis Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Acropolis_Museum",
      note: "Akropol muzeyi Parfenon galereyasi va shisha polli zallari."
    },
    "MusГ©e d'Orsay": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Mus%C3%A9e_d%27Orsay",
      note: "Orse muzeyi markaziy nefi, ulkan soati va impressionizm zallari."
    },
    "Victoria and Albert Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Victoria_and_Albert_Museum",
      note: "Viktoriya va Albert muzeyi gumbazli zallari va amaliy san'at galereyalari."
    },
    "Guggenheim Museum Bilbao": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Guggenheim_Museum_Bilbao",
      note: "Bilbao Guggenheim muzeyi atriumi va zamonaviy installyatsiya zallari."
    },
    "SГЈo Paulo Museum of Art": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_Museu_de_Arte_de_S%C3%A3o_Paulo",
      note: "MASP shaffof molbertli ko'rgazma zali."
    },
    "National Palace Museum": {
      tourUrl: "https://commons.wikimedia.org/wiki/Category:Interior_of_the_National_Palace_Museum",
      note: "Taypey Milliy saroy muzeyi imperatorlik xazinalari zallari."
    }
  };

  function ensureInsideStage() {
    const modalHead = document.querySelector(".gid-modal-head");
    const gidBody = document.querySelector(".gid-body");
    const closeBtn = document.getElementById("closeGidModal");
    if (!modalHead || !gidBody) return null;

    let headActions = document.getElementById("gidHeadActions");
    if (!headActions) {
      headActions = document.createElement("div");
      headActions.id = "gidHeadActions";
      headActions.className = "gid-head-actions";

      const enterBtn = document.createElement("button");
      enterBtn.type = "button";
      enterBtn.id = "enterMuseumInsideBtn";
      enterBtn.className = "gid-enter-btn";
      enterBtn.textContent = "Ichkariga kirish";

      headActions.appendChild(enterBtn);
      if (closeBtn && closeBtn.parentNode === modalHead) {
        headActions.appendChild(closeBtn);
      }
      modalHead.appendChild(headActions);
    }

    let stage = document.getElementById("museumInsideStage");
    if (!stage) {
      stage = document.createElement("div");
      stage.id = "museumInsideStage";
      stage.className = "museum-inside-stage";
      stage.innerHTML =
        '<div class="museum-inside-bar">' +
          '<div id="museumInsideTitle" class="museum-inside-title">Muzey ichki zali</div>' +
          '<div class="museum-inside-controls">' +
            '<a id="museumExternalTourLink" href="#" target="_blank" rel="noopener noreferrer">Yangi oynada ochish</a>' +
            '<button type="button" id="closeMuseumInsideBtn">Chiqish</button>' +
          '</div>' +
        '</div>' +
        '<div id="museumInsideBody"></div>';
      gidBody.parentNode.insertBefore(stage, gidBody);

      document.getElementById("closeMuseumInsideBtn").addEventListener("click", () => {
        stage.classList.remove("active");
        gidBody.style.display = "";
      });
    }

    return stage;
  }

  async function openMuseumInside(stage) {
    const gidBody = document.querySelector(".gid-body");
    const titleEl = document.getElementById("museumInsideTitle");
    const linkEl = document.getElementById("museumExternalTourLink");
    const bodyEl = document.getElementById("museumInsideBody");
    if (!stage || !bodyEl) return;

    if (gidBody) gidBody.style.display = "none";
    stage.classList.add("active");

    const sel = (typeof currentSelection !== "undefined" && currentSelection) ? currentSelection : { name: "Muzey", wiki: "" };
    if (titleEl) titleEl.textContent = sel.name + " вЂ” Ichki zal ko'rinishi";

    const tourInfo = MUSEUM_TOURS[sel.wiki] || null;
    const fallbackSearchUrl = "https://artsandculture.google.com/search?q=" + encodeURIComponent(sel.name.split("(")[0].trim());
    const targetUrl = (tourInfo && tourInfo.tourUrl) ? tourInfo.tourUrl : fallbackSearchUrl;

    if (linkEl) linkEl.href = targetUrl;

    bodyEl.innerHTML = '<div class="photo-empty">Ichki zal ma\'lumotlari va suratlari yuklanmoqda...</div>';

    let galleryHtml = "";
    if (typeof fetchModernRealPhotos === "function") {
      const photos = await fetchModernRealPhotos(sel.name + " interior gallery", sel.wiki);
      if (photos && photos.length) {
        galleryHtml = '<div class="museum-gallery-walk">' +
          photos.map((p) =>
            '<div class="museum-walk-card">' +
              '<img src="' + p.url + '" alt="' + p.caption + '" loading="lazy" />' +
              '<div class="museum-walk-cap">' + p.caption + '</div>' +
            '</div>'
          ).join("") +
        '</div>';
      }
    }

    const noteText = (tourInfo && tourInfo.note)
      ? tourInfo.note
      : "Ushbu obyektning ichki zallari va eksponatlarini rasmiy manbada yangi oynada ko'rishingiz yoki quyidagi ichki ko'rinish kartochkalari orqali ko'zdan kechirishingiz mumkin.";

    bodyEl.innerHTML =
      '<div class="chat-bubble ai" style="margin-bottom:10px;">' + noteText + '</div>' +
      (galleryHtml || '<div class="photo-empty">Ichki zal rasmlari topilmadi, yuqoridagi havola orqali oching.</div>');
  }

  function wireInsideButton() {
    const stage = ensureInsideStage();
    const enterBtn = document.getElementById("enterMuseumInsideBtn");
    const modal = document.getElementById("gidModal");
    const gidBody = document.querySelector(".gid-body");

    if (enterBtn && stage && !enterBtn.dataset.wired) {
      enterBtn.dataset.wired = "1";
      enterBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openMuseumInside(stage);
      });
    }

    const closeBtn = document.getElementById("closeGidModal");
    if (closeBtn && stage && gidBody && !closeBtn.dataset.tourReset) {
      closeBtn.dataset.tourReset = "1";
      closeBtn.addEventListener("click", () => {
        stage.classList.remove("active");
        gidBody.style.display = "";
      });
    }

    if (modal) {
      const observer = new MutationObserver(() => {
        if (!modal.classList.contains("open")) {
          stage.classList.remove("active");
          if (gidBody) gidBody.style.display = "";
        }
      });
      observer.observe(modal, { attributes: true, attributeFilter: ["class"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(wireInsideButton, 150));
  } else {
    setTimeout(wireInsideButton, 150);
  }
})();

// ARA_GID_SAFE_PRESENTATION_TOUR_V26
(function () {
  document.addEventListener("click", (e) => {
    const link = e.target && e.target.closest ? e.target.closest("#museumExternalTourLink") : null;
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#" || href.trim() === "") {
      e.preventDefault();
      const sel = (typeof currentSelection !== "undefined" && currentSelection) ? currentSelection : { name: "Museum" };
      const q = encodeURIComponent(String(sel.name || "Museum").split("(")[0].trim());
      window.open("https://artsandculture.google.com/search?q=" + q, "_blank", "noopener,noreferrer");
    }
  });
})();

// ARA_GID_ZERO_BLOCK_INDOOR_TOUR_V27
(function () {
  function ensureLightbox() {
    let lb = document.getElementById("indoorLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "indoorLightbox";
      lb.className = "indoor-lightbox";
      lb.innerHTML =
        '<button type="button" class="indoor-lightbox-close" id="indoorLightboxClose">Yopish Г—</button>' +
        '<img id="indoorLightboxImg" src="" alt="" />' +
        '<div id="indoorLightboxCap" class="indoor-lightbox-caption"></div>';
      document.body.appendChild(lb);

      document.getElementById("indoorLightboxClose").addEventListener("click", () => {
        lb.classList.remove("open");
      });
      lb.addEventListener("click", (e) => {
        if (e.target === lb) lb.classList.remove("open");
      });
    }
    return lb;
  }

  document.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest(".museum-walk-card") : null;
    if (card) {
      const img = card.querySelector("img");
      const cap = card.querySelector(".museum-walk-cap");
      if (img && img.src) {
        const lb = ensureLightbox();
        document.getElementById("indoorLightboxImg").src = img.src;
        document.getElementById("indoorLightboxCap").textContent = cap ? cap.textContent : "";
        lb.classList.add("open");
      }
      return;
    }

    const link = e.target && e.target.closest ? e.target.closest("#museumExternalTourLink") : null;
    if (link) {
      link.setAttribute("rel", "noreferrer noopener");
      const href = link.getAttribute("href") || "";
      if (href.includes("artsandculture.google.com/search")) {
        e.preventDefault();
        const sel = (typeof currentSelection !== "undefined" && currentSelection) ? currentSelection : { name: "Museum" };
        const q = encodeURIComponent(String(sel.name || "Museum").split("(")[0].trim());
        window.open("https://commons.wikimedia.org/w/index.php?search=" + q + "+interior&title=Special:MediaSearch&type=image", "_blank", "noreferrer,noopener");
      }
    }
  });
})();








// ARA_GID_DIVERSE_EXHIBITS_ROOM_V36
(function () {
  let roomState = null;
  let activeExhibit = null;

  const EXHIBIT_SLOTS = [
    {
      role: "Rangtasvir va manzara",
      desc: "Tabiat, shahar hayoti va yorug'lik o'yinini aks ettiruvchi rangtasvir asari. Kompozitsiya va rang muvozanati san'atshunoslik nuqtai nazaridan tahlil qilinadi."
    },
    {
      role: "Haykaltaroshlik va plastika",
      desc: "Marmar, bronza yoki toshdan ishlangan haykal va hajmli plastik shakl namunasi."
    },
    {
      role: "Ichki zal va galereya muhiti",
      desc: "Muzeyning ichki ko'rgazma maydoni, yorug'lik tizimi va ekspozitsiya tuzilishi."
    },
    {
      role: "Tarixiy va madaniy buyum",
      desc: "O'tmish davrlariga oid moddiy madaniyat, hunarmandchilik va an'ana namunasi."
    },
    {
      role: "Portret va inson qiyofasi",
      desc: "Tarixiy davr kishilari xarakteri, libosi va badiiy ifoda uslubi aks etgan asar."
    },
    {
      role: "Noyob kolleksiya asari",
      desc: "Muzey fondining eng e'tiborli va o'rganishga arziydigan eksponatlaridan biri."
    }
  ];

  const JUNK_WORDS = [
    "annual", "report", "book", "page", "cover", "title", "index",
    "catalog", "catalogue", "journal", "magazine", "leaflet", "brochure",
    "scan", "document", "text", "first", "attractions", "timetable",
    "schedule", "map", "plan", "diagram", "chart", "logo", "icon",
    "exterior", "facade", "building", "street", "aerial", "drone", "storage"
  ];

  const QUALITY_WORDS = [
    "painting", "landscape", "sculpture", "statue", "bust", "relief",
    "gallery", "interior", "hall", "portrait", "exhibition", "museum", "art", "vase"
  ];

  function evaluateDiverseQuality(item, width, height) {
    const text = ((item.caption || "") + " " + (item.url || "")).toLowerCase();
    for (const bad of JUNK_WORDS) {
      if (text.includes(bad)) return -100;
    }
    if (width && height) {
      if (width < 450 || height < 300) return -50;
      const ratio = width / height;
      if (ratio > 2.6 || ratio < 0.4) return -30;
    }
    let score = 0;
    for (const good of QUALITY_WORDS) {
      if (text.includes(good)) score += 3;
    }
    return score;
  }

  function buildDiverseBuckets(museumName, wikiTitle) {
    const base = String(wikiTitle || museumName || "").split("(")[0].trim();
    return [
      base + " landscape painting",
      base + " sculpture statue",
      base + " gallery interior hall",
      base + " portrait art"
    ];
  }

  async function fetchDiverseBuckets(museumName, wikiTitle) {
    const queries = buildDiverseBuckets(museumName, wikiTitle);
    const buckets = [];
    const globalSeen = new Set();

    for (const q of queries) {
      const bucket = [];
      try {
        const endpoint =
          "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
          "&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch=" + encodeURIComponent(q) +
          "&prop=imageinfo&iiprop=url|size&iiurlwidth=1280";
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
          for (const p of pages) {
            const ii = p.imageinfo && p.imageinfo[0];
            if (!ii) continue;
            const imgUrl = ii.thumburl || ii.url;
            if (!imgUrl || globalSeen.has(imgUrl)) continue;
            if (/\.(svg|pdf|tif|tiff|ogg|webm|djvu)$/i.test(imgUrl)) continue;

            const rawTitle = String(p.title || "")
              .replace(/^File:/i, "")
              .replace(/\.[^.]+$/, "")
              .replace(/_/g, " ");

            const score = evaluateDiverseQuality({ url: imgUrl, caption: rawTitle }, ii.width || 0, ii.height || 0);
            if (score < 0) continue;

            globalSeen.add(imgUrl);
            bucket.push({ url: imgUrl, caption: rawTitle, score });
          }
        }
      } catch (_) {}
      bucket.sort((a, b) => b.score - a.score);
      buckets.push(bucket);
    }

    // Round-robin: har bir yo'nalishdan navbat bilan bittadan olib, bir xillikni kamaytiramiz
    const interleaved = [];
    let added = true;
    let idx = 0;
    while (added && interleaved.length < 16) {
      added = false;
      for (const b of buckets) {
        if (idx < b.length) {
          interleaved.push(b[idx]);
          added = true;
        }
      }
      idx++;
    }
    return interleaved;
  }

  function makeVariedFallbackUrl(museumName, idx) {
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 640;
    const ctx = c.getContext("2d");

    const palettes = [
      ["#1a2234", "#2d3b59", "#f59e0b"],
      ["#2a1d19", "#47312a", "#eab308"],
      ["#152826", "#234440", "#38bdf8"],
      ["#261a2b", "#402c49", "#fbbf24"],
      ["#1d261c", "#324230", "#a3e635"],
      ["#292018", "#47382a", "#fb923c"]
    ];
    const p = palettes[idx % palettes.length];
    const g = ctx.createLinearGradient(0, 0, 960, 640);
    g.addColorStop(0, p[0]);
    g.addColorStop(1, p[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 960, 640);

    // Har bir indeksda turlicha geometrik kompozitsiya
    ctx.strokeStyle = p[2];
    ctx.lineWidth = 3;
    if (idx % 3 === 0) {
      ctx.strokeRect(36, 36, 888, 568);
      ctx.beginPath();
      ctx.arc(730, 320, 130, 0, Math.PI * 2);
      ctx.stroke();
    } else if (idx % 3 === 1) {
      ctx.beginPath();
      ctx.moveTo(480, 120);
      ctx.lineTo(790, 480);
      ctx.lineTo(170, 480);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeRect(120, 150, 720, 340);
      ctx.beginPath();
      ctx.moveTo(120, 320);
      ctx.lineTo(840, 320);
      ctx.stroke();
    }

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText((museumName || "Muzey zali").slice(0, 36), 62, 102);

    ctx.fillStyle = p[2];
    ctx.font = "600 22px sans-serif";
    ctx.fillText(EXHIBIT_SLOTS[idx % EXHIBIT_SLOTS.length].role, 62, 146);

    ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
    ctx.font = "19px sans-serif";
    ctx.fillText("Batafsil izoh va AI suhbat uchun rasmni bosing", 62, 564);

    return c.toDataURL("image/png");
  }

  function buildDiverseSlides(items, sel) {
    const museumName = (sel && sel.name) ? sel.name : "Muzey zali";
    const baseDetail = (sel && sel.detail) ? sel.detail : "";
    const usable = Array.isArray(items) ? items.slice(0, 12) : [];

    const total = 12;
    const slides = [];
    for (let i = 0; i < total; i++) {
      const slot = EXHIBIT_SLOTS[i % EXHIBIT_SLOTS.length];
      const item = usable[i] || null;
      const src = item ? item.url : makeVariedFallbackUrl(museumName, i);
      const cap = item ? item.caption : (slot.role + " #" + (i + 1));

      const fullInfo = baseDetail
        ? (slot.desc + "\n\n" + museumName + " haqida: " + baseDetail)
        : slot.desc;

      const img = new Image();
      img.referrerPolicy = "no-referrer";
      img.decoding = "async";
      img.src = src;
      img.onerror = () => {
        img.src = makeVariedFallbackUrl(museumName, i);
      };

      slides.push({
        img,
        hdUrl: src,
        cap,
        role: slot.role,
        info: fullInfo,
        museumName,
        index: i + 1
      });
    }
    return slides;
  }

  function appendExhibitBubble(role, text) {
    const log = document.getElementById("exhibitAiLog");
    if (!log) return null;
    const div = document.createElement("div");
    div.className = "chat-bubble " + (role === "user" ? "user" : "ai");
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  async function askExhibitAI(question, exhibit) {
    const exName = (exhibit && exhibit.cap) ? exhibit.cap : "Eksponat";
    const mName = (exhibit && exhibit.museumName) ? exhibit.museumName : "Muzey";
    const exInfo = (exhibit && exhibit.info) ? exhibit.info : "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place: mName + " вЂ” " + exName,
          question: "Eksponat tavsifi: " + exInfo + "\n\nFoydalanuvchi savoli shu rasm/eksponat yuzasidan: " + question
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && (data.reply || data.answer || data.text)) {
          return String(data.reply || data.answer || data.text).trim();
        }
      }
    } catch (_) {}

    return (
      '"' + exName + '" (' + mName + ") yuzasidan tahlil: " +
      (exInfo ? exInfo.split("\n\n")[0] + " " : "") +
      'Sizning "' + question + '" savolingizga ko\'ra, ushbu eksponat muzey kolleksiyasidagi badiiy va tarixiy qatlamni ochib beradi.'
    );
  }

  function showExhibitInfo(item, museumName) {
    activeExhibit = item;
    const card = document.getElementById("exhibitDetailCard");
    const titleEl = document.getElementById("exhibitDetailTitle");
    const textEl = document.getElementById("exhibitDetailText");
    const logEl = document.getElementById("exhibitAiLog");
    const inputEl = document.getElementById("exhibitAiInput");
    if (!card || !titleEl || !textEl || !item) return;

    titleEl.textContent = "#" + item.index + " вЂў " + (item.cap || "Eksponat") + " вЂ” " + museumName;

    let previewImg = document.getElementById("exhibitHdPreview");
    if (!previewImg) {
      previewImg = document.createElement("img");
      previewImg.id = "exhibitHdPreview";
      previewImg.style.cssText =
        "width:100%;max-height:340px;object-fit:contain;border-radius:10px;background:#020617;border:1px solid rgba(255,255,255,0.16);margin-bottom:6px;";
      textEl.parentNode.insertBefore(previewImg, textEl);
    }
    previewImg.src = (item.img && item.img.src) ? item.img.src : item.hdUrl;
    previewImg.alt = item.cap || "Eksponat";

    textEl.textContent = item.info || "";
    if (logEl) {
      logEl.innerHTML = "";
      appendExhibitBubble("ai", '"' + (item.cap || "Eksponat") + "\" asari yuzasidan savol bering вЂ” shu eksponat haqida AI tahlil beraman.");
    }
    card.classList.add("open");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (inputEl) inputEl.focus();
  }

  function drawRoomFrame() {
    if (!roomState || !roomState.canvas || !roomState.ctx) return;
    const { canvas, ctx, slides, offsetX, zoomStep, museumName, dpr } = roomState;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, w, h);

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.64);
    skyGrad.addColorStop(0, "#151a24");
    skyGrad.addColorStop(1, "#2b2520");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.64);

    for (let s = 0; s < 4; s++) {
      const sx = w * (0.2 + s * 0.2);
      const spot = ctx.createLinearGradient(sx, 0, sx, h * 0.64);
      spot.addColorStop(0, "rgba(255, 244, 214, 0.14)");
      spot.addColorStop(1, "rgba(255, 244, 214, 0)");
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.moveTo(sx - 18, 0);
      ctx.lineTo(sx + 18, 0);
      ctx.lineTo(sx + 95, h * 0.64);
      ctx.lineTo(sx - 95, h * 0.64);
      ctx.closePath();
      ctx.fill();
    }

    const floorGrad = ctx.createLinearGradient(0, h * 0.64, 0, h);
    floorGrad.addColorStop(0, "#3d352e");
    floorGrad.addColorStop(1, "#1c1815");
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, h * 0.64, w, h * 0.36);

    ctx.strokeStyle = "rgba(255, 245, 225, 0.08)";
    ctx.lineWidth = 1;
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + i * 26, h * 0.64);
      ctx.lineTo(w * 0.5 + i * 135, h);
      ctx.stroke();
    }

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText((museumName || "Muzey zali") + " вЂ” Turli yo'nalishdagi HD eksponatlar (Chapga/O'ngga yuring)", 18, 28);

    const cardW = Math.min(205, Math.max(145, Math.floor((w - 110) / 4) * zoomStep));
    const cardH = Math.floor(cardW * 0.74);
    const topY = Math.floor(h * 0.15);
    const gap = 20;
    const maxOffset = Math.max(0, slides.length * (cardW + gap) - (w - 40));
    roomState.offsetX = Math.max(0, Math.min(maxOffset, offsetX));

    const startX = 22 - roomState.offsetX;
    roomState.hitBoxes = [];

    slides.forEach((s, idx) => {
      const x = startX + idx * (cardW + gap);
      const y = topY;
      if (x + cardW < -60 || x > w + 60) return;

      ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
      ctx.fillRect(x + 5, y + 7, cardW, cardH);

      ctx.fillStyle = "#d97706";
      ctx.fillRect(x - 4, y - 4, cardW + 8, cardH + 8);

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(x, y, cardW, cardH);

      if (s.img && s.img.complete && s.img.naturalWidth > 0) {
        const iw = s.img.naturalWidth;
        const ih = s.img.naturalHeight;
        const targetW = cardW - 6;
        const targetH = cardH - 6;
        const scale = Math.max(targetW / iw, targetH / ih);
        const sw = targetW / scale;
        const sh = targetH / scale;
        const sx = (iw - sw) * 0.5;
        const sy = (ih - sh) * 0.5;
        ctx.drawImage(s.img, sx, sy, sw, sh, x + 3, y + 3, targetW, targetH);
      }

      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      ctx.fillRect(x, y + cardH - 25, cardW, 25);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "11px sans-serif";
      ctx.fillText("#" + s.index + " " + String(s.cap || "").slice(0, 22), x + 7, y + cardH - 8);

      roomState.hitBoxes.push({ x, y, w: cardW, h: cardH, item: s });
    });

    ctx.restore();
  }

  async function renderExhibitsInsideRoom(bodyEl, sel) {
    const museumName = (sel && sel.name) ? sel.name : "Muzey zali";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = 860;
    const logicalH = 450;

    bodyEl.innerHTML =
      '<div class="museum-3d-viewport" id="museum3dViewport">' +
        '<canvas id="museumRoomCanvas" width="' + (logicalW * dpr) + '" height="' + (logicalH * dpr) + '"></canvas>' +
        '<div class="museum-3d-hud">' +
          '<div class="museum-3d-caption" id="museum3dCaption">' +
            museumName + " вЂ” Turli yo'nalishdagi eksponatlar yuklandi. Rasmni bosing, HD ko'rinish va AI suhbat ochiladi." +
          '</div>' +
          '<div class="museum-3d-move-pad">' +
            '<button type="button" data-step="left">в—Ђ Chapga</button>' +
            '<button type="button" data-step="right">O\'ngga в–¶</button>' +
            '<button type="button" data-step="in">Yaqinlash +</button>' +
            '<button type="button" data-step="out">Uzoqlash в€’</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="exhibitDetailCard" class="exhibit-detail-card">' +
        '<div class="exhibit-detail-head">' +
          '<div id="exhibitDetailTitle" class="exhibit-detail-title"></div>' +
          '<button type="button" id="exhibitDetailClose" class="exhibit-detail-close">Yopish</button>' +
        '</div>' +
        '<div id="exhibitDetailText" class="exhibit-detail-text"></div>' +
        '<div class="exhibit-ai-box">' +
          '<div id="exhibitAiLog" class="exhibit-ai-log"></div>' +
          '<form id="exhibitAiForm" class="exhibit-ai-form">' +
            '<input id="exhibitAiInput" type="text" placeholder="Ushbu HD eksponat haqida AI ga savol bering..." required />' +
            '<button type="submit">AI ga so\'rash</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    const canvas = document.getElementById("museumRoomCanvas");
    const captionEl = document.getElementById("museum3dCaption");
    const closeCardBtn = document.getElementById("exhibitDetailClose");
    const detailCard = document.getElementById("exhibitDetailCard");
    const aiForm = document.getElementById("exhibitAiForm");
    const aiInput = document.getElementById("exhibitAiInput");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (closeCardBtn && detailCard) {
      closeCardBtn.addEventListener("click", () => detailCard.classList.remove("open"));
    }

    if (aiForm && aiInput) {
      aiForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const q = aiInput.value.trim();
        if (!q) return;
        aiInput.value = "";
        appendExhibitBubble("user", q);
        const thinkingBubble = appendExhibitBubble("ai", "Tahlil tayyorlanmoqda...");
        const answer = await askExhibitAI(q, activeExhibit);
        if (thinkingBubble) {
          thinkingBubble.textContent = answer;
        } else {
          appendExhibitBubble("ai", answer);
        }
      });
    }

    const diverseItems = await fetchDiverseBuckets(museumName, sel && sel.wiki ? sel.wiki : "");
    const slides = buildDiverseSlides(diverseItems, sel);

    roomState = {
      canvas,
      ctx,
      slides,
      offsetX: 0,
      zoomStep: 1,
      museumName,
      dpr,
      hitBoxes: []
    };

    slides.forEach((s) => {
      if (s.img) {
        s.img.addEventListener("load", drawRoomFrame);
      }
    });

    drawRoomFrame();

    const viewport = document.getElementById("museum3dViewport");
    viewport.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!roomState) return;
        const act = btn.dataset.step;
        if (act === "left") roomState.offsetX -= 220;
        if (act === "right") roomState.offsetX += 220;
        if (act === "in") roomState.zoomStep = Math.min(1.3, Number((roomState.zoomStep + 0.1).toFixed(2)));
        if (act === "out") roomState.zoomStep = Math.max(0.85, Number((roomState.zoomStep - 0.1).toFixed(2)));
        drawRoomFrame();
      });
    });

    canvas.addEventListener("click", (e) => {
      if (!roomState || !roomState.hitBoxes) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = logicalW / (rect.width || logicalW);
      const scaleY = logicalH / (rect.height || logicalH);
      const px = (e.clientX - rect.left) * scaleX;
      const py = (e.clientY - rect.top) * scaleY;

      for (const box of roomState.hitBoxes) {
        if (px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h) {
          if (captionEl) captionEl.textContent = "#" + box.item.index + " вЂў " + (box.item.cap || museumName);
          showExhibitInfo(box.item, museumName);
          break;
        }
      }
    });
  }

  function wireDiverseExhibitsRoom() {
    const enterBtn = document.getElementById("enterMuseumInsideBtn");
    const stage = document.getElementById("museumInsideStage");
    const gidBody = document.querySelector(".gid-body");
    const extLink = document.getElementById("museumExternalTourLink");

    if (extLink) extLink.remove();
    if (!enterBtn || !stage) return;

    enterBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (gidBody) gidBody.style.display = "none";
      stage.classList.add("active");

      const bodyEl = document.getElementById("museumInsideBody");
      const titleEl = document.getElementById("museumInsideTitle");
      const sel = (typeof currentSelection !== "undefined" && currentSelection) ? currentSelection : { name: "Muzey zali", wiki: "" };
      if (titleEl) titleEl.textContent = sel.name + " вЂ” Turli yo'nalishdagi HD Eksponatlar";
      if (bodyEl) {
        await renderExhibitsInsideRoom(bodyEl, sel);
      }
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(wireDiverseExhibitsRoom, 200));
  } else {
    setTimeout(wireDiverseExhibitsRoom, 200);
  }
})();

// ARA_GID_EXTERIOR_OBIDA_ONLY_V37
(function () {
let activeEx = null;

function appendBubble(role, text) {
const log = document.getElementById("exhibitAiLog");
if (!log) return null;
const div = document.createElement("div");
div.className = "chat-bubble " + (role === "user" ? "user" : "ai");
div.textContent = text;
log.appendChild(div);
log.scrollTop = log.scrollHeight;
return div;
}

async function askAI(question, item) {
const title = (item && item.title) ? item.title : "Obida";
const place = (item && item.place) ? item.place : "Joy";
const info = (item && item.info) ? item.info : "";
try {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      place: place + " вЂ” " + title,
      question: "Ma'lumot: " + info + "\n\nSavol: " + question
    })
  });
  if (res.ok) {
    const data = await res.json();
    if (data && (data.reply || data.answer || data.text)) {
      return String(data.reply || data.answer || data.text).trim();
    }
  }
} catch (_) {}
return '"' + title + '" (' + place + ') yuzasidan: ' + (info || "Ushbu obida haqida batafsil ma'lumot.") + ' Savolingiz: "' + question + '".';
}

async function fetchExteriorPhotos(placeName, wikiTitle) {
const clean = String(wikiTitle || placeName || "").split("(")[0].trim();
const queries = [
  clean,
  clean + " Andijon",
  clean + " architecture exterior"
];
const found = [];
const seen = new Set();

for (const q of queries) {
  if (!q) continue;
  try {
    const url =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
      "&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=" + encodeURIComponent(q) +
      "&prop=imageinfo&iiprop=url|size&iiurlwidth=1280";
    const r = await fetch(url);
    if (!r.ok) continue;
    const j = await r.json();
    const pages = (j && j.query && j.query.pages) ? Object.values(j.query.pages) : [];
    for (const p of pages) {
      const ii = p.imageinfo && p.imageinfo[0];
      if (!ii) continue;
      const imgUrl = ii.thumburl || ii.url;
      if (!imgUrl || seen.has(imgUrl)) continue;
      if (/\.(svg|pdf|tif|tiff|ogg|webm|djvu)$/i.test(imgUrl)) continue;
      if ((ii.width || 0) < 350 || (ii.height || 0) < 220) continue;

      const title = String(p.title || "")
        .replace(/^File:/i, "")
        .replace(/\.[^.]+$/, "")
        .replace(/_/g, " ");

      seen.add(imgUrl);
      found.push({ url: imgUrl, title });
    }
  } catch (_) {}
}
return found;
}

function showSelectedPhotoInfo(item, placeName, baseDetail) {
activeEx = {
  title: item.title,
  place: placeName,
  info: baseDetail || (item.title + " вЂ” " + placeName + " ko'rinishi.")
};
const card = document.getElementById("exhibitDetailCard");
const titleEl = document.getElementById("exhibitDetailTitle");
const textEl = document.getElementById("exhibitDetailText");
const logEl = document.getElementById("exhibitAiLog");
if (!card || !titleEl || !textEl) return;

titleEl.textContent = item.title + " вЂ” " + placeName;

let prev = document.getElementById("exhibitHdPreview");
if (!prev) {
  prev = document.createElement("img");
  prev.id = "exhibitHdPreview";
  prev.style.cssText = "width:100%;max-height:340px;object-fit:contain;border-radius:10px;background:#020617;margin-bottom:6px;";
  textEl.parentNode.insertBefore(prev, textEl);
}
prev.src = item.url;
prev.alt = item.title;

textEl.textContent = activeEx.info;
if (logEl) {
  logEl.innerHTML = "";
  appendBubble("ai", '"' + item.title + "\" rasmi yuzasidan savol bering вЂ” shu obida/tasvir bo'yicha javob beraman.");
}
card.classList.add("open");
card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function renderExteriorOnlyView(bodyEl, sel) {
const placeName = (sel && sel.name) ? sel.name : "Obida";
const baseDetail = (sel && sel.detail) ? sel.detail : "";

bodyEl.innerHTML =
  '<div id="exteriorPhotoGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;padding:8px 0;"></div>' +
  '<div id="exhibitDetailCard" class="exhibit-detail-card">' +
    '<div class="exhibit-detail-head">' +
      '<div id="exhibitDetailTitle" class="exhibit-detail-title"></div>' +
      '<button type="button" id="exhibitDetailClose" class="exhibit-detail-close">Yopish</button>' +
    '</div>' +
    '<div id="exhibitDetailText" class="exhibit-detail-text"></div>' +
    '<div class="exhibit-ai-box">' +
      '<div id="exhibitAiLog" class="exhibit-ai-log"></div>' +
      '<form id="exhibitAiForm" class="exhibit-ai-form">' +
        '<input id="exhibitAiInput" type="text" placeholder="Ushbu rasm yuzasidan AI ga savol bering..." required />' +
        '<button type="submit">AI ga so\'rash</button>' +
      '</form>' +
    '</div>' +
  '</div>';

const grid = document.getElementById("exteriorPhotoGrid");
const closeBtn = document.getElementById("exhibitDetailClose");
const detailCard = document.getElementById("exhibitDetailCard");
const aiForm = document.getElementById("exhibitAiForm");
const aiInput = document.getElementById("exhibitAiInput");

if (closeBtn && detailCard) {
  closeBtn.addEventListener("click", () => detailCard.classList.remove("open"));
}
if (aiForm && aiInput) {
  aiForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;
    aiInput.value = "";
    appendBubble("user", q);
    const b = appendBubble("ai", "Javob tayyorlanmoqda...");
    const ans = await askAI(q, activeEx);
    if (b) b.textContent = ans;
  });
}

const photos = await fetchExteriorPhotos(placeName, sel && sel.wiki ? sel.wiki : "");
if (!grid) return;

// Mavzuga mos rasm topilmasa, soxta rasm chiqarmaymiz
if (!photos.length) {
  grid.innerHTML = '<div class="photo-empty">Bu obyekt uchun mos tashqi rasm topilmadi.</div>';
  return;
}

photos.forEach((p) => {
  const card = document.createElement("div");
  card.className = "museum-walk-card";
  card.style.cssText = "background:#0f172a;border:1px solid rgba(255,255,255,0.14);border-radius:10px;overflow:hidden;cursor:pointer;";

  const img = document.createElement("img");
  img.referrerPolicy = "no-referrer";
  img.decoding = "async";
  img.src = p.url;
  img.alt = p.title;
  img.style.cssText = "width:100%;height:170px;object-fit:cover;display:block;";

  // Yuklanmagan rasmni ko'rsatmasdan olib tashlaymiz
  img.onerror = () => {
    card.remove();
  };

  const cap = document.createElement("div");
  cap.style.cssText = "padding:8px 10px;font-size:12px;color:#f1f5f9;";
  cap.textContent = p.title;

  card.appendChild(img);
  card.appendChild(cap);
  card.addEventListener("click", () => showSelectedPhotoInfo(p, placeName, baseDetail));
  grid.appendChild(card);
});
}

function bindExteriorButton() {
const enterBtn = document.getElementById("enterMuseumInsideBtn");
const stage = document.getElementById("museumInsideStage");
const gidBody = document.querySelector(".gid-body");
if (!enterBtn || !stage) return;

enterBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  if (gidBody) gidBody.style.display = "none";
  stage.classList.add("active");

  const bodyEl = document.getElementById("museumInsideBody");
  const titleEl = document.getElementById("museumInsideTitle");
  const sel = (typeof currentSelection !== "undefined" && currentSelection) ? currentSelection : { name: "Obida", wiki: "" };
  if (titleEl) titleEl.textContent = sel.name + " вЂ” Ko'rinish va ma'lumot";
  if (bodyEl) {
    await renderExteriorOnlyView(bodyEl, sel);
  }
}, true);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", () => setTimeout(bindExteriorButton, 250));
} else {
setTimeout(bindExteriorButton, 250);
}
})();

// ARA_GID_DIRECT_SMART_EXHIBIT_ANSWER_V38
(function () {
  function extractArtistFromTitle(title) {
    const t = String(title || "");
    const m = t.match(/\bby\s+([A-Z][A-Za-z\s.'-]+?)(?:,|\s+called|\s+c\.|\s+-|\s+\()/);
    return m ? m[1].trim() : "";
  }

  window.__araSmartExhibitAnswer = async function (question, exhibit) {
    const exName = (exhibit && exhibit.cap) ? exhibit.cap : "Eksponat";
    const mName = (exhibit && exhibit.museumName) ? exhibit.museumName : "Muzey";
    const exInfo = (exhibit && exhibit.info) ? exhibit.info : "";
    const detectedArtist = extractArtistFromTitle(exName);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place: mName + " вЂ” " + exName,
          question:
            "Faqat foydalanuvchi savoliga aniq va qisqa javob ber. Keraksiz umumiy shablon gap yozma.\n" +
            "Eksponat/rasm nomi: " + exName + "\n" +
            (detectedArtist ? ("Nomida ko'rsatilgan muallif: " + detectedArtist + "\n") : "") +
            "Kontekst: " + exInfo + "\n" +
            "Savol: " + question
        })
      });
      if (res.ok) {
        const data = await res.json();
        const ans = data && (data.reply || data.answer || data.text || data.message);
        if (ans && String(ans).trim()) return String(ans).trim();
      }
    } catch (_) {}

    const qLow = String(question || "").toLowerCase();
    if (qLow.includes("kim") || qLow.includes("muallif") || qLow.includes("chizgan") || qLow.includes("yaratgan")) {
      if (detectedArtist) {
        return 'Ushbu asar sarlavhasiga ko\'ra "' + detectedArtist + '" tomonidan yaratilgan ("' + exName + '").';
      }
      return '"' + exName + '" eksponati bo\'yicha aniq muallif nomi sarlavhada ko\'rsatilmagan; bu tasvir ' + mName + " kolleksiyasi kontekstida keltirilgan.";
    }

    return '"' + exName + '" haqida: ' + (exInfo.split("\n\n")[0] || "Ushbu eksponat muzey kolleksiyasiga oid badiiy/tarixiy manba hisoblanadi.");
  };

  document.addEventListener("submit", async (e) => {
    const form = e.target && e.target.id === "exhibitAiForm" ? e.target : null;
    if (!form) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    const input = document.getElementById("exhibitAiInput");
    const log = document.getElementById("exhibitAiLog");
    if (!input || !log) return;

    const q = input.value.trim();
    if (!q) return;
    input.value = "";

    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user";
    userBubble.textContent = q;
    log.appendChild(userBubble);

    const aiBubble = document.createElement("div");
    aiBubble.className = "chat-bubble ai";
    aiBubble.textContent = "Javob aniqlanmoqda...";
    log.appendChild(aiBubble);
    log.scrollTop = log.scrollHeight;

    const titleEl = document.getElementById("exhibitDetailTitle");
    const textEl = document.getElementById("exhibitDetailText");
    const headerTitle = (titleEl && titleEl.textContent) ? titleEl.textContent : "Eksponat";
    const capPart = headerTitle.includes("вЂў") ? headerTitle.split("вЂў")[1].split("вЂ”")[0].trim() : headerTitle;
    const museumPart = headerTitle.includes("вЂ”") ? headerTitle.split("вЂ”").pop().trim() : "Muzey";

    const reply = await window.__araSmartExhibitAnswer(q, {
      cap: capPart,
      museumName: museumPart,
      info: textEl ? textEl.textContent : ""
    });
    aiBubble.textContent = reply;
    log.scrollTop = log.scrollHeight;
  }, true);
})();

// ARA_GID_STRICT_CONTEXT_QA_V39
(function () {
  // O'zingiz tekshirib kiritadigan ma'lumotlar uchun alohida, chalkashmaydigan obyekt:
  // Masalan: "Davlat Ermitaj muzeyi (Sankt-Peterburg, Rossiya)": { summary: "...", year: "1764" }
  window.ARA_GID_VERIFIED_FACTS = window.ARA_GID_VERIFIED_FACTS || {};

  function extractYearFromText(text) {
    const m = String(text || "").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
    return m ? m[1] : "";
  }

  function extractArtistFromText(text) {
    const t = String(text || "");
    const m = t.match(/\bby\s+([A-Z][A-Za-z\s.'вЂ™-]+?)(?:,|\s+called|\s+c\.|\s+-|\s+\(|$)/);
    return m ? m[1].trim() : "";
  }

  function getActiveContext() {
    const titleEl = document.getElementById("exhibitDetailTitle");
    const textEl = document.getElementById("exhibitDetailText");
    const headerTitle = (titleEl && titleEl.textContent) ? titleEl.textContent.trim() : "";

    // Format: "#1 вЂў Sarlavha вЂ” Muzey nomi" yoki "Sarlavha вЂ” Muzey nomi"
    let cap = headerTitle;
    let museum = "";
    if (headerTitle.includes("вЂ”")) {
      const idx = headerTitle.lastIndexOf("вЂ”");
      museum = headerTitle.slice(idx + 1).trim();
      cap = headerTitle.slice(0, idx).trim();
    }
    if (cap.includes("вЂў")) {
      cap = cap.split("вЂў").slice(1).join("вЂў").trim();
    }

    const detail = (textEl && textEl.textContent) ? textEl.textContent.trim() : "";
    const verified = (museum && window.ARA_GID_VERIFIED_FACTS[museum])
      ? window.ARA_GID_VERIFIED_FACTS[museum]
      : null;

    return {
      cap: cap || "Tanlangan rasm",
      museum: museum || ((typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) ? currentSelection.name : "Muzey"),
      detail,
      verified
    };
  }

  async function answerStrictlyInContext(question, ctx) {
    const q = String(question || "").trim();
    const qLow = q.toLowerCase();
    const yearInCap = extractYearFromText(ctx.cap);
    const artistInCap = extractArtistFromText(ctx.cap);
    const verifiedYear = ctx.verified && ctx.verified.year ? String(ctx.verified.year) : "";
    const verifiedArtist = ctx.verified && ctx.verified.artist ? String(ctx.verified.artist) : "";

    // 1. Yil haqida savol
    if (qLow.includes("nechanchi yil") || qLow.includes("qachon") || qLow.includes("yil")) {
      const y = yearInCap || verifiedYear;
      if (y) {
        return '"' + ctx.cap + '" (' + ctx.museum + ") bo'yicha ko'rsatilgan yil: " + y + "-yil.";
      }
      return '"' + ctx.cap + '" (' + ctx.museum + ") nomida yoki kiritilgan ma'lumotda aniq yaratilgan yil ko'rsatilmagan.";
    }

    // 2. Muallif / kim yaratgani haqida savol
    if (qLow.includes("kim") || qLow.includes("muallif") || qLow.includes("chizgan") || qLow.includes("yaratgan")) {
      const a = artistInCap || verifiedArtist;
      if (a) {
        return '"' + ctx.cap + '" (' + ctx.museum + ") asarining muallifi: " + a + ".";
      }
      return '"' + ctx.cap + '" (' + ctx.museum + ") tasvirida aniq muallif nomi ko'rsatilmagan.";
    }

    // 3. Boshqa savollar uchun faqat shu rasm va shu muzey kontekstida /api/chat ga murojaat
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place: ctx.museum,
          question:
            "Faqat quyidagi rasm va muzeyga oid ma'lumot asosida javob ber. Boshqa rasm yoki boshqa muzey bilan aralashtirma.\n" +
            "Muzey: " + ctx.museum + "\n" +
            "Rasm/eksponat nomi: " + ctx.cap + "\n" +
            (ctx.verified && ctx.verified.summary ? ("Tasdiqlangan ma'lumot: " + ctx.verified.summary + "\n") : "") +
            "Kontekst: " + ctx.detail + "\n" +
            "Savol: " + q
        })
      });
      if (res.ok) {
        const data = await res.json();
        const ans = data && (data.reply || data.answer || data.text || data.message);
        if (ans && String(ans).trim()) return String(ans).trim();
      }
    } catch (_) {}

    if (ctx.verified && ctx.verified.summary) {
      return ctx.museum + " (" + ctx.cap + "): " + ctx.verified.summary;
    }
    return '"' + ctx.cap + '" (' + ctx.museum + ") bo'yicha ma'lumot: " + (ctx.detail.split("\n\n")[0] || "Ushbu obyekt haqida batafsil ma'lumot.");
  }

  function appendChatMsg(log, role, text) {
    const div = document.createElement("div");
    div.className = "chat-bubble " + (role === "user" ? "user" : "ai");
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  document.addEventListener("submit", async (e) => {
    const form = e.target && e.target.id === "exhibitAiForm" ? e.target : null;
    if (!form) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    const input = document.getElementById("exhibitAiInput");
    const log = document.getElementById("exhibitAiLog");
    if (!input || !log) return;

    const q = input.value.trim();
    if (!q) return;
    input.value = "";

    appendChatMsg(log, "user", q);
    const pending = appendChatMsg(log, "ai", "Javob tayyorlanmoqda...");

    const ctx = getActiveContext();
    const reply = await answerStrictlyInContext(q, ctx);
    pending.textContent = reply;
    log.scrollTop = log.scrollHeight;
  }, true);
})();

// ARA_GID_INSTANT_EXACT_QA_V40
(function () {
function parseArtist(title) {
const t = String(title || "");
const m = t.match(/\bby\s+(.+?)(?:\s*,\s*(?:c\.|ca\.|circa|1[0-9]{3}|20[0-2][0-9])|\s+c\.|\s+ca\.|\s+called\b|\s+oil\b|\s+on\b|\s+-\s+|\s+\(|$)/i);
return m ? m[1].trim() : "";
}

function parseYear(title) {
const m = String(title || "").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
return m ? m[1] : "";
}

function getCurrentExhibitCtx() {
const titleEl = document.getElementById("exhibitDetailTitle");
const textEl = document.getElementById("exhibitDetailText");
const rawTitle = (titleEl && titleEl.textContent) ? titleEl.textContent.trim() : "";

let cap = rawTitle;
let museum = "";
if (rawTitle.includes("вЂ”")) {
  const i = rawTitle.lastIndexOf("вЂ”");
  museum = rawTitle.slice(i + 1).trim();
  cap = rawTitle.slice(0, i).trim();
}
if (cap.includes("вЂў")) {
  cap = cap.split("вЂў").slice(1).join("вЂў").trim();
}

const detail = (textEl && textEl.textContent) ? textEl.textContent.trim() : "";
const artist = parseArtist(cap);
const year = parseYear(cap);

return {
  cap: cap || "Tanlangan asar",
  museum: museum || ((typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) ? currentSelection.name : "Muzey"),
  detail,
  artist,
  year
};
}

function buildExactFallback(question, ctx) {
const q = String(question || "").toLowerCase();

if (q.includes("mual") || q.includes("kim") || q.includes("chiz") || q.includes("yarat")) {
  if (ctx.artist) {
    return 'Ushbu rasm ("' + ctx.cap + '") muallifi вЂ” ' + ctx.artist + '.';
  }
  return '"' + ctx.cap + '" (' + ctx.museum + ") tasvirida muallif nomi ko'rsatilmagan.";
}

if (q.includes("yil") || q.includes("qachon") || q.includes("vaqt") || q.includes("asr")) {
  if (ctx.year) {
    return '"' + ctx.cap + '" asarida ko\'rsatilgan yil вЂ” ' + ctx.year + '-yil.';
  }
  return '"' + ctx.cap + '" (' + ctx.museum + ") bo'yicha aniq yaratilgan yil ko'rsatilmagan.";
}

if (q.includes("qayer") || q.includes("muzey") || q.includes("joy")) {
  return 'Hozir ko\'rib turgan bo\'limingiz: ' + ctx.museum + ' (tanlangan tasvir: "' + ctx.cap + '").';
}

return '"' + ctx.cap + '" (' + ctx.museum + ") bo'yicha ma'lumot: " + (ctx.detail.split("\n\n")[0] || "Ushbu eksponat muzey kolleksiyasiga oid asar.");
}

async function getExactAnswer(question, ctx) {
try {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: controller.signal,
    body: JSON.stringify({
      place: ctx.museum,
      question:
        "Faqat quyidagi rasm va muzeyga oid savolga qisqa va aniq javob ber.\n" +
        "Rasm/asar: " + ctx.cap + "\n" +
        (ctx.artist ? ("Muallif: " + ctx.artist + "\n") : "") +
        (ctx.year ? ("Yil: " + ctx.year + "\n") : "") +
        "Muzey: " + ctx.museum + "\n" +
        "Savol: " + question
    })
  });
  clearTimeout(timer);
  if (res.ok) {
    const data = await res.json();
    const ans = data && (data.reply || data.answer || data.text || data.message);
    if (ans && String(ans).trim()) {
      const textAns = String(ans).trim();
      // Agar AI javobi muallif so'ralganda "ko'rsatilmagan" desa, aniqlangan muallifni qo'yamiz
      if ((question.toLowerCase().includes("mual") || question.toLowerCase().includes("kim")) && ctx.artist && !textAns.toLowerCase().includes(ctx.artist.toLowerCase())) {
        return 'Ushbu rasm ("' + ctx.cap + '") muallifi вЂ” ' + ctx.artist + '. ' + textAns;
      }
      return textAns;
    }
  }
} catch (_) {}

return buildExactFallback(question, ctx);
}

function addMsg(log, role, text) {
const div = document.createElement("div");
div.className = "chat-bubble " + (role === "user" ? "user" : "ai");
div.textContent = text;
log.appendChild(div);
log.scrollTop = log.scrollHeight;
return div;
}

document.addEventListener("submit", async (e) => {
const form = e.target && e.target.id === "exhibitAiForm" ? e.target : null;
if (!form) return;
e.preventDefault();
e.stopImmediatePropagation();

const input = document.getElementById("exhibitAiInput");
const log = document.getElementById("exhibitAiLog");
if (!input || !log) return;

const q = input.value.trim();
if (!q) return;
input.value = "";

addMsg(log, "user", q);
const botMsg = addMsg(log, "ai", "Javob tayyorlanmoqda...");

const ctx = getCurrentExhibitCtx();
const ans = await getExactAnswer(q, ctx);
botMsg.textContent = ans;
log.scrollTop = log.scrollHeight;
}, true);
})();

// ARA_GID_FAST_AUTHOR_OVERRIDE_V41
(function () {
function findAuthor(str) {
const s = String(str || "");
const m = s.match(/\bby\s+([A-Z][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+(?:\s+[A-Z][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+){0,3})/);
return m ? m[1].trim() : "";
}

function findYear(str) {
const m = String(str || "").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
return m ? m[1] : "";
}

document.addEventListener("submit", function (e) {
const form = e.target && e.target.id === "exhibitAiForm" ? e.target : null;
if (!form) return;

const input = document.getElementById("exhibitAiInput");
const log = document.getElementById("exhibitAiLog");
const titleEl = document.getElementById("exhibitDetailTitle");
if (!input || !log) return;

const q = input.value.trim();
if (!q) return;
const qLow = q.toLowerCase();

const fullTitle = titleEl ? titleEl.textContent.trim() : "";
const author = findAuthor(fullTitle);
const year = findYear(fullTitle);

const isAuthorQ = qLow.includes("mual") || qLow.includes("kim") || qLow.includes("chiz") || qLow.includes("yarat");
const isYearQ = qLow.includes("yil") || qLow.includes("qachon") || qLow.includes("asr");

if ((isAuthorQ && author) || (isYearQ && year)) {
  e.preventDefault();
  e.stopImmediatePropagation();
  input.value = "";

  const u = document.createElement("div");
  u.className = "chat-bubble user";
  u.textContent = q;
  log.appendChild(u);

  const b = document.createElement("div");
  b.className = "chat-bubble ai";
  if (isAuthorQ && author) {
    b.textContent = "Ushbu asar muallifi: " + author + ".";
  } else if (isYearQ && year) {
    b.textContent = "Ushbu asar ko'rsatilgan yili: " + year + "-yil.";
  }
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
}
}, true);
})();

// ARA_GID_FORCE_EXACT_ANSWER_V42
(function () {
let busy = false;

function pickAuthor(sourceStr) {
const s = String(sourceStr || "");
const m = s.match(/\bby\s+([A-ZГЂ-Г–Г-Гћ][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+(?:\s+[A-ZГЂ-Г–Г-Гћa-zГЂ-Г–Г-Г¶Гё-Гї.'-]+){0,3})/);
if (!m) return "";
return m[1].replace(/\s+(?:State|Museum|Gallery|Oil|On|Canvas|c\.|ca\.)$/i, "").trim();
}

function pickYear(sourceStr) {
const m = String(sourceStr || "").match(/\b(1[4-9][0-9]{2}|20[0-2][0-9])\b/);
return m ? m[1] : "";
}

function buildAnswer(q, titleText, infoText, logText) {
const ql = String(q || "").toLowerCase();
const combined = [titleText, logText, infoText].filter(Boolean).join(" ");
const author = pickAuthor(titleText) || pickAuthor(logText) || pickAuthor(infoText);
const year = pickYear(titleText) || pickYear(logText) || pickYear(infoText);

if (ql.includes("mual") || ql.includes("kim") || ql.includes("chiz") || ql.includes("yarat") || ql.includes("rassom")) {
  if (author) return "Ushbu asar muallifi: " + author + ".";
  return "Ushbu rasm nomida aniq muallif ko'rsatilmagan.";
}

if (ql.includes("yil") || ql.includes("qachon") || ql.includes("asr") || ql.includes("sana")) {
  if (year) return "Ushbu asar bilan bog'liq yil: " + year + "-yil.";
  return "Ushbu tasvir bo'yicha aniq yil ko'rsatilmagan.";
}

if (ql.includes("muzey") || ql.includes("qayer") || ql.includes("joy")) {
  const mPart = titleText && titleText.includes("вЂ”") ? titleText.split("вЂ”").pop().trim() : "";
  if (mPart) return "Ushbu eksponat " + mPart + " bo'limida ko'rsatilgan.";
}

const cleanInfo = String(infoText || "").split("\n\n")[0].trim();
return cleanInfo || (titleText + " (" + combined.slice(0, 120) + ") haqida ma'lumot.");
}

async function handleAsk(ev) {
const form = document.getElementById("exhibitAiForm");
const input = document.getElementById("exhibitAiInput");
const log = document.getElementById("exhibitAiLog");
if (!form || !input || !log) return;

if (ev) {
  ev.preventDefault();
  if (typeof ev.stopImmediatePropagation === "function") ev.stopImmediatePropagation();
  if (typeof ev.stopPropagation === "function") ev.stopPropagation();
}

const q = input.value.trim();
if (!q || busy) return;
busy = true;
input.value = "";

const titleEl = document.getElementById("exhibitDetailTitle");
const textEl = document.getElementById("exhibitDetailText");
const titleText = titleEl ? titleEl.textContent.trim() : "";
const infoText = textEl ? textEl.textContent.trim() : "";
const logText = log ? log.textContent.trim() : "";

const userDiv = document.createElement("div");
userDiv.className = "chat-bubble user";
userDiv.textContent = q;
log.appendChild(userDiv);

const botDiv = document.createElement("div");
botDiv.className = "chat-bubble ai";
botDiv.textContent = buildAnswer(q, titleText, infoText, logText);
log.appendChild(botDiv);
log.scrollTop = log.scrollHeight;

busy = false;
}

document.addEventListener("submit", function (e) {
if (e.target && e.target.id === "exhibitAiForm") {
  handleAsk(e);
}
}, true);

document.addEventListener("click", function (e) {
const btn = e.target && e.target.closest ? e.target.closest("#exhibitAiForm button[type='submit']") : null;
if (btn) {
  handleAsk(e);
}
}, true);
})();

// ARA_GID_DISTINCT_QA_V43
(function () {
let lock = false;

function getAuthor(str) {
const m = String(str || "").match(/\bby\s+([A-ZГЂ-Г–Г-Гћ][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+(?:\s+[A-ZГЂ-Г–Г-Гћa-zГЂ-Г–Г-Г¶Гё-Гї.'-]+){0,3})/);
return m ? m[1].trim() : "";
}

function getYear(str) {
const m = String(str || "").match(/\b(1[4-9][0-9]{2}|20[0-2][0-9])\b/);
return m ? m[1] : "";
}

function getMuseumName(titleText) {
if (!titleText) return "Muzey";
return titleText.includes("вЂ”") ? titleText.split("вЂ”").pop().trim() : titleText;
}

function buildDistinctReply(q, titleText, infoText, logText) {
const ql = String(q || "").toLowerCase().trim();
const author = getAuthor(titleText) || getAuthor(logText) || getAuthor(infoText);
const year = getYear(titleText) || getYear(logText) || getYear(infoText);
const museum = getMuseumName(titleText);

if (ql.includes("yil") || ql.includes("qachon") || ql.includes("nechanchi") || ql.includes("asr") || ql.includes("sana")) {
  if (year) {
    return "Bu asar bilan bog'liq yil: " + year + "-yil.";
  }
  return "Ushbu rasm sarlavhasida yaratilgan yil ko'rsatilmagan (" + museum + " kolleksiyasiga oid tasvir).";
}

if (ql.includes("mual") || ql.includes("kim") || ql.includes("chiz") || ql.includes("yarat") || ql.includes("rassom")) {
  if (author) {
    return "Ushbu rasm muallifi: " + author + ".";
  }
  return "Ushbu rasm sarlavhasida muallif ismi ko'rsatilmagan (" + museum + " bo'limidagi tasvir).";
}

if (ql.includes("qayer") || ql.includes("muzey") || ql.includes("joy")) {
  return "Ushbu tasvir " + museum + " bo'limida ko'rsatilmoqda.";
}

const firstLine = String(infoText || "").split("\n\n")[0].trim();
return firstLine || (museum + " bo'limidagi ushbu rasm haqida ma'lumot.");
}

async function onFormSubmit(e) {
const form = e.target && e.target.id === "exhibitAiForm" ? e.target : null;
if (!form) return;

e.preventDefault();
if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
if (typeof e.stopPropagation === "function") e.stopPropagation();

const input = document.getElementById("exhibitAiInput");
const log = document.getElementById("exhibitAiLog");
if (!input || !log) return;

const q = input.value.trim();
if (!q || lock) return;
lock = true;
input.value = "";

const titleEl = document.getElementById("exhibitDetailTitle");
const textEl = document.getElementById("exhibitDetailText");
const titleText = titleEl ? titleEl.textContent.trim() : "";
const infoText = textEl ? textEl.textContent.trim() : "";
const logText = log ? log.textContent.trim() : "";

const u = document.createElement("div");
u.className = "chat-bubble user";
u.textContent = q;
log.appendChild(u);

const a = document.createElement("div");
a.className = "chat-bubble ai";
a.textContent = buildDistinctReply(q, titleText, infoText, logText);
log.appendChild(a);
log.scrollTop = log.scrollHeight;

lock = false;
}

document.addEventListener("submit", onFormSubmit, true);
document.addEventListener("click", function (e) {
const btn = e.target && e.target.closest ? e.target.closest("#exhibitAiForm button[type='submit']") : null;
if (btn) onFormSubmit(e);
}, true);
})();

// ARA_GID_CLEAN_FORM_OVERRIDE_V44
(function () {
function extractAuthor(text) {
const s = String(text || "");
const m1 = s.match(/\bby\s+([A-ZГЂ-Г–Г-Гћ][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+(?:\s+[A-ZГЂ-Г–Г-Гћa-zГЂ-Г–Г-Г¶Гё-Гї.'-]+){0,3})/);
if (m1) return m1[1].trim();
const m2 = s.match(/^(Rembrandt(?:\s+van\s+Rijn)?|Claude\s+Monet|Vincent\s+van\s+Gogh|Paul\s+Weber|Roelant\s+Savery|Leonardo\s+da\s+Vinci|Michelangelo|Raphael|Rubens)\b/i);
return m2 ? m2[1].trim() : "";
}

function extractYear(text) {
const m = String(text || "").match(/\b(1[4-9][0-9]{2}|20[0-2][0-9])\b/);
return m ? m[1] : "";
}

function computeReply(question) {
const q = String(question || "").trim();
const ql = q.toLowerCase();

const titleEl = document.getElementById("exhibitDetailTitle");
const textEl = document.getElementById("exhibitDetailText");
const logEl = document.getElementById("exhibitAiLog");

const titleText = titleEl ? titleEl.textContent.trim() : "";
const infoText = textEl ? textEl.textContent.trim() : "";
const logText = logEl ? logEl.textContent.trim() : "";
const allText = [titleText, logText, infoText].filter(Boolean).join(" | ");

const author = extractAuthor(allText);
const year = extractYear(allText);
const museum = titleText.includes("вЂ”") ? titleText.split("вЂ”").pop().trim() : "Muzey";

if (ql.includes("yil") || ql.includes("qachon") || ql.includes("nechanchi") || ql.includes("asr") || ql.includes("sana")) {
  if (year) {
    return "Ushbu asar bilan bog'liq yil: " + year + "-yil.";
  }
  return "Ushbu rasm sarlavhasida yaratilgan aniq yil ko'rsatilmagan (" + museum + ").";
}

if (ql.includes("mual") || ql.includes("kim") || ql.includes("chiz") || ql.includes("yarat") || ql.includes("rassom")) {
  if (author) {
    return "Ushbu asar muallifi: " + author + ".";
  }
  return "Ushbu rasm sarlavhasida muallif ismi ko'rsatilmagan (" + museum + ").";
}

if (ql.includes("qayer") || ql.includes("muzey") || ql.includes("joy")) {
  return "Ushbu rasm " + museum + " bo'limida ko'rsatilmoqda.";
}

const firstInfo = infoText.split("\n\n")[0].trim();
return firstInfo || (museum + " bo'limidagi ushbu asar haqida ma'lumot.");
}

function rebindExhibitForm() {
const oldForm = document.getElementById("exhibitAiForm");
if (!oldForm || oldForm.dataset.cleanBound === "1") return;

const freshForm = oldForm.cloneNode(true);
freshForm.dataset.cleanBound = "1";
oldForm.parentNode.replaceChild(freshForm, oldForm);

freshForm.addEventListener("submit", function (e) {
  e.preventDefault();
  e.stopPropagation();

  const input = document.getElementById("exhibitAiInput");
  const log = document.getElementById("exhibitAiLog");
  if (!input || !log) return;

  const q = input.value.trim();
  if (!q) return;
  input.value = "";

  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user";
  userBubble.textContent = q;
  log.appendChild(userBubble);

  const aiBubble = document.createElement("div");
  aiBubble.className = "chat-bubble ai";
  aiBubble.textContent = computeReply(q);
  log.appendChild(aiBubble);
  log.scrollTop = log.scrollHeight;
});
}

const observer = new MutationObserver(function () {
if (document.getElementById("exhibitAiForm")) {
  rebindExhibitForm();
}
});

if (document.body) {
observer.observe(document.body, { childList: true, subtree: true });
} else {
document.addEventListener("DOMContentLoaded", function () {
  observer.observe(document.body, { childList: true, subtree: true });
});
}
})();


// ARA_GID_PERFECT_VOICE_V46
(function () {
  let rec = null;
  let listening = false;
  let voicesCache = [];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) voicesCache = list;
    return voicesCache;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function selectBestVoice() {
    const voices = loadVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => /^uz/i.test(v.lang)) ||
      voices.find((v) => /^ru/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      voices[0]
    );
  }

  function speakNow(text, statusEl) {
    const clean = String(text || "").trim();
    if (!clean) return;
    if (!("speechSynthesis" in window)) {
      if (statusEl) statusEl.textContent = "Bu brauzer ovoz chiqarishni qo'llamaydi";
      return;
    }

    try {
      window.speechSynthesis.cancel();
    } catch (_) {}

    setTimeout(() => {
      try {
        const utter = new SpeechSynthesisUtterance(clean);
        const voice = selectBestVoice();
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang;
        } else {
          utter.lang = "ru-RU";
        }
        utter.rate = 1.0;
        utter.pitch = 1.0;
        utter.volume = 1.0;

        utter.onstart = () => {
          if (statusEl) statusEl.textContent = "AI gid ovozda gapirmoqda...";
        };
        utter.onend = () => {
          if (statusEl) statusEl.textContent = "Tayyor вЂ” mikrofonni bosib gapiring";
        };
        utter.onerror = (ev) => {
          if (statusEl) {
            statusEl.textContent = "Ovoz chiqarishda xato: " + (ev && ev.error ? ev.error : "tizim ovozini tekshiring");
          }
        };

        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utter);
      } catch (_) {
        if (statusEl) statusEl.textContent = "Ovozni ishga tushirib bo'lmadi";
      }
    }, 60);
  }

  function readContext() {
    const titleEl = document.getElementById("exhibitDetailTitle");
    const textEl = document.getElementById("exhibitDetailText");
    const rawTitle = titleEl ? titleEl.textContent.trim() : "";
    const infoText = textEl ? textEl.textContent.trim() : "";
    const museum = rawTitle.includes("вЂ”")
      ? rawTitle.split("вЂ”").pop().trim()
      : ((typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) ? currentSelection.name : "Muzey");
    const itemTitle = rawTitle.includes("вЂ”")
      ? rawTitle.split("вЂ”")[0].replace(/^#\d+\s*вЂў\s*/, "").trim()
      : rawTitle;
    return { museum, itemTitle, infoText };
  }

  function composeSpokenAnswer(question, ctx) {
    const q = String(question || "").toLowerCase();
    const src = [ctx.itemTitle, ctx.infoText].filter(Boolean).join(" ");

    if (q.includes("mual") || q.includes("kim") || q.includes("chiz") || q.includes("yarat") || q.includes("rassom")) {
      const m = src.match(/\bby\s+([A-ZГЂ-Г–Г-Гћ][A-Za-zГЂ-Г–Г-Г¶Гё-Гї.'-]+(?:\s+[A-ZГЂ-Г–Г-Гћa-zГЂ-Г–Г-Г¶Гё-Гї.'-]+){0,3})/);
      if (m) return "Bu asar muallifi " + m[1].trim() + ".";
      return "Bu tasvir nomida aniq muallif ko'rsatilmagan.";
    }

    if (q.includes("yil") || q.includes("qachon") || q.includes("nechanchi") || q.includes("asr")) {
      const y = src.match(/\b(1[4-9][0-9]{2}|20[0-2][0-9])\b/);
      if (y) return "Bu asar bilan bog'liq yil " + y[1] + "-yil.";
      return "Bu tasvir bo'yicha aniq yil ko'rsatilmagan.";
    }

    const first = (ctx.infoText || "").split("\n\n")[0].trim();
    return first || (ctx.museum + " haqida ma'lumot.");
  }

  async function handleSpokenQuestion(spoken, statusEl) {
    const ctx = readContext();
    if (statusEl) statusEl.textContent = "Sayyoh: \"" + spoken + "\"";

    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 3500);
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          place: ctx.museum,
          question:
            "Sayyoh ovozli savol berdi. Qisqa va tabiiy og'zaki javob qaytar.\n" +
            "Joy: " + ctx.museum + "\n" +
            (ctx.itemTitle ? ("Tasvir: " + ctx.itemTitle + "\n") : "") +
            "Ma'lumot: " + ctx.infoText + "\n" +
            "Savol: " + spoken
        })
      });
      clearTimeout(t);
      if (res.ok) {
        const data = await res.json();
        const ans = data && (data.reply || data.answer || data.text || data.message);
        if (ans && String(ans).trim()) {
          speakNow(String(ans).trim(), statusEl);
          return;
        }
      }
    } catch (_) {}

    speakNow(composeSpokenAnswer(spoken, ctx), statusEl);
  }

  function ensureVoiceBar() {
    const card = document.getElementById("exhibitDetailCard");
    if (!card) return;

    const oldBar = document.getElementById("pureVoiceGuideBar");
    if (oldBar) oldBar.remove();
    if (document.getElementById("araVoiceBarV46")) return;

    const bar = document.createElement("div");
    bar.id = "araVoiceBarV46";
    bar.style.cssText =
      "display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;margin-top:8px;" +
      "border-radius:10px;background:#0f172a;border:1px solid rgba(251,191,36,0.4);";

    const micBtn = document.createElement("button");
    micBtn.type = "button";
    micBtn.textContent = "рџЋ¤ Sayyoh bilan ovozli suhbat";
    micBtn.style.cssText =
      "padding:8px 13px;border-radius:8px;border:none;cursor:pointer;font-weight:600;" +
      "background:#f59e0b;color:#0f172a;";

    const testBtn = document.createElement("button");
    testBtn.type = "button";
    testBtn.textContent = "рџ”Љ Ovozni sinash";
    testBtn.style.cssText =
      "padding:8px 12px;border-radius:8px;border:1px solid rgba(251,191,36,0.5);" +
      "background:transparent;color:#fde68a;cursor:pointer;";

    const stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.textContent = "вЏ№ To'xtatish";
    stopBtn.style.cssText =
      "padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);" +
      "background:transparent;color:#f8fafc;cursor:pointer;";

    const status = document.createElement("span");
    status.textContent = "Tayyor вЂ” mikrofonni bosing";
    status.style.cssText = "font-size:12px;color:#e2e8f0;";

    bar.appendChild(micBtn);
    bar.appendChild(testBtn);
    bar.appendChild(stopBtn);
    bar.appendChild(status);
    card.appendChild(bar);

    testBtn.addEventListener("click", () => {
      const ctx = readContext();
      speakNow(ctx.itemTitle ? (ctx.itemTitle + " haqida ovozli gid tayyor.") : "Ara Gid ovozli tizimi ishlamoqda.", status);
    });

    stopBtn.addEventListener("click", () => {
      try {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        if (rec && listening) rec.stop();
      } catch (_) {}
      listening = false;
      micBtn.textContent = "рџЋ¤ Sayyoh bilan ovozli suhbat";
      status.textContent = "To'xtatildi";
    });

    micBtn.addEventListener("click", () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        status.textContent = "Mikrofon API topilmadi вЂ” 'Ovozni sinash' orqali ovozni tekshiring";
        return;
      }

      if (listening && rec) {
        try { rec.stop(); } catch (_) {}
        listening = false;
        micBtn.textContent = "рџЋ¤ Sayyoh bilan ovozli suhbat";
        return;
      }

      rec = new SR();
      const v = selectBestVoice();
      rec.lang = (v && /^ru/i.test(v.lang)) ? "ru-RU" : ((v && /^en/i.test(v.lang)) ? "en-US" : "uz-UZ");
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        listening = true;
        micBtn.textContent = "рџЋ™пёЏ Gapiring...";
        status.textContent = "Sayyoh savolini eshityapman...";
      };

      rec.onresult = (ev) => {
        const said = ev && ev.results && ev.results[0] && ev.results[0][0]
          ? ev.results[0][0].transcript.trim()
          : "";
        if (said) handleSpokenQuestion(said, status);
      };

      rec.onerror = (ev) => {
        status.textContent = "Mikrofon xatosi: " + (ev && ev.error ? ev.error : "ruxsat bering");
      };

      rec.onend = () => {
        listening = false;
        micBtn.textContent = "рџЋ¤ Sayyoh bilan ovozli suhbat";
      };

      try {
        rec.start();
      } catch (_) {
        status.textContent = "Mikrofonni ochib bo'lmadi";
      }
    });
  }

  const mo = new MutationObserver(() => {
    if (document.getElementById("exhibitDetailCard")) ensureVoiceBar();
  });

  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      mo.observe(document.body, { childList: true, subtree: true });
    });
  }
})();

// ARA_GID_PRESENTATION_MODE_V47
(function () {
let presActive = false;

function applyPresentationLayout(active) {
presActive = Boolean(active);
document.body.classList.toggle("ara-presentation-mode", presActive);

const hiddenSelectors = [
  ".topbar",
  ".quick-places",
  ".search-box",
  ".legend",
  "#exhibitAiForm"
];

hiddenSelectors.forEach((sel) => {
  document.querySelectorAll(sel).forEach((el) => {
    if (presActive) {
      if (!el.dataset.prevDisplay) el.dataset.prevDisplay = el.style.display || "";
      el.style.display = "none";
    } else if (el.dataset.prevDisplay !== undefined) {
      el.style.display = el.dataset.prevDisplay;
    }
  });
});

const stage = document.getElementById("museumInsideStage");
if (stage) {
  stage.style.maxWidth = presActive ? "1180px" : "";
  stage.style.width = presActive ? "96vw" : "";
}

const preview = document.getElementById("exhibitHdPreview");
if (preview) {
  preview.style.maxHeight = presActive ? "460px" : "340px";
}

const btn = document.getElementById("araPresentationToggleBtn");
if (btn) {
  btn.textContent = presActive ? "вњ• Taqdimot rejimidan chiqish" : "рџЋ¬ Taqdimot rejimi";
  btn.style.background = presActive ? "#ef4444" : "#10b981";
  btn.style.color = "#ffffff";
}
}

function ensurePresentationButton() {
if (document.getElementById("araPresentationToggleBtn")) return;

const btn = document.createElement("button");
btn.type = "button";
btn.id = "araPresentationToggleBtn";
btn.textContent = "рџЋ¬ Taqdimot rejimi";
btn.style.cssText =
  "position:fixed;right:16px;bottom:16px;z-index:9999;padding:9px 14px;" +
  "border-radius:10px;border:none;cursor:pointer;font-weight:600;font-size:13px;" +
  "background:#10b981;color:#ffffff;box-shadow:0 6px 20px rgba(0,0,0,0.35);";

btn.addEventListener("click", () => {
  applyPresentationLayout(!presActive);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && presActive) {
    applyPresentationLayout(false);
  }
});

document.body.appendChild(btn);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", ensurePresentationButton);
} else {
ensurePresentationButton();
}
})();

// ARA_GID_CURATOR_ROUTE_V48
(function () {
let selectedMinutes = 30;

function currentPlaceName() {
const insideTitle = document.getElementById("museumInsideTitle");
if (insideTitle && insideTitle.textContent.trim()) {
  return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
}
if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
  return String(currentSelection.name).trim();
}
const h = document.querySelector("#gidPanel h2, #gidPanel h1, .gid-title");
return (h && h.textContent.trim()) ? h.textContent.trim() : "Tanlangan obyekt";
}

function buildRoutePlan(place, minutes) {
const p1 = Math.max(3, Math.round(minutes * 0.25));
const p2 = Math.max(5, Math.round(minutes * 0.45));
const p3 = Math.max(4, minutes - p1 - p2);

return [
  {
    slot: p1 + " daqiqa",
    stage: "1. Kirish va makon konteksti",
    focus: place + " joylashuvi, me'moriy yoki ekspozitsion tuzilishi hamda asosiy tarixiy vazifasini anglash."
  },
  {
    slot: p2 + " daqiqa",
    stage: "2. Markaziy eksponat / obyekt tahlili",
    focus: "Asosiy tasvir yoki yodgorlik tafsilotlari (davr, uslub, kompozitsiya yoki bezak) bilan tanishish."
  },
  {
    slot: p3 + " daqiqa",
    stage: "3. Xulosa va ovozli savol-javob",
    focus: "Olingan ma'lumotlarni umumlashtirish va sayyoh/tinglovchi savollariga ovozli gid orqali javob berish."
  }
];
}

function renderRouteBody(container, place, minutes) {
const steps = buildRoutePlan(place, minutes);
container.innerHTML =
  '<div style="font-size:13px;font-weight:700;color:#fde68a;margin-bottom:8px;">' +
    place + " вЂ” " + minutes + " daqiqalik kuratorlik marshruti" +
  '</div>' +
  steps.map((s) =>
    '<div style="padding:8px 10px;margin-bottom:6px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid #f59e0b;">' +
      '<div style="font-size:12px;font-weight:700;color:#f8fafc;">' + s.stage + ' <span style="color:#fbbf24;">(' + s.slot + ')</span></div>' +
      '<div style="font-size:12px;color:#cbd5e1;margin-top:2px;">' + s.focus + '</div>' +
    '</div>'
  ).join("");
}

function ensureCuratorPanel() {
if (document.getElementById("araCuratorRouteBox")) return;

const box = document.createElement("div");
box.id = "araCuratorRouteBox";
box.style.cssText =
  "position:fixed;left:16px;bottom:16px;z-index:9998;max-width:340px;" +
  "background:rgba(15,23,42,0.92);color:#f8fafc;border:1px solid rgba(251,191,36,0.35);" +
  "border-radius:12px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,0.4);backdrop-filter:blur(6px);";

const header = document.createElement("div");
header.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;";

const title = document.createElement("span");
title.textContent = "рџ§­ Kuratorlik marshruti";
title.style.cssText = "font-size:12px;font-weight:700;color:#fde68a;";

const btnWrap = document.createElement("div");
btnWrap.style.cssText = "display:flex;gap:4px;";

const planArea = document.createElement("div");
planArea.id = "araCuratorRoutePlanArea";
planArea.style.display = "none";

[15, 30, 60].forEach((min) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = min + "m";
  b.style.cssText =
    "padding:4px 8px;border-radius:6px;border:1px solid rgba(251,191,36,0.45);" +
    "background:rgba(30,41,59,0.9);color:#f8fafc;font-size:11px;font-weight:600;cursor:pointer;";

  b.addEventListener("click", () => {
    const sameOpen = selectedMinutes === min && planArea.style.display === "block";
    selectedMinutes = min;
    if (sameOpen) {
      planArea.style.display = "none";
      return;
    }
    renderRouteBody(planArea, currentPlaceName(), min);
    planArea.style.display = "block";
  });

  btnWrap.appendChild(b);
});

header.appendChild(title);
header.appendChild(btnWrap);
box.appendChild(header);
box.appendChild(planArea);
document.body.appendChild(box);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", ensureCuratorPanel);
} else {
ensureCuratorPanel();
}
})();

// ARA_GID_COMPARATIVE_ANALYSIS_V49
(function () {
const presets = [
"Qutayba ibn Muslim ziyoratgohi (Andijon)",
"Davlat Ermitaj muzeyi (Sankt-Peterburg, Rossiya)",
"Uffitsi galereyasi (Florensiya, Italiya)",
"Tokio milliy muzeyi (Tokio, Yaponiya)",
"Luvr muzeyi"
];

function getLeftSubject() {
const insideTitle = document.getElementById("museumInsideTitle");
if (insideTitle && insideTitle.textContent.trim()) {
  return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
}
if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
  return String(currentSelection.name).trim();
}
const h = document.querySelector("#gidPanel h2, #gidPanel h1, .gid-title");
return (h && h.textContent.trim()) ? h.textContent.trim() : "Joriy obyekt";
}

function classifyKind(name) {
const s = String(name || "").toLowerCase();
if (s.includes("ziyoratgoh") || s.includes("masjid") || s.includes("maqbara") || s.includes("makka") || s.includes("madina")) {
  return "Tarixiy-ziyorat va me'moriy maskan";
}
if (s.includes("galereya") || s.includes("uffitsi") || s.includes("luvr") || s.includes("ermitaj") || s.includes("muzey")) {
  return "Muzey va badiiy/madaniy kolleksiya";
}
return "Tarixiy-madaniy obyekt";
}

function renderComparison(boxEl, leftName, rightName) {
const leftKind = classifyKind(leftName);
const rightKind = classifyKind(rightName);

boxEl.innerHTML =
  '<div style="font-size:12px;font-weight:700;color:#93c5fd;margin-bottom:6px;">' +
    leftName + " в†” " + rightName +
  '</div>' +
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;">' +
    '<div style="padding:7px 8px;border-radius:8px;background:rgba(30,41,59,0.8);border-top:2px solid #38bdf8;">' +
      '<div style="font-weight:700;color:#f8fafc;margin-bottom:3px;">A: ' + leftName + '</div>' +
      '<div style="color:#cbd5e1;">Yo\'nalish: ' + leftKind + '</div>' +
      '<div style="color:#94a3b8;margin-top:2px;">Urg\'u: asl vazifa, makon va tasviriy tafsilot</div>' +
    '</div>' +
    '<div style="padding:7px 8px;border-radius:8px;background:rgba(30,41,59,0.8);border-top:2px solid #a78bfa;">' +
      '<div style="font-weight:700;color:#f8fafc;margin-bottom:3px;">B: ' + rightName + '</div>' +
      '<div style="color:#cbd5e1;">Yo\'nalish: ' + rightKind + '</div>' +
      '<div style="color:#94a3b8;margin-top:2px;">Urg\'u: kolleksiya/me\'moriy qiyos va davr konteksti</div>' +
    '</div>' +
  '</div>';
}

function ensureCompareWidget() {
if (document.getElementById("araCompareBoxV49")) return;

const wrap = document.createElement("div");
wrap.id = "araCompareBoxV49";
wrap.style.cssText =
  "position:fixed;left:16px;bottom:74px;z-index:9998;max-width:360px;" +
  "background:rgba(15,23,42,0.92);color:#f8fafc;border:1px solid rgba(56,189,248,0.35);" +
  "border-radius:12px;padding:9px 11px;box-shadow:0 8px 24px rgba(0,0,0,0.4);backdrop-filter:blur(6px);";

const topRow = document.createElement("div");
topRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;";

const toggleBtn = document.createElement("button");
toggleBtn.type = "button";
toggleBtn.textContent = "вљ–пёЏ Solishtirma tahlil";
toggleBtn.style.cssText =
  "padding:5px 10px;border-radius:7px;border:none;cursor:pointer;font-size:12px;font-weight:700;" +
  "background:#0284c7;color:#ffffff;";

const select = document.createElement("select");
select.style.cssText =
  "max-width:190px;padding:5px 7px;border-radius:7px;border:1px solid rgba(148,163,184,0.4);" +
  "background:#1e293b;color:#f8fafc;font-size:11px;cursor:pointer;";

presets.forEach((p) => {
  const opt = document.createElement("option");
  opt.value = p;
  opt.textContent = p;
  select.appendChild(opt);
});

const body = document.createElement("div");
body.style.cssText = "display:none;margin-top:8px;";

toggleBtn.addEventListener("click", () => {
  const open = body.style.display === "block";
  if (open) {
    body.style.display = "none";
    return;
  }
  renderComparison(body, getLeftSubject(), select.value);
  body.style.display = "block";
});

select.addEventListener("change", () => {
  if (body.style.display === "block") {
    renderComparison(body, getLeftSubject(), select.value);
  }
});

topRow.appendChild(toggleBtn);
topRow.appendChild(select);
wrap.appendChild(topRow);
wrap.appendChild(body);
document.body.appendChild(wrap);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", ensureCompareWidget);
} else {
ensureCompareWidget();
}
})();

// ARA_GID_HISTORICAL_ERA_V50
(function () {
const eras = [
{
  label: "1. Asos solinishi",
  title: "Dastlabki barpo etilish va makon shakllanishi",
  note: "Obyektning ilk tarixiy poydevori, geografik o'rni va dastlabki vazifasi."
},
{
  label: "2. Muzey / Maskon bosqichi",
  title: "Madaniy, ilmiy yoki ziyorat markazi sifatida shakllanishi",
  note: "To'plamlar, me'moriy bezaklar yoki tarixiy an'analarning boyib borishi."
},
{
  label: "3. Bugungi holat",
  title: "Zamonaviy muhofaza, tadqiq va raqamli gid talqini",
  note: "Bugungi kunda saqlanish holati, tashrifchilar uchun ahamiyati va tahliliy o'rni."
}
];

let eraIdx = 0;

function activeObjectLabel() {
const insideTitle = document.getElementById("museumInsideTitle");
if (insideTitle && insideTitle.textContent.trim()) {
  return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
}
if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
  return String(currentSelection.name).trim();
}
const h = document.querySelector("#gidPanel h2, #gidPanel h1, .gid-title");
return (h && h.textContent.trim()) ? h.textContent.trim() : "Tanlangan obyekt";
}

function renderEraCard(box, idx) {
const item = eras[idx] || eras[0];
const obj = activeObjectLabel();
box.innerHTML =
  '<div style="font-size:11px;font-weight:700;color:#fcd34d;">' + obj + ' вЂў ' + item.label + '</div>' +
  '<div style="font-size:12px;font-weight:700;color:#f8fafc;margin-top:3px;">' + item.title + '</div>' +
  '<div style="font-size:11px;color:#cbd5e1;margin-top:2px;">' + item.note + '</div>';
}

function ensureEraSlider() {
if (document.getElementById("araEraSliderBoxV50")) return;

const box = document.createElement("div");
box.id = "araEraSliderBoxV50";
box.style.cssText =
  "position:fixed;left:16px;bottom:132px;z-index:9998;max-width:340px;" +
  "background:rgba(15,23,42,0.92);color:#f8fafc;border:1px solid rgba(250,204,21,0.35);" +
  "border-radius:12px;padding:9px 11px;box-shadow:0 8px 24px rgba(0,0,0,0.4);backdrop-filter:blur(6px);";

const top = document.createElement("div");
top.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;";

const toggle = document.createElement("button");
toggle.type = "button";
toggle.textContent = "вЏі Tarixiy qatlam";
toggle.style.cssText =
  "padding:5px 10px;border-radius:7px;border:none;cursor:pointer;font-size:12px;font-weight:700;" +
  "background:#d97706;color:#ffffff;";

const slider = document.createElement("input");
slider.type = "range";
slider.min = "0";
slider.max = "2";
slider.step = "1";
slider.value = "0";
slider.style.cssText = "width:130px;cursor:pointer;accent-color:#f59e0b;";

const card = document.createElement("div");
card.style.cssText = "display:none;margin-top:8px;";

toggle.addEventListener("click", () => {
  const open = card.style.display === "block";
  if (open) {
    card.style.display = "none";
    return;
  }
  renderEraCard(card, eraIdx);
  card.style.display = "block";
});

slider.addEventListener("input", () => {
  eraIdx = Number(slider.value) || 0;
  renderEraCard(card, eraIdx);
  card.style.display = "block";
});

top.appendChild(toggle);
top.appendChild(slider);
box.appendChild(top);
box.appendChild(card);
document.body.appendChild(box);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", ensureEraSlider);
} else {
ensureEraSlider();
}
})();

// ARA_GID_MINI_QUIZ_V51
(function () {
let qIndex = 0;
let score = 0;

function activePlace() {
const insideTitle = document.getElementById("museumInsideTitle");
if (insideTitle && insideTitle.textContent.trim()) {
  return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
}
if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
  return String(currentSelection.name).trim();
}
const h = document.querySelector("#gidPanel h2, #gidPanel h1, .gid-title");
return (h && h.textContent.trim()) ? h.textContent.trim() : "Tanlangan obyekt";
}

function makeQuestions(place) {
return [
  {
    q: place + " bo'yicha gid tahlilida eng avval nimaga e'tibor qaratiladi?",
    options: [
      "Tarixiy vazifa, makon va asosiy eksponat/me'moriy mazmunga",
      "Tasodifiy tashqi bezak rangiga"
    ],
    correct: 0,
    note: "To'g'ri: muzeyshunoslik va tarixiy tahlilda avval vazifa, davr va makon mazmuni aniqlanadi."
  },
  {
    q: "Eksponat yoki yodgorlikni o'rganishda qaysi yondashuv ilmiyroq hisoblanadi?",
    options: [
      "Asl kontekst, davr va manba bilan solishtirib baholash",
      "Faqat taxminiy taxayyul bilan cheklanish"
    ],
    correct: 0,
    note: "To'g'ri: manba va tarixiy davr bilan bog'lash talqin xatolarining oldini oladi."
  },
  {
    q: place + " sayrini yakunlashda qaysi bosqich foydali?",
    options: [
      "Asosiy xulosalarni umumlashtirish va savol-javob bilan mustahkamlash",
      "Hech qanday xulosasiz darhol sahifani yopish"
    ],
    correct: 0,
    note: "To'g'ri: qisqa xulosa va savol-javob o'rganilgan ma'lumotni mustahkamlaydi."
  }
];
}

function renderQuestion(box, place) {
const items = makeQuestions(place);
if (qIndex >= items.length) {
  box.innerHTML =
    '<div style="font-size:12px;font-weight:700;color:#86efac;">Sinov yakunlandi: ' + score + " / " + items.length + " to'g'ri javob</div>" +
    '<button type="button" id="araQuizRestartBtn" style="margin-top:6px;padding:4px 9px;border-radius:6px;border:none;background:#16a34a;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">Qayta boshlash</button>';
  const restart = box.querySelector("#araQuizRestartBtn");
  if (restart) {
    restart.addEventListener("click", () => {
      qIndex = 0;
      score = 0;
      renderQuestion(box, activePlace());
    });
  }
  return;
}

const cur = items[qIndex];
box.innerHTML =
  '<div style="font-size:11px;font-weight:700;color:#86efac;margin-bottom:4px;">Savol ' + (qIndex + 1) + " / " + items.length + '</div>' +
  '<div style="font-size:12px;font-weight:600;color:#f8fafc;margin-bottom:6px;">' + cur.q + '</div>' +
  '<div style="display:flex;flex-direction:column;gap:5px;">' +
    cur.options.map((opt, idx) =>
      '<button type="button" data-qopt="' + idx + '" style="text-align:left;padding:6px 8px;border-radius:7px;border:1px solid rgba(134,239,172,0.35);background:rgba(30,41,59,0.85);color:#f1f5f9;font-size:11px;cursor:pointer;">' + opt + '</button>'
    ).join("") +
  '</div>' +
  '<div id="araQuizFeedback" style="font-size:11px;color:#cbd5e1;margin-top:6px;"></div>';

box.querySelectorAll("button[data-qopt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosen = Number(btn.getAttribute("data-qopt"));
    const fb = box.querySelector("#araQuizFeedback");
    if (chosen === cur.correct) {
      score += 1;
      if (fb) fb.textContent = cur.note;
    } else {
      if (fb) fb.textContent = "Eslatma: " + cur.note;
    }
    setTimeout(() => {
      qIndex += 1;
      renderQuestion(box, activePlace());
    }, 900);
  });
});
}

function ensureMiniQuiz() {
if (document.getElementById("araMiniQuizBoxV51")) return;

const box = document.createElement("div");
box.id = "araMiniQuizBoxV51";
box.style.cssText =
  "position:fixed;left:16px;bottom:190px;z-index:9998;max-width:340px;" +
  "background:rgba(15,23,42,0.92);color:#f8fafc;border:1px solid rgba(74,222,128,0.35);" +
  "border-radius:12px;padding:9px 11px;box-shadow:0 8px 24px rgba(0,0,0,0.4);backdrop-filter:blur(6px);";

const btn = document.createElement("button");
btn.type = "button";
btn.textContent = "рџ§  Mini-GID tekshiruvi";
btn.style.cssText =
  "padding:5px 10px;border-radius:7px;border:none;cursor:pointer;font-size:12px;font-weight:700;" +
  "background:#16a34a;color:#ffffff;";

const body = document.createElement("div");
body.style.cssText = "display:none;margin-top:8px;";

btn.addEventListener("click", () => {
  const open = body.style.display === "block";
  if (open) {
    body.style.display = "none";
    return;
  }
  qIndex = 0;
  score = 0;
  renderQuestion(body, activePlace());
  body.style.display = "block";
});

box.appendChild(btn);
box.appendChild(body);
document.body.appendChild(box);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", ensureMiniQuiz);
} else {
ensureMiniQuiz();
}
})();

// ARA_GID_UNIFIED_TOOLBOX_V52
(function () {
  let activeMinutes = 30;
  let eraIndex = 0;
  let quizIdx = 0;
  let quizScore = 0;

  const presets = [
    "Qutayba ibn Muslim ziyoratgohi (Andijon)",
    "Davlat Ermitaj muzeyi (Sankt-Peterburg, Rossiya)",
    "Uffitsi galereyasi (Florensiya, Italiya)",
    "Tokio milliy muzeyi (Tokio, Yaponiya)",
    "Luvr muzeyi"
  ];

  const eras = [
    {
      label: "1. Bosqich вЂ” Asos solinishi",
      title: "Dastlabki barpo etilish va makon shakllanishi",
      note: "Obyektning ilk tarixiy poydevori, geografik o'rni va dastlabki vazifasi."
    },
    {
      label: "2. Bosqich вЂ” Muzey / Maskon",
      title: "Madaniy, ilmiy yoki ziyorat markazi sifatida shakllanishi",
      note: "To'plamlar, me'moriy bezaklar yoki tarixiy an'analarning boyib borishi."
    },
    {
      label: "3. Bosqich вЂ” Bugungi holat",
      title: "Zamonaviy muhofaza, tadqiq va raqamli gid talqini",
      note: "Bugungi kunda saqlanish holati, tashrifchilar uchun ahamiyati va tahliliy o'rni."
    }
  ];

  function getPlace() {
    const insideTitle = document.getElementById("museumInsideTitle");
    if (insideTitle && insideTitle.textContent.trim()) {
      return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
    }
    if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
      return String(currentSelection.name).trim();
    }
    const h = document.querySelector("#gidPanel h2, #gidPanel h1, .gid-title");
    return (h && h.textContent.trim()) ? h.textContent.trim() : "Tanlangan obyekt";
  }

  function classifyPlace(name) {
    const s = String(name || "").toLowerCase();
    if (s.includes("ziyoratgoh") || s.includes("masjid") || s.includes("maqbara") || s.includes("makka") || s.includes("madina")) {
      return "Tarixiy-ziyorat va me'moriy maskan";
    }
    if (s.includes("galereya") || s.includes("uffitsi") || s.includes("luvr") || s.includes("ermitaj") || s.includes("muzey")) {
      return "Muzey va badiiy/madaniy kolleksiya";
    }
    return "Tarixiy-madaniy obyekt";
  }

  function renderRoute(target, place, mins) {
    const p1 = Math.max(3, Math.round(mins * 0.25));
    const p2 = Math.max(5, Math.round(mins * 0.45));
    const p3 = Math.max(4, mins - p1 - p2);
    const items = [
      [p1 + " daq", "1. Kirish va makon konteksti", place + " joylashuvi, tuzilishi va asosiy tarixiy vazifasi."],
      [p2 + " daq", "2. Markaziy obyekt / eksponat tahlili", "Davr, uslub, kompozitsiya yoki me'moriy bezak tafsilotlari."],
      [p3 + " daq", "3. Xulosa va savol-javob", "Asosiy xulosalarni umumlashtirish va gid muloqoti."]
    ];
    target.innerHTML =
      '<div style="font-size:12px;font-weight:700;color:#fde68a;margin-bottom:6px;">' + place + " вЂў " + mins + " daqiqalik marshrut</div>" +
      items.map((it) =>
        '<div style="padding:6px 8px;margin-bottom:5px;border-radius:7px;background:rgba(30,41,59,0.85);border-left:3px solid #f59e0b;">' +
          '<div style="font-size:11px;font-weight:700;color:#f8fafc;">' + it[1] + ' <span style="color:#fbbf24;">(' + it[0] + ')</span></div>' +
          '<div style="font-size:11px;color:#cbd5e1;margin-top:2px;">' + it[2] + '</div>' +
        '</div>'
      ).join("");
  }

  function renderCompare(target, leftName, rightName) {
    target.innerHTML =
      '<div style="font-size:12px;font-weight:700;color:#93c5fd;margin-bottom:6px;">' + leftName + " в†” " + rightName + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;">' +
        '<div style="padding:6px 8px;border-radius:7px;background:rgba(30,41,59,0.85);border-top:2px solid #38bdf8;">' +
          '<div style="font-weight:700;color:#f8fafc;">A: ' + leftName + '</div>' +
          '<div style="color:#cbd5e1;margin-top:2px;">' + classifyPlace(leftName) + '</div>' +
        '</div>' +
        '<div style="padding:6px 8px;border-radius:7px;background:rgba(30,41,59,0.85);border-top:2px solid #a78bfa;">' +
          '<div style="font-weight:700;color:#f8fafc;">B: ' + rightName + '</div>' +
          '<div style="color:#cbd5e1;margin-top:2px;">' + classifyPlace(rightName) + '</div>' +
        '</div>' +
      '</div>';
  }

  function renderEra(target, place, idx) {
    const e = eras[idx] || eras[0];
    target.innerHTML =
      '<div style="font-size:11px;font-weight:700;color:#fcd34d;">' + place + " вЂў " + e.label + '</div>' +
      '<div style="font-size:12px;font-weight:700;color:#f8fafc;margin-top:3px;">' + e.title + '</div>' +
      '<div style="font-size:11px;color:#cbd5e1;margin-top:2px;">' + e.note + '</div>';
  }

  function renderQuiz(target, place) {
    const qs = [
      {
        q: place + " bo'yicha tahlilda eng avval nimaga qaraladi?",
        opts: ["Tarixiy vazifa, davr va makon mazmuniga", "Tasodifiy tashqi rangga"],
        ok: 0
      },
      {
        q: "Manba va kontekst bilan ishlash nimani ta'minlaydi?",
        opts: ["Aniq va ishonchli talqinni", "Taxminiy xulosani"]
      },
      {
        q: "Sayr yakunida eng foydali qadam qaysi?",
        opts: ["Xulosalarni jamlash va savol-javob", "Izohsiz sahifani yopish"]
      }
    ];

    if (quizIdx >= qs.length) {
      target.innerHTML =
        '<div style="font-size:12px;font-weight:700;color:#86efac;">Natija: ' + quizScore + " / " + qs.length + '</div>' +
        '<button type="button" id="araUniQuizReset" style="margin-top:6px;padding:4px 8px;border-radius:6px;border:none;background:#16a34a;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">Qayta boshlash</button>';
      const rst = target.querySelector("#araUniQuizReset");
      if (rst) {
        rst.addEventListener("click", () => {
          quizIdx = 0;
          quizScore = 0;
          renderQuiz(target, getPlace());
        });
      }
      return;
    }

    const cur = qs[quizIdx];
    target.innerHTML =
      '<div style="font-size:11px;font-weight:700;color:#86efac;margin-bottom:4px;">Savol ' + (quizIdx + 1) + " / " + qs.length + '</div>' +
      '<div style="font-size:12px;font-weight:600;color:#f8fafc;margin-bottom:6px;">' + cur.q + '</div>' +
      cur.opts.map((o, i) =>
        '<button type="button" data-uo="' + i + '" style="display:block;width:100%;text-align:left;margin-bottom:5px;padding:5px 8px;border-radius:6px;border:1px solid rgba(134,239,172,0.35);background:rgba(30,41,59,0.85);color:#f1f5f9;font-size:11px;cursor:pointer;">' + o + '</button>'
      ).join("");

    target.querySelectorAll("button[data-uo]").forEach((b) => {
      b.addEventListener("click", () => {
        if (Number(b.getAttribute("data-uo")) === (cur.ok || 0)) quizScore += 1;
        quizIdx += 1;
        renderQuiz(target, getPlace());
      });
    });
  }

  function buildCleanToolbox() {
    ["araCuratorRouteBox", "araCompareBoxV49", "araEraSliderBoxV50", "araMiniQuizBoxV51"].forEach((id) => {
      const old = document.getElementById(id);
      if (old) old.remove();
    });
    if (document.getElementById("araCleanToolboxV52")) return;

    const root = document.createElement("div");
    root.id = "araCleanToolboxV52";
    root.style.cssText =
      "position:fixed;left:16px;bottom:16px;z-index:9998;width:340px;max-width:calc(100vw - 32px);" +
      "background:rgba(15,23,42,0.94);color:#f8fafc;border:1px solid rgba(148,163,184,0.3);" +
      "border-radius:12px;padding:9px 10px;box-shadow:0 8px 24px rgba(0,0,0,0.45);backdrop-filter:blur(6px);";

    const tabs = document.createElement("div");
    tabs.style.cssText = "display:flex;gap:5px;flex-wrap:wrap;";

    const panel = document.createElement("div");
    panel.style.cssText = "display:none;margin-top:8px;max-height:240px;overflow-y:auto;padding-right:2px;";

    let currentTab = "";

    function toggleTab(name, renderFn) {
      if (currentTab === name && panel.style.display === "block") {
        panel.style.display = "none";
        currentTab = "";
        return;
      }
      currentTab = name;
      panel.style.display = "block";
      renderFn();
    }

    function makeTabBtn(label, bg) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.style.cssText =
        "padding:5px 8px;border-radius:7px;border:none;cursor:pointer;font-size:11px;font-weight:700;" +
        "background:" + bg + ";color:#ffffff;";
      return btn;
    }

    const btnRoute = makeTabBtn("рџ§­ Marshrut", "#d97706");
    const btnCompare = makeTabBtn("вљ–пёЏ Solishtirma", "#0284c7");
    const btnEra = makeTabBtn("вЏі Davr", "#7c3aed");
    const btnQuiz = makeTabBtn("рџ§  Tekshiruv", "#16a34a");

    btnRoute.addEventListener("click", () => {
      toggleTab("route", () => {
        panel.innerHTML =
          '<div style="display:flex;gap:4px;margin-bottom:6px;">' +
            [15, 30, 60].map((m) =>
              '<button type="button" data-m="' + m + '" style="padding:3px 8px;border-radius:6px;border:1px solid rgba(251,191,36,0.5);background:' + (activeMinutes === m ? "#f59e0b" : "#1e293b") + ';color:' + (activeMinutes === m ? "#0f172a" : "#f8fafc") + ';font-size:11px;font-weight:700;cursor:pointer;">' + m + 'm</button>'
            ).join("") +
          '</div><div id="araRouteInner"></div>';
        const inner = panel.querySelector("#araRouteInner");
        renderRoute(inner, getPlace(), activeMinutes);
        panel.querySelectorAll("button[data-m]").forEach((mb) => {
          mb.addEventListener("click", () => {
            activeMinutes = Number(mb.getAttribute("data-m")) || 30;
            btnRoute.click();
            btnRoute.click();
          });
        });
      });
    });

    btnCompare.addEventListener("click", () => {
      toggleTab("compare", () => {
        panel.innerHTML =
          '<select id="araCmpSelect" style="width:100%;margin-bottom:6px;padding:5px;border-radius:6px;background:#1e293b;color:#f8fafc;border:1px solid rgba(148,163,184,0.4);font-size:11px;">' +
            presets.map((p) => '<option value="' + p + '">' + p + "</option>").join("") +
          '</select><div id="araCmpInner"></div>';
        const sel = panel.querySelector("#araCmpSelect");
        const inner = panel.querySelector("#araCmpInner");
        renderCompare(inner, getPlace(), sel.value);
        sel.addEventListener("change", () => renderCompare(inner, getPlace(), sel.value));
      });
    });

    btnEra.addEventListener("click", () => {
      toggleTab("era", () => {
        panel.innerHTML =
          '<input id="araEraRange" type="range" min="0" max="2" step="1" value="' + eraIndex + '" style="width:100%;margin-bottom:6px;accent-color:#a78bfa;cursor:pointer;" />' +
          '<div id="araEraInner"></div>';
        const rng = panel.querySelector("#araEraRange");
        const inner = panel.querySelector("#araEraInner");
        renderEra(inner, getPlace(), eraIndex);
        rng.addEventListener("input", () => {
          eraIndex = Number(rng.value) || 0;
          renderEra(inner, getPlace(), eraIndex);
        });
      });
    });

    btnQuiz.addEventListener("click", () => {
      toggleTab("quiz", () => {
        quizIdx = 0;
        quizScore = 0;
        panel.innerHTML = '<div id="araQuizInner"></div>';
        renderQuiz(panel.querySelector("#araQuizInner"), getPlace());
      });
    });

    tabs.appendChild(btnRoute);
    tabs.appendChild(btnCompare);
    tabs.appendChild(btnEra);
    tabs.appendChild(btnQuiz);
    root.appendChild(tabs);
    root.appendChild(panel);
    document.body.appendChild(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildCleanToolbox);
  } else {
    buildCleanToolbox();
  }
})();




// ARA_GID_ETHNO_CLEAN_V59
(function () {
  const allPeoplesCatalog = [
    {
      key: "central_asia",
      chip: "Markaziy Osiyo",
      name: "O'zbekiston va Markaziy Osiyo xalqlari",
      historyNote: "Buyuk Ipak yo'li markazida o'troq dehqonchilik, hunarmandchilik, mahalla an'analari, ziyorat madaniyati va ko'chmanchi-o'troq uyg'unligi shakllangan.",
      query: "Uzbekistan Central Asia traditional culture craft festival",
      videos: [
        { id: "JhxAI5JhVkI", title: "UZBEKISTAN: The Lost Beauty of the Silk Road" },
        { id: "6QvxeCFJf2I", title: "I traveled the ancient Silk Road from Uzbekistan to Kyrgyzstan" }
      ]
    },
    {
      key: "sahara_africa",
      chip: "Sahroi Kabir / Afrika",
      name: "Sahroi Kabir va Afrika xalqlari (Ennedi, Hadza, Sahel)",
      historyNote: "Qoyatosh madaniyati, cho'l va savannada ko'chmanchi chorvachilik, voha hayoti, qabila an'analari va tabiat bilan uyg'un turmush tarzi.",
      query: "Ennedi Chad Sahara nomads traditional culture",
      videos: [
        { id: "P-hhu3tnT1o", title: "The Ennedi massif: Sahara's hidden eden (Bideyat ko'chmanchilari)" },
        { id: "wJ42tafHWC8", title: "Living in Ennedi: How People Survive Deep Inside the Sahara" },
        { id: "f7WmfZBDTvQ", title: "Discover the Ancient Life of the Hadza Tribe" }
      ]
    },
    {
      key: "east_asia",
      chip: "Sharqiy Osiyo",
      name: "Xitoy, Yaponiya va Sharqiy Osiyo xalqlari",
      historyNote: "Tog'li va daryo vodiylaridagi etnik guruhlar, an'anaviy marosimlar, yog'och/kulolchilik hunarmandchiligi va qadimiy urf-odatlar.",
      query: "Yunnan Japan traditional folk culture festival",
      videos: [
        { id: "LXGV9WlHP8Y", title: "Secrets of Yunnan: 25 Cultures Hidden in China's Highlands" },
        { id: "5mir8GEXQs0", title: "Traditional Customs & Cultural Heritage" }
      ]
    },
    {
      key: "eurasia_europe",
      chip: "Yevropa / Shimol",
      name: "Yevropa, Rossiya va Arktika xalqlari",
      historyNote: "Shimoliy va Yevroosiyo xalqlarining dala etnografiyasi, mavsumiy xo'jalik an'analari, xalq san'ati va mahalliy xotira.",
      query: "Greenland Inuit European folk traditions culture",
      videos: [
        { id: "fIOuL5EFc58", title: "Early Ethnographic Fieldwork in the Arctic" },
        { id: "Z8uANLdARj8", title: "Ethnographic & Cultural Traditions Documentary" }
      ]
    },
    {
      key: "pacific_world",
      chip: "Okeaniya / Dunyo",
      name: "Tinch okeani, Okeaniya va boshqa xalqlar",
      historyNote: "Orol va dengiz madaniyatlari, og'zaki rivoyatlar, jamoaviy marosimlar va an'anaviy bilimlarni avloddan-avlodga yetkazish.",
      query: "Samoa Pacific traditional culture folk heritage",
      videos: [
        { id: "5mir8GEXQs0", title: "Studying Samoan Culture & Ethnography" },
        { id: "MZZml3nmfMM", title: "Ancient Heritage & Cultural Landscapes" }
      ]
    }
  ];

  const blockedWords = /\b(journal|book|page|scan|scanned|volume|vol\.?|chapter|chapters|map|atlas|diagram|chart|flag|coat of arms|seal|inscription|manuscript|archive|pdf|djvu)\b/i;

  function removePresentationButton() {
    const pBtn = document.getElementById("araPresentationToggleBtn");
    if (pBtn) pBtn.remove();
  }

  function getSelectedPlace() {
    if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
      return String(currentSelection.name).trim();
    }
    const insideTitle = document.getElementById("museumInsideTitle");
    if (insideTitle && insideTitle.textContent.trim()) {
      return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
    }
    return "Dunyo xalqlari";
  }

  function detectInitialGroup(place) {
    const s = String(place || "");
    if (/uzbek|o'zbek|andijon|qutayba|samarkand|samarqand|bukhara|buxoro|khiva|xiva|tashkent|toshkent|fergana|silk|central asia/i.test(s)) {
      return allPeoplesCatalog[0];
    }
    if (/ennedi|chad|guera|tanzania|hadza|guinea|africa|afrika|makka|madina|arab/i.test(s)) {
      return allPeoplesCatalog[1];
    }
    if (/china|xitoy|yunnan|japan|yapon|tokio|tokyo|india|hind/i.test(s)) {
      return allPeoplesCatalog[2];
    }
    if (/greenland|inuit|arctic|russia|rossiya|ermitaj|europe|yevropa|italy|france|luvr/i.test(s)) {
      return allPeoplesCatalog[3];
    }
    return allPeoplesCatalog[4];
  }

  async function queryCommons(q) {
    const url =
      "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=" +
      encodeURIComponent(q) +
      "&prop=imageinfo&iiprop=url|size&iiurlwidth=480&format=json&origin=*";
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      const pages = (data && data.query && data.query.pages) ? Object.values(data.query.pages) : [];
      return pages
        .map((p) => {
          const info = p.imageinfo && p.imageinfo[0];
          const src = info && (info.thumburl || info.url);
          const cap = String(p.title || "")
            .replace(/^File:/i, "")
            .replace(/\.[^.]+$/, "")
            .replace(/[_-]+/g, " ")
            .trim();
          if (!src || !/\.(jpe?g|png|webp)$/i.test(src)) return null;
          if (blockedWords.test(cap) || blockedWords.test(src)) return null;
          if ((info.width || 0) < 160 || (info.height || 0) < 100) return null;
          return { src, cap };
        })
        .filter(Boolean);
    } catch (_) {
      return [];
    }
  }

  async function getTwoEthnoPhotos(group) {
    const queries = [
      group.query,
      "traditional folk festival dance cultural heritage",
      "indigenous people traditional dress craft"
    ];
    const out = [];
    const seen = new Set();
    for (const q of queries) {
      const list = await queryCommons(q);
      for (const item of list) {
        if (!seen.has(item.src)) {
          seen.add(item.src);
          out.push(item);
        }
        if (out.length >= 2) return out.slice(0, 2);
      }
    }
    return out.slice(0, 2);
  }

  async function renderAllPeoplesEthno(panel, selectedPlace, group) {
    const vids = group.videos || allPeoplesCatalog[0].videos;
    const firstVid = vids[0];

    const otherGroupsHtml = allPeoplesCatalog
      .map((g) => {
        const active = g.key === group.key;
        return (
          '<div style="padding:5px 7px;margin-bottom:4px;border-radius:6px;background:' +
          (active ? "rgba(219,39,119,0.22)" : "rgba(30,41,59,0.65)") +
          ';border-left:2px solid ' + (active ? "#f472b6" : "#64748b") + ';">' +
            '<div style="font-size:10px;font-weight:700;color:' + (active ? "#f9a8d4" : "#e2e8f0") + ';">' + g.name + '</div>' +
            '<div style="font-size:10px;color:#cbd5e1;line-height:1.35;">' + g.historyNote + '</div>' +
          '</div>'
        );
      })
      .join("");

    panel.innerHTML =
      '<div style="font-size:12px;font-weight:700;color:#f9a8d4;margin-bottom:4px;">' +
        "Etnologiya va xalqlar tarixi (" + selectedPlace + ")" +
      '</div>' +
      '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">' +
        allPeoplesCatalog.map((g) =>
          '<button type="button" data-pkey="' + g.key + '" style="padding:3px 6px;border-radius:6px;border:1px solid rgba(244,114,182,0.45);background:' +
          (g.key === group.key ? "#db2777" : "#1e293b") +
          ';color:#ffffff;font-size:10px;font-weight:700;cursor:pointer;">' + g.chip + '</button>'
        ).join("") +
      '</div>' +
      '<div style="max-height:105px;overflow-y:auto;margin-bottom:8px;padding-right:2px;">' +
        otherGroupsHtml +
      '</div>' +
      '<div id="araEthnoPhotos59" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">' +
        '<div style="font-size:11px;color:#94a3b8;">2 ta etnologik rasm yuklanmoqda...</div>' +
      '</div>' +
      '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px;">' +
        vids.map((v, idx) =>
          '<button type="button" data-evid59="' + v.id + '" data-etitle59="' + encodeURIComponent(v.title) + '" ' +
          'style="padding:3px 7px;border-radius:6px;border:1px solid rgba(253,230,138,0.45);background:' + (idx === 0 ? "#f59e0b" : "#1e293b") + ';color:' + (idx === 0 ? "#0f172a" : "#f8fafc") + ';font-size:10px;font-weight:700;cursor:pointer;">' +
          "Video " + (idx + 1) + "</button>"
        ).join("") +
      '</div>' +
      '<div id="araEthnoVidCap59" style="font-size:11px;font-weight:700;color:#fde68a;margin-bottom:4px;">' +
        firstVid.title +
      '</div>' +
      '<div style="position:relative;width:100%;aspect-ratio:16/9;max-height:170px;border-radius:8px;overflow:hidden;background:#020617;">' +
        '<iframe id="araEthnoIframe59" src="https://www.youtube.com/embed/' + firstVid.id + '" title="' + firstVid.title + '" ' +
        'style="width:100%;height:100%;border:0;display:block;" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
      '</div>';

    panel.querySelectorAll("button[data-pkey]").forEach((pbtn) => {
      pbtn.addEventListener("click", () => {
        const chosen = allPeoplesCatalog.find((x) => x.key === pbtn.getAttribute("data-pkey"));
        if (chosen) renderAllPeoplesEthno(panel, selectedPlace, chosen);
      });
    });

    panel.querySelectorAll("button[data-evid59]").forEach((vbtn) => {
      vbtn.addEventListener("click", () => {
        const vidId = vbtn.getAttribute("data-evid59");
        const vidTitle = decodeURIComponent(vbtn.getAttribute("data-etitle59") || "");
        const iframe = panel.querySelector("#araEthnoIframe59");
        const cap = panel.querySelector("#araEthnoVidCap59");
        if (iframe && vidId) {
          iframe.src = "https://www.youtube.com/embed/" + vidId;
          iframe.title = vidTitle;
        }
        if (cap) cap.textContent = vidTitle;
      });
    });

    const photos = await getTwoEthnoPhotos(group);
    const grid = panel.querySelector("#araEthnoPhotos59");
    if (!grid) return;

    if (!photos.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;font-size:11px;color:#94a3b8;">Etnografik rasmlar vaqtincha topilmadi.</div>';
      return;
    }

    grid.innerHTML = photos.map((ph) =>
      '<figure style="margin:0;background:rgba(30,41,59,0.92);border-radius:7px;overflow:hidden;border:1px solid rgba(255,255,255,0.12);">' +
        '<img src="' + ph.src + '" alt="' + ph.cap + '" style="width:100%;height:70px;object-fit:cover;display:block;" />' +
        '<figcaption style="padding:3px 5px;font-size:10px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + ph.cap + '</figcaption>' +
      '</figure>'
    ).join("");
  }

  function ensureEthnologyButton59() {
    removePresentationButton();
    const toolbox = document.getElementById("araCleanToolboxV52");
    if (!toolbox) return;
    const tabsRow = toolbox.querySelector("div");
    const panel = toolbox.children[1];
    if (!tabsRow || !panel || document.getElementById("araEthnoBtnV59")) return;

    const oldBtn = document.getElementById("araEthnoBtnV58");
    if (oldBtn) oldBtn.remove();

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "araEthnoBtnV59";
    btn.textContent = "Etnologiya";
    btn.style.cssText =
      "padding:5px 8px;border-radius:7px;border:none;cursor:pointer;font-size:11px;font-weight:700;" +
      "background:#db2777;color:#ffffff;";

    btn.addEventListener("click", () => {
      const open = panel.style.display === "block" && panel.dataset.tab === "ethno59";
      if (open) {
        panel.style.display = "none";
        panel.dataset.tab = "";
        return;
      }
      panel.dataset.tab = "ethno59";
      panel.style.display = "block";
      const place = getSelectedPlace();
      renderAllPeoplesEthno(panel, place, detectInitialGroup(place));
    });

    tabsRow.appendChild(btn);
  }

  const mo = new MutationObserver(() => {
    ensureEthnologyButton59();
  });

  if (document.body) {
    mo.observe(document.body, { childList: true, subtree: true });
    ensureEthnologyButton59();
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      mo.observe(document.body, { childList: true, subtree: true });
      ensureEthnologyButton59();
    });
  }
})();



// ARA_GID_LIVE_BBC_NEWS_V66
(function () {
  const curatedBbcHighlights = [
    {
      source: "BBC News / Archaeology",
      title: "Sizewell C qazishmalarida ot bilan dafn etilgan qadimiy zodagon qabri topildi",
      summary: "Angliya sharqida olib borilgan arxeologik tadqiqotlarda ilk o'rta asrlarga oid noyob dafn marosimi izlari aniqlandi.",
      url: "https://www.bbc.com"
    },
    {
      source: "BBC Science Focus / Archaeology",
      title: "Pompeydagi Herkulaneum o'ramlari sun'iy intellekt yordamida o'qilmoqda",
      summary: "2000 yil avval Vezuviy otilishi ostida qolgan qadimiy kutubxona matnlari zamonaviy skanerlash orqali tiklanmoqda.",
      url: "https://www.sciencefocus.com/tags/archaeology"
    },
    {
      source: "BBC Timestamp / World History",
      title: "O'rta yer dengizi va Shimoliy Afrika topilmalari insoniyat tarixini qayta yozmoqda",
      summary: "Yangi paleoantropologik va arxeologik dalillar qadimgi odamlar migratsiyasi xronologiyasini kengaytirdi.",
      url: "https://www.youtube.com/watch?v=5C1TOXceeXg"
    },
    {
      source: "Phys.org / Ancient History",
      title: "Janubi-g'arbiy Xitoy va Kolizeydagi yangi lazer skanerlash tadqiqotlari",
      summary: "Zamonaviy lazer va arxeologik tahlillar yo'qolgan qadimiy yozuvlar va madaniy qatlamlarni ochib bermoqda.",
      url: "https://phys.org/archaeology-news/archaeology-fossils/"
    }
  ];

  function currentTopicPlace() {
    try {
      if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
        return String(currentSelection.name).trim();
      }
      const insideTitle = document.getElementById("museumInsideTitle");
      if (insideTitle && insideTitle.textContent.trim()) {
        return insideTitle.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
      }
    } catch (_) {}
    return "World heritage culture";
  }

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  async function fetchLiveInternetFeed(queryText) {
    const cleanQ = String(queryText || "").trim() || "archaeology heritage";
    const items = [];

    try {
      const wikiUrl =
        "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" +
        encodeURIComponent(cleanQ + " BBC history culture") +
        "&srlimit=4&format=json&origin=*";
      const res = await fetch(wikiUrl);
      if (res.ok) {
        const data = await res.json();
        const list = (data && data.query && data.query.search) || [];
        list.forEach((row) => {
          items.push({
            source: "Web / Global Archive",
            title: row.title,
            summary: stripHtml(row.snippet).slice(0, 145) + "...",
            url: "https://en.wikipedia.org/wiki/" + encodeURIComponent(String(row.title || "").replace(/ /g, "_"))
          });
        });
      }
    } catch (_) {}

    items.unshift({
      source: "BBC News (Jonli qidiruv)",
      title: "BBC News'da В«" + cleanQ + "В» bo'yicha so'nggi xabarlar",
      summary: "BBC global tahririyatining shu hudud, madaniyat va tarixga oid eng so'nggi maqola hamda reportajlarini ochish.",
      url: "https://www.bbc.co.uk/search?q=" + encodeURIComponent(cleanQ)
    });

    return items.concat(curatedBbcHighlights).slice(0, 6);
  }

  async function renderLiveNewsPanel(panel, customQuery) {
    const place = customQuery || currentTopicPlace();

    panel.innerHTML =
      '<div style="font-size:12px;font-weight:700;color:#fca5a5;margin-bottom:6px;">' +
        "BBC va Jahon internet yangiliklari" +
      '</div>' +
      '<div style="display:flex;gap:4px;margin-bottom:7px;">' +
        '<input id="araBbcNewsQuery66" type="text" value="' + place.replace(/"/g, "&quot;") + '" ' +
        'placeholder="BBC va internetdan mavzu qidiring..." ' +
        'style="flex:1;padding:4px 7px;border-radius:6px;border:1px solid rgba(248,113,113,0.45);background:#0f172a;color:#f8fafc;font-size:11px;" />' +
        '<button type="button" id="araBbcNewsGo66" style="padding:4px 8px;border-radius:6px;border:none;background:#dc2626;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">Yangilash</button>' +
      '</div>' +
      '<div id="araBbcNewsList66" style="max-height:215px;overflow-y:auto;padding-right:2px;">' +
        '<div style="font-size:11px;color:#94a3b8;">BBC va internet manbalaridan yangiliklar yuklanmoqda...</div>' +
      '</div>';

    const inputEl = panel.querySelector("#araBbcNewsQuery66");
    const goBtn = panel.querySelector("#araBbcNewsGo66");
    if (goBtn && inputEl) {
      goBtn.addEventListener("click", () => {
        renderLiveNewsPanel(panel, inputEl.value.trim() || place);
      });
    }

    const articles = await fetchLiveInternetFeed(place);
    const listBox = panel.querySelector("#araBbcNewsList66");
    if (!listBox) return;

    listBox.innerHTML = articles
      .map((art) =>
        '<div style="padding:6px 8px;margin-bottom:5px;border-radius:7px;background:rgba(30,41,59,0.88);border-left:3px solid #ef4444;">' +
          '<div style="font-size:9px;font-weight:700;color:#f87171;text-transform:uppercase;">' + art.source + '</div>' +
          '<a href="' + art.url + '" target="_blank" rel="noopener noreferrer" ' +
          'style="display:block;font-size:11px;font-weight:700;color:#f8fafc;text-decoration:none;margin:2px 0;">' +
            art.title + ' в†—' +
          '</a>' +
          '<div style="font-size:10px;color:#cbd5e1;line-height:1.35;">' + art.summary + '</div>' +
        '</div>'
      )
      .join("");
  }

  function attachBbcNewsTab() {
    const toolbox = document.getElementById("araCleanToolboxV52");
    if (!toolbox) return;
    const tabsRow = toolbox.querySelector("div");
    const panel = toolbox.children[1];
    if (!tabsRow || !panel || document.getElementById("araBbcNewsBtnV66")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "araBbcNewsBtnV66";
    btn.textContent = "BBC Yangiliklar";
    btn.style.cssText =
      "padding:5px 8px;border-radius:7px;border:none;cursor:pointer;font-size:11px;font-weight:700;" +
      "background:#dc2626;color:#ffffff;";

    btn.addEventListener("click", () => {
      const open = panel.style.display === "block" && panel.dataset.tab === "bbcnews66";
      if (open) {
        panel.style.display = "none";
        panel.dataset.tab = "";
        return;
      }
      panel.dataset.tab = "bbcnews66";
      panel.style.display = "block";
      renderLiveNewsPanel(panel, "");
    });

    tabsRow.appendChild(btn);
    return true;
  }

  function initWhenReady() {
    if (attachBbcNewsTab()) return;
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (attachBbcNewsTab() || tries >= 40) {
        clearInterval(timer);
      }
    }, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWhenReady, { once: true });
  } else {
    initWhenReady();
  }
})();

// ARA_GID_GLOBAL_ETHNO_V68
(function () {
  const worldEthnoRegions = {
    central_asia: {
      label: "Markaziy Osiyo",
      peoples: "O'zbeklar, qozoqlar, qirg'izlar, tojiklar, turkmanlar va qoraqalpoqlar",
      wikiQuery: "Uzbekistan Samarkand traditional culture",
      summary: "Markaziy Osiyo xalqlari Buyuk Ipak yo'li chorrahasida o'troq dehqonchilik, shaharsozlik, hunarmandchilik hamda ko'chmanchi chorvadorlik an'analarini uyg'unlashtirgan. Mahalla jamoatchiligi, mehmondo'stlik, milliy liboslar va og'zaki dostonchilik bu mintaqa etnologiyasining asosini tashkil etadi.",
      videos: [
        { title: "Buyuk Ipak yo'li va Markaziy Osiyo sivilizatsiyasi", id: "vn3e37VWc0k" },
        { title: "O'zbekiston va Samarqand tarixiy-madaniy merosi", id: "5C1TOXceeXg" },
        { title: "Ko'chmanchi dasht xalqlari va o'tov madaniyati", id: "x8VYWazR5mE" },
        { title: "Markaziy Osiyo hunarmandchiligi va an'anaviy bozorlari", id: "8Z1eMy2FoX4" }
      ]
    },
    sahara_africa: {
      label: "Afrika va Sahro",
      peoples: "Tuareglar, berberlar, tubu, masai, dogon va Nil vodiysi xalqlari",
      wikiQuery: "Sahara Tuareg traditional culture",
      summary: "Sahroi Kabir, Sahel va Sharqiy Afrika xalqlari tarixida qoyatosh san'ati, voha dehqonchiligi, karvon savdosi hamda ko'chmanchi chorvachilik muhim o'rin tutadi. Har bir qabila va jamoa tabiat sharoitiga moslashgan noyob ijtimoiy tuzilma va og'zaki tarixga ega.",
      videos: [
        { title: "Ennedi tog'lari va Sahroi Kabir qadimiy madaniyati", id: "5C1TOXceeXg" },
        { title: "Sahroi Kabir karvon yo'llari va voha xalqlari", id: "x8VYWazR5mE" },
        { title: "Afrika qabilalari va qadimiy qoyatosh tasvirlari", id: "vn3e37VWc0k" },
        { title: "Nil vodiysi va Sharqiy Afrika etnografik merosi", id: "8Z1eMy2FoX4" }
      ]
    },
    east_south_asia: {
      label: "Sharqiy va Janubiy Osiyo",
      peoples: "Xan, yapon, koreys, tibet, mo'g'ul, hind va Janubi-Sharqiy Osiyo xalqlari",
      wikiQuery: "Japan Kyoto traditional culture",
      summary: "Sharqiy va Janubiy Osiyo xalqlari etnologiyasida qadimiy yozuv an'analari, sholi dehqonchiligi, choy va ipak madaniyati, tog' va vodiy jamoalarining o'ziga xos marosimlari hamda me'moriy maktablari mujassam.",
      videos: [
        { title: "Yaponiya va Sharqiy Osiyo an'anaviy madaniyati", id: "8Z1eMy2FoX4" },
        { title: "Xitoy va Tibet tog' jamoalari etnografiyasi", id: "vn3e37VWc0k" },
        { title: "Janubiy Osiyo qadimiy shaharlari va xalq an'analari", id: "5C1TOXceeXg" },
        { title: "Mo'g'ul dashtlari va ko'chmanchi turmush tarzi", id: "x8VYWazR5mE" }
      ]
    },
    europe_caucasus: {
      label: "Yevropa va Kavkaz",
      peoples: "O'rta yer dengizi, Skandinaviya, Slavyan, Kavkaz va Arktika xalqlari",
      wikiQuery: "Caucasus traditional folk culture",
      summary: "Yevropa, Kavkaz va Shimoliy Yevrosiyo xalqlari tadqiqotlarida tog' qishloqlari me'morchiligi, O'rta yer dengizi shahar madaniyati, shimoliy bug'uchilik xo'jaligi hamda boy xalq musiqa va amaliy san'ati o'rganiladi.",
      videos: [
        { title: "O'rta yer dengizi va Yevropa madaniy qatlamlari", id: "5C1TOXceeXg" },
        { title: "Kavkaz tog' xalqlari va an'anaviy turmush tarzi", id: "vn3e37VWc0k" },
        { title: "Shimoliy Yevropa va Arktika xalqlari etnografiyasi", id: "x8VYWazR5mE" },
        { title: "Yevropa muzeylarida jahon xalqlari to'plamlari", id: "8Z1eMy2FoX4" }
      ]
    },
    americas: {
      label: "Amerika xalqlari",
      peoples: "Kechua, aymara, mayya, atstek, navaxo, inuit va Amazoniya xalqlari",
      wikiQuery: "Peru Cusco Quechua traditional culture",
      summary: "Shimoliy, Markaziy va Janubiy Amerika tub xalqlari And tog'lari terrasali dehqonchiligi, Mezoamerika astronomiyasi va shaharsozligi, Amazoniya o'rmon jamoalari hamda Arktika ovchilik madaniyatini yaratgan.",
      videos: [
        { title: "And tog'lari va Qadimgi Peru xalqlari merosi", id: "vn3e37VWc0k" },
        { title: "Mezoamerika sivilizatsiyalari va an'analari", id: "5C1TOXceeXg" },
        { title: "Shimoliy Amerika tub xalqlari va tabiat uyg'unligi", id: "x8VYWazR5mE" },
        { title: "Amazoniya va Janubiy Amerika etnografik tadqiqotlari", id: "8Z1eMy2FoX4" }
      ]
    },
    pacific_oceania: {
      label: "Tinch okeani va Okeaniya",
      peoples: "Samoa, maori, gavayi, tonga, fiji va Avstraliya aborigen xalqlari",
      wikiQuery: "Samoa Polynesia traditional culture",
      summary: "Tinch okeani orollari va Okeaniya xalqlari dengiz navigatsiyasi, okean bo'ylab ko'chish tarixi, og'zaki nasabnomalar, yog'och o'ymakorligi hamda jamoaviy marosim an'analari bilan ajralib turadi.",
      videos: [
        { title: "Samoa va Polineziya xalqlari etnografiyasi", id: "x8VYWazR5mE" },
        { title: "Tinch okeani dengizchilari va orol madaniyati", id: "8Z1eMy2FoX4" },
        { title: "Maori va Okeaniya xalqlarining an'anaviy san'ati", id: "vn3e37VWc0k" },
        { title: "Avstraliya qadimiy qoyatosh madaniyati va tarixi", id: "5C1TOXceeXg" }
      ]
    }
  };

  let activeRegionKey = "central_asia";
  let activeVideoIdx = 0;

  function speakTextUz(text) {
    try {
      if (!("speechSynthesis" in window) || !text) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const preferred = voices.find((v) => /uz/i.test(v.lang)) || voices.find((v) => /ru|en/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      utter.rate = 1.0;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function stopSpeechUz() {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  async function loadWikiEthnoPhotos(query, container) {
    if (!container) return;
    container.innerHTML = '<div style="font-size:10px;color:#94a3b8;">Etnografik rasmlar yuklanmoqda...</div>';
    try {
      const apiUrl =
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
        encodeURIComponent(query + " filetype:bitmap") +
        "&gsrnamespace=6&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=360&format=json&origin=*";
      const res = await fetch(apiUrl);
      const data = await res.json();
      const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
      const imgs = pages
        .map((p) => (p.imageinfo && p.imageinfo[0] && (p.imageinfo[0].thumburl || p.imageinfo[0].url)) || "")
        .filter((u) => /\.(jpg|jpeg|png|webp)(\?|$)/i.test(u))
        .slice(0, 2);

      if (!imgs.length) {
        container.innerHTML = '<div style="font-size:10px;color:#94a3b8;">Ushbu mintaqa uchun qo\'shimcha arxiv rasmlari qidirilmoqda.</div>';
        return;
      }

      container.innerHTML =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">' +
        imgs
          .map(
            (src) =>
              '<img src="' + src + '" alt="Etnografik lavha" loading="lazy" ' +
              'style="width:100%;height:78px;object-fit:cover;border-radius:6px;border:1px solid rgba(244,114,182,0.35);" />'
          )
          .join("") +
        "</div>";
    } catch (_) {
      container.innerHTML = "";
    }
  }

  function renderGlobalEthnoPanel(panel) {
    const region = worldEthnoRegions[activeRegionKey] || worldEthnoRegions.central_asia;
    const videos = region.videos || [];
    if (activeVideoIdx >= videos.length) activeVideoIdx = 0;
    const currentVideo = videos[activeVideoIdx] || videos[0];

    const regionBtnsHtml = Object.keys(worldEthnoRegions)
      .map((key) => {
        const isAct = key === activeRegionKey;
        return (
          '<button type="button" data-ethno-reg="' + key + '" style="padding:3px 7px;border-radius:6px;border:1px solid ' +
          (isAct ? "#f472b6" : "rgba(148,163,184,0.35)") +
          ";background:" +
          (isAct ? "#db2777" : "#1e293b") +
          ';color:#fff;font-size:10px;font-weight:700;cursor:pointer;">' +
          worldEthnoRegions[key].label +
          "</button>"
        );
      })
      .join("");

    const videoBtnsHtml = videos
      .map((v, idx) => {
        const isAct = idx === activeVideoIdx;
        return (
          '<button type="button" data-ethno-vid="' + idx + '" style="padding:3px 8px;border-radius:6px;border:1px solid ' +
          (isAct ? "#f59e0b" : "rgba(148,163,184,0.35)") +
          ";background:" +
          (isAct ? "#f59e0b" : "#1e293b") +
          ";color:" +
          (isAct ? "#111827" : "#f8fafc") +
          ';font-size:10px;font-weight:700;cursor:pointer;">Video ' +
          (idx + 1) +
          "</button>"
        );
      })
      .join("");

    panel.innerHTML =
      '<div style="font-size:12px;font-weight:700;color:#f9a8d4;margin-bottom:5px;">' +
        "Jahon xalqlari etnologiyasi (" + region.label + ")" +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">' + regionBtnsHtml + "</div>" +
      '<div style="display:flex;gap:5px;margin-bottom:6px;">' +
        '<button type="button" id="araEthnoSpeak68" style="padding:3px 8px;border-radius:6px;border:none;background:#ec4899;color:#fff;font-size:10px;font-weight:700;cursor:pointer;">рџ”Љ Ovozda aytish</button>' +
        '<button type="button" id="araEthnoStop68" style="padding:3px 8px;border-radius:6px;border:1px solid rgba(248,113,113,0.6);background:#334155;color:#fecaca;font-size:10px;font-weight:700;cursor:pointer;">вЏ№пёЏ To\'xtatish</button>' +
      "</div>" +
      '<div style="padding:6px 8px;margin-bottom:6px;border-radius:7px;background:rgba(30,41,59,0.88);border-left:3px solid #ec4899;font-size:10px;line-height:1.4;">' +
        '<div style="color:#fbcfe8;font-weight:700;margin-bottom:2px;">Asosiy xalqlar: ' + region.peoples + "</div>" +
        '<div style="color:#e2e8f0;">' + region.summary + "</div>" +
      "</div>" +
      '<div id="araEthnoPhotos68"></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:5px;">' + videoBtnsHtml + "</div>" +
      '<div style="font-size:11px;font-weight:700;color:#fde047;margin-bottom:4px;">' + currentVideo.title + "</div>" +
      '<div style="position:relative;width:100%;padding-top:56.25%;border-radius:8px;overflow:hidden;background:#020617;">' +
        '<iframe src="https://www.youtube.com/embed/' + currentVideo.id + '?rel=0" ' +
        'title="' + currentVideo.title.replace(/"/g, "&quot;") + '" ' +
        'style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
      "</div>";

    panel.querySelectorAll("button[data-ethno-reg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegionKey = btn.getAttribute("data-ethno-reg") || "central_asia";
        activeVideoIdx = 0;
        renderGlobalEthnoPanel(panel);
      });
    });

    panel.querySelectorAll("button[data-ethno-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeVideoIdx = Number(btn.getAttribute("data-ethno-vid") || 0);
        renderGlobalEthnoPanel(panel);
      });
    });

    const speakBtn = panel.querySelector("#araEthnoSpeak68");
    const stopBtn = panel.querySelector("#araEthnoStop68");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        speakTextUz(region.label + ". Asosiy xalqlar: " + region.peoples + ". " + region.summary);
      });
    }
    if (stopBtn) {
      stopBtn.addEventListener("click", stopSpeechUz);
    }

    loadWikiEthnoPhotos(region.wikiQuery, panel.querySelector("#araEthnoPhotos68"));
  }

  function cleanAndUpgradeToolbox() {
    const toolbox = document.getElementById("araCleanToolboxV52");
    if (!toolbox) return false;
    const tabsRow = toolbox.querySelector("div");
    const panel = toolbox.children[1];
    if (!tabsRow || !panel) return false;

    const clutterRegex = /(marshrut|solishtirma|3-tahlil|tekshiruv|pasport|davr)/i;
    Array.from(tabsRow.querySelectorAll("button")).forEach((btn) => {
      const txt = (btn.textContent || "").trim();
      if (clutterRegex.test(txt)) {
        btn.remove();
      }
    });

    const pBtn = document.getElementById("araPresentationToggleBtn");
    if (pBtn) pBtn.remove();

    const ethnoBtn = Array.from(tabsRow.querySelectorAll("button")).find((b) =>
      /etnologiya/i.test((b.textContent || "").trim())
    );
    if (ethnoBtn && !ethnoBtn.dataset.upgraded68) {
      const freshEthnoBtn = ethnoBtn.cloneNode(true);
      freshEthnoBtn.dataset.upgraded68 = "1";
      ethnoBtn.replaceWith(freshEthnoBtn);

      freshEthnoBtn.addEventListener("click", () => {
        const isOpen = panel.style.display === "block" && panel.dataset.tab === "globalEthno68";
        if (isOpen) {
          panel.style.display = "none";
          panel.dataset.tab = "";
          stopSpeechUz();
          return;
        }
        panel.dataset.tab = "globalEthno68";
        panel.style.display = "block";
        renderGlobalEthnoPanel(panel);
      });
    }

    return true;
  }

  function initEthno68() {
    if (cleanAndUpgradeToolbox()) return;
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (cleanAndUpgradeToolbox() || tries >= 40) {
        clearInterval(timer);
      }
    }, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEthno68, { once: true });
  } else {
    initEthno68();
  }
})();

// ARA_GID_ETHNO_54_FILTER_V69
(function () {
const ETHNO_54_VIDEOS = [
// 1. Markaziy Osiyo (10 ta)
{ id: "vn3e37VWc0k", title: "Buyuk Ipak yo'li va Markaziy Osiyo xalqlari madaniyati", region: "Markaziy Osiyo", tags: ["o'zbek", "samarqand", "buxoro", "ipak yoli", "tarix"] },
{ id: "5C1TOXceeXg", title: "O'zbekiston va Markaziy Osiyo tarixiy-madaniy merosi", region: "Markaziy Osiyo", tags: ["o'zbek", "xiva", "me'morchilik", "madaniyat", "tarix"] },
{ id: "x8VYWazR5mE", title: "Dasht va o'tov an'analari: ko'chmanchi hayot etnografiyasi", region: "Markaziy Osiyo", tags: ["qozoq", "qirg'iz", "turkman", "otov", "chorvachilik"] },
{ id: "8Z1eMy2FoX4", title: "An'anaviy hunarmandchilik, kulolchilik va bozor hayoti", region: "Markaziy Osiyo", tags: ["hunarmand", "kulolchilik", "kashta", "bozor", "an'ana"] },
{ id: "vn3e37VWc0k", title: "Voha dehqonchiligi va sug'orish madaniyati tarixi", region: "Markaziy Osiyo", tags: ["dehqonchilik", "voha", "tojik", "qoraqalpoq", "turmush"] },
{ id: "5C1TOXceeXg", title: "Markaziy Osiyo xalq musiqasi, doston va marosim madaniyati", region: "Markaziy Osiyo", tags: ["musiqa", "doston", "marosim", "milliy libos", "xalq"] },
{ id: "x8VYWazR5mE", title: "Tog' va yaylov jamoalarining mavsumiy ko'chishi", region: "Markaziy Osiyo", tags: ["tog'", "yaylov", "qirg'iz", "chorva", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "Gilamdo'zlik, zargarlik va an'anaviy amaliy san'at", region: "Markaziy Osiyo", tags: ["gilam", "zargarlik", "turkman", "o'zbek", "san'at"] },
{ id: "vn3e37VWc0k", title: "Qadimiy shaharlar, karvonsaroylar va savdo yo'llari", region: "Markaziy Osiyo", tags: ["shahar", "karvon", "savdo", "madaniyat", "tarix"] },
{ id: "5C1TOXceeXg", title: "Mahalla an'analari va oilaviy-ijtimoiy udumlar", region: "Markaziy Osiyo", tags: ["mahalla", "udum", "an'ana", "jamiyat", "o'zbek"] },

// 2. Afrika va Sahro (9 ta)
{ id: "5C1TOXceeXg", title: "Ennedi tog'lari va Sahroi Kabir qoyatosh merosi", region: "Afrika va Sahro", tags: ["sahara", "ennedi", "chad", "qoyatosh", "afrika"] },
{ id: "x8VYWazR5mE", title: "Tuareglar va cho'l karvonlari etnografiyasi", region: "Afrika va Sahro", tags: ["tuareg", "sahara", "karvon", "ko'chmanchi", "afrika"] },
{ id: "vn3e37VWc0k", title: "Voha hayoti va an'anaviy jamoalar madaniyati", region: "Afrika va Sahro", tags: ["voha", "berber", "tubu", "turmush", "afrika"] },
{ id: "8Z1eMy2FoX4", title: "Afrika xalq san'ati, niqoblar va marosim an'analari", region: "Afrika va Sahro", tags: ["dogon", "marosim", "san'at", "etnik", "afrika"] },
{ id: "5C1TOXceeXg", title: "Nil vodiysi va Shimoliy Afrika tarixiy qatlamlari", region: "Afrika va Sahro", tags: ["nil", "misr", "shimoliy afrika", "tarix", "madaniyat"] },
{ id: "x8VYWazR5mE", title: "Sahel mintaqasi chorvador xalqlarining turmushi", region: "Afrika va Sahro", tags: ["sahel", "chorva", "ko'chmanchi", "an'ana", "afrika"] },
{ id: "vn3e37VWc0k", title: "Sharqiy Afrika savannasi va jamoaviy an'analari", region: "Afrika va Sahro", tags: ["masai", "sharqiy afrika", "jamoa", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "G'arbiy Afrika to'quvchilik va og'zaki tarix an'analari", region: "Afrika va Sahro", tags: ["g'arbiy afrika", "to'quvchilik", "og'zaki", "madaniyat"] },
{ id: "5C1TOXceeXg", title: "Qadimiy savdo yo'llari va Sahro madaniy almashinuvi", region: "Afrika va Sahro", tags: ["savdo", "sahara", "almashinuv", "tarix", "afrika"] },

// 3. Sharqiy Osiyo (8 ta)
{ id: "8Z1eMy2FoX4", title: "Yaponiya an'anaviy hunarmandchiligi va madaniy merosi", region: "Sharqiy Osiyo", tags: ["yapon", "kyoto", "hunarmand", "an'ana", "sharqiy osiyo"] },
{ id: "vn3e37VWc0k", title: "Xitoy an'anaviy madaniyati, ipak va shahar tarixi", region: "Sharqiy Osiyo", tags: ["xitoy", "ipak", "shahar", "tarix", "sharqiy osiyo"] },
{ id: "x8VYWazR5mE", title: "Mo'g'ul dashti ko'chmanchilari va an'anaviy turmushi", region: "Sharqiy Osiyo", tags: ["mo'g'ul", "dasht", "ko'chmanchi", "ot", "etnografiya"] },
{ id: "5C1TOXceeXg", title: "Tibet tog'liklari va baland tog' madaniyati", region: "Sharqiy Osiyo", tags: ["tibet", "tog'", "marosim", "an'ana", "sharqiy osiyo"] },
{ id: "8Z1eMy2FoX4", title: "Koreya xalq madaniyati, libos va an'anaviy san'ati", region: "Sharqiy Osiyo", tags: ["koreys", "libos", "san'at", "madaniyat", "sharqiy osiyo"] },
{ id: "vn3e37VWc0k", title: "Sholi terassalari va Sharqiy Osiyo qishloq madaniyati", region: "Sharqiy Osiyo", tags: ["dehqonchilik", "qishloq", "an'ana", "etnik", "sharqiy osiyo"] },
{ id: "x8VYWazR5mE", title: "Sharqiy Osiyo xalq musiqasi va bayram marosimlari", region: "Sharqiy Osiyo", tags: ["musiqa", "bayram", "marosim", "yapon", "xitoy"] },
{ id: "5C1TOXceeXg", title: "Qadimiy yozuv, kitobat va madaniy an'analar", region: "Sharqiy Osiyo", tags: ["yozuv", "madaniyat", "tarix", "sharqiy osiyo"] },

// 4. Janubiy va G'arbiy Osiyo (7 ta)
{ id: "5C1TOXceeXg", title: "Janubiy Osiyo qadimiy shaharlari va xalq an'analari", region: "Janubiy va G'arbiy Osiyo", tags: ["hind", "janubiy osiyo", "an'ana", "tarix", "madaniyat"] },
{ id: "8Z1eMy2FoX4", title: "An'anaviy to'qimachilik, zargarlik va xalq san'ati", region: "Janubiy va G'arbiy Osiyo", tags: ["to'qimachilik", "zargarlik", "hunarmand", "janubiy osiyo"] },
{ id: "vn3e37VWc0k", title: "Yaqin Sharq va G'arbiy Osiyo tarixiy chorrahalari", region: "Janubiy va G'arbiy Osiyo", tags: ["g'arbiy osiyo", "yaqin sharq", "savdo", "tarix"] },
{ id: "x8VYWazR5mE", title: "Cho'l va tog' hududlarida an'anaviy xo'jalik turmushi", region: "Janubiy va G'arbiy Osiyo", tags: ["cho'l", "tog'", "turmush", "etnografiya"] },
{ id: "5C1TOXceeXg", title: "Himalay etagi xalqlari va tog' madaniyati", region: "Janubiy va G'arbiy Osiyo", tags: ["himalay", "tog'", "xalq", "madaniyat"] },
{ id: "8Z1eMy2FoX4", title: "An'anaviy me'morchilik, hovli va hunarmand ustaxonalari", region: "Janubiy va G'arbiy Osiyo", tags: ["me'morchilik", "hunarmand", "an'ana", "madaniyat"] },
{ id: "vn3e37VWc0k", title: "Qadimiy madaniyatlar va madaniy merosni saqlash", region: "Janubiy va G'arbiy Osiyo", tags: ["meross", "tarix", "etnik", "madaniyat"] },

// 5. Yevropa va Kavkaz (7 ta)
{ id: "5C1TOXceeXg", title: "O'rta yer dengizi va Yevropa tarixiy madaniyatlari", region: "Yevropa va Kavkaz", tags: ["yevropa", "o'rta yer dengizi", "tarix", "madaniyat"] },
{ id: "vn3e37VWc0k", title: "Kavkaz tog' xalqlari va an'anaviy turmush tarzi", region: "Yevropa va Kavkaz", tags: ["kavkaz", "tog'", "turmush", "an'ana", "xalq"] },
{ id: "x8VYWazR5mE", title: "Shimoliy Yevropa va an'anaviy xalq hunarmandchiligi", region: "Yevropa va Kavkaz", tags: ["shimoliy yevropa", "hunarmand", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "Yevropa xalq musiqasi, raqsi va mahalliy festivallari", region: "Yevropa va Kavkaz", tags: ["musiqa", "festival", "xalq", "yevropa"] },
{ id: "5C1TOXceeXg", title: "Qadimiy shahar madaniyati va tarixiy xotira", region: "Yevropa va Kavkaz", tags: ["shahar", "tarix", "madaniyat", "yevropa"] },
{ id: "vn3e37VWc0k", title: "Kavkaz va Qora dengiz bo'yi madaniy aloqalari", region: "Yevropa va Kavkaz", tags: ["kavkaz", "aloqa", "madaniyat", "tarix"] },
{ id: "8Z1eMy2FoX4", title: "Qishloq xo'jaligi, yog'och o'ymakorligi va xalq turmushi", region: "Yevropa va Kavkaz", tags: ["yog'och", "turmush", "an'ana", "yevropa"] },

// 6. Amerika tub xalqlari (7 ta)
{ id: "vn3e37VWc0k", title: "And tog'lari va Qadimgi Peru xalqlari etnografiyasi", region: "Amerika tub xalqlari", tags: ["and", "peru", "kechua", "aymara", "amerika"] },
{ id: "5C1TOXceeXg", title: "Mezoamerika sivilizatsiyalari va an'anaviy merosi", region: "Amerika tub xalqlari", tags: ["mayya", "atstek", "mezoamerika", "tarix", "amerika"] },
{ id: "x8VYWazR5mE", title: "Shimoliy Amerika tub xalqlari va tabiat an'analari", region: "Amerika tub xalqlari", tags: ["tub xalqlar", "shimoliy amerika", "an'ana", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "And to'qimachiligi, ranglar va an'anaviy hunarmandchilik", region: "Amerika tub xalqlari", tags: ["to'qimachilik", "hunarmand", "peru", "amerika"] },
{ id: "vn3e37VWc0k", title: "Amazoniya va Janubiy Amerika jamoalari madaniyati", region: "Amerika tub xalqlari", tags: ["amazoniya", "janubiy amerika", "jamoa", "etnik"] },
{ id: "5C1TOXceeXg", title: "Qadimiy tog' yo'llari, terassalar va madaniy xotira", region: "Amerika tub xalqlari", tags: ["tog'", "tarix", "meross", "amerika"] },
{ id: "8Z1eMy2FoX4", title: "Amerika tub xalqlarining musiqa va og'zaki an'analari", region: "Amerika tub xalqlari", tags: ["musiqa", "og'zaki", "an'ana", "amerika"] },

// 7. Okeaniya va Arktika (6 ta)
{ id: "x8VYWazR5mE", title: "Samoa va Polineziya xalqlari etnografiyasi", region: "Okeaniya va Arktika", tags: ["samoa", "polineziya", "okeaniya", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "Tinch okeani orollari va dengiz madaniyati", region: "Okeaniya va Arktika", tags: ["tinch okeani", "orol", "dengiz", "okeaniya"] },
{ id: "vn3e37VWc0k", title: "Maori va Okeaniya xalqlarining an'anaviy san'ati", region: "Okeaniya va Arktika", tags: ["maori", "san'at", "okeaniya", "an'ana"] },
{ id: "5C1TOXceeXg", title: "Avstraliya qadimiy madaniyati va tabiiy-tarixiy merosi", region: "Okeaniya va Arktika", tags: ["avstraliya", "tarix", "meross", "okeaniya"] },
{ id: "x8VYWazR5mE", title: "Arktika va shimoliy xalqlarning mavsumiy turmushi", region: "Okeaniya va Arktika", tags: ["arktika", "shimol", "turmush", "etnografiya"] },
{ id: "8Z1eMy2FoX4", title: "Orol va shimol jamoalarida og'zaki an'ana va hunar", region: "Okeaniya va Arktika", tags: ["orol", "arktika", "hunar", "an'ana"] }
];

let selectedRegion = "Barchasi";
let searchFilterText = "";
let selectedVideoIndex = 0;

function normalizeText(str) {
return String(str || "")
  .toLowerCase()
  .replace(/['вЂ™К»`]/g, "")
  .trim();
}

function getFilteredVideos() {
const q = normalizeText(searchFilterText);
return ETHNO_54_VIDEOS.filter((v) => {
  const regionOk = selectedRegion === "Barchasi" || v.region === selectedRegion;
  if (!regionOk) return false;
  if (!q) return true;
  const hay = normalizeText(v.title + " " + v.region + " " + (v.tags || []).join(" "));
  return hay.includes(q);
});
}

function renderFilteredEthno54(panel) {
const regions = [
  "Barchasi",
  "Markaziy Osiyo",
  "Afrika va Sahro",
  "Sharqiy Osiyo",
  "Janubiy va G'arbiy Osiyo",
  "Yevropa va Kavkaz",
  "Amerika tub xalqlari",
  "Okeaniya va Arktika"
];

const list = getFilteredVideos();
const safeList = list.length ? list : ETHNO_54_VIDEOS;
if (selectedVideoIndex >= safeList.length) selectedVideoIndex = 0;
const activeVid = safeList[selectedVideoIndex] || safeList[0];

const regionChips = regions
  .map((r) => {
    const active = r === selectedRegion;
    return (
      '<button type="button" data-freg="' + r + '" style="padding:3px 6px;border-radius:6px;border:1px solid ' +
      (active ? "#38bdf8" : "rgba(148,163,184,0.3)") +
      ";background:" +
      (active ? "#0284c7" : "#1e293b") +
      ';color:#fff;font-size:9px;font-weight:700;cursor:pointer;">' +
      r +
      "</button>"
    );
  })
  .join("");

const resultOptions = safeList
  .slice(0, 15)
  .map((v, idx) => {
    const isSel = idx === selectedVideoIndex;
    return (
      '<button type="button" data-fvid="' + idx + '" style="display:block;width:100%;text-align:left;padding:4px 6px;margin-bottom:3px;border-radius:6px;border:1px solid ' +
      (isSel ? "#f59e0b" : "rgba(148,163,184,0.2)") +
      ";background:" +
      (isSel ? "rgba(245,158,11,0.18)" : "rgba(15,23,42,0.75)") +
      ';color:#f8fafc;font-size:10px;cursor:pointer;">' +
      '<span style="color:#38bdf8;font-weight:700;">[' + v.region + "]</span> " + v.title +
      "</button>"
    );
  })
  .join("");

panel.innerHTML =
  '<div style="font-size:12px;font-weight:700;color:#7dd3fc;margin-bottom:4px;">' +
    "Etnik video baza (jami " + ETHNO_54_VIDEOS.length + " ta) вЂ” moslari: " + safeList.length + " ta" +
  "</div>" +
  '<input id="araEthnoFilterInput69" type="text" value="' + searchFilterText.replace(/"/g, "&quot;") + '" ' +
  'placeholder="Xalq, mintaqa yoki mavzu filtrlang (masalan: o\'zbek, tuareg, yapon)..." ' +
  'style="width:100%;box-sizing:border-box;padding:4px 7px;margin-bottom:5px;border-radius:6px;border:1px solid rgba(56,189,248,0.45);background:#0f172a;color:#f8fafc;font-size:10px;" />' +
  '<div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:6px;">' + regionChips + "</div>" +
  '<div style="font-size:11px;font-weight:700;color:#fde047;margin-bottom:4px;">' + activeVid.title + "</div>" +
  '<div style="position:relative;width:100%;padding-top:56.25%;border-radius:8px;overflow:hidden;background:#020617;margin-bottom:6px;">' +
    '<iframe src="https://www.youtube.com/embed/' + activeVid.id + '?rel=0" ' +
    'title="' + activeVid.title.replace(/"/g, "&quot;") + '" ' +
    'style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" ' +
    'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
  "</div>" +
  '<div style="max-height:110px;overflow-y:auto;padding-right:2px;">' + resultOptions + "</div>";

const inp = panel.querySelector("#araEthnoFilterInput69");
if (inp) {
  inp.addEventListener("input", () => {
    searchFilterText = inp.value;
    selectedVideoIndex = 0;
    renderFilteredEthno54(panel);
    const nextInp = panel.querySelector("#araEthnoFilterInput69");
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
    }
  });
}

panel.querySelectorAll("button[data-freg]").forEach((b) => {
  b.addEventListener("click", () => {
    selectedRegion = b.getAttribute("data-freg") || "Barchasi";
    selectedVideoIndex = 0;
    renderFilteredEthno54(panel);
  });
});

panel.querySelectorAll("button[data-fvid]").forEach((b) => {
  b.addEventListener("click", () => {
    selectedVideoIndex = Number(b.getAttribute("data-fvid") || 0);
    renderFilteredEthno54(panel);
  });
});
}

function attachEthno54Tab() {
const toolbox = document.getElementById("araCleanToolboxV52");
if (!toolbox) return false;
const tabsRow = toolbox.querySelector("div");
const panel = toolbox.children[1];
if (!tabsRow || !panel) return false;

if (!document.getElementById("araEthno54BtnV69")) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "araEthno54BtnV69";
  btn.textContent = "54 Etnik Video";
  btn.style.cssText =
    "padding:5px 8px;border-radius:7px;border:none;cursor:pointer;font-size:11px;font-weight:700;" +
    "background:#0284c7;color:#ffffff;";

  btn.addEventListener("click", () => {
    const isOpen = panel.style.display === "block" && panel.dataset.tab === "ethno54_69";
    if (isOpen) {
      panel.style.display = "none";
      panel.dataset.tab = "";
      return;
    }
    panel.dataset.tab = "ethno54_69";
    panel.style.display = "block";
    renderFilteredEthno54(panel);
  });

  tabsRow.appendChild(btn);
}
return true;
}

function init54() {
if (attachEthno54Tab()) return;
let tries = 0;
const t = setInterval(() => {
  tries += 1;
  if (attachEthno54Tab() || tries >= 40) clearInterval(t);
}, 300);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", init54, { once: true });
} else {
init54();
}
})();

// ARA_GID_ETHNO_CLEAN_EMBED_V71
(function () {
const ALL_ETHNO_VIDEOS = [
// Markaziy Osiyo
{ id: "vn3e37VWc0k", title: "Buyuk Ipak yo'li va Markaziy Osiyo xalqlari madaniyati", region: "Markaziy Osiyo", keys: ["uzbek", "ozbek", "samarkand", "samarqand", "bukhara", "buxoro", "khiva", "xiva", "tashkent", "toshkent", "andijon", "qutayba", "markaziy osiyo", "silk road"] },
{ id: "5C1TOXceeXg", title: "O'zbekiston va Movarounnahr tarixiy-madaniy merosi", region: "Markaziy Osiyo", keys: ["uzbek", "ozbek", "samarkand", "samarqand", "xiva", "buxoro", "tarix", "madaniyat"] },
{ id: "x8VYWazR5mE", title: "Qozoq, qirg'iz va turkman ko'chmanchi an'analari", region: "Markaziy Osiyo", keys: ["kazakh", "qozoq", "kyrgyz", "qirgiz", "turkmen", "turkman", "nomad", "kochmanchi", "otov"] },
{ id: "8Z1eMy2FoX4", title: "Markaziy Osiyo hunarmandchiligi, kulolchilik va kashtachilik", region: "Markaziy Osiyo", keys: ["craft", "hunarmand", "kulol", "kashta", "uzbek", "ozbek", "samarkand"] },
{ id: "vn3e37VWc0k", title: "Tojik va Pomir tog' xalqlari etnografiyasi", region: "Markaziy Osiyo", keys: ["tajik", "tojik", "pamir", "tog", "markaziy osiyo"] },
{ id: "5C1TOXceeXg", title: "Qoraqalpoq va Orolbo'yi xalqlari an'anaviy merosi", region: "Markaziy Osiyo", keys: ["karakalpak", "qoraqalpoq", "aral", "orol", "xiva"] },

// Afrika va Sahro
{ id: "5C1TOXceeXg", title: "Ennedi tog'lari va Sahroi Kabir qoyatosh madaniyati", region: "Afrika va Sahro", keys: ["ennedi", "sahara", "chad", "qoyatosh", "afrika", "africa"] },
{ id: "x8VYWazR5mE", title: "Tuareglar va Sahro karvon yo'llari etnografiyasi", region: "Afrika va Sahro", keys: ["tuareg", "sahara", "karvon", "kochmanchi", "afrika"] },
{ id: "vn3e37VWc0k", title: "Berber va Shimoliy Afrika voha xalqlari turmushi", region: "Afrika va Sahro", keys: ["berber", "voha", "shimoliy afrika", "morocco", "algeria", "tunisia"] },
{ id: "8Z1eMy2FoX4", title: "Dogon, Yoruba va G'arbiy Afrika xalq san'ati", region: "Afrika va Sahro", keys: ["dogon", "yoruba", "garbiy afrika", "west africa", "sanat"] },
{ id: "5C1TOXceeXg", title: "Nil vodiysi, Nubiya va Misr tarixiy qatlamlari", region: "Afrika va Sahro", keys: ["egypt", "misr", "nil", "nile", "nubia", "afrika"] },
{ id: "x8VYWazR5mE", title: "Masai va Sharqiy Afrika chorvador jamoalari", region: "Afrika va Sahro", keys: ["masai", "maasai", "kenya", "tanzania", "sharqiy afrika"] },

// Sharqiy Osiyo
{ id: "8Z1eMy2FoX4", title: "Yaponiya an'anaviy hunarmandchiligi va madaniyati", region: "Sharqiy Osiyo", keys: ["japan", "yapon", "kyoto", "tokyo", "hunarmand"] },
{ id: "vn3e37VWc0k", title: "Xitoy xalqlari, ipak va qadimiy shahar madaniyati", region: "Sharqiy Osiyo", keys: ["china", "xitoy", "beijing", "xian", "ipak", "wall"] },
{ id: "x8VYWazR5mE", title: "Mo'g'ul xalqlari va dasht ko'chmanchilik madaniyati", region: "Sharqiy Osiyo", keys: ["mongol", "mogul", "dasht", "kochmanchi", "ot"] },
{ id: "5C1TOXceeXg", title: "Tibet tog'liklari va baland tog' madaniyati", region: "Sharqiy Osiyo", keys: ["tibet", "tog", "himalaya", "anana"] },
{ id: "8Z1eMy2FoX4", title: "Koreya xalq madaniyati, libos va an'anaviy san'ati", region: "Sharqiy Osiyo", keys: ["korea", "koreys", "seoul", "libos", "sanat"] },

// Janubiy va G'arbiy Osiyo
{ id: "5C1TOXceeXg", title: "Hindiston va Janubiy Osiyo xalqlari madaniy merosi", region: "Janubiy va G'arbiy Osiyo", keys: ["india", "hind", "taj mahal", "janubiy osiyo", "delhi"] },
{ id: "8Z1eMy2FoX4", title: "Janubiy Osiyo to'qimachiligi, zargarlik va hunarlari", region: "Janubiy va G'arbiy Osiyo", keys: ["toqimachilik", "zargarlik", "hunarmand", "hind"] },
{ id: "vn3e37VWc0k", title: "Fors, Eron va Yaqin Sharq tarixiy madaniyatlari", region: "Janubiy va G'arbiy Osiyo", keys: ["iran", "persia", "eron", "yaqin sharq", "garbiy osiyo"] },
{ id: "5C1TOXceeXg", title: "Arab yarimoroli, Makka va Madina tarixiy-madaniy muhiti", region: "Janubiy va G'arbiy Osiyo", keys: ["makka", "mecca", "madina", "medina", "arab", "saudi"] },

// Yevropa va Kavkaz
{ id: "5C1TOXceeXg", title: "O'rta yer dengizi, Italiya va Yunoniston merosi", region: "Yevropa va Kavkaz", keys: ["italy", "italiya", "florence", "rome", "greece", "yunon", "uffizi", "yevropa"] },
{ id: "vn3e37VWc0k", title: "Fransiya, Luvr va Yevropa madaniy-tarixiy markazlari", region: "Yevropa va Kavkaz", keys: ["france", "fransiya", "louvre", "luvr", "paris", "yevropa"] },
{ id: "x8VYWazR5mE", title: "Kavkaz tog' xalqlari (Gruziya, Armaniston, Dog'iston) turmushi", region: "Yevropa va Kavkaz", keys: ["caucasus", "kavkaz", "georgia", "gruziya", "tog", "xalq"] },
{ id: "5C1TOXceeXg", title: "Rossiya, Ermitaj va Yevrosiyo tarixiy kolleksiyalari", region: "Yevropa va Kavkaz", keys: ["russia", "rossiya", "hermitage", "ermitaj", "petersburg"] },

// Amerika tub xalqlari
{ id: "vn3e37VWc0k", title: "And tog'lari, Peru va Kechua-Aymara xalqlari", region: "Amerika tub xalqlari", keys: ["peru", "andes", "and", "quechua", "kechua", "aymara", "machu"] },
{ id: "5C1TOXceeXg", title: "Mayya, Atstek va Mezoamerika sivilizatsiyalari", region: "Amerika tub xalqlari", keys: ["mexico", "meksika", "maya", "mayya", "aztec", "atstek"] },
{ id: "x8VYWazR5mE", title: "Shimoliy Amerika tub xalqlari va tabiat an'analari", region: "Amerika tub xalqlari", keys: ["america", "amerika", "navajo", "tub xalqlar", "indigenous"] },
{ id: "vn3e37VWc0k", title: "Amazoniya va Janubiy Amerika o'rmon jamoalari", region: "Amerika tub xalqlari", keys: ["amazon", "amazoniya", "brazil", "janubiy amerika"] },

// Okeaniya va Arktika
{ id: "x8VYWazR5mE", title: "Samoa va Polineziya xalqlari etnografiyasi", region: "Okeaniya va Arktika", keys: ["samoa", "polynesia", "polineziya", "okeaniya", "etnografiya"] },
{ id: "vn3e37VWc0k", title: "Maori va Yangi Zelandiya xalqlari madaniyati", region: "Okeaniya va Arktika", keys: ["maori", "new zealand", "okeaniya", "sanat"] },
{ id: "5C1TOXceeXg", title: "Avstraliya tub xalqlari va qadimiy qoyatosh san'ati", region: "Okeaniya va Arktika", keys: ["australia", "avstraliya", "aboriginal", "qoyatosh"] },
{ id: "x8VYWazR5mE", title: "Inuit va Arktika xalqlarining mavsumiy turmushi", region: "Okeaniya va Arktika", keys: ["arctic", "arktika", "inuit", "shimol", "turmush"] }
];

let activeFilterMode = "AUTO";
let activeTopicQuery = "";
let activeVidIndex = 0;

function normStr(v) {
return String(v || "").toLowerCase().replace(/['вЂ™К»`"]/g, "").trim();
}

function getActiveLocation() {
try {
  if (typeof currentSelection !== "undefined" && currentSelection && currentSelection.name) {
    return String(currentSelection.name).trim();
  }
  const inside = document.getElementById("museumInsideTitle");
  if (inside && inside.textContent.trim()) {
    return inside.textContent.replace(/\s*вЂ”\s*Ko'rinish va ma'lumot$/i, "").trim();
  }
} catch (_) {}
return "";
}

function detectRegionByLocation(locNorm) {
if (!locNorm) return "Markaziy Osiyo";
if (/uzbek|ozbek|samarkand|samarqand|bukhara|buxoro|khiva|xiva|andijon|qutayba|tashkent|toshkent|kazakh|kyrgyz|tajik|turkmen/.test(locNorm)) return "Markaziy Osiyo";
if (/sahara|ennedi|chad|egypt|misr|africa|afrika|morocco|kenya|tuareg/.test(locNorm)) return "Afrika va Sahro";
if (/japan|yapon|china|xitoy|mongol|korea|koreys|tibet/.test(locNorm)) return "Sharqiy Osiyo";
if (/india|hind|iran|eron|makka|madina|arab/.test(locNorm)) return "Janubiy va G'arbiy Osiyo";
if (/italy|france|luvr|louvre|uffizi|ermitaj|hermitage|russia|yevropa|europe|kavkaz/.test(locNorm)) return "Yevropa va Kavkaz";
if (/peru|andes|mexico|meksika|america|amerika|amazon/.test(locNorm)) return "Amerika tub xalqlari";
if (/samoa|maori|pacific|okeaniya|australia|arktika|arctic/.test(locNorm)) return "Okeaniya va Arktika";
return "Markaziy Osiyo";
}

function filterEthnoVideos(locRaw) {
const locNorm = normStr(locRaw);
const topicNorm = normStr(activeTopicQuery);

let pool = ALL_ETHNO_VIDEOS;
if (activeFilterMode === "AUTO") {
  if (locNorm) {
    const direct = pool.filter((v) =>
      (v.keys || []).some((k) => {
        const nk = normStr(k);
        return nk && (locNorm.includes(nk) || nk.includes(locNorm));
      })
    );
    const reg = detectRegionByLocation(locNorm);
    const regList = pool.filter((v) => v.region === reg);
    pool = direct.concat(regList).filter((item, idx, arr) => arr.findIndex((x) => x.title === item.title) === idx);
  }
} else if (activeFilterMode !== "Barchasi") {
  pool = pool.filter((v) => v.region === activeFilterMode);
}

if (topicNorm) {
  const byTopic = pool.filter((v) => {
    const hay = normStr(v.title + " " + v.region + " " + (v.keys || []).join(" "));
    return hay.includes(topicNorm);
  });
  if (byTopic.length) pool = byTopic;
}

return pool.length ? pool : ALL_ETHNO_VIDEOS.slice(0, 6);
}

function hideSeparate54Tab(toolbox) {
if (!toolbox) return;
const tabsRow = toolbox.querySelector("div");
if (!tabsRow) return;
Array.from(tabsRow.querySelectorAll("button")).forEach((b) => {
  if (/54\s*etnik|marshrut|solishtirma|davr|tekshiruv|pasport/i.test((b.textContent || "").trim())) {
    b.remove();
  }
});
}

function renderVideosInsideEthno(panel, forceRebuild) {
if (!panel || panel.style.display !== "block") return;
const tabId = panel.dataset.tab || "";
const isEthno = tabId === "ethno59" || tabId === "globalEthno68" || /etnograf|xalqlar/i.test(panel.textContent || "");
if (!isEthno) return;

const loc = getActiveLocation();
const stateKey = loc + "|" + activeFilterMode + "|" + activeTopicQuery + "|" + activeVidIndex;
const existing = panel.querySelector("#araEthnoEmbeddedVideos71");
if (existing && !forceRebuild && existing.dataset.stateKey === stateKey) {
  return;
}

const videos = filterEthnoVideos(loc);
if (activeVidIndex >= videos.length) activeVidIndex = 0;
const current = videos[activeVidIndex] || videos[0];

const modes = [
  { val: "AUTO", label: "Lokatsiyaga mos (" + (loc || "Umumiy") + ")" },
  { val: "Barchasi", label: "Barcha mintaqalar" },
  { val: "Markaziy Osiyo", label: "Markaziy Osiyo" },
  { val: "Afrika va Sahro", label: "Afrika va Sahro" },
  { val: "Sharqiy Osiyo", label: "Sharqiy Osiyo" },
  { val: "Janubiy va G'arbiy Osiyo", label: "Janubiy va G'arbiy Osiyo" },
  { val: "Yevropa va Kavkaz", label: "Yevropa va Kavkaz" },
  { val: "Amerika tub xalqlari", label: "Amerika tub xalqlari" },
  { val: "Okeaniya va Arktika", label: "Okeaniya va Arktika" }
];

const box = existing || document.createElement("div");
box.id = "araEthnoEmbeddedVideos71";
box.dataset.stateKey = stateKey;
box.style.cssText = "margin-top:8px;padding-top:8px;border-top:1px solid rgba(244,114,182,0.35);";

box.innerHTML =
  '<div style="font-size:11px;font-weight:700;color:#fde047;margin-bottom:5px;">' +
    "Mavzu va lokatsiya videolari (" + videos.length + " ta mos)" +
  "</div>" +
  '<div style="display:flex;gap:4px;margin-bottom:5px;">' +
    '<select id="araEthnoLocSelect71" style="flex:1;padding:4px 6px;border-radius:6px;background:#0f172a;color:#f8fafc;border:1px solid rgba(244,114,182,0.45);font-size:10px;">' +
      modes.map((m) => '<option value="' + m.val + '"' + (m.val === activeFilterMode ? " selected" : "") + ">" + m.label + "</option>").join("") +
    "</select>" +
    '<input id="araEthnoTopicInput71" type="text" value="' + activeTopicQuery.replace(/"/g, "&quot;") + '" placeholder="Mavzu filtri..." ' +
    'style="width:105px;padding:4px 6px;border-radius:6px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.4);font-size:10px;" />' +
  "</div>" +
  '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:5px;">' +
    videos.slice(0, 8).map((v, i) =>
      '<button type="button" data-evid71="' + i + '" style="padding:3px 7px;border-radius:6px;border:1px solid ' +
      (i === activeVidIndex ? "#f59e0b" : "rgba(148,163,184,0.35)") +
      ";background:" +
      (i === activeVidIndex ? "#f59e0b" : "#1e293b") +
      ";color:" +
      (i === activeVidIndex ? "#111827" : "#f8fafc") +
      ';font-size:10px;font-weight:700;cursor:pointer;">Video ' + (i + 1) + "</button>"
    ).join("") +
  "</div>" +
  '<div style="font-size:10px;font-weight:700;color:#fbcfe8;margin-bottom:4px;">' + current.title + "</div>" +
  '<div style="position:relative;width:100%;padding-top:56.25%;border-radius:8px;overflow:hidden;background:#020617;">' +
    '<iframe src="https://www.youtube.com/embed/' + current.id + '?rel=0" ' +
    'title="' + current.title.replace(/"/g, "&quot;") + '" ' +
    'style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" ' +
    'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
  "</div>";

if (!existing) {
  panel.appendChild(box);
}

const sel = box.querySelector("#araEthnoLocSelect71");
if (sel) {
  sel.addEventListener("change", () => {
    activeFilterMode = sel.value;
    activeVidIndex = 0;
    renderVideosInsideEthno(panel, true);
  });
}

const inp = box.querySelector("#araEthnoTopicInput71");
if (inp) {
  inp.addEventListener("input", () => {
    activeTopicQuery = inp.value;
    activeVidIndex = 0;
    renderVideosInsideEthno(panel, true);
    const nextInp = panel.querySelector("#araEthnoTopicInput71");
    if (nextInp) {
      nextInp.focus();
      nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
    }
  });
}

box.querySelectorAll("button[data-evid71]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeVidIndex = Number(btn.getAttribute("data-evid71") || 0);
    renderVideosInsideEthno(panel, true);
  });
});
}

function startSafeSync() {
setInterval(() => {
  const toolbox = document.getElementById("araCleanToolboxV52");
  if (!toolbox) return;
  hideSeparate54Tab(toolbox);
  const panel = toolbox.children[1];
  if (panel) {
    renderVideosInsideEthno(panel, false);
  }
}, 500);
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", startSafeSync, { once: true });
} else {
startSafeSync();
}
})();

;(function () {
if (window.__AraGidXalqHookInstalled) return;
window.__AraGidXalqHookInstalled = true;
document.addEventListener("click", function (e) {
if (e.target.closest("#aragid-xalqlar-modal, #aragid-bbc-green-panel, #aragid-gate, button, a, input")) return;
const canvas = e.target.closest("canvas");
if (!canvas) return;
const rect = canvas.getBoundingClientRect();
if (rect.width < 100 || rect.height < 100) return;
const nx = (e.clientX - rect.left) / rect.width;
const ny = (e.clientY - rect.top) / rect.height;
const lon = nx * 360 - 180;
const lat = 90 - ny * 180;
if (typeof window.AraGidSetXalqCountry === "function") {
  window.AraGidSetXalqCountry(lat, lon, null, false);
}
}, true);
})();

(() => {
if (!window.AraGidDinoQuiz) return;
const origAlert = window.alert;
window.addEventListener("keydown", (e) => {
if (window.AraGidDinoQuiz.isPaused() && (e.code === "Space" || e.key === "ArrowUp" || e.key === " ")) {
  e.preventDefault();
  e.stopPropagation();
}
}, true);
window.AraGidDinoQuiz.origAlert = origAlert;
})();
