/* ============================================================
   💌  PERSONALISE ME
   Change the values below, save, and refresh the page.
   ============================================================ */
const CONFIG = {
  herName:  "My Love",          // her name
  yourName: "Yours Forever",    // your name
  sinceDate: "2024-01-01",      // the day you became "us" (YYYY-MM-DD)

  // The 6 flip cards ("Reasons I love you") — keep 6 for the prettiest grid
  reasons: [
    "Your smile. It's the first thing I look for and the last thing I remember every single night.",
    "The way you care. You notice the little things nobody else does, and you make everyone around you feel safe.",
    "Your laugh. It's my favourite sound in the world — I'd tell the same terrible joke forever just to hear it.",
    "Your strength. You face hard days with so much grace, and you inspire me to keep going too.",
    "Your mind. Your ideas, your dreams, your beautiful stubbornness — I love every bit of how you think.",
    "Your heart. It's the kindest one I've ever known, and I still can't believe it chose me."
  ],

  // Timeline in "Our story so far" — add, remove, reorder freely
  story: [
    { date: "The beginning",       text: "The first time we really talked — and I somehow forgot every other plan I'd made that day." },
    { date: "The first ‘us’",      text: "The moment I realised you weren't just someone I liked, but someone I wanted everything with." },
    { date: "Today",               text: "Still choosing you, louder and quieter, every single day." },
    { date: "Forever",             text: "Where this page is pointing — you, me, and a lifetime of ordinary days made extraordinary." }
  ],

  // The secret hidden under the scratch foil
  secretMessage: "I didn't just want to marry you — I want to be the reason you smile at your own future.",
  secretFrom: "always yours"
};

/* ---------- Personalisation bindings ---------- */
document.querySelectorAll("[data-name]").forEach(el => { el.textContent = CONFIG.herName; });
document.querySelectorAll("[data-myname]").forEach(el => { el.textContent = CONFIG.yourName; });
document.querySelectorAll("[data-secret]").forEach(el => { el.textContent = CONFIG.secretMessage; });
document.title = "Will you marry me, " + CONFIG.herName + "? 💍";

const wishes = [
  'I wish for a thousand more walks where we forget to turn back.',
  'I wish I could bottle the way you say my name.',
  'I wish for every sleepy goodnight to end next to you.'
];
const stars = document.querySelectorAll('.moon-scene button:not(#swingBunnies)');
stars.forEach((star, index) => {
  star.addEventListener('click', () => {
    document.getElementById('wish').textContent = wishes[index];
    stars.forEach(item => item.setAttribute('aria-pressed', String(item === star)));
    if (!reduceMotion.matches) {
      const r = star.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 12);
    }
  });
});

const THEMES = ["moon", "pastel", "sunset", "starry", "clouds"];
function applyHashTheme() {
  const pick = location.hash.slice(1);
  if (!THEMES.includes(pick)) return;
  THEMES.forEach(t => document.body.classList.toggle("theme-" + t, t === pick));
}
applyHashTheme();
window.addEventListener("hashchange", applyHashTheme);

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ============================================================
   💗  ANIMATED BACKGROUND (heart particles + sparkles)
   ============================================================ */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let W = 0, H = 0;
const HEART_COLORS = ["#ff5c93", "#ff9abb", "#ffd9a0", "#c77dff", "#ff7a7a", "#ffb3c9"];
const hearts = [];
const sparkles = [];
const bursts = [];
const petals = [];
const shootingStars = [];
let nextShootingStar = 0;
let lastFrame = performance.now();
let pointerX = 0, pointerY = 0;
let pointerTargetX = 0, pointerTargetY = 0;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  buildParticles();
}

function buildParticles() {
  hearts.length = 0;
  sparkles.length = 0;
  petals.length = 0;
  const heartCount = Math.min(70, Math.max(18, Math.round((W * H) / 26000)));
  const petalCount = Math.min(26, Math.max(8, Math.round((W * H) / 70000)));
  for (let i = 0; i < petalCount; i++) petals.push(newPetal(true));
  for (let i = 0; i < heartCount; i++) hearts.push(newHeart(true));
  const sparkCount = Math.min(120, Math.max(30, Math.round((W * H) / 12000)));
  for (let i = 0; i < sparkCount; i++) {
    sparkles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.5,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 1.6 + 0.6
    });
  }
}

function newHeart(anywhere) {
  const size = 6 + Math.random() * 16;
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : H + 40,
    s: size,
    vy: 0.25 + Math.random() * 0.55,
    sway: 10 + Math.random() * 26,
    phase: Math.random() * Math.PI * 2,
    rot: (Math.random() - 0.5) * 0.6,
    vr: (Math.random() - 0.5) * 0.008,
    alpha: 0.1 + Math.random() * 0.3,
    color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    depth: 0.4 + Math.random() * 0.8
  };
}

