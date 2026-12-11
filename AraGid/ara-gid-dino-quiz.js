(() => {
const QUESTIONS = [
{
  q: "Ekskursiya vaqtida muzey eksponatlariga qanday munosabatda bo'lish to'g'ri?",
  opts: [
    "Belgilangan chiziqdan qarab, muzey qoidalariga amal qilinadi",
    "Xodimlar qaramaganda eksponatlarni qo'l bilan ushlab ko'riladi",
    "Zal chiroqlarini o'chirib, ruxsatsiz fotochiroq bilan olinadi",
    "Guruhdan ajralib, yopiq xizmat eshiklaridan kirib ko'riladi"
  ],
  ans: 0
},
{
  q: "Tarixiy obida yoki ziyoratgohga borganda gidning vazifasi nima?",
  opts: [
    "Obida tarixi va ahamiyatini tushunarli hamda aniq tushuntiradi",
    "Faqat kirish chiptalarini tekshirib, tashrifchilarni sanaydi",
    "Mehmonlar o'rniga esdalik sovg'alarini tanlab, savdo qiladi",
    "Yo'l harakati qoidalarini nazorat qilib, transport boshqaradi"
  ],
  ans: 0
},
{
  q: "Muzey zallarida shovqin qilmaslik nimaga xizmat qiladi?",
  opts: [
    "Boshqa tashrif buyuruvchilar tushuntirishni eshitishiga yordam beradi",
    "Muzey binosidagi devorlarning rangini tez o'zgartirib beradi",
    "Eksponatlarning yoshini aniqlash jarayonini tezlashtiradi",
    "Chipta narxlarini kamaytirish uchun hisobni o'zgartiradi"
  ],
  ans: 0
}
];

function equalLengthOptions(list) {
const maxLen = Math.max(...list.map((s) => s.trim().length));
return list.map((item) => {
  const clean = item.trim();
  if (clean.length >= maxLen) return clean;
  return clean + " ".repeat(maxLen - clean.length);
});
}

function createSingleQuestion() {
const pick = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];
const balanced = equalLengthOptions(pick.opts);
const items = balanced.map((text, i) => ({
  text,
  correct: i === pick.ans
}));
for (let i = items.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [items[i], items[j]] = [items[j], items[i]];
}
return { q: pick.q, items };
}

const gameState = {
passedCount: 0,
nextObstacle: 1,
shownOnce: false,
answered: false,
paused: false
};

function ensureModal() {
if (document.getElementById("aragid-quiz-overlay")) return;

const css = document.createElement("style");
css.id = "aragid-quiz-css";
css.textContent = [
  "#aragid-quiz-overlay{position:fixed;inset:0;background:rgba(10,15,28,.72);display:none;align-items:center;justify-content:center;z-index:99999;padding:16px;font-family:system-ui,sans-serif}",
  "#aragid-quiz-overlay.open{display:flex}",
  "#aragid-quiz-box{width:100%;max-width:480px;background:#fff;color:#0f172a;border-radius:14px;padding:20px;box-shadow:0 18px 45px rgba(0,0,0,.35)}",
  "#aragid-quiz-q{font-size:16px;font-weight:700;margin:0 0 14px;line-height:1.45}",
  ".aragid-opt-btn{display:block;width:100%;text-align:left;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:11px 13px;margin-bottom:10px;font-size:14px;line-height:1.4;cursor:pointer;white-space:pre-wrap}",
  ".aragid-opt-btn.ok{background:#dcfce7;border-color:#16a34a;color:#14532d;font-weight:600}",
  ".aragid-opt-btn.bad{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}",
  "#aragid-quiz-msg{margin-top:8px;font-size:14px;font-weight:600;min-height:20px}"
].join("");
document.head.appendChild(css);

const wrap = document.createElement("div");
wrap.id = "aragid-quiz-overlay";
wrap.innerHTML = '<div id="aragid-quiz-box"><p id="aragid-quiz-q"></p><div id="aragid-quiz-opts"></div><div id="aragid-quiz-msg"></div></div>';
document.body.appendChild(wrap);
}

function openSingleQuiz(doneCb) {
if (gameState.shownOnce) {
  if (typeof doneCb === "function") doneCb();
  return;
}
gameState.shownOnce = true;
gameState.paused = true;
ensureModal();

const overlay = document.getElementById("aragid-quiz-overlay");
const qEl = document.getElementById("aragid-quiz-q");
const optsEl = document.getElementById("aragid-quiz-opts");
const msgEl = document.getElementById("aragid-quiz-msg");
const data = createSingleQuestion();

qEl.textContent = data.q;
optsEl.innerHTML = "";
msgEl.textContent = "";

data.items.forEach((opt, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "aragid-opt-btn";
  const prefix = ["A", "B", "C", "D"][idx] || "";
  btn.textContent = prefix + ") " + opt.text;

  btn.addEventListener("click", () => {
    if (gameState.answered) return;
    gameState.answered = true;
    const buttons = Array.from(optsEl.querySelectorAll("button"));
    buttons.forEach((b) => { b.disabled = true; });

    if (opt.correct) {
      btn.classList.add("ok");
      msgEl.style.color = "#15803d";
      msgEl.textContent = "To'g'ri javob!";
    } else {
      btn.classList.add("bad");
      const rightIdx = data.items.findIndex((x) => x.correct);
      if (rightIdx >= 0 && buttons[rightIdx]) buttons[rightIdx].classList.add("ok");
      msgEl.style.color = "#b91c1c";
      msgEl.textContent = "Javob qabul qilindi.";
    }

    setTimeout(() => {
      overlay.classList.remove("open");
      gameState.paused = false;
      if (typeof doneCb === "function") doneCb();
    }, 1000);
  });

  optsEl.appendChild(btn);
});

overlay.classList.add("open");
}

function unlockDinoForAllUsers() {
const candidates = document.querySelectorAll("#dino-game, .dino-game, .dino-section, [data-dino], [data-game='dino']");
candidates.forEach((el) => {
  el.style.display = "block";
  el.style.visibility = "visible";
  el.hidden = false;
  el.removeAttribute("data-min-age");
  el.removeAttribute("data-age-limit");
});
}

if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", unlockDinoForAllUsers);
} else {
unlockDinoForAllUsers();
}

window.AraGidDinoQuiz = {
reset() {
  gameState.passedCount = 0;
  gameState.nextObstacle = 1;
  gameState.paused = false;
},
isPaused() {
  return gameState.paused;
},
obstaclePassed() {
  gameState.passedCount += 1;
  gameState.nextObstacle = gameState.passedCount + 1;
},
obstacleHit(afterFn) {
  const hitNum = gameState.nextObstacle;
  if (gameState.passedCount > 10 && hitNum >= 11 && !gameState.shownOnce) {
    openSingleQuiz(afterFn);
    return true;
  }
  if (typeof afterFn === "function") afterFn();
  return false;
}
};
})();
