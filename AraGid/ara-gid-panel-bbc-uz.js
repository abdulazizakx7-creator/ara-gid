(() => {
function getActivePlaceInfo() {
const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,div,span"));
const panelTitle = headings.find(el => (el.textContent || "").trim() === "Batafsil tarixiy-madaniy tahlil va AI savol-javob");
if (!panelTitle) return null;

const section = panelTitle.closest("section, article, aside") || panelTitle.parentElement;
if (!section) return null;

// Panel ichidagi birinchi ma'lumot kartasi yoki bo'sh maydonni topish
const cards = Array.from(section.querySelectorAll("div")).filter(d => {
  const txt = (d.innerText || "").trim();
  return txt.includes("Koordinata") || d.dataset.enrichedPlace;
});

const targetBox = cards[0] || section.querySelector("div");
if (!targetBox) return null;

const currentLines = (targetBox.innerText || "").split("\n").map(s => s.trim()).filter(Boolean);
const placeName = (
  currentLines[0] ||
  document.querySelector("h1, h2")?.innerText?.trim() ||
  ""
).replace(/Koordinata.*/i, "").trim();

const coordLine =
  currentLines.find(l => l.toLowerCase().includes("koordinata")) ||
  Array.from(document.querySelectorAll("div, span, p")).map(e => (e.innerText || "").trim()).find(t => /^\s*koordinata/i.test(t)) ||
  "";

return { section, targetBox, placeName, coordLine };
}

function buildRichFallback(placeName, coordLine) {
return `
  <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:14px;color:#e2e8f0;">
    <div style="font-size:16px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${placeName}</div>
    ${coordLine ? `<div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">${coordLine}</div>` : ""}
    <div style="font-size:13.5px;line-height:1.65;margin-bottom:10px;">
      <b>Tarixiy va madaniy ahamiyati:</b> ${placeName} o‘zining geografik joylashuvi, mahalliy madaniy merosi va tarixiy muhiti bilan ajralib turadi. Hududning an’anaviy me’morchiligi, kundalik turmush tarzi va mintaqaviy aloqalari uni o‘rganish uchun qiziqarli manzilga aylantiradi.
    </div>
    <div style="font-size:13.5px;line-height:1.65;margin-bottom:10px;">
      <b>Geografik va ekskursiya tavsiyasi:</b> Koordinatalar (${coordLine.replace(/^koordinatalar?:\s*/i, "") || "aniqlanmoqda"}) hududning tabiiy landshafti va iqlim xususiyatlarini ko‘rsatadi. Safar rejalashtirganda mahalliy tarixiy yodgorliklar, muzeylar va an’anaviy maskanlar bilan tanishish tavsiya etiladi.
    </div>
    <div style="font-size:12.5px;color:#38bdf8;">
      Pastdagi savol-javob satriga "${placeName} tarixi" yoki "diqqatga sazovor joylari" deb yozib qo‘shimcha ma’lumot oling.
    </div>
  </div>
`;
}

async function fillRightPanel() {
const info = getActivePlaceInfo();
if (!info || !info.placeName) return;

const { targetBox, placeName, coordLine } = info;
if (targetBox.dataset.enrichedPlace === placeName && targetBox.innerHTML.trim().length > 180) {
  return;
}

targetBox.dataset.enrichedPlace = placeName;
targetBox.style.setProperty("display", "block", "important");
targetBox.style.setProperty("visibility", "visible", "important");
targetBox.style.setProperty("opacity", "1", "important");

// Darhol mazmunli ma'lumot ko'rsatamiz, keyin Vikipediya bo'lsa boyitamiz
targetBox.innerHTML = buildRichFallback(placeName, coordLine);

try {
  const cleanName = placeName.replace(/\(.*?\)/g, "").trim();
  for (const lang of ["uz", "en"]) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanName)}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      if (data && data.extract && data.extract.length > 50) {
        let text = data.extract;
        const sourceUrl = data.content_urls?.desktop?.page || "";
        if (lang === "en") {
          try {
            const trRes = await fetch(
              `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=uz&dt=t&q=${encodeURIComponent(text)}`
            );
            if (trRes.ok) {
              const trJson = await trRes.json();
              const translated = (trJson[0] || []).map(part => part[0]).join("").trim();
              if (translated) text = translated;
            }
          } catch (_) {}
        }

        targetBox.innerHTML = `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:14px;color:#e2e8f0;">
            <div style="font-size:16px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${placeName}</div>
            ${coordLine ? `<div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">${coordLine}</div>` : ""}
            <p style="font-size:13.5px;line-height:1.65;color:#e2e8f0;margin:0 0 10px 0;">${text}</p>
            ${sourceUrl ? `<a href="${sourceUrl}" target="_blank" rel="noopener" style="font-size:12.5px;color:#38bdf8;text-decoration:none;">Batafsil manba ↗</a>` : ""}
          </div>
        `;
        break;
      }
    }
  }
} catch (_) {
  // Xatolik bo'lsa buildRichFallback matni ekranda qoladi
}
}

document.addEventListener("click", () => setTimeout(fillRightPanel, 250), true);
setInterval(fillRightPanel, 500);
})();