function drawHeart(c, x, y, s, rot, alpha, color) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.globalAlpha = alpha;
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(0, s * 0.35);
  c.bezierCurveTo(0, s * 0.2, -s * 0.15, 0, -s * 0.5, 0);
  c.bezierCurveTo(-s * 0.95, 0, -s * 0.95, s * 0.55, -s * 0.95, s * 0.55);
  c.bezierCurveTo(-s * 0.95, s * 0.9, -s * 0.55, s * 1.15, 0, s * 1.5);
  c.bezierCurveTo(s * 0.55, s * 1.15, s * 0.95, s * 0.9, s * 0.95, s * 0.55);
  c.bezierCurveTo(s * 0.95, s * 0.55, s * 0.95, 0, s * 0.5, 0);
  c.bezierCurveTo(s * 0.15, 0, 0, s * 0.2, 0, s * 0.35);
  c.fill();
  c.restore();
}

function newPetal(anywhere) {
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -30,
    s: 7 + Math.random() * 9,
    vy: 0.5 + Math.random() * 0.8,
    vx: -0.3 - Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.05,
    color: Math.random() < 0.5 ? "#ff9abb" : "#ffd0dd",
    alpha: 0.3 + Math.random() * 0.35
  };
}

function drawPetal(c, x, y, s, rot, alpha, color) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.globalAlpha = alpha;
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(0, -s);
  c.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.55, 0, s);
  c.bezierCurveTo(-s * 0.7, s * 0.55, -s * 0.9, -s * 0.6, 0, -s);
  c.fill();
  c.restore();
}

function spawnShootingStar() {
  shootingStars.push({
    x: W * (0.1 + Math.random() * 0.75),
    y: -20 - Math.random() * 60,
    vx: -(4.5 + Math.random() * 3),
    vy: 3.2 + Math.random() * 1.8,
    life: 70 + Math.random() * 50,
    age: 0
  });
}

function spawnBurst(cx, cy, count, opts = {}) {
  const power = opts.power || 1;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (1.2 + Math.random() * 4.2) * power;
    bursts.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.4,
      s: 5 + Math.random() * 11,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.28,
      alpha: 1,
      decay: 0.008 + Math.random() * 0.008,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)]
    });
  }
}

function tickBackground(now) {
  const dt = Math.min(now - lastFrame, 48);
  lastFrame = now;
  const k = dt / 16.67; // frame-rate independence
  const t = now * 0.001;

  pointerX += (pointerTargetX - pointerX) * 0.06;
  pointerY += (pointerTargetY - pointerY) * 0.06;

  ctx.clearRect(0, 0, W, H);

  // shooting stars every few seconds
  if (now > nextShootingStar) {
    nextShootingStar = now + 3500 + Math.random() * 4500;
    spawnShootingStar();
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ss.x += ss.vx * k;
    ss.y += ss.vy * k;
    ss.age += k;
    if (ss.age > ss.life || ss.y > H + 40 || ss.x < -60) {
      shootingStars.splice(i, 1);
      continue;
    }
    const trail = 0.22;
    const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 6, ss.y - ss.vy * 6);
    grad.addColorStop(0, "rgba(255,244,247,.95)");
    grad.addColorStop(1, "rgba(255,244,247,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ss.x, ss.y);
    ctx.lineTo(ss.x - ss.vx * 6, ss.y - ss.vy * 6);
    ctx.stroke();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#fffaf3";
    ctx.beginPath();
    ctx.arc(ss.x, ss.y, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // drifting rose petals
  for (const p of petals) {
    p.y += p.vy * k;
    p.x += (p.vx + Math.sin(t * 0.7 + p.phase) * 0.5) * k;
    p.rot += p.vr * k;
    if (p.y > H + 30 || p.x < -30) Object.assign(p, newPetal(false));
    drawPetal(ctx, p.x, p.y, p.s, p.rot, p.alpha, p.color);
  }

  // twinkling sparkles
  for (const sp of sparkles) {
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * sp.speed + sp.phase));
    ctx.globalAlpha = tw * 0.55;
    ctx.fillStyle = "#ffe9f2";
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // floating hearts
  for (const h of hearts) {
    h.y -= h.vy * k;
    h.x += Math.sin(t * 0.9 + h.phase) * 0.35 * k + (h.phase % 0.2 - 0.1);
    h.rot += h.vr * k;
    if (h.y < -60) {
      Object.assign(h, newHeart(false));
    }
    const dx = pointerX * 26 * h.depth;
    const dy = pointerY * 18 * h.depth;
    drawHeart(ctx, h.x + dx, h.y + dy, h.s, h.rot, h.alpha, h.color);
  }

  // bursts / confetti
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx * k;
    b.y += b.vy * k;
    b.vy += 0.07 * k;
    b.vx *= Math.pow(0.985, k);
    b.rot += b.vr * k;
    b.alpha -= b.decay * k;
    if (b.alpha <= 0 || b.y > H + 80) {
      bursts.splice(i, 1);
      continue;
    }
    drawHeart(ctx, b.x, b.y, b.s, b.rot, b.alpha, b.color);
  }

  requestAnimationFrame(tickBackground);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", e => {
  pointerTargetX = (e.clientX / window.innerWidth) * 2 - 1;
  pointerTargetY = (e.clientY / window.innerHeight) * 2 - 1;
});
resizeCanvas();
requestAnimationFrame(tickBackground);

/* ============================================================
   ⏱  LIVE COUNTER
   ============================================================ */
