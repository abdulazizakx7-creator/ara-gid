(() => {
  let selectedPoint = {
    title: "Samarqand",
    countryName: "Uzbekistan",
    countryCode: "UZB",
    adminAreas: ["Samarqand", "Uzbekistan"],
    coords: [66.975, 39.654],
    region: "O‘zbekiston · Samarqand",
    images: [],
    wikiSections: [],
    fullSummary: "",
    wikiUrl: ""
  };

  const countryReligionsPct = {
    "Uzbekistan": "Islom ~96.3%, Xristianlik ~2.5%, Boshqalar / ko‘rsatilmagan ~1.2%",
    "United States": "Xristianlik ~63%, Dinsiz / agnostik / ateist ~29%, Iudaizm ~2%, Islom ~1.3%, Buddaviylik ~1%, Boshqalar ~3.7%",
    "China": "Xalq an’analari / Buddaviylik / Daosizm ~52–60%, Dinsizlar ~35–42%, Islom ~1.8%, Xristianlik ~2.5%",
    "India": "Hinduizm ~79.8%, Islom ~14.2%, Xristianlik ~2.3%, Sikxizm ~1.7%, Buddaviylik ~0.7%, Jaynizm ~0.4%, Boshqalar ~0.9%",
    "Russia": "Xristianlik (pravoslav) ~65–70%, Islom ~10–14%, Dinsizlar / aniqlanmagan ~15–22%, Buddaviylik va boshqalar ~1–2%",
    "France": "Xristianlik ~47–50%, Dinsiz / dunyoviy ~33–38%, Islom ~8–10%, Boshqalar ~2–3%",
    "United Kingdom": "Xristianlik ~46%, Dinsiz ~37%, Islom ~6.5%, Hinduizm ~1.7%, Sikxizm ~0.9%, Boshqalar ~7.9%",
    "Turkey": "Islom ~98–99%, Boshqalar / ko‘rsatilmagan ~1–2%",
    "Egypt": "Islom ~90%, Xristianlik (Kopt pravoslav) ~10%",
    "Japan": "Sintoizm va Buddaviylik ~65–70%, Dinsizlar / neytral ~28–33%, Xristianlik ~1–1.5%",
    "Germany": "Xristianlik ~50%, Dinsiz / konfessiyasiz ~41%, Islom ~6.7%, Boshqalar ~2.3%",
    "Kazakhstan": "Islom ~70.2%, Xristianlik ~26.2%, Dinsizlar ~2.8%, Boshqalar ~0.8%",
    "Tajikistan": "Islom ~96.7%, Xristianlik ~1.6%, Boshqalar ~1.7%",
    "Kyrgyzstan": "Islom ~90.6%, Xristianlik ~7%, Boshqalar ~2.4%",
    "Turkmenistan": "Islom ~93%, Xristianlik ~6%, Boshqalar ~1%",
    "Iran": "Islom ~99.4%, Boshqalar ~0.6%",
    "Saudi Arabia": "Islom ~99%, Boshqalar ~1%",
    "Brazil": "Xristianlik ~81%, Dinsizlar ~10%, Spiritizm ~2.2%, Boshqalar ~6.8%"
  };

  async function fetchPlaceImages3(candidates) {
    const urls = [];
    const queries = (Array.isArray(candidates) ? candidates : [candidates])
      .map((q) => (q || "").replace(/\(.*?\)/g, "").trim())
      .filter(Boolean);

    for (const q of queries) {
      if (urls.length >= 3) break;
      try {
        const cUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q)}&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*`;
        const cRes = await fetch(cUrl);
        if (cRes.ok) {
          const cJson = await cRes.json();
          for (const p of Object.values(cJson?.query?.pages || {})) {
            const u = p?.imageinfo?.[0]?.thumburl || p?.imageinfo?.[0]?.url;
            if (!u) continue;
            const low = u.toLowerCase();
            if (low.endsWith(".svg") || low.includes("flag_of_") || low.includes("coat_of_arms") || low.includes("locator") || low.includes("map")) continue;
            if (!urls.includes(u)) urls.push(u);
            if (urls.length >= 3) break;
          }
        }
      } catch (_) {}

      if (urls.length < 3) {
        for (const lang of ["en", "fr", "uz"]) {
          if (urls.length >= 3) break;
          try {
            const wUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&prop=images&titles=${encodeURIComponent(q)}&imlimit=12&format=json&origin=*`;
            const wRes = await fetch(wUrl);
            if (!wRes.ok) continue;
            const wJson = await wRes.json();
            for (const p of Object.values(wJson?.query?.pages || {})) {
              for (const im of (p.images || [])) {
                const title = im.title || "";
                const tl = title.toLowerCase();
                if (!tl.match(/\.(jpg|jpeg|png|webp)$/) || tl.includes("flag") || tl.includes("map") || tl.includes("coat")) continue;
                const infoUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*`;
                const iRes = await fetch(infoUrl);
                if (iRes.ok) {
                  const iJson = await iRes.json();
                  const iPages = Object.values(iJson?.query?.pages || {});
                  const src = iPages[0]?.imageinfo?.[0]?.thumburl || iPages[0]?.imageinfo?.[0]?.url;
                  if (src && !urls.includes(src)) urls.push(src);
                }
                if (urls.length >= 3) break;
              }
              if (urls.length >= 3) break;
            }
          } catch (_) {}
        }
      }
    }

    return urls.slice(0, 3);
  }

  async function queryWikiArticle(term, langs = ["en", "fr", "uz"]) {
    for (const lang of langs) {
      try {
        const sUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&format=json&origin=*`;
        const sRes = await fetch(sUrl);
        if (!sRes.ok) continue;
        const sJson = await sRes.json();
        const hitTitle = sJson?.query?.search?.[0]?.title;
        if (!hitTitle) continue;

        let summary = "";
        let pageUrl = "";
        const sumRes = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hitTitle)}`);
        if (sumRes.ok) {
          const sumJson = await sumRes.json();
          summary = sumJson?.extract || "";
          pageUrl = sumJson?.content_urls?.desktop?.page || "";
        }

        let fullText = "";
        const extRes = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exsectionformat=plain&titles=${encodeURIComponent(hitTitle)}&format=json&origin=*`);
        if (extRes.ok) {
          const extJson = await extRes.json();
          const pObj = Object.values(extJson?.query?.pages || {})[0];
          fullText = pObj?.extract || "";
        }

        const paras = fullText
          ? fullText.split(/\n+/).map((s) => s.trim()).filter((s) => s.length > 35 && !s.startsWith("==")).slice(0, 8)
          : [];
        if (!paras.length && summary) paras.push(summary);

        if (paras.length || summary) {
          return { hitTitle, lang, summary: summary || paras[0] || "", paras, pageUrl };
        }
      } catch (_) {}
    }
    return null;
  }

  async function loadPointInternetData(pt) {
    const [lng, lat] = pt.coords;
    let resolvedTitle = pt.title;
    let countryName = pt.countryName || "";
    let countryCode = pt.countryCode || "";
    let regionText = pt.region || "";
    let adminAreas = Array.isArray(pt.adminAreas) ? [...pt.adminAreas] : [];

    if (pt.isCoordClick || !resolvedTitle || resolvedTitle.startsWith("Tanlangan nuqta")) {
      try {
        const gUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=10&addressdetails=1&accept-language=en`;
        const gRes = await fetch(gUrl, { headers: { "Accept": "application/json" } });
        if (gRes.ok) {
          const gJson = await gRes.json();
          const addr = gJson?.address || {};
          const mainPlace = addr.city || addr.town || addr.village || addr.municipality || addr.county || addr.state || (gJson?.display_name || "").split(",")[0];
          countryName = addr.country || countryName;
          countryCode = (addr.country_code || "").toUpperCase();
          adminAreas = [mainPlace, addr.county, addr.state, addr.region, addr.country].filter(Boolean);
          regionText = [addr.country, addr.state || addr.region, addr.county, mainPlace].filter((v, i, a) => v && a.indexOf(v) === i).join(" · ") || `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
          if (mainPlace) resolvedTitle = mainPlace.trim();
        }
      } catch (_) {}
    }

    const searchCandidates = [
      resolvedTitle && countryName ? `${resolvedTitle} ${countryName}` : "",
      resolvedTitle,
      ...adminAreas
    ].filter((v, i, a) => v && a.indexOf(v) === i);

    let chosen = null;
    for (const cand of searchCandidates) {
      const res = await queryWikiArticle(cand, ["en", "fr", "uz"]);
      if (res && res.paras && res.paras.length) {
        chosen = res;
        break;
      }
    }

    const sections = [];
    if (chosen) {
      if (chosen.hitTitle && chosen.hitTitle.toLowerCase() !== resolvedTitle.toLowerCase()) {
        sections.push(`«${resolvedTitle}» hududi bo‘yicha «${chosen.hitTitle}» maqolasidan ma’lumotlar (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E):`);
      }
      sections.push(...chosen.paras);
    } else {
      sections.push(`${resolvedTitle} (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E) nuqtasi ${regionText || "tanlangan hudud"} doirasida joylashgan.`);
    }

    const images = await fetchPlaceImages3([resolvedTitle, ...adminAreas]);

    pt.title = resolvedTitle;
    pt.countryName = countryName;
    pt.countryCode = countryCode;
    pt.adminAreas = adminAreas;
    pt.region = regionText || `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    pt.images = images;
    pt.wikiSections = sections;
    pt.fullSummary = sections.join(" ");
    pt.wikiUrl = chosen?.pageUrl || "";
  }

  async function answerCountryBorders(countryName, countryCode) {
    let countryObj = null;
    try {
      if (countryCode && countryCode.length === 2) {
        const r = await fetch(`https://restcountries.com/v3.1/alpha/${encodeURIComponent(countryCode)}`);
        if (r.ok) {
          const d = await r.json();
          countryObj = Array.isArray(d) ? d[0] : d;
        }
      }
      if (!countryObj && countryName) {
        const r2 = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fullText=false`);
        if (r2.ok) {
          const d2 = await r2.json();
          countryObj = Array.isArray(d2) ? d2[0] : d2;
        }
      }
    } catch (_) {}

    if (!countryObj) return null;

    const commonName = countryObj?.name?.common || countryName;
    const bordersCodes = Array.isArray(countryObj?.borders) ? countryObj.borders : [];
    if (!bordersCodes.length) {
      return `${commonName} quruqlik bo‘yicha boshqa davlat bilan chegaradosh emas (orol davlat yoki alohida hudud).`;
    }

    let neighborNames = bordersCodes;
    try {
      const nbRes = await fetch(`https://restcountries.com/v3.1/alpha?codes=${encodeURIComponent(bordersCodes.join(","))}`);
      if (nbRes.ok) {
        const nbArr = await nbRes.json();
        if (Array.isArray(nbArr) && nbArr.length) {
          neighborNames = nbArr.map((n) => n?.name?.common).filter(Boolean);
        }
      }
    } catch (_) {}

    return `${commonName} jami ${neighborNames.length} ta davlat bilan quruqlik orqali chegaradosh: ${neighborNames.join(", ")}. (Manba: RestCountries)`;
  }

  async function askSmartGuide(questionText) {
    const q = questionText.trim();
    const ql = q.toLowerCase();
    const [lng, lat] = selectedPoint.coords;

    if (ql.includes("chegar") || ql.includes("qo‘shni") || ql.includes("qoshni") || ql.includes("nechta davlat") || ql.includes("qaysi davlat")) {
      const borderAns = await answerCountryBorders(selectedPoint.countryName, selectedPoint.countryCode);
      if (borderAns) {
        const placePrefix = selectedPoint.countryName
          ? `«${selectedPoint.title}» nuqtasi ${selectedPoint.countryName} hududida joylashgan. `
          : "";
        return placePrefix + borderAns;
      }
    }

    const context = `Joy: ${selectedPoint.title} (${selectedPoint.region}, ${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E). Ma'lumot: ${selectedPoint.fullSummary.slice(0, 1400)}. Savol: ${q}`;
    try {
      const resp = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, prompt: context, place: selectedPoint.title, coords: selectedPoint.coords })
      });
      if (resp.ok) {
        const data = await resp.json();
        const ans = data?.answer || data?.reply || data?.text || data?.result;
        if (ans && typeof ans === "string" && ans.trim()) return ans.trim();
      }
    } catch (_) {}

    const searched = await queryWikiArticle(`${selectedPoint.title} ${selectedPoint.countryName || ""} ${q}`, ["en", "fr", "uz"]);
    if (searched && searched.summary) {
      return `${selectedPoint.title} (${selectedPoint.region}) bo‘yicha «${searched.hitTitle}» manbasidan: ${searched.summary}`;
    }

    if (selectedPoint.fullSummary) {
      return selectedPoint.fullSummary.slice(0, 900);
    }
    return `${selectedPoint.title} (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E) bo‘yicha qo‘shimcha ma’lumot topilmadi.`;
  }

  async function buildCountryDemographics(queryOrCountry) {
    const q = (queryOrCountry || selectedPoint.countryName || selectedPoint.title || "Uzbekistan").trim();
    let countryData = null;

    const endpoints = [
      `https://restcountries.com/v3.1/name/${encodeURIComponent(q)}?fullText=false`,
      selectedPoint.countryCode ? `https://restcountries.com/v3.1/alpha/${encodeURIComponent(selectedPoint.countryCode)}` : null
    ].filter(Boolean);

    for (const ep of endpoints) {
      try {
        const res = await fetch(ep);
        if (res.ok) {
          const arr = await res.json();
          const item = Array.isArray(arr) ? arr[0] : arr;
          if (item && item.name) {
            countryData = item;
            break;
          }
        }
      } catch (_) {}
    }

    const officialName = countryData?.name?.common || q;
    const popNum = countryData?.population ? Number(countryData.population).toLocaleString("en-US") : "Ma’lumot olinmoqda";
    const subRegion = [countryData?.region, countryData?.subregion].filter(Boolean).join(" · ") || selectedPoint.region;
    const languages = countryData?.languages ? Object.values(countryData.languages).join(", ") : "Ma’lumot olinmoqda";
    const demonyms = countryData?.demonyms?.eng?.m || countryData?.demonyms?.eng?.f || officialName;

    const relPct = countryReligionsPct[officialName]
      || countryReligionsPct[q]
      || "Rasmiy milliy statistikada alohida foiz ulushi keltirilmagan (ko‘p konfessiyali / dunyoviy hisob)";

    let ethnicNote = "";
    const demoWiki = await queryWikiArticle(`Demographics of ${officialName}`, ["en", "uz"]);
    if (demoWiki?.summary) ethnicNote = demoWiki.summary;
    else {
      const mainWiki = await queryWikiArticle(officialName, ["en", "uz"]);
      if (mainWiki?.summary) ethnicNote = mainWiki.summary;
    }

    return {
      title: `${officialName} — Xalqlar, aholi va dinlar (%)`,
      subtitle: `${subRegion} · Tillar: ${languages}`,
      population: `${popNum} kishi`,
      peoples: `${demonyms} va hududiy etnik guruhlar (${languages})`,
      religionsPct: relPct,
      analysis: ethnicNote || `${officialName} aholisi ${popNum} kishini tashkil etadi. Dinlar taqsimoti: ${relPct}.`
    };
  }

  async function buildBbcWorldBrief() {
    const items = [];
    const links = [
      { label: "BBC World", url: "https://www.bbc.com/news/world" },
      { label: "BBC Business", url: "https://www.bbc.com/news/business" },
      { label: "BBC Science & Tech", url: "https://www.bbc.com/news/science_and_environment" }
    ];

    try {
      const rssUrl = "https://feeds.bbci.co.uk/news/world/rss.xml";
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const xmlText = await res.text();
        const doc = new DOMParser().parseFromString(xmlText, "text/xml");
        const entryNodes = Array.from(doc.querySelectorAll("item")).slice(0, 6);
        for (const node of entryNodes) {
          const t = (node.querySelector("title")?.textContent || "").trim();
          const desc = (node.querySelector("description")?.textContent || "").replace(/<[^>]+>/g, "").trim();
          const link = (node.querySelector("link")?.textContent || "").trim();
          if (t) {
            items.push({
              topic: t,
              text: `${desc || "BBC World tasmasi bo‘yicha xalqaro yangilik."} — Xalqaro munosabatlar, xavfsizlik va global iqtisodiy ta’sir nuqtai nazaridan tahlil qilinadi.`,
              url: link || "https://www.bbc.com/news/world"
            });
          }
        }
      }
    } catch (_) {}

    if (!items.length) {
      items.push(
        {
          topic: "Geosiyosat, xavfsizlik va diplomatiya (2026-yil dekabr)",
          text: "Yevropa, Yaqin Sharq va Osiyo-Tinch okeani mintaqalaridagi diplomatik muzokaralar, xavfsizlik qarorlari va ittifoqlar o‘rtasidagi muvozanat global savdo yo‘llari hamda energiya bozorlariga to‘g‘ridan-to‘g‘ri ta’sir ko‘rsatmoqda.",
          url: "https://www.bbc.com/news/world"
        },
        {
          topic: "Sun’iy intellekt, yarimo‘tkazgichlar va texnologik raqobat",
          text: "AI hisoblash quvvatlari, chip eksporti nazorati, kiberxavfsizlik va raqamli tartibga solish masalalari yirik iqtisodiyotlar hamda bozorlar kayfiyatini belgilovchi asosiy omillardan biriga aylandi.",
          url: "https://www.bbc.com/news/science_and_environment"
        },
        {
          topic: "Jahon iqtisodiyoti, mehnat bozori va moliya",
          text: "Markaziy banklar foiz siyosati, mehnat bozoridagi o‘zgarishlar, xomashyo narxlari va ta’minot zanjirlarining qayta taqsimlanishi davlatlarning byudjet hamda investitsiya strategiyalariga ta’sir etmoqda.",
          url: "https://www.bbc.com/news/business"
        }
      );
    }

    return {
      title: "BBC Yangiliklar — Dunyo bo‘ylab tahliliy sharh",
      subtitle: "Xalqaro kun tartibi, geosiyosat, iqtisodiyot va texnologiyalar",
      items,
      links
    };
  }

  // Ekranni to'ldiradigan katta GID bo'limi + o'ng yuqorida X
  function ensureFullGuideModal() {
    let modal = document.getElementById("aragidFullGuideModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "aragidFullGuideModal";
    modal.style.cssText = [
      "display:none",
      "position:fixed",
      "inset:0",
      "width:100vw",
      "height:100vh",
      "z-index:3000",
      "background:#060c18",
      "color:#f8fafc",
      "overflow-y:auto",
      "padding:20px 26px",
      "box-sizing:border-box"
    ].join(";") + ";";

    modal.innerHTML = `
      <div style="width:100%;max-width:100%;min-height:calc(100vh - 40px);background:#0b1324;border:1px solid rgba(56,189,248,0.35);border-radius:14px;padding:20px 24px;box-sizing:border-box;display:flex;flex-direction:column;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid rgba(148,163,184,0.2);">
          <div>
            <div style="font-size:12px;font-weight:700;letter-spacing:0.6px;color:#38bdf8;text-transform:uppercase;">ARA GID — JOY TAHLILI VA YO‘LKO‘RSATKICHI</div>
            <h2 id="gidFullTitle" style="margin:4px 0 0 0;font-size:24px;color:#f8fafc;"></h2>
            <div id="gidFullMeta" style="font-size:13px;color:#94a3b8;margin-top:4px;"></div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <button id="gidFlyToBtn" type="button" style="background:#0d9488;color:#fff;border:none;border-radius:10px;padding:10px 15px;font-size:13px;font-weight:700;cursor:pointer;">Xaritada yaqinlashish</button>
            <button id="gidFullClose" type="button" title="Yopish" style="background:#dc2626;color:#fff;border:none;border-radius:10px;padding:9px 16px;font-size:18px;font-weight:800;cursor:pointer;line-height:1;">✕</button>
          </div>
        </div>

        <div style="flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:24px;align-items:start;">
          <div>
            <div style="font-size:13.5px;font-weight:700;color:#fbbf24;margin-bottom:10px;">Joy mavzusiga oid 3 ta rasm</div>
            <div id="gidImagesGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;"></div>

            <div style="background:rgba(15,23,42,0.92);border:1px solid rgba(148,163,184,0.18);border-radius:14px;padding:18px;max-height:52vh;overflow-y:auto;">
              <div style="font-size:15px;font-weight:800;color:#38bdf8;margin-bottom:10px;">Internetdagi ma’lumotlar va tahlil</div>
              <div id="gidDeepText" style="font-size:14px;line-height:1.72;color:#e2e8f0;"></div>
              <div id="gidWikiLinkWrap" style="margin-top:12px;"></div>
            </div>
          </div>

          <div style="background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.28);border-radius:14px;padding:18px;display:flex;flex-direction:column;min-height:54vh;">
            <div style="font-size:16px;font-weight:800;color:#2dd4bf;margin-bottom:4px;">GIDga savol bering</div>
            <div style="font-size:12.5px;color:#94a3b8;margin-bottom:12px;">Tanlangan joy, chegaradosh davlatlar, tarix yoki geografiya bo‘yicha yozib so‘rang.</div>

            <div id="gidChatMessages" style="flex:1;min-height:320px;max-height:42vh;overflow-y:auto;background:rgba(2,6,23,0.65);border:1px solid rgba(148,163,184,0.15);border-radius:12px;padding:14px;margin-bottom:12px;display:flex;flex-direction:column;gap:10px;"></div>

            <form id="gidChatForm" style="display:flex;gap:8px;">
              <input id="gidChatInput" type="text" placeholder="GIDga savolingizni yozing..." style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.35);border-radius:10px;padding:11px 14px;font-size:14px;outline:none;" />
              <button type="submit" style="background:#0284c7;color:#fff;border:none;border-radius:10px;padding:11px 18px;font-size:13.5px;font-weight:700;cursor:pointer;">Yuborish</button>
            </form>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById("gidFullClose").onclick = () => {
      modal.style.display = "none";
    };

    const form = document.getElementById("gidChatForm");
    const input = document.getElementById("gidChatInput");
    const chatBox = document.getElementById("gidChatMessages");

    function appendMsg(sender, text, isUser) {
      const bubble = document.createElement("div");
      bubble.style.cssText = isUser
        ? "align-self:flex-end;max-width:85%;background:#0284c7;color:#fff;padding:9px 13px;border-radius:12px 12px 2px 12px;font-size:13.5px;line-height:1.55;"
        : "align-self:flex-start;max-width:92%;background:#1e293b;color:#f1f5f9;border:1px solid rgba(148,163,184,0.2);padding:11px 13px;border-radius:12px 12px 12px 2px;font-size:13.5px;line-height:1.65;";
      bubble.innerHTML = `<div style="font-size:11px;opacity:0.78;margin-bottom:3px;font-weight:700;">${sender}</div><div>${text}</div>`;
      chatBox.appendChild(bubble);
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    form.onsubmit = async (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      appendMsg("Siz", q, true);
      input.value = "";
      appendMsg("GID", "Manbalardan javob izlanmoqda...", false);
      const loadingBubble = chatBox.lastElementChild;
      const ans = await askSmartGuide(q);
      if (loadingBubble) {
        loadingBubble.innerHTML = `<div style="font-size:11px;opacity:0.78;margin-bottom:3px;font-weight:700;">GID</div><div>${ans}</div>`;
      }
      chatBox.scrollTop = chatBox.scrollHeight;
    };

    modal._resetChat = () => {
      chatBox.innerHTML = "";
      appendMsg("GID", `«${selectedPoint.title}» (${selectedPoint.region}) bo‘yicha savolingizni yozing.`, false);
    };

    return modal;
  }

  function renderGuideContent() {
    const [lng, lat] = selectedPoint.coords;
    document.getElementById("gidFullTitle").textContent = selectedPoint.title;
    document.getElementById("gidFullMeta").textContent = `${selectedPoint.region} · ${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;

    const imgGrid = document.getElementById("gidImagesGrid");
    imgGrid.innerHTML = "";
    const imgs = Array.isArray(selectedPoint.images) ? selectedPoint.images.slice(0, 3) : [];

    if (!imgs.length) {
      for (let i = 0; i < 3; i++) {
        const ph = document.createElement("div");
        ph.style.cssText = "height:180px;background:#0f172a;border:1px dashed rgba(148,163,184,0.3);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#94a3b8;padding:8px;text-align:center;";
        ph.textContent = `${selectedPoint.title} — ${i + 1}-rasm qidirilmoqda...`;
        imgGrid.appendChild(ph);
      }
    } else {
      imgs.forEach((src, idx) => {
        const card = document.createElement("div");
        card.style.cssText = "background:#0f172a;border:1px solid rgba(148,163,184,0.2);border-radius:12px;overflow:hidden;height:180px;";
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${selectedPoint.title} — ${idx + 1}-rasm`;
        img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
        img.onerror = () => {
          card.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;padding:8px;text-align:center;font-size:11.5px;color:#94a3b8;">${selectedPoint.title} (${idx + 1}-rasm yuklanmadi)</div>`;
        };
        card.appendChild(img);
        imgGrid.appendChild(card);
      });
    }

    const deepBox = document.getElementById("gidDeepText");
    deepBox.innerHTML = "";
    const secs = selectedPoint.wikiSections && selectedPoint.wikiSections.length
      ? selectedPoint.wikiSections
      : ["Internetdagi manbalar yuklanmoqda..."];
    secs.forEach((pText) => {
      const p = document.createElement("p");
      p.style.cssText = "margin:0 0 11px 0;";
      p.textContent = pText;
      deepBox.appendChild(p);
    });

    const linkWrap = document.getElementById("gidWikiLinkWrap");
    linkWrap.innerHTML = "";
    if (selectedPoint.wikiUrl) {
      const a = document.createElement("a");
      a.href = selectedPoint.wikiUrl;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "To‘liq manbani ochish (Wikipedia)";
      a.style.cssText = "color:#38bdf8;font-size:13px;font-weight:700;text-decoration:underline;";
      linkWrap.appendChild(a);
    }
  }

  async function openFullGuideSection() {
    const modal = ensureFullGuideModal();
    const [lng, lat] = selectedPoint.coords;
    renderGuideContent();

    document.getElementById("gidFlyToBtn").onclick = () => {
      modal.style.display = "none";
      if (window.__aragidMap) {
        window.__aragidMap.flyTo({ center: [lng, lat], zoom: Math.max(window.__aragidMap.getZoom(), 11), speed: 1.4 });
      }
    };

    modal._resetChat();
    modal.style.display = "block";
    await loadPointInternetData(selectedPoint);
    if (modal.style.display === "block") {
      renderGuideContent();
    }
  }

  function ensureLeftBottomUpPanel() {
    let box = document.getElementById("aragidLeftUpPanel");
    if (box) return box;

    box = document.createElement("section");
    box.id = "aragidLeftUpPanel";
    box.style.cssText = [
      "display:none",
      "position:fixed",
      "left:14px",
      "bottom:66px",
      "width:385px",
      "max-width:calc(100vw - 28px)",
      "max-height:60vh",
      "overflow-y:auto",
      "z-index:2200",
      "background:rgba(10, 17, 32, 0.96)",
      "backdrop-filter:blur(10px)",
      "color:#f8fafc",
      "border:1px solid rgba(56, 189, 248, 0.35)",
      "border-radius:14px",
      "padding:14px",
      "box-shadow:0 16px 40px rgba(0, 0, 0, 0.8)"
    ].join(";") + ";";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid rgba(148,163,184,0.2);">
        <div>
          <h4 id="aragidLeftTitle" style="margin:0;font-size:15px;color:#38bdf8;"></h4>
          <div id="aragidLeftSub" style="font-size:11.5px;color:#94a3b8;margin-top:2px;"></div>
        </div>
        <button id="aragidLeftClose" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid rgba(148,163,184,0.25);border-radius:7px;padding:3px 9px;font-size:12.5px;cursor:pointer;">✕</button>
      </div>
      <div id="aragidLeftBody" style="font-size:13px;line-height:1.6;color:#e2e8f0;"></div>
      <div id="aragidLeftFoot" style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;"></div>
    `;

    document.body.appendChild(box);
    document.getElementById("aragidLeftClose").onclick = () => {
      box.style.display = "none";
    };
    return box;
  }

  async function openLeftPanel(sectionName) {
    const box = ensureLeftBottomUpPanel();
    const titleEl = document.getElementById("aragidLeftTitle");
    const subEl = document.getElementById("aragidLeftSub");
    const bodyEl = document.getElementById("aragidLeftBody");
    const footEl = document.getElementById("aragidLeftFoot");

    bodyEl.innerHTML = "<div style='color:#94a3b8;'>Ma’lumotlar yuklanmoqda...</div>";
    footEl.innerHTML = "";
    box.style.display = "block";

    if (sectionName === "Xalqlar") {
      titleEl.textContent = "Xalqlar — Aholi soni va dinlar ulushi (%)";
      subEl.textContent = "Davlat yoki xalq bo‘yicha qidiring";

      const searchRow = document.createElement("div");
      searchRow.style.cssText = "display:flex;gap:6px;margin-bottom:10px;";
      const inp = document.createElement("input");
      inp.type = "text";
      inp.placeholder = "Masalan: Uzbekistan, France, Japan...";
      inp.value = selectedPoint.countryName || selectedPoint.title || "";
      inp.style.cssText = "flex:1;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);border-radius:8px;padding:7px 10px;font-size:12.5px;";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Ko‘rish";
      btn.style.cssText = "background:#10b981;color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;";
      searchRow.appendChild(inp);
      searchRow.appendChild(btn);

      const resBox = document.createElement("div");

      async function runDemoLookup(term) {
        resBox.innerHTML = "<div style='color:#94a3b8;'>Demografik ma’lumotlar olinmoqda...</div>";
        const info = await buildCountryDemographics(term);
        titleEl.textContent = info.title;
        subEl.textContent = info.subtitle;
        resBox.innerHTML = `
          <div style="background:rgba(30,41,59,0.78);border:1px solid rgba(148,163,184,0.18);border-radius:10px;padding:11px;">
            <div style="font-size:12.5px;color:#38bdf8;margin-bottom:5px;"><strong>Aholi soni:</strong> ${info.population}</div>
            <div style="font-size:12.5px;color:#34d399;margin-bottom:5px;"><strong>Xalqlar / etnik tarkib:</strong> ${info.peoples}</div>
            <div style="font-size:12.5px;color:#fbbf24;margin-bottom:8px;"><strong>Dinlar ulushi (%):</strong> ${info.religionsPct}</div>
            <div style="font-size:12.5px;color:#e2e8f0;line-height:1.6;">${info.analysis}</div>
          </div>
        `;
      }

      btn.onclick = () => runDemoLookup(inp.value);
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          runDemoLookup(inp.value);
        }
      });

      bodyEl.innerHTML = "";
      bodyEl.appendChild(searchRow);
      bodyEl.appendChild(resBox);
      await runDemoLookup(inp.value);

    } else if (sectionName === "BBC Yangiliklar") {
      const bbc = await buildBbcWorldBrief();
      titleEl.textContent = bbc.title;
      subEl.textContent = bbc.subtitle;
      bodyEl.innerHTML = "";

      bbc.items.forEach((it) => {
        const div = document.createElement("div");
        div.style.cssText = "background:rgba(30,41,59,0.78);border:1px solid rgba(148,163,184,0.18);border-radius:10px;padding:10px;margin-bottom:8px;";
        div.innerHTML = `
          <div style="font-weight:700;color:#fca5a5;margin-bottom:4px;">${it.topic}</div>
          <div style="font-size:12.5px;color:#e2e8f0;line-height:1.55;margin-bottom:5px;">${it.text}</div>
          <a href="${it.url}" target="_blank" rel="noopener" style="color:#38bdf8;font-size:11.5px;font-weight:700;text-decoration:none;">BBC manbasida o‘qish →</a>
        `;
        bodyEl.appendChild(div);
      });

      bbc.links.forEach((l) => {
        const a = document.createElement("a");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = l.label;
        a.style.cssText = "background:#1e293b;color:#38bdf8;border:1px solid rgba(56,189,248,0.35);text-decoration:none;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:700;";
        footEl.appendChild(a);
      });

    } else if (sectionName === "Etnologiya") {
      titleEl.textContent = "Etnologiya — Tahliliy bo‘lim";
      subEl.textContent = "Moddiy madaniyat, an’analar va etnik jarayonlar";
      bodyEl.innerHTML = "";
      [
        "Moddiy va xo‘jalik madaniyati: Turar joy me’morchiligi, milliy liboslar, hunarmandchilik va xo‘jalik yuritish usullari tabiiy muhit hamda tarixiy tajriba asosida shakllangan.",
        "Ma’naviy madaniyat va urf-odatlar: Og‘zaki ijod, marosimlar, oilaviy qadriyatlar va an’anaviy bilimlar avloddan-avlodga o‘tib, jamiyatning madaniy xotirasini mustahkamlaydi.",
        "Etnik o‘zgarishlar: Migratsiya, shahar madaniyati va madaniyatlararo aloqalar an’anaviy madaniyatni yangi jihatlar bilan boyitadi."
      ].forEach((txt) => {
        const p = document.createElement("p");
        p.style.cssText = "margin:0 0 9px 0;";
        p.textContent = txt;
        bodyEl.appendChild(p);
      });
    }
  }

  function neutralizeLegacyPopups() {
    document.querySelectorAll("div, section, aside, button, a").forEach((el) => {
      if (!el || el.id === "aragidLeftUpPanel" || el.id === "aragidFullGuideModal" || el.id === "liveCamPanel" || el.id === "aragidBottomBar" || el.id === "globeMap") return;
      if (el.closest("#aragidLeftUpPanel") || el.closest("#aragidFullGuideModal")) return;
      const txt = (el.textContent || "").trim();
      if (txt.includes("XALQLAR VA STATISTIKA") && txt.includes("Mavjud")) {
        el.style.setProperty("display", "none", "important");
      }
      if (/o['’]?yinlar/i.test(txt) && txt.length < 30) {
        el.style.setProperty("display", "none", "important");
      }
    });

    const xalqlar = Array.from(document.querySelectorAll("button")).filter(
      (b) => (b.textContent || "").trim() === "Xalqlar"
    );
    if (xalqlar.length > 1) xalqlar.slice(1).forEach((d) => d.remove());
  }

  function renderStars() {
    let c = document.getElementById("aragidStarCanvas");
    if (!c) {
      c = document.createElement("canvas");
      c.id = "aragidStarCanvas";
      c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;";
      document.body.prepend(c);
    }

    const stars = Array.from({ length: 240 }, (_, i) => ({
      x: ((i * 97 + 31) % 1000) / 1000,
      y: ((i * 173 + 53) % 1000) / 1000,
      r: (i % 4 === 0) ? 1.8 : 1.05,
      phase: i * 0.55,
      speed: 0.018 + (i % 7) * 0.004
    }));

    function draw() {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
      const ctx = c.getContext("2d");
      if (ctx) {
        const bg = ctx.createRadialGradient(
          c.width * 0.5, c.height * 0.5, 40,
          c.width * 0.5, c.height * 0.5, Math.max(c.width, c.height) * 0.78
        );
        bg.addColorStop(0, "#0b172a");
        bg.addColorStop(0.55, "#050a14");
        bg.addColorStop(1, "#010308");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, c.width, c.height);

        for (const s of stars) {
          s.phase += s.speed;
          const a = 0.25 + 0.75 * Math.abs(Math.sin(s.phase));
          ctx.beginPath();
          ctx.arc(s.x * c.width, s.y * c.height, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224,242,254,${a.toFixed(2)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }

    if (!c.dataset.running) {
      c.dataset.running = "1";
      draw();
    }
  }

  function hideBacksideMarkers() {
    const map = window.__aragidMap;
    if (!map || typeof map.getCenter !== "function") return;
    const center = map.getCenter();
    const toRad = (d) => (d * Math.PI) / 180;
    const cosLat0 = Math.cos(toRad(center.lat));
    const sinLat0 = Math.sin(toRad(center.lat));

    document.querySelectorAll(".maplibregl-marker").forEach((mEl) => {
      const lng = parseFloat(mEl.dataset.lng);
      const lat = parseFloat(mEl.dataset.lat);
      if (Number.isNaN(lng) || Number.isNaN(lat)) return;
      const cosAngle =
        sinLat0 * Math.sin(toRad(lat)) +
        cosLat0 * Math.cos(toRad(lat)) * Math.cos(toRad(lng - center.lng));
      const visible = cosAngle > 0.06;
      mEl.style.opacity = visible ? "1" : "0";
      mEl.style.pointerEvents = visible ? "auto" : "none";
    });
  }

  function initGlobe() {
    let gm = document.getElementById("globeMap");
    if (!gm) {
      gm = document.createElement("div");
      gm.id = "globeMap";
      document.body.appendChild(gm);
    }

    gm.style.cssText = [
      "position:fixed",
      "inset:0",
      "width:100vw",
      "height:100vh",
      "margin:0",
      "padding:0",
      "border:none",
      "border-radius:0",
      "overflow:hidden",
      "z-index:1",
      "background:transparent",
      "display:block",
      "visibility:visible",
      "opacity:1"
    ].join(";") + ";";

    if (!window.maplibregl || gm.dataset.ready) return;
    gm.dataset.ready = "1";
    gm.innerHTML = "";

    const map = new window.maplibregl.Map({
      container: gm,
      center: [64.5, 24.0],
      zoom: 1.5,
      minZoom: 1.0,
      maxZoom: 18.0,
      maxTileCacheSize: 120,
      doubleClickZoom: false,
      scrollZoom: { speed: 2.2, smooth: true },
      style: {
        version: 8,
        projection: { type: "globe" },
        sources: {
          earth: {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            ],
            tileSize: 256,
            maxzoom: 18
          }
        },
        layers: [{ id: "earth", type: "raster", source: "earth" }]
      }
    });

    window.__aragidMap = map;
    map.on("load", () => {
      map.resize();
      map.setCenter([64.5, 24.0]);
    });
    map.on("move", hideBacksideMarkers);
    map.on("zoom", hideBacksideMarkers);
    window.addEventListener("resize", () => map.resize());

    let holding = false;
    map.on("mousedown", () => { holding = true; });
    map.on("mouseup", () => { holding = false; });
    map.on("touchstart", () => { holding = true; });
    map.on("touchend", () => { holding = false; });

    setInterval(() => {
      if (!holding && map.getZoom() < 2.2) {
        const c = map.getCenter();
        map.setCenter([(c.lng + 0.14) % 360, c.lat]);
      }
      hideBacksideMarkers();
    }, 90);

    let redDot = null;
    map.on("click", (e) => {
      const { lng, lat } = e.lngLat;
      selectedPoint = {
        title: `Tanlangan nuqta (${lat.toFixed(3)}°, ${lng.toFixed(3)}°)`,
        countryName: "",
        countryCode: "",
        adminAreas: [],
        coords: [lng, lat],
        region: `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`,
        images: [],
        wikiSections: [],
        fullSummary: "",
        wikiUrl: "",
        isCoordClick: true
      };

      if (!redDot) {
        const el = document.createElement("div");
        el.style.cssText = [
          "width:18px",
          "height:18px",
          "border-radius:50%",
          "background:#ff1e42",
          "border:3px solid #ffffff",
          "box-shadow:0 0 14px #ff1e42, 0 0 28px rgba(255,30,66,0.95)",
          "pointer-events:none"
        ].join(";") + ";";
        redDot = new window.maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map);
      } else {
        redDot.setLngLat([lng, lat]);
      }
      const mEl = redDot.getElement();
      mEl.dataset.lng = String(lng);
      mEl.dataset.lat = String(lat);
      hideBacksideMarkers();
    });

    const museums = [
      ["Luvr muzeyi", [2.3376, 48.8606], "France", "FRA", "https://images.unsplash.com/photo-1565099824688-e93eb20fe622?w=120&q=70"],
      ["Britaniya muzeyi", [-0.1269, 51.5194], "United Kingdom", "GBR", "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=120&q=70"],
      ["Metropoliten muzeyi", [-73.9632, 40.7794], "United States", "USA", "https://images.unsplash.com/photo-1572947650440-e8a97ef053b2?w=120&q=70"],
      ["Ermitaj muzeyi", [30.3146, 59.9398], "Russia", "RUS", "https://images.unsplash.com/photo-1556610961-2eefd1b2b0d8?w=120&q=70"],
      ["Samarqand tarix muzeyi", [66.9597, 39.6743], "Uzbekistan", "UZB", "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=120&q=70"],
      ["O‘zbekiston san’at muzeyi", [69.2816, 41.3186], "Uzbekistan", "UZB", "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=120&q=70"]
    ];

    museums.forEach(([name, coords, countryName, countryCode, thumbSrc]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.title = name;
      btn.style.cssText = "width:34px;height:34px;border-radius:50%;padding:0;border:2px solid #fff;overflow:hidden;cursor:pointer;background:#0f172a;box-shadow:0 3px 10px rgba(0,0,0,0.7);";
      const img = document.createElement("img");
      img.src = thumbSrc;
      img.alt = name;
      img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
      btn.appendChild(img);

      btn.onclick = (e) => {
        e.stopPropagation();
        selectedPoint = {
          title: name,
          countryName,
          countryCode,
          adminAreas: [name, countryName],
          coords,
          region: `${countryName} · ${coords[1].toFixed(4)}° N, ${coords[0].toFixed(4)}° E`,
          images: [],
          wikiSections: [],
          fullSummary: "",
          wikiUrl: "",
          isCoordClick: false
        };
      };

      const marker = new window.maplibregl.Marker({ element: btn }).setLngLat(coords).addTo(map);
      marker.getElement().dataset.lng = String(coords[0]);
      marker.getElement().dataset.lat = String(coords[1]);
    });

    hideBacksideMarkers();
  }

  function initControls() {
    let gidEl = Array.from(document.querySelectorAll("button, a, div")).find(
      (el) => (el.textContent || "").trim() === "GID"
    );
    if (!gidEl) {
      gidEl = document.createElement("button");
      gidEl.id = "aragidGidBtn";
      gidEl.type = "button";
      gidEl.textContent = "GID";
      gidEl.style.cssText = "position:fixed;top:98px;right:16px;z-index:45;background:#dc2626;color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:8px;padding:7px 18px;font-size:13px;font-weight:800;letter-spacing:0.5px;cursor:pointer;box-shadow:0 4px 14px rgba(220,38,38,0.45);";
      document.body.appendChild(gidEl);
    }
    gidEl.style.setProperty("display", "inline-flex", "important");
    gidEl.style.setProperty("visibility", "visible", "important");
    gidEl.style.setProperty("opacity", "1", "important");
    gidEl.style.setProperty("z-index", "45", "important");
    gidEl.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openFullGuideSection();
    };

    if (!document.getElementById("liveCamTopBtn")) {
      const btn = document.createElement("button");
      btn.id = "liveCamTopBtn";
      btn.type = "button";
      btn.textContent = "Live Kamera";
      btn.style.cssText = "position:fixed;top:56px;left:16px;z-index:45;background:#0d9488;color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:8px;padding:6px 14px;font-size:12.5px;font-weight:700;cursor:pointer;";

      const panel = document.createElement("div");
      panel.id = "liveCamPanel";
      panel.style.cssText = "display:none;position:fixed;top:96px;left:16px;z-index:50;width:360px;max-width:calc(100vw - 32px);max-height:66vh;overflow-y:auto;background:rgba(15,23,42,0.96);color:#f8fafc;border:1px solid rgba(20,184,166,0.5);border-radius:12px;padding:12px;box-shadow:0 16px 38px rgba(0,0,0,0.75);";

      const cams = [
        ["O‘zbekiston — Toshkent viloyati", "Ugom-Chotqol & Hayvonot bog‘i", "https://explore.org/livecams"],
        ["AQSH — Kaliforniya", "San Diego Zoo Safari Park", "https://sdzsafaripark.org/cams"],
        ["Xitoy — Sichuan", "Wolong Panda qo‘riqxonasi", "https://explore.org/livecams/pandas/china-panda-cam-1"],
        ["Keniya — Laykipiya", "Afrika Savannasi suvloqi", "https://explore.org/livecams/african-wildlife/african-watering-hole-animal-cam"],
        ["Janubiy Afrika — KvaZulu-Natal", "Tembe fillar qo‘riqxonasi", "https://explore.org/livecams/african-wildlife/tembe-elephant-park"],
        ["Avstraliya — Viktoriya", "Melbourne Zoo tabiat kameralari", "https://www.zoo.org.au/animals-at-home/"],
        ["Buyuk Britaniya — Shotlandiya", "Edinburgh Zoo jonli kameralari", "https://www.edinburghzoo.org.uk/webcams"]
      ];

      panel.innerHTML =
        `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #1e293b;">` +
        `<strong style="color:#2dd4bf;font-size:13.5px;">Qo‘riqxona & Hayvonot bog‘lari Live</strong>` +
        `<button id="closeLivePanel" type="button" style="background:#1e293b;color:#fff;border:none;border-radius:6px;padding:2px 8px;cursor:pointer;">✕</button>` +
        `</div>` +
        cams.map(([reg, place, url]) =>
          `<div style="padding:8px;margin-bottom:6px;background:#1e293b;border-radius:9px;display:flex;justify-content:space-between;align-items:center;gap:8px;">` +
          `<div><div style="font-size:12.5px;font-weight:700;">${reg}</div><div style="font-size:11.5px;color:#cbd5e1;">${place}</div></div>` +
          `<a href="${url}" target="_blank" rel="noopener" style="background:#0d9488;color:#fff;text-decoration:none;font-size:11px;font-weight:700;padding:5px 9px;border-radius:7px;white-space:nowrap;">Ochish</a>` +
          `</div>`
        ).join("");

      btn.onclick = () => {
        panel.style.display = panel.style.display === "none" ? "block" : "none";
      };
      document.body.appendChild(btn);
      document.body.appendChild(panel);
      document.getElementById("closeLivePanel").onclick = () => { panel.style.display = "none"; };
    }

    if (!document.getElementById("aragidBottomBar")) {
      const bar = document.createElement("div");
      bar.id = "aragidBottomBar";
      bar.style.cssText = "position:fixed;bottom:14px;left:14px;z-index:2300;display:flex;gap:8px;padding:8px 10px;background:rgba(15,23,42,0.94);border:1px solid rgba(148,163,184,0.28);border-radius:12px;";
      [["Etnologiya", "#e11d48"], ["BBC Yangiliklar", "#dc2626"], ["Xalqlar", "#10b981"]].forEach(([name, col]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = name;
        b.style.cssText = `background:${col};color:#fff;border:none;border-radius:8px;padding:7px 13px;font-size:12.5px;font-weight:700;cursor:pointer;`;
        b.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          openLeftPanel(name);
        };
        bar.appendChild(b);
      });
      document.body.appendChild(bar);
    }
  }

  function startAll() {
    neutralizeLegacyPopups();
    renderStars();
    ensureLeftBottomUpPanel();
    ensureFullGuideModal();
    initControls();
    initGlobe();
  }

  document.addEventListener("DOMContentLoaded", startAll);
  window.addEventListener("load", () => setTimeout(startAll, 250));
  setInterval(neutralizeLegacyPopups, 800);
})();

