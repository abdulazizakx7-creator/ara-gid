(function () {
  if (document.getElementById("aragid-gesture-launcher")) return;

  const launcher = document.createElement("button");
  launcher.id = "aragid-gesture-launcher";
  launcher.innerHTML = "<span>✨</span><span>3D Portal</span>";
  document.body.appendChild(launcher);

  const overlay = document.createElement("div");
  overlay.id = "aragid-gesture-overlay";
  overlay.innerHTML = `
    <canvas id="aragid-gesture-canvas"></canvas>
    <div class="ag-top-bar">
      <button id="ag-cam-toggle" class="ag-btn">📷 Kamerani yoqish</button>
      <button id="ag-close-portal" class="ag-btn">✕ Yopish</button>
    </div>
    <video id="ag-webcam" autoplay playsinline muted></video>
    <div id="ag-status" class="ag-hud">
      Sichqonchani bosing yoki kamerani yoqib qo‘lingizni oching / yoping
    </div>
  `;
  document.body.appendChild(overlay);

  const canvas = document.getElementById("aragid-gesture-canvas");
  const ctx = canvas.getContext("2d");
  const camBtn = document.getElementById("ag-cam-toggle");
  const closeBtn = document.getElementById("ag-close-portal");
  const statusEl = document.getElementById("ag-status");
  const video = document.getElementById("ag-webcam");

  let animId = null;
  let camStream = null;
  let handLandmarker = null;
  let spreadFactor = 0.15;
  let targetSpread = 0.15;
  let rotY = 0;
  let rotX = 0;

  const PARTICLE_COUNT = 2200;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 0.85 + Math.random() * 0.25;
    return {
      ox: Math.sin(phi) * Math.cos(theta) * r,
      oy: Math.sin(phi) * Math.sin(theta) * r,
      oz: Math.cos(phi) * r,
      speed: 0.6 + Math.random() * 1.4,
      size: 1.1 + Math.random() * 1.8,
      hue: 190 + Math.random() * 35
    };
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  canvas.addEventListener("pointerdown", () => { targetSpread = 1.0; });
  canvas.addEventListener("pointerup", () => { targetSpread = 0.15; });

  function render() {
    ctx.fillStyle = "rgba(3, 7, 18, 0.28)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    spreadFactor += (targetSpread - spreadFactor) * 0.09;
    rotY += 0.006 + spreadFactor * 0.025;
    rotX += 0.002;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const baseRadius = Math.min(cx, cy) * (0.36 + spreadFactor * 0.95);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      const burst = 1 + spreadFactor * p.speed * 1.8;

      const x1 = p.ox * Math.cos(rotY) - p.oz * Math.sin(rotY);
      const z1 = p.oz * Math.cos(rotY) + p.ox * Math.sin(rotY);
      const y1 = p.oy * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = z1 * Math.cos(rotX) + p.oy * Math.sin(rotX);

      const depth = 2.4 / (2.4 + z2);
      const sx = cx + x1 * baseRadius * burst * depth;
      const sy = cy + y1 * baseRadius * burst * depth;

      ctx.fillStyle = `hsla(${p.hue}, 95%, ${55 + spreadFactor * 25}%, ${0.45 + depth * 0.45})`;
      ctx.beginPath();
      ctx.arc(sx, sy, p.size * depth, 0, Math.PI * 2);
      ctx.fill();
    }

    animId = requestAnimationFrame(render);
  }

  async function initHandTracker() {
    if (handLandmarker) return handLandmarker;
    statusEl.textContent = "AI qo‘l aniqlash modeli yuklanmoqda...";
    const vision = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm");
    const filesetResolver = await vision.FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
    );
    handLandmarker = await vision.HandLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numHands: 1
    });
    return handLandmarker;
  }

  async function toggleCamera() {
    if (camStream) {
      camStream.getTracks().forEach(t => t.stop());
      camStream = null;
      video.style.display = "none";
      camBtn.classList.remove("cam-on");
      camBtn.textContent = "📷 Kamerani yoqish";
      statusEl.textContent = "Kamera o‘chirildi. Sichqoncha bilan boshqarishingiz mumkin.";
      return;
    }

    try {
      const tracker = await initHandTracker();
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      video.srcObject = camStream;
      video.style.display = "block";
      camBtn.classList.add("cam-on");
      camBtn.textContent = "🟢 Kamera faol";
      statusEl.textContent = "Qo‘lingizni kameraga ko‘rsating: musht = yig‘ish, ochiq kaft = portlash";

      let lastTime = -1;
      const detectLoop = () => {
        if (!camStream) return;
        if (video.readyState >= 2 && video.currentTime !== lastTime) {
          lastTime = video.currentTime;
          const res = tracker.detectForVideo(video, performance.now());
          if (res.landmarks && res.landmarks.length > 0) {
            const lm = res.landmarks[0];
            const dx = lm[12].x - lm[0].x;
            const dy = lm[12].y - lm[0].y;
            const dist = Math.hypot(dx, dy);
            targetSpread = Math.min(1, Math.max(0.05, (dist - 0.18) * 3.2));
          }
        }
        requestAnimationFrame(detectLoop);
      };
      detectLoop();
    } catch (err) {
      statusEl.textContent = "Kamera ruxsati berilmadi. Ekranni bosib turish orqali sinab ko‘ring.";
    }
  }

  launcher.addEventListener("click", () => {
    overlay.classList.add("active");
    if (!animId) render();
  });

  closeBtn.addEventListener("click", () => {
    overlay.classList.remove("active");
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    if (camStream) toggleCamera();
  });

  camBtn.addEventListener("click", toggleCamera);
})();
