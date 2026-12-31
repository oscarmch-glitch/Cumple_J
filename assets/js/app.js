const bgMusic = document.getElementById("bgMusic");
const introScreen = document.getElementById("introScreen");
const loginScreen = document.getElementById("loginScreen");
const surpriseScreen = document.getElementById("surpriseScreen");
const giftTrigger = document.getElementById("giftTrigger");
const openBtn = document.getElementById("openBtn");
const openGiftGif = document.getElementById("openGiftGif");
const popBearSvg = document.getElementById("popBearSvg");

// Login + osito reactivo + minijuego
const loginBearSvg = document.getElementById("loginBearSvg");
const bearHint = document.getElementById("bearHint");
const anniversaryForm = document.getElementById("anniversaryForm");
const anniversaryInput = document.getElementById("anniversaryInput");
const matchBar = document.getElementById("matchBar");
const btnHint = document.getElementById("btnHint");
const btnQuickChips = document.getElementById("btnQuickChips");
const chipsGame = document.getElementById("chipsGame");
const loginError = document.getElementById("loginError");
const backToIntroBtn = document.getElementById("backToIntroBtn");
const welcomeBanner = document.getElementById("welcomeBanner");
const welcomeBar = document.getElementById("welcomeBar");

const bearHugOverlay = document.getElementById("bearHugOverlay");
const closeHugBtn = document.getElementById("closeHugBtn");
const finalRewardBox = document.getElementById("finalRewardBox");
const btnOpenFinal = document.getElementById("btnOpenFinal");
const btnReplay = document.getElementById("btnReplay");

const noteWindow = document.getElementById("noteWindow");
const swipeZone = document.getElementById("swipeZone");
const noteGif = document.getElementById("noteGif");
const noteTitle = document.getElementById("noteTitle");
const messageText = document.getElementById("messageText");
const noteCounter = document.getElementById("noteCounter");
const dotsEl = document.getElementById("dots");

const btnNote = document.getElementById("btnNote");
const btnPrevNote = document.getElementById("btnPrevNote");
const btnParty = document.getElementById("btnParty");
const btnHearts = document.getElementById("btnHearts");
const btnTheme = document.getElementById("btnTheme");
const btnMusic = document.getElementById("btnMusic");

const balloonsLayer = document.getElementById("balloons-layer");
const heartsLayer = document.getElementById("hearts-layer");
const transitionCurtain = document.getElementById("transitionCurtain");
const curtainText = document.getElementById("curtainText");
const themeRipple = document.getElementById("themeRipple");
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");


const openGiftGifSrc = "assets/img/abrir-regalo.gif";

// Contraseña del minijuego
const ANNIVERSARY_CODE = "11-03-2020";

// Pistas progresivas
const hints = [
  "Pista 1/3: fue en el tercer mes del año (marzo) 🌸",
  "Pista 2/3: el año fue 2020 y el formato es DD-MM-AAAA 📅",
  "Pista 3/3: el día es 11... ¡ya casi lo tienes! 🐻"
];

//  tarjetas con GIFs
const notes = [
  { title: "¡Feliz Cumpleaños AMOR!", text: "Hoy se celebra tu dia, tu luz y la suerte de coincidir contigo vida mía. 💖", gif: "assets/img/nota1.gif" },
  { title: "Tu sonrisa", text: "Tiene el poder de cambiar cualquier día gris en segundos cambias mi mundo con tu mirada. ✨", gif: "assets/img/nota2.gif" },
  { title: "Nuestras charlas", text: "Me encanta perder la noción del tiempo hablando contigo estando contigo me siento muy feliz mi amor. 🌸", gif: "assets/img/nota3.gif" },
  { title: "Mi lugar seguro", text: "Contigo todo se siente más tranquilo, más real y más bonito eres la osita de mi corazón. 🧸", gif: "assets/img/nota4.gif" },
  { title: "Momentos únicos", text: "Cada recuerdo a tu lado es de mis tesoros favoritos recuerdos que siempre estan guardados en mi corazoncito de osito. 📸", gif: "assets/img/nota5.gif" },
  { title: "Tu valentía", text: "Admiro muchísimo tu esfuerzo y cómo sigues adelante siempre a pesar de los problemas sigues adelante mi amor. 🌟", gif: "assets/img/nota6.gif" },
  { title: "Deseo de hoy", text: "Que este nuevo año te traiga salud, paz y mil motivos para reír mi osita sigue como siempre no cambies amor mio. 🎂", gif: "assets/img/nota7.gif" },
  { title: "Siempre aquí", text: "Hoy, mañana y en cada etapa, cuentas conmigo no olvides eso. ¡Te amo mucho mi amor! FELIZ CUMPLEAMOS MI JHOVIS TE AMOOOOOOOOOOOOOO 💘", gif: "assets/img/nota8.gif" }
];