const startMoment = new Date(CONFIG.sinceDate + "T00:00:00");
const pad = n => String(n).padStart(2, "0");
const cDays = document.getElementById("cDays");
const cHours = document.getElementById("cHours");
const cMins = document.getElementById("cMins");
const cSecs = document.getElementById("cSecs");
const cBeats = document.getElementById("cBeats");

function tickCounter() {
  let ms = Date.now() - startMoment.getTime();
  if (ms < 0) ms = 0;
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  cDays.textContent = days.toLocaleString();
  cHours.textContent = pad(hours);
  cMins.textContent = pad(mins);
  cSecs.textContent = pad(secs);
  cBeats.textContent = Math.floor(totalSec * 1.2).toLocaleString();
}
tickCounter();
setInterval(tickCounter, 1000);

/* ============================================================
   🐰  PLAYFUL BUNNY MASCOT
   ============================================================ */
const BUNNY_HTML =
  '<span class="bunny-bubble" aria-hidden="true"></span>' +
  '<div class="bunny-inner" aria-hidden="true">' +
    '<span class="b-ear l"></span>' +
    '<span class="b-ear r"></span>' +
    '<span class="b-tail"></span>' +
    '<span class="b-body"><span class="b-belly"></span></span>' +
    '<span class="b-foot l"></span>' +
    '<span class="b-foot r"></span>' +
    '<span class="b-arm l"></span>' +
    '<span class="b-arm r"></span>' +
    '<span class="b-head">' +
      '<span class="b-eye l"></span>' +
      '<span class="b-eye r"></span>' +
      '<span class="b-cheek l"></span>' +
      '<span class="b-cheek r"></span>' +
      '<span class="b-mouth"><span class="b-tongue"></span></span>' +
    '</span>' +
  '</div>';

const BUNNY_SAYINGS = [
  "Hiii Cutiee 💕", "Hehe 🙈", "Pick me! 💍", "You're my favourite person 💗",
  "Pssst… say yes 😉", "Hop hop hooray! 🐰", "I love you! 💖", "Cutie alert 🚨💕"
];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastBunnySay = -Infinity;
const swingBunnies = document.getElementById('swingBunnies');
swingBunnies.addEventListener('click', () => {
  stars.forEach(star => star.setAttribute('aria-pressed', 'false'));
  document.getElementById('wish').textContent = BUNNY_SAYINGS[Math.floor(Math.random() * BUNNY_SAYINGS.length)];
  playBunnyChirp();
  if (!reduceMotion.matches) {
    const r = swingBunnies.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 16);
  }
});

function buildBunny(el) {
  if (!el) return null;
  const keep = el.querySelector(":scope > .bunny-bubble");
  const kept = keep && keep.id ? keep : null;
  el.innerHTML = BUNNY_HTML;
  if (kept) el.prepend(kept);
  if (!el.hasAttribute("aria-hidden") && !el.hasAttribute("tabindex")) el.tabIndex = 0;
  if (!el.hasAttribute("role") && !el.hasAttribute("aria-hidden")) el.setAttribute("role", "img");
  return el;
}

function hopBunny(el) {
  if (!el || reduceMotion.matches) return;
  el.classList.remove("hop");
  void el.offsetWidth;
  el.classList.add("hop");
}

function bunnyBubble(el) {
  return el ? el.querySelector(".bunny-bubble") : null;
}

function showBubble(el, text, ms) {
  const bubble = bunnyBubble(el);
  if (!bubble) return;
  bubble.textContent = text || BUNNY_SAYINGS[Math.floor(Math.random() * BUNNY_SAYINGS.length)];
  bubble.classList.add("show");
  clearTimeout(bubble._t);
  bubble._t = setTimeout(() => bubble.classList.remove("show"), ms || 2200);
}

function blushBunny(el, ms) {
  if (!el) return;
  el.classList.add("blush");
  clearTimeout(el._blush);
  el._blush = setTimeout(() => el.classList.remove("blush"), ms || 1400);
}

function petBunny(el, text) {
  if (!el) return;
  hopBunny(el);
  blushBunny(el);
  showBubble(el, text, 1900);
  playBunnyChirp();
  const r = el.getBoundingClientRect();
  spawnBurst(r.left + r.width / 2, r.top + r.height * 0.45, 18, { power: 1.0 });
}

function wireBunnyClicks(el) {
  if (!el) return;
  el.addEventListener("click", () => {
    if (el.classList.contains("parade")) return;
    const now = performance.now();
    if (now - lastBunnySay < 250) return;
    lastBunnySay = now;
    petBunny(el, null);
  });
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); petBunny(el, null); }
  });
}

document.querySelectorAll(".bunny").forEach(el => {
  buildBunny(el);
  wireBunnyClicks(el);
});

const heroBunny = document.getElementById("heroBunny");
const introBunny = document.getElementById("introBunny");
const meterBunny = document.getElementById("meterBunny");
const kissBunny = document.getElementById("kissBunny");
const askBunny = document.getElementById("askBunny");
const yesBunny = document.getElementById("yesBunny");

// The bunnies greet her once the page is actually visible
setTimeout(() => {
  if (!introGone) { hopBunny(introBunny); showBubble(introBunny, "Open it, it's for you 💌", 5200); }
}, 2200);
let heroGreeted = false;
function greetHeroBunny() {
  if (heroGreeted || document.body.classList.contains('theme-moon')) return;
  heroGreeted = true;
  setTimeout(() => { hopBunny(heroBunny); showBubble(heroBunny, "Hiii Cutiee 💕", 4200); }, 500);
}

