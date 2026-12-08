const EMBEDDED_GEMINI_KEY = "AQ.Ab8RN6LAbFQyHFnMmrJ050AiBI5Nf4cHkifgbUKvXTj9fxmeBA";

export default async function handler(req, res) {
if (req.method !== "POST") {
return res.status(405).json({ error: "Method not allowed" });
}

try {
const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
const message = String(body.message || "").trim();
const place = String(body.place || "").trim();
const lat = body.lat;
const lng = body.lng;

if (!message) {
  return res.status(400).json({ error: "Savol bo'sh" });
}

const apiKey = process.env.GEMINI_API_KEY || EMBEDDED_GEMINI_KEY;

const systemPrompt = [
  "Sen Ara Gid tarixiy, geografik va muzeyshunoslik bo'yicha chuqur tahlil yordamchisisan.",
  "Javobni o'zbek tilida, aniq faktlar, sanalar, me'moriy va geografik xususiyatlar hamda mazmunli tahlil bilan yoz.",
  "Javobda 'Oldin va Keyin' yoki sun'iy intellekt chizgan rasm haqida ortiqcha ibora ishlatma; aniq, chuqur va tizimli tahlil ber."
].join(" ");

const userPrompt = [
  place ? `Tanlangan joy: ${place}` : "",
  (typeof lat === "number" && typeof lng === "number") ? `Koordinatalar: ${lat.toFixed(4)}, ${lng.toFixed(4)}` : "",
  `Savol: ${message}`
].filter(Boolean).join("\n");

const models = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];
let lastError = "";

for (const model of models) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const r = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 1600
      }
    })
  });

  const data = await r.json();
  if (r.ok) {
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    if (text) {
      return res.status(200).json({ reply: text, model });
    }
  }
  lastError = data?.error?.message || `HTTP ${r.status}`;
}

// Agar API kalit rad etilsa, Wikipedia'dan chuqurroq ma'lumot qaytaramiz
const cleanTopic = (place || message).split(",")[0].trim();
for (const lang of ["uz", "en", "ru"]) {
  const sRes = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanTopic)}&format=json&origin=*`);
  const sData = await sRes.json();
  const title = sData?.query?.search?.[0]?.title;
  if (!title) continue;

  const sumRes = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
  if (!sumRes.ok) continue;
  const sumData = await sumRes.json();
  if (sumData?.extract) {
    return res.status(200).json({
      reply: `${sumData.title || cleanTopic}\n\n${sumData.extract}\n\n(API kalit holati: ${lastError})`,
      source: `wikipedia-${lang}`
    });
  }
}

return res.status(502).json({ error: `Gemini API javob bermadi: ${lastError}` });
} catch (err) {
return res.status(500).json({ error: err.message || "Server xatosi" });
}
}

<script>
// Xalqlar bo'limi: bosilgan nuqta qidiruvdan ustun bo'lsin, qidiruv paneli ochilib ketmasin
window.araGidPeoplesPatch = window.araGidPeoplesPatch || function (selectedPlace) {
if (!selectedPlace) return;
window.__selectedPeoplesPlace = selectedPlace;
if (typeof window.renderPeoplesInfo === "function") {
window.renderPeoplesInfo(selectedPlace);
}
};
</script>