// GIFs flotantes a los lados en zigzag
const floatingGifs = [
  "assets/img/flotante1.gif",
  "assets/img/flotante2.gif",
  "assets/img/flotante3.gif",
  "assets/img/flotante4.gif"
];

const themes = ["sunset", "berry", "ocean", "golden"];
const colors = ["#ff4d7d", "#ffd166", "#43e97b", "#38bdf8", "#c084fc", "#ff9a44"];

let noteIndex = 0;
let themeIndex = 0;
let isOpening = false;
let isUnlocked = false;
let isTransitioningNote = false;
let balloonInterval = null;
let gifInterval = null;
let lastSide = "left";
let confettiPieces = [];
let animatingConfetti = false;
let touchStartX = 0;
let hintLevel = 0;
let attempts = 0;
const pickedDate = { day: "", month: "", year: "" };

if (openGiftGifSrc && openGiftGif && popBearSvg) {
  openGiftGif.src = openGiftGifSrc;
  openGiftGif.classList.remove("hidden");
  popBearSvg.classList.add("hidden");
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function renderDots() {
  dotsEl.innerHTML = "";
  notes.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot ${idx === noteIndex ? "active" : ""}`;
    dot.setAttribute("aria-label", `Ir a tarjeta ${idx + 1}`);
    dot.addEventListener("click", () => {
      if (idx === noteIndex) return;
      showNote(idx, idx > noteIndex ? "next" : "prev");
    });
    dotsEl.appendChild(dot);
  });
}

function triggerCurtain(direction, nextNumber) {
  if (!transitionCurtain) return;
  if (curtainText && nextNumber) {
    curtainText.textContent = `Cargando tarjeta ${nextNumber} / ${notes.length}...`;
  }
  transitionCurtain.classList.remove("sweep-next", "sweep-prev");
  void transitionCurtain.offsetWidth;
  transitionCurtain.classList.add(direction === "prev" ? "sweep-prev" : "sweep-next");
}

function showNote(index, direction = "next") {
  if (isTransitioningNote) return;
  isTransitioningNote = true;

  const targetIndex = (index + notes.length) % notes.length;
  const leaveClass = direction === "prev" ? "leave-prev" : "leave-next";
  const enterClass = direction === "prev" ? "enter-prev" : "enter-next";

  triggerCurtain(direction, targetIndex + 1);
  noteWindow.classList.remove("enter-next", "enter-prev", "leave-next", "leave-prev");
  void noteWindow.offsetWidth;
  noteWindow.classList.add(leaveClass);

  setTimeout(() => {
    noteIndex = targetIndex;
    const item = notes[noteIndex];

    noteTitle.textContent = item.title;
    messageText.textContent = item.text;
    noteGif.src = item.gif;
    noteCounter.textContent = `${noteIndex + 1} / ${notes.length}`;

    const isLast = noteIndex === notes.length - 1;
    finalRewardBox.classList.toggle("hidden", !isLast);
    if (isLast) spawnHeartRain(14);
    renderDots();

    noteWindow.classList.remove("leave-next", "leave-prev");
    void noteWindow.offsetWidth;
    noteWindow.classList.add(enterClass);

    setTimeout(() => {
      isTransitioningNote = false;
    }, 500);
  }, 340);
}

function spawnBalloon() {
  const b = document.createElement("div");
  const size = 34 + Math.random() * 26;
  b.className = "balloon";
  b.style.width = `${size}px`;
  b.style.height = `${size * 1.2}px`;
  b.style.left = `${Math.random() * 92}%`;
  b.style.background = colors[Math.floor(Math.random() * colors.length)];
  const dur = 6 + Math.random() * 5;
  b.style.animationDuration = `${dur}s`;
  balloonsLayer.appendChild(b);
  setTimeout(() => b.remove(), dur * 1000);
}

function spawnFloatingGif() {
  if (!floatingGifs.length) return;
  const img = document.createElement("img");
  img.src = floatingGifs[Math.floor(Math.random() * floatingGifs.length)];
  img.alt = "";
  img.className = `floating-gif ${Math.random() > 0.5 ? "path-a" : "path-b"}`;

  const side = lastSide === "left" ? "right" : "left";
  lastSide = side;

  const isMobile = window.innerWidth <= 600;
  const size = isMobile ? 48 + Math.random() * 22 : 70 + Math.random() * 34;
  img.style.width = `${size}px`;
  img.style.height = `${size}px`;

  if (side === "left") {
    img.style.left = `${2 + Math.random() * (isMobile ? 10 : 16)}%`;
  } else {
    img.style.left = `${(isMobile ? 76 : 78) + Math.random() * (isMobile ? 10 : 14)}%`;
  }

  const dur = 8 + Math.random() * 5;
  img.style.animationDuration = `${dur}s`;
  balloonsLayer.appendChild(img);
  setTimeout(() => img.remove(), dur * 1000);
}

function spawnHeartRain(count = 24) {
  const emojis = ["💖", "💘", "💝", "✨", "🌸"];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement("span");
      h.className = "heart-drop";
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.left = `${Math.random() * 95}%`;
      const dur = 2.6 + Math.random() * 2.2;
      h.style.animationDuration = `${dur}s`;
      heartsLayer.appendChild(h);
      setTimeout(() => h.remove(), dur * 1000);
    }, i * 85);
  }
}

function launchConfetti(amount = 90) {
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.85) * 14,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 110 + Math.random() * 40,
      rot: Math.random() * Math.PI
    });
  }
  if (!animatingConfetti) {
    animatingConfetti = true;
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.25;
    p.life--;
    p.rot += 0.1;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });
  confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < canvas.height + 40);
  if (confettiPieces.length > 0) requestAnimationFrame(animateConfetti);
  else animatingConfetti = false;
}

// Autoformato DD-MM-YYYY
function formatDateInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

function normalizeDateCode(value) {
  return value.replace(/[\/\s.]/g, "-").trim();
}

function getDateProximity(rawValue) {
  const clean = normalizeDateCode(rawValue);
  if (!clean) return 0;
  if (clean === ANNIVERSARY_CODE) return 100;

  let matches = 0;
  const maxLen = ANNIVERSARY_CODE.length;
  for (let i = 0; i < Math.min(clean.length, maxLen); i++) {
    if (clean[i] === ANNIVERSARY_CODE[i]) matches++;
  }
  const prefixScore = (matches / maxLen) * 85;
  const includesBonus = ANNIVERSARY_CODE.includes(clean) && clean.length >= 2 ? 12 : 0;
  return Math.min(99, Math.round(prefixScore + includesBonus));
}

function updateBearMood(value) {
  if (!loginBearSvg) return;
  const score = getDateProximity(value);
  if (matchBar) matchBar.style.width = `${score}%`;

  loginBearSvg.classList.remove("mood-far", "mood-close", "mood-warm", "mood-happy");

  if (score === 100) {
    loginBearSvg.classList.add("mood-happy");
    bearHint.textContent = "¡Exacto! El osito está súper feliz 💖";
  } else if (score >= 65) {
    loginBearSvg.classList.add("mood-warm");
    bearHint.textContent = "¡Ya casi! El osito siente que estás muy cerca ✨";
  } else if (score >= 25) {
    loginBearSvg.classList.add("mood-close");
    bearHint.textContent = "Mm... vas por buen camino, sigue escribiendo 🐻";
  } else {
    loginBearSvg.classList.add("mood-far");
    bearHint.textContent = "El osito no está seguro... ¿cuál es nuestra fecha?";
  }
}

function resetLoginUI() {
  loginError.textContent = "";
  anniversaryInput.value = "";
  anniversaryInput.disabled = false;
  const submitBtn = anniversaryForm.querySelector("button[type='submit']");
  if (submitBtn) submitBtn.disabled = false;
  if (welcomeBanner) welcomeBanner.classList.add("hidden");
  if (welcomeBar) welcomeBar.style.width = "0%";
  updateBearMood("");
}

function startSurpriseStage() {
  bgMusic.play().then(() => {
    btnMusic.textContent = "⏸ Música";
  }).catch(() => {
    btnMusic.textContent = "▶ Música";
  });

  loginScreen.classList.add("hidden");
  introScreen.classList.add("hidden");
  surpriseScreen.classList.remove("hidden");
  surpriseScreen.classList.add("stage-enter");

  noteIndex = 0;
  const first = notes[0];
  noteTitle.textContent = first.title;
  messageText.textContent = first.text;
  noteGif.src = first.gif;
  noteCounter.textContent = `1 / ${notes.length}`;
  finalRewardBox.classList.add("hidden");
  renderDots();

  launchConfetti(110);
  spawnHeartRain(18);
  for (let i = 0; i < 9; i++) setTimeout(spawnBalloon, i * 220);
  if (!balloonInterval) balloonInterval = setInterval(spawnBalloon, 1000);

  spawnFloatingGif();
  setTimeout(spawnFloatingGif, 900);
  if (!gifInterval) gifInterval = setInterval(spawnFloatingGif, 2600);
}

function openSurprise() {
  if (isUnlocked) {
    startSurpriseStage();
    return;
  }
  if (isOpening) return;
  isOpening = true;

  giftTrigger.classList.add("is-opening");
  launchConfetti(65);

  setTimeout(() => {
    introScreen.classList.add("stage-exit");
  }, 420);

  setTimeout(() => {
    introScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    resetLoginUI();
    anniversaryInput.focus();
    isOpening = false;
  }, 900);
}

anniversaryInput.addEventListener("input", (e) => {
  const formatted = formatDateInput(e.target.value);
  if (e.target.value !== formatted) e.target.value = formatted;
  loginError.textContent = "";
  updateBearMood(formatted);
});

anniversaryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const clean = normalizeDateCode(anniversaryInput.value);

  if (clean === ANNIVERSARY_CODE) {
    isUnlocked = true;
    updateBearMood(clean);
    loginError.textContent = "";
    anniversaryInput.disabled = true;
    const submitBtn = anniversaryForm.querySelector("button[type='submit']");
    if (submitBtn) submitBtn.disabled = true;

    if (welcomeBanner && welcomeBar) {
      welcomeBanner.classList.remove("hidden");
      welcomeBar.style.width = "0%";
      requestAnimationFrame(() => {
        welcomeBar.style.width = "100%";
      });
    }

    launchConfetti(110);
    spawnHeartRain(24);
    setTimeout(startSurpriseStage, 1300);
  } else {
    attempts++;
    loginError.textContent =
      attempts === 1
        ? "Casi... el osito dice que revises bien la fecha 🐾"
        : `Intento ${attempts}: prueba con 💡 Pista o 🎲 Jugar con fichas.`;
    loginBearSvg.classList.remove("shake-error");
    void loginBearSvg.offsetWidth;
    loginBearSvg.classList.add("shake-error");
  }
});

btnHint.addEventListener("click", () => {
  const msg = hints[hintLevel % hints.length];
  hintLevel++;
  btnHint.textContent = `💡 Pista (${(hintLevel % hints.length) + 1}/3)`;
  loginError.textContent = msg;
  loginBearSvg.classList.add("mood-close");
});

btnQuickChips.addEventListener("click", () => {
  chipsGame.classList.toggle("hidden");
});

chipsGame.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const row = chip.closest(".chip-row");
  const part = row.dataset.part;
  const val = chip.dataset.val;

  row.querySelectorAll(".chip").forEach((c) => c.classList.remove("selected"));
  chip.classList.add("selected");
  pickedDate[part] = val;

  const combined = [pickedDate.day, pickedDate.month, pickedDate.year].filter(Boolean).join("-");
  anniversaryInput.value = formatDateInput(combined);
  loginError.textContent = "";
  updateBearMood(anniversaryInput.value);
});

backToIntroBtn.addEventListener("click", () => {
  loginScreen.classList.add("hidden");
  introScreen.classList.remove("stage-exit");
  introScreen.classList.remove("hidden");
  giftTrigger.classList.remove("is-opening");
});

openBtn.addEventListener("click", openSurprise);
giftTrigger.addEventListener("click", openSurprise);
giftTrigger.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openSurprise();
});

btnOpenFinal.addEventListener("click", () => {
  bearHugOverlay.classList.remove("hidden");
  launchConfetti(120);
  spawnHeartRain(30);
});

btnReplay.addEventListener("click", () => {
  bearHugOverlay.classList.add("hidden");
  finalRewardBox.classList.add("hidden");
  showNote(0, "prev");
  launchConfetti(60);
});

closeHugBtn.addEventListener("click", () => bearHugOverlay.classList.add("hidden"));
bearHugOverlay.addEventListener("click", (e) => {
  if (e.target === bearHugOverlay) bearHugOverlay.classList.add("hidden");
});

btnNote.addEventListener("click", () => showNote(noteIndex + 1, "next"));
btnPrevNote.addEventListener("click", () => showNote(noteIndex - 1, "prev"));

swipeZone.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

swipeZone.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 45) {
    if (diff < 0) showNote(noteIndex + 1, "next");
    else showNote(noteIndex - 1, "prev");
  }
}, { passive: true });

// Solo confeti y globos (sin sumar GIFs flotantes extra)
btnParty.addEventListener("click", () => {
  launchConfetti(85);
  for (let i = 0; i < 6; i++) setTimeout(spawnBalloon, i * 140);
});

btnHearts.addEventListener("click", () => spawnHeartRain(26));
btnTheme.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.dataset.theme = themes[themeIndex];
  if (themeRipple) {
    themeRipple.classList.remove("burst");
    void themeRipple.offsetWidth;
    themeRipple.classList.add("burst");
  }
});
btnMusic.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    btnMusic.textContent = "⏸ Música";
  } else {
    bgMusic.pause();
    btnMusic.textContent = "▶ Música";
  }
});

renderDots();