// The ring-holding bunny shows up with the question
const askSection = document.getElementById("ask");
if ("IntersectionObserver" in window && askSection) {
  const askObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      askObserver.disconnect();
      setTimeout(() => { hopBunny(askBunny); showBubble(askBunny, "Pick the pink one 💍", 3200); }, 350);
    });
  }, { threshold: 0.4 });
  askObserver.observe(askSection);
}

// A parade of bunnies hopping along the bottom of the page
function paradeBunny() {
  if (reduceMotion.matches || document.hidden) return;
  const bunny = document.createElement("div");
  bunny.className = "bunny parade";
  bunny.setAttribute("aria-hidden", "true");
  const scale = 0.3 + Math.random() * 0.28;
  const duration = 8 + Math.random() * 5;
  bunny.style.setProperty("--pScale", scale.toFixed(2));
  bunny.style.animationDuration = duration.toFixed(1) + "s";
  bunny.style.bottom = Math.round(4 + Math.random() * 40) + "px";
  bunny.innerHTML = BUNNY_HTML;
  const b = bunny.querySelector(".bunny-bubble");
  if (b) b.remove();
  document.body.appendChild(bunny);
  bunny.addEventListener("animationend", e => {
    if (e.target === bunny) bunny.remove();
  });
}
function scheduleParade() {
  setTimeout(() => {
    paradeBunny();
    if (Math.random() < 0.35) setTimeout(paradeBunny, 1200);
    scheduleParade();
  }, 14000 + Math.random() * 16000);
}
setTimeout(scheduleParade, 9000);

/* ============================================================
   💌  INTRO ENVELOPE
   ============================================================ */
const introEl = document.getElementById("intro");
const envelopeBtn = document.getElementById("envelope");
const skipIntroBtn = document.getElementById("skipIntro");
let introGone = false;

function burstFromEnvelope() {
  const r = envelopeBtn.getBoundingClientRect();
  spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 40, { power: 1.4 });
}

function closeIntro(instant) {
  if (introGone) return;
  introGone = true;
  document.body.classList.remove("intro-locked");
  introEl.classList.add("hide");
  setTimeout(() => { introEl.style.display = "none"; }, instant ? 0 : 850);
  greetHeroBunny();
}

function openEnvelope() {
  if (envelopeBtn.classList.contains("open")) return;
  envelopeBtn.classList.add("open");
  burstFromEnvelope();
  setTimeout(() => { spawnBurst(window.innerWidth / 2, window.innerHeight * 0.3, 24, { power: 1.1 }); }, 500);
  setTimeout(() => closeIntro(false), 1650);
}
envelopeBtn.addEventListener("click", openEnvelope);
skipIntroBtn.addEventListener("click", () => closeIntro(true));

// Fallback: never trap the visitor if something goes wrong
setTimeout(() => { if (!introGone) closeIntro(true); }, 16000);

/* ============================================================
   🕰️  OUR STORY TIMELINE
   ============================================================ */
const storyList = document.getElementById("storyList");
const STORY_ICONS = ["💌", "💞", "💗", "💍"];
CONFIG.story.forEach((item, i) => {
  const el = document.createElement("div");
  el.className = "story-item";
  el.innerHTML =
    '<span class="story-dot" aria-hidden="true">' + STORY_ICONS[i % STORY_ICONS.length] + '</span>' +
    '<div class="story-date">' + item.date + '</div>' +
    '<p class="story-text">' + item.text + '</p>';
  storyList.appendChild(el);
});

/* ============================================================
   ✨  SECRET SCRATCH CARD
   ============================================================ */
const scratchWrap = document.getElementById("scratchWrap");
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchBtn = document.getElementById("scratchRevealBtn");
const sctx = scratchCanvas.getContext("2d", { willReadFrequently: true });
let scratchRevealed = false;
let scratchDrawing = false;
let scratchLast = null;
let scratchCheck = 0;

function scratchSize() {
  const rect = { width: scratchWrap.clientWidth, height: scratchWrap.clientHeight };
  if (rect.width < 10) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  scratchCanvas.width = Math.round(rect.width * dpr);
  scratchCanvas.height = Math.round(rect.height * dpr);
  scratchCanvas.style.width = rect.width + "px";
  scratchCanvas.style.height = rect.height + "px";
  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return true;
}

