(() => {
  const WILDLIFE_CAMS = [
    {
      country: "O‘zbekiston",
      region: "Toshkent shahri / Toshkent viloyati",
      park: "Toshkent hayvonot bog‘i va Ugom-Chotqol milliy tabiat bog‘i",
      type: "Hayvonot bog‘i & Qo‘riqxona",
      lat: 41.3456,
      lng: 69.3358,
      streamType: "external",
      url: "https://explore.org/livecams",
      note: "Markaziy Osiyo faunasi va tog‘ ekotizimi kuzatuvi"
    },
    {
      country: "AQSH",
      region: "Kaliforniya shtati (San-Diego)",
      park: "San Diego Zoo Safari Park — Kondor va Oq ayiq kamerasi",
      type: "Hayvonot bog‘i",
      lat: 33.0974,
      lng: -116.9957,
      streamType: "youtube",
      embedUrl: "https://www.youtube.com/embed/live_stream?channel=UCC5FJ92W-1a2B3c4D5e6F7g",
      url: "https://sdzsafaripark.org/cams",
      note: "Kaliforniya kondorlari va noyob hayvonlar jonli efiri"
    },
    {
      country: "Xitoy",
      region: "Sichuan provinsiyasi (Volong)",
      park: "Wolong Grove — Katta panda qo‘riqxonasi",
      type: "Qo‘riqxona & Markaz",
      lat: 31.0354,
      lng: 103.1869,
      streamType: "external",
      url: "https://explore.org/livecams/pandas/china-panda-cam-1",
      note: "Sichuan bambuk o‘rmonidagi gigant pandalar 24/7"
    },
    {
      country: "Keniya",
      region: "Laykipiya okrugi (Laikipia)",
      park: "Mpala / African Watering Hole — Savanna qo‘riqxonasi",
      type: "Milliy qo‘riqxona",
      lat: 0.2923,
      lng: 36.8981,
      streamType: "external",
      url: "https://explore.org/livecams/african-wildlife/african-watering-hole-animal-cam",
      note: "Fil, jirafa, zebra va sherlarning tabiiy suvloqdagi harakati"
    },
    {
      country: "Janubiy Afrika",
      region: "KvaZulu-Natal provinsiyasi",
      park: "Tembe Elephant Park — Fillar qo‘riqxonasi",
      type: "Qo‘riqxona",
      lat: -27.0436,
      lng: 32.4214,
      streamType: "external",
      url: "https://explore.org/livecams/african-wildlife/tembe-elephant-park",
      note: "Dunyodagi eng yirik Afrika fillari populyatsiyasi"
    },
    {
      country: "Kongo DR",
      region: "Shimoliy Kivu provinsiyasi (North Kivu)",
      park: "GRACE Center — Sharqiy tekislik gorillalari qo‘riqxonasi",
      type: "Qo‘riqxona",
      lat: -0.9167,
      lng: 28.9833,
      streamType: "external",
      url: "https://explore.org/livecams/grace-gorillas/gorilla-forest-corridor",
      note: "Yovvoyi tabiatdagi gorillalar oilasi jonli kuzatuvi"
    },
    {
      country: "Avstraliya",
      region: "Viktoriya shtati (Melburn)",
      park: "Melbourne Zoo — Qor qoploni va avstraliya faunasi",
      type: "Hayvonot bog‘i",
      lat: -37.7841,
      lng: 144.9515,
      streamType: "external",
      url: "https://www.zoo.org.au/animals-at-home/",
      note: "Avstraliya va Osiyo tog‘ yirtqichlari jonli kamerasi"
    },
    {
      country: "Argentina",
      region: "Chubut provinsiyasi (Patagoniya)",
      park: "Isla Tova — Magellan pingvinlari qo‘riqxonasi",
      type: "Qo‘riqxona",
      lat: -45.1031,
      lng: -65.9964,
      streamType: "external",
      url: "https://explore.org/livecams/penguins/magellanic-penguin-nest-2",
      note: "Patagoniya sohilidagi pingvinlar koloniyasi"
    },
    {
      country: "Niderlandiya",
      region: "Groningen provinsiyasi (Lauwersoog)",
      park: "Seal Centre Lauwersoog — Tyulenlar reabilitatsiya markazi",
      type: "Qo‘riqxona & Markaz",
      lat: 53.4092,
      lng: 6.2014,
      streamType: "external",
      url: "https://www.zeehondencentrum.nl/",
      note: "Shimoliy dengiz tyulenlari jonli kuzatuvi"
    },
    {
      country: "Kanada",
      region: "Ontario provinsiyasi",
      park: "Algonquin Provincial Park — Yovvoyi tabiat kamerasi",
      type: "Milliy bog‘",
      lat: 45.5539,
      lng: -78.5968,
      streamType: "external",
      url: "https://explore.org/livecams",
      note: "Shimoliy o‘rmon hayvonlari va qushlari"
    }
  ];

  function createWildlifeUI() {
    if (document.getElementById("aragidWildlifeBtn")) return;

    const btn = document.createElement("button");
    btn.id = "aragidWildlifeBtn";
    btn.textContent = "🐾 Qo‘riqxona & Zoo Live";
    Object.assign(btn.style, {
      position: "fixed",
      bottom: "56px",
      left: "16px",
      zIndex: "9999",
      background: "linear-gradient(135deg, #059669, #0d9488)",
      color: "#ffffff",
      border: "1px solid #34d399",
      borderRadius: "10px",
      padding: "9px 14px",
      fontSize: "13px",
      fontWeight: "700",
      cursor: "pointer",
      boxShadow: "0 6px 18px rgba(0,0,0,0.45)"
    });

    const modal = document.createElement("div");
    modal.id = "aragidWildlifeModal";
    Object.assign(modal.style, {
      display: "none",
      position: "fixed",
      inset: "60px 24px 60px 24px",
      zIndex: "10000",
      background: "rgba(9, 14, 28, 0.96)",
      border: "1px solid #1e293b",
      borderRadius: "16px",
      padding: "18px",
      color: "#f8fafc",
      overflow: "auto",
      boxShadow: "0 20px 50px rgba(0,0,0,0.75)"
    });

    modal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
        <div>
          <div style="font-size:18px;font-weight:800;color:#34d399;">🌍 Dunyo Qo‘riqxonalari va Hayvonot Bog‘lari — Live Rejim</div>
          <div style="font-size:12.5px;color:#94a3b8;">Har bir davlatning bitta viloyati/hududi kesimidagi rasmiy onlayn kuzatuv kameralari</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <input id="aragidCamSearch" type="text" placeholder="Davlat yoki viloyat qidiring..." style="background:#0f172a;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:7px 12px;font-size:13px;" />
          <button id="aragidCamClose" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:7px 12px;cursor:pointer;font-weight:700;">✕</button>
        </div>
      </div>
      <div id="aragidCamGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;"></div>
    `;

    document.body.appendChild(btn);
    document.body.appendChild(modal);

    const grid = modal.querySelector("#aragidCamGrid");
    const searchInput = modal.querySelector("#aragidCamSearch");

    function renderList(filterText = "") {
      const q = filterText.trim().toLowerCase();
      const filtered = WILDLIFE_CAMS.filter(c =>
        !q || `${c.country} ${c.region} ${c.park} ${c.type}`.toLowerCase().includes(q)
      );

      grid.innerHTML = filtered.map(c => `
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
              <span style="background:#064e3b;color:#6ee7b7;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;">${c.country}</span>
              <span style="font-size:11px;color:#38bdf8;font-weight:600;">${c.type}</span>
            </div>
            <div style="font-size:12px;color:#fbbf24;font-weight:600;margin-bottom:4px;">📍 ${c.region}</div>
            <div style="font-size:14.5px;font-weight:700;color:#f8fafc;margin-bottom:6px;">${c.park}</div>
            <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">${c.note}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid #1e293b;">
            <span style="font-size:11px;color:#64748b;">${c.lat.toFixed(2)}, ${c.lng.toFixed(2)}</span>
            <a href="${c.url}" target="_blank" rel="noopener noreferrer" style="background:#059669;color:#fff;text-decoration:none;font-size:12px;font-weight:700;padding:6px 12px;border-radius:8px;">
              Jonli kamerani ochish ↗
            </a>
          </div>
        </div>
      `).join("");
    }

    btn.addEventListener("click", () => {
      modal.style.display = modal.style.display === "none" ? "block" : "none";
      renderList(searchInput.value);
    });

    modal.querySelector("#aragidCamClose").addEventListener("click", () => {
      modal.style.display = "none";
    });

    searchInput.addEventListener("input", () => renderList(searchInput.value));
    renderList();
  }

  document.addEventListener("DOMContentLoaded", createWildlifeUI);
  window.addEventListener("load", createWildlifeUI);
  setTimeout(createWildlifeUI, 400);
})();
