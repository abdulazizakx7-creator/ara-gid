(function () {
  const STORAGE_KEY = "aragid_user_profile_v1";
  const GOOGLE_CLIENT_ID = "SIZNING_GOOGLE_CLIENT_ID.apps.googleusercontent.com";
  const MONTHS = [
    "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
    "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"
  ];
  const ITEM_H = 42;

  function loadProfile() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); }
    catch { return null; }
  }

  function saveProfile(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.AraGidProfile = data;
  }

  function decodeJwt(token) {
    try {
      const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      const json = decodeURIComponent(
        atob(part)
          .split("")
          .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  const existing = loadProfile();
  if (existing && existing.gender && existing.age && existing.account) {
    window.AraGidProfile = existing;
    return;
  }

  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear - 7; y >= 1945; y--) years.push(y);

  const state = {
    account: null,
    gender: null,
    day: 15,
    month: 5,
    year: 2004
  };

  const gate = document.createElement("div");
  gate.id = "aragid-gate";
  gate.innerHTML = `
    <div class="ag-card">
      <div class="ag-step active" data-step="auth">
        <div style="text-align:center;margin-bottom:14px;"><img src="./gid.png" alt="Gid" style="width:116px;height:116px;border-radius:50%;border:2px solid #10b981;object-fit:cover;background:#fff;padding:3px;box-shadow:0 4px 12px rgba(0,0,0,0.35);"></div><h2 class="ag-title">AraGid’ga kirish</h2>
        <p class="ag-sub">Davom etish uchun akkaunt tanlang</p>
        <div id="ag-google-signin" style="display:flex;justify-content:center;margin-bottom:12px;"></div>
        <button type="button" class="ag-btn" id="ag-other-btn">Email / Profil orqali kirish</button>
      </div>

      <div class="ag-step" data-step="gender">
        <div style="text-align:center;margin-bottom:14px;"><img src="./gid.png" alt="Gid" style="width:116px;height:116px;border-radius:50%;border:2px solid #10b981;object-fit:cover;background:#fff;padding:3px;box-shadow:0 4px 12px rgba(0,0,0,0.35);"></div><h2 class="ag-title">Jinsingizni tanlang</h2>
        <p class="ag-sub">Chapda Ayol, o‘ngda Erkak</p>
        <div class="ag-gender-grid">
          <button type="button" class="ag-gender-card" data-gender="female">Ayol</button>
          <button type="button" class="ag-gender-card" data-gender="male">Erkak</button>
        </div>
      </div>

      <div class="ag-step" data-step="age">
        <div style="text-align:center;margin-bottom:14px;"><img src="./gid.png" alt="Gid" style="width:116px;height:116px;border-radius:50%;border:2px solid #10b981;object-fit:cover;background:#fff;padding:3px;box-shadow:0 4px 12px rgba(0,0,0,0.35);"></div><h2 class="ag-title">Tug‘ilgan sanangizni tanlang</h2>
        <p class="ag-sub">Kun, oy va yilni aylantirib tanlang</p>
        <div class="ag-wheel-box">
          <div class="ag-wheel-highlight"></div>
          <div class="ag-wheel-fade-top"></div>
          <div class="ag-wheel-col" id="ag-col-day"></div>
          <div class="ag-wheel-col" id="ag-col-month"></div>
          <div class="ag-wheel-col" id="ag-col-year"></div>
          <div class="ag-wheel-fade-bottom"></div>
        </div>
        <div class="ag-age-preview" id="ag-age-preview"></div>
        <button type="button" class="ag-btn primary" id="ag-finish-btn">Tasdiqlash va kirish</button>
      </div>
    </div>
  `;
  document.body.appendChild(gate);

  function calcAge(day, monthIndex, year) {
    const today = new Date();
    let age = today.getFullYear() - year;
    const m = today.getMonth() - monthIndex;
    if (m < 0 || (m === 0 && today.getDate() < day)) age--;
    return Math.max(1, age);
  }

  function updatePreview() {
    const age = calcAge(state.day, state.month, state.year);
    const dd = String(state.day).padStart(2, "0");
    document.getElementById("ag-age-preview").textContent =
      `${dd} ${MONTHS[state.month]} ${state.year} — ${age} yosh`;
  }

  function setupWheel(colEl, items, initialIndex, onSelect) {
    colEl.innerHTML = items
      .map((label, idx) => `<div class="ag-wheel-item" data-idx="${idx}">${label}</div>`)
      .join("");

    const itemEls = Array.from(colEl.querySelectorAll(".ag-wheel-item"));

    function highlightIndex(idx) {
      const safe = Math.max(0, Math.min(items.length - 1, idx));
      itemEls.forEach((el, i) => el.classList.toggle("selected", i === safe));
      onSelect(safe);
      updatePreview();
    }

    function scrollToIndex(idx, smooth) {
      colEl.scrollTo({ top: idx * ITEM_H, behavior: smooth ? "smooth" : "auto" });
      highlightIndex(idx);
    }

    colEl.addEventListener("scroll", () => {
      const idx = Math.round(colEl.scrollTop / ITEM_H);
      highlightIndex(idx);
    });

    itemEls.forEach((el, idx) => {
      el.addEventListener("click", () => scrollToIndex(idx, true));
    });

    let isDown = false;
    let startY = 0;
    let startTop = 0;

    colEl.addEventListener("pointerdown", e => {
      isDown = true;
      startY = e.clientY;
      startTop = colEl.scrollTop;
      colEl.setPointerCapture(e.pointerId);
    });
    colEl.addEventListener("pointermove", e => {
      if (!isDown) return;
      colEl.scrollTop = startTop - (e.clientY - startY);
    });
    colEl.addEventListener("pointerup", () => {
      if (!isDown) return;
      isDown = false;
      const idx = Math.round(colEl.scrollTop / ITEM_H);
      scrollToIndex(idx, true);
    });
    colEl.addEventListener("pointercancel", () => { isDown = false; });

    return () => scrollToIndex(initialIndex, false);
  }

  const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
  const initDay = setupWheel(document.getElementById("ag-col-day"), days, state.day - 1, idx => {
    state.day = idx + 1;
  });
  const initMonth = setupWheel(document.getElementById("ag-col-month"), MONTHS, state.month, idx => {
    state.month = idx;
  });
  const initYear = setupWheel(
    document.getElementById("ag-col-year"),
    years.map(String),
    Math.max(0, years.indexOf(state.year)),
    idx => { state.year = years[idx]; }
  );

  function showStep(name) {
    gate.querySelectorAll(".ag-step").forEach(el => {
      el.classList.toggle("active", el.dataset.step === name);
    });
    if (name === "age") {
      initDay();
      initMonth();
      initYear();
    }
  }

  function initGoogleButton() {
    const target = document.getElementById("ag-google-signin");
    if (!window.google || !window.google.accounts || !window.google.accounts.id) return false;
    if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID.startsWith("SIZNING_")) return true;
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: response => {
        const info = decodeJwt(response.credential) || {};
        state.account = {
          provider: "google",
          email: info.email || "",
          name: info.name || "",
          picture: info.picture || "",
          sub: info.sub || ""
        };
        showStep("gender");
      }
    });
    window.google.accounts.id.renderButton(target, {
      theme: "filled_blue",
      size: "large",
      text: "signin_with",
      shape: "pill",
      width: 280
    });
    return true;
  }

  const gsiScript = document.createElement("script");
  gsiScript.src = "https://accounts.google.com/gsi/client";
  gsiScript.async = true;
  gsiScript.defer = true;
  gsiScript.onload = initGoogleButton;
  document.head.appendChild(gsiScript);

  document.getElementById("ag-other-btn").addEventListener("click", () => {
    const login = prompt("Email yoki login kiriting:", "user@example.com");
    if (!login) return;
    state.account = { provider: "other", account: login.trim() };
    showStep("gender");
  });

  gate.querySelectorAll(".ag-gender-card").forEach(btn => {
    btn.addEventListener("click", () => {
      state.gender = btn.dataset.gender;
      showStep("age");
    });
  });

  document.getElementById("ag-finish-btn").addEventListener("click", () => {
    const age = calcAge(state.day, state.month, state.year);
    saveProfile({
      account: state.account,
      gender: state.gender,
      birthDate: `${state.year}-${String(state.month + 1).padStart(2, "0")}-${String(state.day).padStart(2, "0")}`,
      age,
      savedAt: new Date().toISOString()
    });
    gate.classList.add("aragid-hidden");
  });
})();