function paintFoil() {
  const w = scratchWrap.clientWidth;
  const h = scratchWrap.clientHeight;
  if (!w) return;

  const g = sctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#ffd9a0");
  g.addColorStop(0.3, "#ff9abb");
  g.addColorStop(0.55, "#c77dff");
  g.addColorStop(0.8, "#ff5c93");
  g.addColorStop(1, "#ffd9a0");
  sctx.globalCompositeOperation = "source-over";
  sctx.fillStyle = g;
  sctx.fillRect(0, 0, w, h);

  // diagonal shimmer bands
  sctx.save();
  sctx.globalAlpha = 0.16;
  sctx.fillStyle = "#ffffff";
  for (let x = -h; x < w + h; x += 46) {
    sctx.beginPath();
    sctx.moveTo(x, h);
    sctx.lineTo(x + 16, h);
    sctx.lineTo(x + 16 + h, 0);
    sctx.lineTo(x + h, 0);
    sctx.closePath();
    sctx.fill();
  }
  sctx.restore();

  sctx.fillStyle = "rgba(30,6,30,.8)";
  sctx.textAlign = "center";
  sctx.textBaseline = "middle";
  sctx.font = "600 " + Math.max(13, Math.round(w / 24)) + "px Poppins, system-ui, sans-serif";
  sctx.fillText("♥  Scratch me  ♥", w / 2, h / 2 - 8);
  sctx.font = "300 " + Math.max(10, Math.round(w / 38)) + "px Poppins, system-ui, sans-serif";
  sctx.fillText("a secret is hidden under here", w / 2, h / 2 + 20);

  scratchRevealed = false;
  scratchCanvas.style.opacity = "1";
  scratchWrap.classList.remove("revealed");
}

function scratchAt(x, y) {
  sctx.globalCompositeOperation = "destination-out";
  sctx.beginPath();
  sctx.arc(x, y, 24, 0, Math.PI * 2);
  sctx.fill();
  sctx.globalCompositeOperation = "source-over";
}

function scratchCleared() {
  const w = scratchCanvas.width;
  const h = scratchCanvas.height;
  if (!w || !h) return 0;
  const data = sctx.getImageData(0, 0, w, h).data;
  let clear = 0;
  const step = 16;
  let total = 0;
  for (let i = 3; i < data.length; i += 4 * step) {
    total++;
    if (data[i] === 0) clear++;
  }
  return total ? clear / total : 0;
}

function checkScratch() {
  if (scratchRevealed) return;
  if (scratchCleared() > 0.5) revealScratch(true);
}

function revealScratch(auto) {
  if (scratchRevealed) return;
  scratchRevealed = true;
  scratchCanvas.style.opacity = "0";
  scratchWrap.classList.add("revealed");
  if (auto) {
    const r = scratchWrap.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 26, { power: 1.2 });
  }
}

function scratchPoint(e) {
  const r = scratchCanvas.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

scratchCanvas.addEventListener("pointerdown", e => {
  if (scratchRevealed) return;
  scratchDrawing = true;
  scratchLast = scratchPoint(e);
  scratchAt(scratchLast.x, scratchLast.y);
  scratchCanvas.setPointerCapture(e.pointerId);
});
scratchCanvas.addEventListener("pointermove", e => {
  if (!scratchDrawing || scratchRevealed) return;
  const p = scratchPoint(e);
  sctx.lineWidth = 48;
  sctx.lineCap = "round";
  sctx.lineJoin = "round";
  sctx.globalCompositeOperation = "destination-out";
  sctx.beginPath();
  sctx.moveTo(scratchLast.x, scratchLast.y);
  sctx.lineTo(p.x, p.y);
  sctx.stroke();
  sctx.globalCompositeOperation = "source-over";
  scratchLast = p;
  if (++scratchCheck % 6 === 0) checkScratch();
});
const endScratch = () => {
  if (!scratchDrawing) return;
  scratchDrawing = false;
  checkScratch();
};
scratchCanvas.addEventListener("pointerup", endScratch);
scratchCanvas.addEventListener("pointercancel", endScratch);
scratchBtn.addEventListener("click", () => revealScratch(true));

function resizeFoil() {
  if (scratchRevealed || !scratchWrap.clientWidth) return;
  if (scratchCanvas.offsetWidth === scratchWrap.clientWidth &&
      scratchCanvas.offsetHeight === scratchWrap.clientHeight) return;
  const previous = document.createElement('canvas');
  previous.width = scratchCanvas.width;
  previous.height = scratchCanvas.height;
  previous.getContext('2d').drawImage(scratchCanvas, 0, 0);
  if (scratchSize()) {
    sctx.drawImage(previous, 0, 0, scratchWrap.clientWidth, scratchWrap.clientHeight);
    scratchDrawing = false;
  }
}
new ResizeObserver(resizeFoil).observe(scratchWrap);

/* ============================================================
   💞  REASONS FLIP CARDS
   ============================================================ */
const reasonsEl = document.getElementById("reasons");
CONFIG.reasons.forEach((text, i) => {
  const card = document.createElement("div");
  card.className = "flip";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", "Reason number " + (i + 1));
  card.innerHTML =
    '<div class="flip-inner">' +
      '<div class="face front">' +
        '<div class="heart-ico" aria-hidden="true">💗</div>' +
        '<div class="tag">Reason</div>' +
        '<div class="num grad">' + pad(i + 1) + '</div>' +
        '<div class="bunny flip-bunny" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="face back">' +
        '<div>' + text + '</div>' +
        '<div class="tiny">tap to close</div>' +
      '</div>' +
    '</div>';

  const toggle = () => {
    card.classList.toggle("flipped");
    if (card.classList.contains("flipped")) {
      const r = card.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 10, { power: 0.7 });
    }
  };
  card.addEventListener("click", toggle);
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
  const cardBunny = card.querySelector(".flip-bunny");
  if (cardBunny) cardBunny.innerHTML = BUNNY_HTML;
  reasonsEl.appendChild(card);
});

/* ============================================================
   ❤️‍🔥  LOVE-O-METER (hold my hand)
   ============================================================ */
const holdBtn = document.getElementById("holdBtn");
const meterFill = document.getElementById("meterFill");
const meterRead = document.getElementById("meterRead");
const meterBar = document.getElementById("meterBar");
const meterSign = document.getElementById("meterSign");
let holdTimer = null;
let meterValue = 0;
let meterFull = false;

function startHold() {
  if (meterFull || holdTimer) return;
  meterSign.classList.add("show");
  holdTimer = setInterval(() => {
    meterValue = Math.min(100, meterValue + 2);
    meterFill.style.width = meterValue + "%";
    meterBar.setAttribute("aria-valuenow", String(meterValue));
    meterSign.textContent = "Love-o-meter " + meterValue + "%";
    meterSign.classList.add("show");
    if (meterValue % 20 === 0) {
      hopBunny(meterBunny);
      blushBunny(meterBunny);
    }
    meterRead.textContent = meterValue < 100
      ? "Measuring… " + meterValue + "%"
      : "";
    if (meterValue >= 100) {
      stopHold();
      meterFull = true;
      meterFill.classList.add("infinite");
      meterSign.textContent = "Hiii Cutiee ∞ 💕";
      meterSign.classList.add("show");
      hopBunny(meterBunny);
      meterBunny.classList.add("happy", "blush");
      meterRead.textContent = "∞  —  there is no maximum, and there never will be. ♾️";
      const r = meterFill.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top, 46, { power: 1.5 });
    }
  }, 40);
}
function stopHold() {
  if (holdTimer) {
    clearInterval(holdTimer);
    holdTimer = null;
  }
}
holdBtn.addEventListener("pointerdown", e => {
  e.preventDefault();
  startHold();
});
["pointerup", "pointerleave", "pointercancel", "blur"].forEach(evt =>
  holdBtn.addEventListener(evt, stopHold)
);
holdBtn.addEventListener("keydown", e => {
  if (e.key === " " || e.key === "Enter") { e.preventDefault(); startHold(); }
});
holdBtn.addEventListener("keyup", stopHold);
window.addEventListener("blur", stopHold);

/* ============================================================
   💋  TAP THE BIG HEART
   ============================================================ */
const bigHeart = document.getElementById("bigHeart");
const kissCount = document.getElementById("kissCount");
let kisses = 0;

const kissReactions = [
  "💗 That one was for your laugh.",
  "💗 That one was for your eyes.",
  "💗 That one was for your kindness.",
  "💗 That one was for your hands.",
  "💗 That one was for your dreams.",
  "💗 That one was for your morning voice.",
  "💗 That one was for your hugs.",
  "∞ For everything else — I'd run out of words before I'd run out of kisses."
];
const kissReaction = document.getElementById("kissReaction");

bigHeart.addEventListener("click", () => {
  kisses++;
  kissCount.textContent = kisses.toLocaleString();
  kissReaction.textContent = kissReactions[Math.min(kisses - 1, kissReactions.length - 1)];
  kissReaction.classList.remove("pop");
  void kissReaction.offsetWidth;
  kissReaction.classList.add("pop");
  if (kissBunny) {
    if (kisses % 3 === 1) hopBunny(kissBunny);
    blushBunny(kissBunny, 1200);
    if (kisses % 5 === 0) showBubble(kissBunny, "Mwah! 😘", 1600);
  }
  const r = bigHeart.getBoundingClientRect();
  spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 22, { power: 1.15 });
});

/* ============================================================
   🔊  READ THE LETTER ALOUD
   ============================================================ */
const readAloudBtn = document.getElementById("readAloud");
let speaking = false;

readAloudBtn.addEventListener("click", () => {
  const synth = window.speechSynthesis;
  if (!synth) {
    readAloudBtn.textContent = "Voice not available";
    return;
  }
  if (speaking) {
    synth.cancel();
    speaking = false;
    readAloudBtn.textContent = "🔊 Read it to me";
    readAloudBtn.classList.remove("active");
    readAloudBtn.setAttribute("aria-pressed", "false");
    return;
  }
  const text = Array.from(document.querySelectorAll(".letter-p"))
    .map(p => p.textContent.trim())
    .join(" ");
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.88;
  utter.pitch = 1.04;
  utter.onend = utter.onerror = () => {
    speaking = false;
    readAloudBtn.textContent = "🔊 Read it to me";
    readAloudBtn.classList.remove("active");
    readAloudBtn.setAttribute("aria-pressed", "false");
  };
  synth.cancel();
  synth.speak(utter);
  speaking = true;
  readAloudBtn.textContent = "⏹ Stop reading";
  readAloudBtn.classList.add("active");
  readAloudBtn.setAttribute("aria-pressed", "true");
});

/* ============================================================
   🎵  MOONLIT WALTZ (no audio files needed)
   ============================================================ */
let audioCtx = null;
let musicTimer = null;
let musicOn = false;
let melodyStep = 0;
let nextNoteTime = 0;
let musicBus;

// Each 6/8 bar pairs a broken chord with six melody slots (0 lets notes ring).
const SCORE = [
  [[38, 45, 54, 61], [66, 0, 69, 73, 0, 0]],
  [[37, 45, 52, 59], [71, 0, 69, 64, 0, 66]],
  [[35, 42, 50, 57], [62, 0, 0, 66, 69, 0]],
  [[31, 43, 50, 59], [71, 0, 0, 0, 69, 67]],
  [[40, 47, 55, 62], [66, 0, 64, 67, 0, 71]],
  [[33, 45, 52, 61], [69, 0, 0, 64, 0, 0]],
  [[42, 45, 50, 57], [66, 0, 69, 74, 0, 73]],
  [[43, 50, 54, 59], [71, 0, 0, 69, 0, 71]],
  [[35, 42, 50, 57], [73, 0, 74, 78, 0, 76]],
  [[40, 47, 55, 62], [74, 0, 71, 67, 0, 0]],
  [[33, 45, 52, 61], [69, 0, 64, 66, 0, 64]],
  [[38, 45, 54, 61], [62, 0, 0, 0, 0, 0]]
];

function playNote(freq, when, duration, volume, type) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(volume, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(musicBus);
  osc.start(when);
  osc.stop(when + duration + 0.06);
}

function playPiano(note, when, volume) {
  const hz = 440 * 2 ** ((note - 69) / 12);
  playNote(hz, when, 3.4, volume, 'sine');
  playNote(hz * 2.002, when, 1.4, volume * 0.26, 'sine');
  playNote(hz * 3.006, when, 0.65, volume * 0.09, 'sine');
}

function scheduleMelody() {
  const now = audioCtx.currentTime;
  nextNoteTime = Math.max(now, nextNoteTime);
  while (nextNoteTime < now + 0.15) {
    const [chord, lead] = SCORE[Math.floor(melodyStep / 6)];
    const slot = melodyStep % 6;
    const key = [0, 1, 2, 3, 2, 1][slot];
    playPiano(chord[key], nextNoteTime, slot === 0 ? 0.064 : 0.032);
    if (lead[slot]) playPiano(lead[slot], nextNoteTime + 0.018, slot % 3 ? 0.068 : 0.086);
    melodyStep = (melodyStep + 1) % (SCORE.length * 6);
    nextNoteTime += 0.32;
  }
}

const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

async function enableAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  try {
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state !== 'running') await audioCtx.resume();
    return audioCtx.state === 'running';
  } catch {
    return false;
  }
}

let lastChirp = -Infinity;
async function playBunnyChirp() {
  if (!await enableAudio()) return;
  const now = audioCtx.currentTime;
  if (now - lastChirp < 0.24) return;
  lastChirp = now;
  const pitch = 580 + Math.random() * 140;
  for (const [delay, start, peak, end] of [[0, 1, 1.65, 1.25], [0.135, 1.18, 1.85, 0.88]]) {
    const t = now + delay;
    const voice = audioCtx.createOscillator();
    const volume = audioCtx.createGain();
    voice.type = 'triangle';
    voice.frequency.setValueAtTime(pitch * start, t);
    voice.frequency.exponentialRampToValueAtTime(pitch * peak, t + 0.045);
    voice.frequency.exponentialRampToValueAtTime(pitch * end, t + 0.12);
    volume.gain.setValueAtTime(0, t);
    volume.gain.linearRampToValueAtTime(0.095, t + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    voice.connect(volume).connect(audioCtx.destination);
    voice.start(t);
    voice.stop(t + 0.14);
  }
}

async function toggleMusic() {
  if (!await enableAudio()) {
    musicLabel.textContent = 'Music unavailable';
    return;
  }

  musicOn = !musicOn;
  musicToggle.classList.toggle("playing", musicOn);
  musicToggle.setAttribute("aria-pressed", String(musicOn));

  if (musicOn) {
    musicLabel.textContent = "Pause our melody";
    musicBus = audioCtx.createGain();
    musicBus.connect(audioCtx.destination);
    nextNoteTime = audioCtx.currentTime + 0.04;
    scheduleMelody();
    musicTimer = setInterval(scheduleMelody, 75);
  } else {
    musicLabel.textContent = "Play our melody";
    clearInterval(musicTimer);
    musicBus.gain.setTargetAtTime(0, audioCtx.currentTime, 0.025);
    musicTimer = null;
  }
}
musicToggle.addEventListener("click", toggleMusic);

/* ============================================================
   💍  THE FINAL QUESTION
   ============================================================ */
const ask = document.getElementById("ask");
const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");
const answer = document.getElementById("answer");

const MAYBE_TEXTS = [
  "Let me think…",
  "Hmm, tempting…",
  "Are you sure? 🥺",
  "Okay fine — YES 🥰"
];
let dodges = 0;
let surrendered = false;
let lastDodge = 0;

const ASK_TAUNTS = [
  "Pick the pink one 💍",
  "Hehe, too slow 🙈",
  "Nice try 😜",
  "The bunny says yes 🐰"
];

function dodgeMaybe() {
  if (surrendered) return;

  const now = performance.now();
  if (now - lastDodge < 320) return;
  lastDodge = now;

  if (askBunny) {
    hopBunny(askBunny);
    showBubble(askBunny, ASK_TAUNTS[Math.min(dodges, ASK_TAUNTS.length - 1)], 1800);
  }

  if (!maybeBtn.classList.contains("dodging")) {
    const box = ask.getBoundingClientRect();
    const b = maybeBtn.getBoundingClientRect();
    maybeBtn.classList.add("dodging");
    maybeBtn.style.left = (b.left - box.left) + "px";
    maybeBtn.style.top = (b.top - box.top) + "px";
  }

  dodges++;
  const idx = Math.min(dodges, MAYBE_TEXTS.length - 1);
  maybeBtn.textContent = MAYBE_TEXTS[idx];
  const x = Math.round(Math.random() * 100);
  maybeBtn.style.left = `${x}%`;
  maybeBtn.style.transform = `translateX(-${x}%) scale(${Math.max(0.8, 1 - dodges * 0.09)})`;
  maybeBtn.style.top = `${Math.round(Math.random() * 12)}px`;

  if (idx === MAYBE_TEXTS.length - 1) {
    surrendered = true;
    maybeBtn.classList.add("surrender");
  }
}

maybeBtn.addEventListener("pointerenter", e => {
  if (e.pointerType === "mouse") dodgeMaybe();
});
maybeBtn.addEventListener("click", () => {
  if (surrendered) sayYes();
  else dodgeMaybe();
});

function makePostcard(moment) {
  const card = document.getElementById('keepsake');
  const c = card.getContext('2d');
  const sky = c.createLinearGradient(0, 0, 0, card.height);
  sky.addColorStop(0, '#cfcaff');
  sky.addColorStop(.52, '#ffdaeb');
  sky.addColorStop(1, '#fff5e9');
  c.fillStyle = sky;
  c.fillRect(0, 0, card.width, card.height);
  const oval = (x, y, w, h, color, angle = 0) => {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
    c.fill();
  };
  c.textAlign = 'center';
  const line = (text, y, font, color = '#65375e') => {
    c.fillStyle = color;
    c.font = font;
    c.fillText(text, 540, y, 920);
  };
  line('✦    O U R   F O R E V E R    ✦', 140, 'bold 36px Georgia');
  line('We said yes!', 305, 'italic bold 128px Georgia');
  line('♥', 515, '120px Georgia', '#db3972');
  for (const side of [-1, 1]) {
    c.save();
    c.translate(540 + side * 163, 685);
    c.rotate(side * .14);
    for (const ear of [-1, 1]) {
      oval(ear * 76, -146, 43, 121, '#fffdf9', ear * .17);
      oval(ear * 76, -146, 22, 91, '#ffb9cd', ear * .17);
    }
    oval(0, 0, 163, 137, '#fffdf9');
    for (const eye of [-1, 1]) {
      oval(eye * 58, -7, 11, 16, '#542e48');
      oval(eye * 93, 30, 29, 16, '#ffaac0');
    }
    oval(0, 16, 12, 8, '#ae5576');
    c.restore();
  }
  for (let x = 0; x <= 1080; x += 135) {
    oval(x, 895, 152, 110 + 65 * Math.cos(x / 172), '#fff9f5');
  }
  c.fillStyle = '#fff9f5';
  c.fillRect(0, 895, 1080, 455);
  const names = `${CONFIG.herName} & ${CONFIG.yourName}`;
  const stamp = moment.toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' });
  line(names, 1005, 'italic bold 76px Georgia');
  line(stamp, 1100, '42px Georgia');
  line('My favourite place is next to you.', 1230, 'italic 52px Georgia', '#a63867');
  card.setAttribute('aria-label', `We said yes! ${names}, ${stamp}. My favourite place is next to you.`);
  document.getElementById('saveCard').href = card.toDataURL('image/png');
}

function sayYes() {
  ask.style.display = "none";
  makePostcard(new Date());
  answer.classList.add("show");
  answer.scrollIntoView({ behavior: "smooth", block: "center" });

  // bunny celebration: a happy crowd + a little parade
  if (yesBunny) { yesBunny.classList.add("happy", "blush"); hopBunny(yesBunny); }
  [0, 700, 1500].forEach(delay => setTimeout(paradeBunny, delay));
  setTimeout(() => {
    spawnBurst(window.innerWidth / 2, window.innerHeight * 0.4, 40, { power: 1.4 });
  }, 400);

  // A few seconds of heart fireworks
  const celebrate = () => {
    const x = window.innerWidth * (0.15 + Math.random() * 0.7);
    const y = window.innerHeight * (0.15 + Math.random() * 0.55);
    spawnBurst(x, y, 34, { power: 1.6 });
  };
  celebrate();
  celebrate();
  let shots = 0;
  const fireworks = setInterval(() => {
    celebrate();
    if (++shots >= 9) clearInterval(fireworks);
  }, 380);

  if (!musicOn) toggleMusic();
}

yesBtn.addEventListener("click", sayYes);
yesBtn.addEventListener("pointerenter", () => {
  maybeBtn.style.transform = maybeBtn.classList.contains("dodging")
    ? maybeBtn.style.transform
    : "scale(0.96)";
});

/* ============================================================
   🚀  START THE SCRATCH CARD (after everything is bound)
   ============================================================ */
function initScratch() {
  if (!scratchSize()) {
    setTimeout(initScratch, 200);
    return;
  }
  paintFoil();
}
initScratch();