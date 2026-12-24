// @ts-nocheck
const SITE_CONFIG = {
  password: "09142026",
  masterPassword: "200717",
  unlockDateISO: "2026-12-25",
  chapter5Password: "081707",
  confessionDateISO: "2026-09-14",
  welcomeMessage: "Merry Christmas, Jennine! Ready to go back to where everything started? ♡",
  wrongPasswordMessages: [
    "Hmm, hint your at the beach :P",
    "Think back to September ♡",
    "Almost! Try the date I confessed again (MMDDYYYY) ✨",
    "Ayy! hindi alam? hayst...",
    "Wag na ngaaa",
    "Oh wag mona hulaan, di ka naman si jennine ih",
    "..."
  ],
  luckyCharmQuotes: [
    "🐞 Lucky Charm: Every petal here is for you!",
    "✨ Miraculous hint: Sept 14, 2026 ♡",
    "🌻 Tikki says: You're already doing great, Jennine!",
    "🩵 Pound it! Ready to unlock your scrapbook?"
  ]
};

const ANSWER_TRACKING = {
  formspreeEndpoint: "https://formspree.io/f/mjyryddb",
  storageKey: "jennine_courtship_answer_v1"
};
const READ_CHAPTERS_KEY = "jennine_read_chapters_v1";

const OPEN_WHEN_ENVELOPES = [
  { icon: "🌙", label: "Open when you're having a long day", message: "Take a slow breath, Jennine. You've already gotten through so much, and you don't have to carry everything all at once. Rest easy tonight—I'm always rooting for you ♡" },
  { icon: "🌷", label: "Open when you doubt yourself", message: "You are kinder, brighter, and more capable than you give yourself credit for. Even on days you feel unsure, the person you are is genuinely worth admiring." },
  { icon: "🎄", label: "Open when you want a Christmas wish", message: "Merry Christmas, Jennine! I hope this holiday brings you calm days, warm smiles, and little bright moments—and I'm always cheering you on quietly. ♡" }
];

const REASONS_I_ADORE_YOU = [
  { icon: "😊", title: "Your Smile", text: "Whenever you smile, it effortlessly brightens my entire mood—even on the longest, most tiring days." },
  { icon: "🌷", title: "Your Genuine Personality", text: "You never try to be anyone other than yourself, and that authenticity is one of the rarest things about you." },
  { icon: "💬", title: "The Way You Talk", text: "Whether you're telling a random story or sharing how your day went, I always find myself genuinely interested in every word." },
  { icon: "🤍", title: "Your Kindness", text: "The gentle, thoughtful way you treat the people around you says so much about the kind of heart you have." },
  { icon: "✨", title: "The Little Things You Do", text: "Your small expressions, your laugh, and the habits you don't even notice are the exact details that have stuck with me since Grade 11." },
  { icon: "☀️", title: "When I'm With You, My Days Feel Very Special", text: "When I'm with you, my days feel very special—like kahit pagod ako or sobrang gulo ng school, biglang nagiging magaan ang lahat. Iba talaga kapag ikaw kasama ko VHAHAHA." },
  { icon: "🩵", title: "The Happiness When We Talk", text: "Every conversation with you leaves me grateful that I got the chance to know you better." }
];

const PHOTOBOOTH_ALBUM = {
  cover: "assets/images/photobooth.jpg",
  date: "December 12, 2026 • SM San Pablo",
  caption: "Our very first photobooth together (and my first photobooth with you) ♡",
  items: [
    { type: "video", src: "assets/videos/photobooth.mp4", poster: "assets/images/photobooth.jpg" },
    { type: "image", src: "assets/images/photobooth.jpg" },
    { type: "image", src: "assets/images/photobooth-2.jpg" },
    { type: "image", src: "assets/images/photobooth-3.jpg" },
    { type: "image", src: "assets/images/photobooth-4.jpg" }
  ]
};

const JENGA_ALBUM = {
  cover: "assets/images/pic-6-jenga-tiktok.jpg",
  date: "November 29, 2026 • At Your House",
  caption: "That time we played Jenga where the winner drew 2 lines on the loser's face, then took a pic & our first TikTok together!",
  items: [
    { type: "video", src: "assets/videos/jenga-1.mov", poster: "assets/images/pic-5-jenga-tiktok.jpg", rotateDeg: -90 },
    { type: "video", src: "assets/videos/jenga-2.mov", poster: "assets/images/pic-5-jenga-tiktok.jpg", rotateDeg: -90 },
    { type: "video", src: "assets/videos/jenga-3.mov", poster: "assets/images/pic-5-jenga-tiktok.jpg" },
    { type: "image", src: "assets/images/pic-5-jenga-tiktok.jpg" },
    { type: "image", src: "assets/images/pic-6-jenga-tiktok.jpg" }
  ]
};

const MEMORY_CARDS = [
  { cover: "assets/images/pic-1-birthday.jpg", date: "October 3, 2026", sticker: "17th Birthday 💐", caption: "Our first picture together, on your 17th birthday when I first gave you flowers ♡", extraPhotos: ["assets/images/pic-1-birthday.jpg", "assets/images/pic-2-birthday.jpeg", "assets/images/pic-3-birthday.jpg", "assets/images/pic-4-birthday.jpg", "assets/images/pic-5-birthday.jpg"] },
  { cover: "assets/images/pic-2-classmates.jpg", date: "October 16, 2026", sticker: "random", caption: "Ewan ko biglaan na picture VHAHAHAHA", extraPhotos: ["assets/images/pic-2-classmates.jpg", "assets/images/pic-3-classmates.JPG", "assets/images/pic-4-classmates.JPG", "assets/images/pic-5-classmates.jpg"] },
  { cover: "assets/images/pic-3-gatid-segunda.jpg", date: "October 25, 2026 • Gatd & Segunda", sticker: "unexpected invite 🩵", caption: "Gulat talaga ako non at biglaan na napapunta tayo sa segundas, pero sulit naman (thanks tita)", extraPhotos: ["assets/images/pic-1-gatid-segunda.jpg", "assets/images/pic-2-gatid-segunda.jpg", "assets/images/pic-3-gatid-segunda.jpg", "assets/images/pic-4-gatid-segunda.jpg", "assets/images/pic-5-gatid-segunda.jpg"] },
  { cover: "assets/images/pic-4-cpar.jpg", date: "November 20, 2026 • CPAR Performance", sticker: "Katitibo ✨", caption: "Panalo sa mga kaklase, kung hindi nila sinabi na mag picture tayo edi wala tayong picture", extraPhotos: ["assets/images/pic-4-cpar.jpg"] },
  { cover: "assets/images/pic-5-jenga-tiktok.jpg", date: "November 29, 2026", sticker: "Jenga & TikTok 🎬", caption: "That time we played Jenga where the winner drew 2 lines on the loser's face, then took a pic & our first TikTok together! (nangdaya ka)", isJengaAlbum: true, extraPhotos: ["assets/images/pic-5-jenga-tiktok.jpg"] },
  { cover: "assets/images/pic-6-fuzzy-flowers.jpeg", date: "December 11, 2026 • Night", sticker: "courtship 🐞", caption: "The moment I gave you a handmade fuzzy-wire flowers at night and told you I'm going to court you.", extraPhotos: ["assets/images/pic-6-fuzzy-flowers.jpeg", "assets/images/pic-7-fuzzy-flowers.jpeg"] }
];

const FLYING_MINI_PHOTOS = [
  "assets/images/photobooth.jpg", "assets/images/photobooth-2.jpg", "assets/images/photobooth-3.jpg",
  "assets/images/pic-1-birthday.jpg", "assets/images/pic-2-classmates.jpg", "assets/images/pic-3-gatid-segunda.jpg",
  "assets/images/pic-4-cpar.jpg", "assets/images/pic-5-jenga-tiktok.jpg", "assets/images/pic-6-fuzzy-flowers.jpeg"
];

// 10 distinct, non-repeating designs for Pages 1–10
const PAGES_1_TO_10_DESIGNS = [
  {
    themeClass: "sp-p01-sunbeam",
    cornerBadge: "🌻 Sunbeam Notes",
    stickers: [
      { glyph: "🌻", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "☀️", posClass: "stk-tr", animClass: "stk-float-soft" },
      { glyph: "💛", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🌼", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🌻", "☀️", "💛", "🌼"]
  },
  {
    themeClass: "sp-p02-mint-polaroid",
    cornerBadge: "🌿 Mint Polaroid",
    stickers: [
      { glyph: "🌿", posClass: "stk-tl", animClass: "stk-float-soft" },
      { glyph: "📷", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "🍃", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "💚", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🌿", "📷", "🍃", "💚"]
  },
  {
    themeClass: "sp-p03-peach-stamp",
    cornerBadge: "🍑 Air Mail Stamp",
    stickers: [
      { glyph: "✉️", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "🍑", posClass: "stk-tr", animClass: "stk-float-soft" },
      { glyph: "📮", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🧡", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["✉️", "🍑", "📮", "🧡"]
  },
  {
    themeClass: "sp-p04-sky-blueprint",
    cornerBadge: "🩵 Cyan Sketchbook",
    stickers: [
      { glyph: "🩵", posClass: "stk-tl", animClass: "stk-pulse" },
      { glyph: "✏️", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "☁️", posClass: "stk-bl", animClass: "stk-float-soft" },
      { glyph: "💧", posClass: "stk-br", animClass: "stk-twinkle" }
    ],
    slotStickers: ["🩵", "✏️", "☁️", "💧"]
  },
  {
    themeClass: "sp-p05-berry-grid",
    cornerBadge: "🍓 Berry Grid",
    stickers: [
      { glyph: "🍓", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "🎀", posClass: "stk-tr", animClass: "stk-float-soft" },
      { glyph: "🍒", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "💗", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🍓", "🎀", "🍒", "💗"]
  },
  {
    themeClass: "sp-p06-matcha-kraft",
    cornerBadge: "🍵 Matcha Kraft",
    stickers: [
      { glyph: "🍵", posClass: "stk-tl", animClass: "stk-float-soft" },
      { glyph: "📌", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "🌱", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🤎", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🍵", "📌", "🌱", "🤎"]
  },
  {
    themeClass: "sp-p07-lilac-dream",
    cornerBadge: "🪻 Lilac Dream",
    stickers: [
      { glyph: "🪻", posClass: "stk-tl", animClass: "stk-float-soft" },
      { glyph: "🦋", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "🔮", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "💜", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🪻", "🦋", "🔮", "💜"]
  },
  {
    themeClass: "sp-p08-frost-winter",
    cornerBadge: "❄️ Frosty Window",
    stickers: [
      { glyph: "❄️", posClass: "stk-tl", animClass: "stk-spin-slow" },
      { glyph: "☃️", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "🧊", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "💎", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["❄️", "☃️", "🧊", "💎"]
  },
  {
    themeClass: "sp-p09-terracotta-zine",
    cornerBadge: "🏺 Terracotta Zine",
    stickers: [
      { glyph: "🏺", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "🍂", posClass: "stk-tr", animClass: "stk-float-soft" },
      { glyph: "🕯️", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "📜", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🏺", "🍂", "🕯️", "📜"]
  },
  {
    themeClass: "sp-p10-candy-stripe",
    cornerBadge: "🍬 Candy Carnival",
    stickers: [
      { glyph: "🍬", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "🎡", posClass: "stk-tr", animClass: "stk-spin-slow" },
      { glyph: "🍭", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🎠", posClass: "stk-br", animClass: "stk-float-soft" }
    ],
    slotStickers: ["🍬", "🎡", "🍭", "🎠"]
  }
];

const SCRAPBOOK_SPECIAL_PAGES = [
  ...Array.from({ length: 10 }, (_, p) => {
    const pageNumber = p + 1;
    const n = String(pageNumber).padStart(2, "0");
    const design = PAGES_1_TO_10_DESIGNS[p];
    return {
      pageNumber,
      id: `special-page-${pageNumber}`,
      ...design,
      cornerBadge: `${design.cornerBadge} • Page ${pageNumber}`,
      photos: [1, 2, 3, 4].map((slot) => `assets/images/sb-p${n}-${slot}.jpg`)
    };
  }),
  {
    pageNumber: 11,
    id: "forever-and-always",
    themeClass: "sp-gold sp-wedding",
    cornerBadge: "💍 Forever & Always • Page 11",
    stickers: [
      { glyph: "💍", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "🕊️", posClass: "stk-tr", animClass: "stk-float-soft" },
      { glyph: "🥂", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🤍", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["💍", "✨", "🕊️", "♡"],
    photos: [
      "assets/images/sb-p11-1.jpg",
      "assets/images/sb-p11-2.jpg",
      "assets/images/sb-p11-3.jpg",
      "assets/images/sb-p11-4.jpg"
    ]
  },
  {
    pageNumber: 12,
    id: "velvet-reel",
    themeClass: "sp-cinema",
    cornerBadge: "🎬 Velvet Reel • Page 12",
    stickers: [
      { glyph: "🎬", posClass: "stk-tl", animClass: "stk-bob" },
      { glyph: "⭐", posClass: "stk-tr", animClass: "stk-spin-slow" },
      { glyph: "🎞️", posClass: "stk-bl", animClass: "stk-twinkle" },
      { glyph: "🌙", posClass: "stk-br", animClass: "stk-float-soft" }
    ],
    slotStickers: ["🎥", "✨", "🌟", "💫"],
    photos: [
      "assets/images/sb-p12-1.jpg",
      "assets/images/sb-p12-2.jpg",
      "assets/images/sb-p12-3.jpg",
      "assets/images/sb-p12-4.jpg"
    ]
  },
  {
    pageNumber: 13,
    id: "blossom-arch",
    themeClass: "sp-arch",
    cornerBadge: "🌷 Blossom Arch • Page 13",
    stickers: [
      { glyph: "🌷", posClass: "stk-tl", animClass: "stk-float-soft" },
      { glyph: "🐞", posClass: "stk-tr", animClass: "stk-bob" },
      { glyph: "🌸", posClass: "stk-bl", animClass: "stk-spin-slow" },
      { glyph: "🎀", posClass: "stk-br", animClass: "stk-pulse" }
    ],
    slotStickers: ["🌺", "♡", "🐞", "🌷"],
    photos: [
      "assets/images/sb-p13-1.jpg",
      "assets/images/sb-p13-2.jpg",
      "assets/images/sb-p13-3.jpg",
      "assets/images/sb-p13-4.jpg"
    ]
  }
];

let lightboxPhotos = [];
let lightboxIdx = 0;
let lightboxAutoTimer = null;
let lightboxAutoPaused = true;

let flipbookTotalLeaves = 0;
let currentFlipIndex = 0;
let autoFlipTimer = null;
let isAutoFlipping = false;
let flipStateRenderer = null;
let hydrateFlipbookWindow = null;

let clickAudioCtx = null;
let sfxEnabled = true;
let fxMode = "full";
let showViewFn = null;
let unlockCountdownTimer = null;
const gallerySlideControllers = [];

document.addEventListener("DOMContentLoaded", () => {
  setupSfxToggle();
  setupFxToggle();
  setupButtonSounds();
  setupLuckyCharmEasterEgg();
  createFloatingParticles();
  createFlyingMiniPhotos();
  applyFxMode();
  renderReadCheckmarks();
  updateDaysCounter();
  updateReadingProgressBar(0);
  setupUnlockCountdown();
  renderEnvelopes();
  renderReasons();
  renderMemoryGallery();
  initPureScrapbookFlipbook();
  setupMemoryPins();
  setupPasswordGate();
  setupChapter5Gate();
  setupCouponCards();
  setupCopyLinkBtn();
  setupNavigation();
  setupMusicPlayer();
  setupFuzzyVideoReplay();
  setupProposalButtons();
  setupNoteForm();
  setupLightbox();
  setupVisibilityPause();
});

function getUnlockTargetMs() {
  return new Date(`${SITE_CONFIG.unlockDateISO}T00:00:00+08:00`).getTime();
}

function isChristmasUnlocked() {
  return Date.now() >= getUnlockTargetMs();
}

function setupUnlockCountdown() {
  const el = document.getElementById("unlock-countdown");
  if (!el) return;
  const targetMs = getUnlockTargetMs();

  function tick() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      el.textContent = "🎄 Unlocked! The Christmas passcode is active ♡";
      clearInterval(unlockCountdownTimer);
      unlockCountdownTimer = null;
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    el.textContent = `🎄 Unlocks in ${days}d : ${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
  }

  tick();
  clearInterval(unlockCountdownTimer);
  unlockCountdownTimer = setInterval(tick, 1000);
}

function applyMediaRotation(el, rotateDeg) {
  const deg = Number(rotateDeg) || 0;
  if (!deg) return;
  el.style.transformOrigin = "center center";
  el.style.transform = `rotate(${deg}deg)`;
  if (Math.abs(deg % 180) === 90) el.style.scale = "0.72";
}

function updateReadingProgressBar(viewIndex) {
  const bar = document.getElementById("reading-progress-bar");
  if (!bar) return;
  const pct = Math.max(8, Math.min(100, ((viewIndex + 1) / 7) * 100));
  bar.style.width = `${pct}%`;
}

function setupSfxToggle() {
  const btn = document.getElementById("sfx-toggle-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btn.textContent = sfxEnabled ? "🔔 SFX" : "🔕 Muted";
    btn.classList.toggle("is-muted", !sfxEnabled);
  });
}

function setupFxToggle() {
  const btn = document.getElementById("fx-toggle-btn");
  if (!btn) return;
  const order = ["full", "lite", "off"];
  const labels = { full: "❄️ FX", lite: "✨ Lite", off: "🚫 Off" };
  btn.textContent = labels[fxMode];
  btn.addEventListener("click", () => {
    fxMode = order[(order.indexOf(fxMode) + 1) % order.length];
    btn.textContent = labels[fxMode];
    applyFxMode();
  });
}

function applyFxMode(forceOff = false) {
  const particles = document.getElementById("floating-particles");
  const minis = document.getElementById("flying-mini-photos");
  const effectiveMode = forceOff ? "off" : fxMode;
  if (particles) particles.classList.toggle("hidden", effectiveMode === "off");
  if (minis) minis.classList.toggle("hidden", effectiveMode !== "full");
}

function syncGallerySlideshowActivity() {
  const memoriesActive = document.getElementById("view-memories")?.classList.contains("active-view");
  const active = Boolean(memoriesActive && !document.hidden);
  gallerySlideControllers.forEach((ctrl) => ctrl.setActive(active));
}

function setupVisibilityPause() {
  document.addEventListener("visibilitychange", () => {
    const hidden = document.hidden;
    document.querySelectorAll(".mini-flying-polaroid, .particle, .aurora-blob").forEach((el) => {
      el.style.animationPlayState = hidden ? "paused" : "running";
    });
    if (hidden) {
      clearInterval(autoFlipTimer);
      autoFlipTimer = null;
      clearInterval(lightboxAutoTimer);
      lightboxAutoTimer = null;
    }
    syncGallerySlideshowActivity();
  });
}

function renderReadCheckmarks() {
  let readSet = new Set();
  try { readSet = new Set(JSON.parse(localStorage.getItem(READ_CHAPTERS_KEY) || "[]")); } catch (_) {}
  document.querySelectorAll("[data-read-badge]").forEach((badge) => {
    const viewId = badge.getAttribute("data-read-badge");
    badge.classList.toggle("hidden", !readSet.has(viewId));
  });
}

function markChapterRead(viewId) {
  if (!viewId || viewId === "view-home") return;
  try {
    const arr = JSON.parse(localStorage.getItem(READ_CHAPTERS_KEY) || "[]");
    if (!arr.includes(viewId)) {
      arr.push(viewId);
      localStorage.setItem(READ_CHAPTERS_KEY, JSON.stringify(arr));
    }
  } catch (_) {}
  renderReadCheckmarks();
}

function playAestheticClick(variant = "soft") {
  if (!sfxEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!clickAudioCtx) clickAudioCtx = new AudioCtx();
    if (clickAudioCtx.state === "suspended") clickAudioCtx.resume().catch(() => {});
    const now = clickAudioCtx.currentTime;
    const freqs = variant === "chime" ? [587.33, 880] : [520];
    freqs.forEach((freq, idx) => {
      const osc = clickAudioCtx.createOscillator();
      const gain = clickAudioCtx.createGain();
      osc.type = variant === "chime" ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.2);
      osc.connect(gain);
      gain.connect(clickAudioCtx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.22);
    });
  } catch (_) {}
}

function setupButtonSounds() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    const isSpecial = btn.id === "btn-yes" || btn.id === "btn-send-note" || btn.closest("#password-form") || btn.closest("#ch5-password-form");
    playAestheticClick(isSpecial ? "chime" : "soft");
  }, true);
}

function setupLuckyCharmEasterEgg() {
  const scene = document.getElementById("lock-scene");
  const quoteEl = document.getElementById("lucky-charm-quote");
  if (!scene || !quoteEl) return;
  let tapCount = 0;
  scene.addEventListener("click", () => {
    quoteEl.textContent = SITE_CONFIG.luckyCharmQuotes[tapCount++ % SITE_CONFIG.luckyCharmQuotes.length];
    scene.classList.remove("charm-pop");
    void scene.offsetWidth;
    scene.classList.add("charm-pop");
    playAestheticClick("chime");
  });
}

function typewriteToast(el, text) {
  el.textContent = "";
  el.classList.remove("hidden");
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text.charAt(i++);
    if (i >= text.length) {
      clearInterval(timer);
      setTimeout(() => el.classList.add("hidden"), 4500);
    }
  }, 34);
}

function createFloatingParticles() {
  const container = document.getElementById("floating-particles");
  const symbols = ["♡", "✨", "❄️", "🩵", "🌷", "🐞"];
  const count = window.innerWidth <= 768 ? 10 : 18;
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "particle";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.fontSize = `${14 + Math.random() * 12}px`;
    span.style.animationDuration = `${14 + Math.random() * 13}s`;
    span.style.animationDelay = `${Math.random() * 9}s`;
    container.appendChild(span);
  }
}

function createFlyingMiniPhotos() {
  const layer = document.getElementById("flying-mini-photos");
  if (!layer) return;
  FLYING_MINI_PHOTOS.slice(0, 6).forEach((src, i) => {
    const card = document.createElement("div");
    card.className = "mini-flying-polaroid";
    card.style.left = `${10 + ((i * 16) % 80)}%`;
    card.style.animationDuration = `${20 + (i % 3) * 4}s`;
    card.style.animationDelay = `${i * 3.1}s`;
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => card.remove();
    card.appendChild(img);
    layer.appendChild(card);
  });
}

function updateDaysCounter() {
  const pill = document.getElementById("days-counter-pill");
  if (!pill) return;
  const startDate = new Date(`${SITE_CONFIG.confessionDateISO}T00:00:00+08:00`);
  const now = new Date();
  const days = Math.max(0, Math.floor((now.getTime() - startDate.getTime()) / 86400000));
  pill.textContent = days === 0 ? "🩵 Today is September 14, 2026 — where it all began" : days === 1 ? "🩵 1 day since September 14, 2026" : `🩵 ${days} days since September 14, 2026`;
}

function setupMemoryPins() {
  document.querySelectorAll(".memory-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      const target = pin.getAttribute("data-target");
      const album = pin.getAttribute("data-album");
      if (target && showViewFn) showViewFn(target);
      else if (album !== null) window.openMemoryAlbum(album === "photobooth" || album === "jenga" ? album : Number(album));
    });
  });
}

function renderEnvelopes() {
  const grid = document.getElementById("envelopes-grid");
  const reader = document.getElementById("envelope-reader");
  const readerTitle = document.getElementById("envelope-reader-title");
  const readerBody = document.getElementById("envelope-reader-body");
  const closeBtn = document.getElementById("envelope-close-btn");
  if (!grid) return;

  grid.innerHTML = OPEN_WHEN_ENVELOPES.map((env, index) => `
    <button type="button" class="envelope-card" data-env-index="${index}">
      <span class="envelope-icon">${env.icon}</span>
      <span class="envelope-label">${env.label}</span>
    </button>
  `).join("");

  grid.querySelectorAll(".envelope-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = OPEN_WHEN_ENVELOPES[Number(card.getAttribute("data-env-index"))];
      if (!item) return;
      readerTitle.textContent = `${item.icon} ${item.label}`;
      readerBody.textContent = item.message;
      reader.classList.remove("hidden");
    });
  });
  closeBtn.addEventListener("click", () => reader.classList.add("hidden"));
}

function renderReasons() {
  document.getElementById("reasons-container").innerHTML = REASONS_I_ADORE_YOU.map((item) => `
    <div class="reason-card">
      <div class="reason-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </div>
  `).join("");
}

function attachFastCardSlideshow(stageEl, mediaItems, altText, intervalMs = 2200, onAllFailed = null) {
  const normalized = (mediaItems || []).map((entry) => (typeof entry === "string" ? { type: "image", src: entry } : entry)).filter((e) => e && e.src);
  const seen = new Set();
  const uniqueItems = normalized.filter((item) => {
    const key = `${item.type}:${item.src}:${item.rotateDeg || 0}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (!stageEl || !uniqueItems.length) return;

  stageEl.innerHTML = "";
  const loadedSlides = [];
  let activePos = 0;
  let failedCount = 0;
  let isActive = false;
  let timer = null;

  function showSlideAt(pos) {
    if (!loadedSlides.length) return;
    activePos = ((pos % loadedSlides.length) + loadedSlides.length) % loadedSlides.length;
    loadedSlides.forEach((entry, idx) => {
      const isCurrent = idx === activePos;
      entry.el.classList.toggle("is-card-active", isCurrent);
      if (entry.type === "video") {
        if (isCurrent && isActive) { entry.el.muted = true; entry.el.play().catch(() => {}); }
        else entry.el.pause();
      }
    });
  }

  uniqueItems.forEach((item) => {
    if (item.type === "video") {
      const vid = document.createElement("video");
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.className = "card-cycle-video";
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "none";
      applyMediaRotation(vid, item.rotateDeg);
      loadedSlides.push({ type: "video", el: vid });
      stageEl.appendChild(vid);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = altText;
      img.className = "card-cycle-img";
      img.loading = "lazy";
      applyMediaRotation(img, item.rotateDeg);
      img.addEventListener("load", () => {
        if (!loadedSlides.some((s) => s.el === img)) loadedSlides.push({ type: "image", el: img });
        if (loadedSlides[activePos]?.el === img) showSlideAt(activePos);
      });
      img.addEventListener("error", () => {
        img.remove();
        if (++failedCount === uniqueItems.filter((x) => x.type === "image").length && loadedSlides.every((s) => s.type === "video") && typeof onAllFailed === "function") onAllFailed();
      });
      stageEl.appendChild(img);
    }
  });

  showSlideAt(0);

  function setActive(nextActive) {
    isActive = nextActive;
    clearInterval(timer);
    timer = null;
    if (!isActive) {
      loadedSlides.forEach((s) => { if (s.type === "video") s.el.pause(); });
      return;
    }
    showSlideAt(activePos);
    if (uniqueItems.length > 1) {
      timer = setInterval(() => {
        const cur = loadedSlides[activePos];
        if (cur && cur.type === "video" && !cur.el.paused && !cur.el.ended) return;
        showSlideAt(activePos + 1);
      }, intervalMs);
    }
  }

  gallerySlideControllers.push({ setActive });
}

function renderMemoryGallery() {
  const container = document.getElementById("gallery-container");
  if (!container) return;

  const featuredCard = document.querySelector(".featured-polaroid");
  if (featuredCard) {
    const oldImg = featuredCard.querySelector("img");
    if (oldImg) {
      const stage = document.createElement("div");
      stage.className = "card-photo-stage";
      oldImg.replaceWith(stage);
      attachFastCardSlideshow(stage, PHOTOBOOTH_ALBUM.items, PHOTOBOOTH_ALBUM.caption, 2200, () => { featuredCard.style.display = "none"; });
    }
  }

  container.innerHTML = "";
  MEMORY_CARDS.forEach((mem, idx) => {
    const isJenga = Boolean(mem.isJengaAlbum);
    const cardMedia = isJenga ? JENGA_ALBUM.items : [mem.cover, ...(mem.extraPhotos || [])];
    const card = document.createElement("div");
    card.className = "polaroid-frame";
    card.innerHTML = `
      <div class="polaroid-tape"></div>
      ${mem.sticker ? `<span class="polaroid-sticker sticker-cyan">${mem.sticker}</span>` : ""}
      <div class="card-photo-stage"></div>
      <div class="polaroid-caption">
        <span class="date-stamp">${mem.date}</span>
        <p>${mem.caption}</p>
      </div>
    `;
    attachFastCardSlideshow(card.querySelector(".card-photo-stage"), cardMedia, mem.caption, 2200, () => card.remove());
    card.addEventListener("click", () => openMemoryAlbum(isJenga ? "jenga" : idx));
    container.appendChild(card);
  });
}

function openScrapbookPageLightbox(pagePhotos, startIndex, pageNumber) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox || !Array.isArray(pagePhotos) || !pagePhotos.length) return;

  lightboxPhotos = pagePhotos.map((src) => ({ type: "image", src }));
  lightboxIdx = Math.max(0, Math.min(lightboxPhotos.length - 1, Number(startIndex) || 0));
  lightboxAutoPaused = true;

  const autoBtn = document.getElementById("lightbox-auto-toggle");
  if (autoBtn) autoBtn.textContent = "▶ Auto On";

  renderLightboxSlides(`Scrapbook • Page ${pageNumber}`, "Auto-transition is off while enlarged • Tap arrows or outside to return ♡");
  lightbox.classList.remove("hidden");
  window.__syncLightboxSlides?.();
}

function initPureScrapbookFlipbook() {
  const pagesHost = document.getElementById("flipbook-pages");
  const dotsHost = document.getElementById("flip-dots");
  const prevBtn = document.getElementById("flip-prev-btn");
  const nextBtn = document.getElementById("flip-next-btn");
  const autoBtn = document.getElementById("flip-auto-btn");
  if (!pagesHost || !prevBtn || !nextBtn || !autoBtn) return;

  const coverEl = pagesHost.querySelector(".flip-cover");
  pagesHost.innerHTML = "";
  if (coverEl) { coverEl.style.zIndex = "220"; pagesHost.appendChild(coverEl); }

  const pagesToBuild = SCRAPBOOK_SPECIAL_PAGES.slice(0, 13).map((cfg) => ({
    isSpecial: true,
    ...cfg,
    photos: (cfg.photos || []).slice(0, 4)
  }));

  const leafImagesMap = [];

  pagesToBuild.forEach((pageCfg, pageIdx) => {
    const pageEl = document.createElement("div");
    pageEl.className = `flip-page special-flip-page ${pageCfg.themeClass}`;
    pageEl.style.zIndex = String(180 - pageIdx);

    const aura = document.createElement("div");
    aura.className = "special-page-aura";
    pageEl.appendChild(aura);

    const frame = document.createElement("div");
    frame.className = "special-inner-frame";
    frame.setAttribute("aria-hidden", "true");
    pageEl.appendChild(frame);

    if (pageCfg.cornerBadge) {
      const pill = document.createElement("span");
      pill.className = "special-corner-pill";
      pill.textContent = pageCfg.cornerBadge;
      pageEl.appendChild(pill);
    }
    pageCfg.stickers.forEach((stk) => {
      const el = document.createElement("span");
      el.className = `special-page-sticker ${stk.posClass} ${stk.animClass}`;
      el.textContent = stk.glyph;
      pageEl.appendChild(el);
    });

    const imgs = [];
    const pageNum = pageCfg.pageNumber || pageIdx + 1;
    const pagePhotoList = pageCfg.photos.slice(0, 4);

    pagePhotoList.forEach((src, slotIdx) => {
      const slot = document.createElement("div");
      slot.className = `flip-slot special-slot slot-${slotIdx + 1}`;
      slot.style.position = "relative";
      slot.style.zIndex = "2";
      slot.style.visibility = "visible";
      slot.style.cursor = "zoom-in";

      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.loading = "lazy";
      img.dataset.src = src;
      img.style.display = "block";
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "cover";
      img.addEventListener("error", () => {
        if (!img.dataset.retriedExt) {
          img.dataset.retriedExt = "1";
          const altSrc = src.endsWith(".jpg") ? src.replace(/\.jpg$/i, ".jpeg") : src.replace(/\.jpeg$/i, ".jpg");
          if (altSrc !== src) {
            img.src = altSrc;
            return;
          }
        }
        img.dataset.failedSrc = img.currentSrc || img.src || src;
        slot.dataset.missing = src.split("/").pop() || src;
        slot.classList.add("is-broken-slot");
        slot.style.outline = "2px dashed #c97a94";
      });

      slot.appendChild(img);
      slot.addEventListener("click", (e) => {
        e.stopPropagation();
        if (slot.classList.contains("is-broken-slot")) return;
        const resolvedSrc = img.currentSrc || img.src || src;
        const resolvedList = imgs.map((el, i) => el.currentSrc || el.src || pagePhotoList[i]);
        openScrapbookPageLightbox(resolvedList, slotIdx, pageNum);
        if (resolvedSrc) lightboxPhotos[slotIdx] = { type: "image", src: resolvedSrc };
      });
      imgs.push(img);

      if (pageCfg.slotStickers?.[slotIdx]) {
        const tag = document.createElement("span");
        tag.className = `slot-corner-sticker slot-stk-${slotIdx + 1}`;
        tag.textContent = pageCfg.slotStickers[slotIdx];
        slot.appendChild(tag);
      }
      pageEl.appendChild(slot);
    });
    leafImagesMap.push(imgs);
    pagesHost.appendChild(pageEl);
  });

  // FPS-friendly window hydration: only current spread + immediate neighbors
  hydrateFlipbookWindow = (centerIdx) => {
    const start = Math.max(0, centerIdx - 1);
    const end = Math.min(leafImagesMap.length - 1, centerIdx + 2);
    for (let i = start; i <= end; i++) {
      leafImagesMap[i]?.forEach((img) => {
        if (!img.src && img.dataset.src) {
          img.src = img.dataset.src;
        }
      });
    }
  };

  const allLeaves = Array.from(pagesHost.querySelectorAll(".flip-page"));
  flipbookTotalLeaves = allLeaves.length;

  if (dotsHost) {
    dotsHost.innerHTML = Array.from({ length: flipbookTotalLeaves }, (_, i) => `<span class="flip-dot ${i === 0 ? "active" : ""}"></span>`).join("");
  }

  function stopAutoFlip() {
    isAutoFlipping = false;
    clearInterval(autoFlipTimer);
    autoFlipTimer = null;
    autoBtn.textContent = "▶ Auto Flip";
    autoBtn.classList.remove("is-active");
  }

  function renderFlipState() {
    allLeaves.forEach((el, idx) => {
      const flipped = idx < currentFlipIndex;
      el.classList.toggle("is-flipped", flipped);
      const inWindow = idx >= currentFlipIndex - 1 && idx <= currentFlipIndex + 2;
      el.style.display = inWindow ? "" : "none";
    });
    hydrateFlipbookWindow?.(currentFlipIndex);
    if (dotsHost) dotsHost.querySelectorAll(".flip-dot").forEach((dot, idx) => dot.classList.toggle("active", idx === currentFlipIndex));
    prevBtn.disabled = currentFlipIndex <= 0;
    nextBtn.disabled = currentFlipIndex >= flipbookTotalLeaves - 1;
  }

  flipStateRenderer = (targetIdx) => {
    stopAutoFlip();
    currentFlipIndex = Math.max(0, Math.min(flipbookTotalLeaves - 1, Number(targetIdx) || 0));
    renderFlipState();
  };

  prevBtn.addEventListener("click", () => { stopAutoFlip(); if (currentFlipIndex > 0) { currentFlipIndex--; renderFlipState(); } });
  nextBtn.addEventListener("click", () => { stopAutoFlip(); if (currentFlipIndex < flipbookTotalLeaves - 1) { currentFlipIndex++; renderFlipState(); } });
  autoBtn.addEventListener("click", () => {
    if (isAutoFlipping) stopAutoFlip();
    else {
      isAutoFlipping = true;
      autoBtn.textContent = "⏸ Stop Auto Flip";
      autoBtn.classList.add("is-active");
      autoFlipTimer = setInterval(() => {
        currentFlipIndex = currentFlipIndex < flipbookTotalLeaves - 1 ? currentFlipIndex + 1 : 0;
        renderFlipState();
      }, 3400);
    }
  });

  renderFlipState();
}

function setupPasswordGate() {
  const form = document.getElementById("password-form");
  const input = document.getElementById("password-input");
  const pinDots = document.querySelectorAll("#pin-dots span");
  const hintBox = document.getElementById("lock-hint-box");
  const feedback = document.getElementById("password-feedback");
  const lockScreen = document.getElementById("lock-screen");
  const mainApp = document.getElementById("main-app");
  const musicPlayer = document.getElementById("music-player");
  const welcomeToast = document.getElementById("welcome-toast");
  let attempts = 0;

  input.addEventListener("input", () => pinDots.forEach((dot, i) => dot.classList.toggle("is-filled", i < input.value.length)));

  function rejectInput(message) {
    feedback.textContent = message;
    hintBox?.classList.remove("hint-pulse"); void hintBox?.offsetWidth; hintBox?.classList.add("hint-pulse");
    input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
    input.value = "";
    pinDots.forEach((dot) => dot.classList.remove("is-filled"));
    input.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim();
    const isMaster = entered === SITE_CONFIG.masterPassword;
    const isMainPass = entered === SITE_CONFIG.password;
    const dateReady = isChristmasUnlocked();

    if (isMaster || (isMainPass && dateReady)) {
      feedback.textContent = "";
      lockScreen.classList.add("unlocking");
      startBackgroundMusic();
      triggerGentlePetalBurst();
      setTimeout(() => {
        lockScreen.classList.add("hidden");
        mainApp.classList.remove("hidden");
        musicPlayer.classList.remove("hidden");
        typewriteToast(welcomeToast, SITE_CONFIG.welcomeMessage);
        syncGallerySlideshowActivity();
      }, 720);
    } else if (isMainPass && !dateReady) {
      rejectInput("Not quite yet 🎄 This passcode unlocks on December 25, 2026 ♡");
    } else {
      rejectInput(SITE_CONFIG.wrongPasswordMessages[attempts++ % SITE_CONFIG.wrongPasswordMessages.length]);
    }
  });
}

function setupChapter5Gate() {
  const form = document.getElementById("ch5-password-form");
  const input = document.getElementById("ch5-password-input");
  const feedback = document.getElementById("ch5-password-feedback");
  const lockBox = document.getElementById("ch5-lock-box");
  const unlockedBox = document.getElementById("ch5-unlocked-content");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim() === SITE_CONFIG.chapter5Password) {
      feedback.textContent = "";
      lockBox.classList.add("hidden");
      unlockedBox.classList.remove("hidden");
      triggerGentlePetalBurst();
    } else {
      feedback.textContent = "Wrong password—try the 6-digit secret code again ♡";
      input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
      input.value = "";
      input.focus();
    }
  });
}

function setupCouponCards() {
  document.querySelectorAll("[data-coupon]").forEach((card) => card.addEventListener("click", () => card.classList.toggle("is-flipped")));
}

function setupCopyLinkBtn() {
  const btn = document.getElementById("copy-link-btn");
  const status = document.getElementById("copy-link-status");
  if (!btn || !status) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      status.textContent = "Copied! Paste it anywhere to save ♡";
    } catch (_) {
      status.textContent = "Use your browser menu to Share / Add to Home Screen";
    }
  });
}

function startBackgroundMusic() {
  const audio = document.getElementById("bg-music");
  const disc = document.getElementById("music-disc");
  const toggleBtn = document.getElementById("music-toggle-btn");
  audio.volume = 0.65;
  audio.play().then(() => { disc.classList.add("spinning"); toggleBtn.textContent = "⏸️"; }).catch(() => { disc.classList.remove("spinning"); toggleBtn.textContent = "▶️"; });
}

function setupMusicPlayer() {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const muteBtn = document.getElementById("music-mute-btn");
  const meaningBtn = document.getElementById("music-meaning-btn");
  const meaningCard = document.getElementById("song-meaning-card");
  const closeMeaningBtn = document.getElementById("close-song-meaning");
  const disc = document.getElementById("music-disc");

  toggleBtn.addEventListener("click", () => {
    if (audio.paused) { audio.play(); toggleBtn.textContent = "⏸️"; disc.classList.add("spinning"); }
    else { audio.pause(); toggleBtn.textContent = "▶️"; disc.classList.remove("spinning"); }
  });
  muteBtn.addEventListener("click", () => { audio.muted = !audio.muted; muteBtn.textContent = audio.muted ? "🔇" : "🔊"; });
  meaningBtn?.addEventListener("click", () => meaningCard?.classList.toggle("hidden"));
  closeMeaningBtn?.addEventListener("click", () => meaningCard?.classList.add("hidden"));

  const fuzzyVideo = document.getElementById("fuzzy-flowers-video");
  if (fuzzyVideo) {
    fuzzyVideo.addEventListener("play", () => { audio.volume = 0.15; });
    fuzzyVideo.addEventListener("pause", () => { audio.volume = 0.65; });
    fuzzyVideo.addEventListener("ended", () => { audio.volume = 0.65; });
  }
}

function setupFuzzyVideoReplay() {
  const fuzzyVideo = document.getElementById("fuzzy-flowers-video");
  document.getElementById("btn-replay-fuzzy-video")?.addEventListener("click", () => {
    if (!fuzzyVideo) return;
    fuzzyVideo.currentTime = 0;
    fuzzyVideo.play();
  });
}

function setupNavigation() {
  const viewOrder = ["view-home", "view-story", "view-reasons", "view-memories", "view-flipbook", "view-letter", "view-chapter5"];
  const progressLabels = {
    "view-home": "Home • 6 Views",
    "view-story": "Chapter 1 of 5",
    "view-reasons": "Chapter 2 of 5",
    "view-memories": "Chapter 3 of 5",
    "view-flipbook": "Photo Scrapbook",
    "view-letter": "Chapter 4 of 5",
    "view-chapter5": "Chapter 5 of 5"
  };
  let currentIndex = 0;
  const progressPill = document.getElementById("page-progress-pill");

  function showView(viewId) {
    const idx = viewOrder.indexOf(viewId);
    if (idx === -1) return;
    currentIndex = idx;
    updateReadingProgressBar(currentIndex);
    document.querySelectorAll(".page-view").forEach((s) => s.classList.remove("active-view"));
    const target = document.getElementById(viewId);
    if (target) {
      target.classList.add("active-view");
      markChapterRead(viewId);
      if (progressPill && progressLabels[viewId]) progressPill.textContent = progressLabels[viewId];
      applyFxMode(viewId === "view-flipbook");
      if (viewId === "view-flipbook") hydrateFlipbookWindow?.(currentFlipIndex);
      syncGallerySlideshowActivity();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  showViewFn = showView;
  document.querySelectorAll("[data-target]").forEach((btn) => btn.addEventListener("click", () => showView(btn.getAttribute("data-target"))));
  document.getElementById("nav-home-btn").addEventListener("click", () => showView("view-home"));
  document.getElementById("nav-prev-btn").addEventListener("click", () => showView(viewOrder[(currentIndex - 1 + viewOrder.length) % viewOrder.length]));
  document.getElementById("nav-next-btn").addEventListener("click", () => showView(viewOrder[(currentIndex + 1) % viewOrder.length]));
}

function triggerGentlePetalBurst() {
  if (fxMode === "off") return;
  const container = document.getElementById("petal-burst");
  if (!container) return;
  const petals = ["🌸", "♡", "🩵", "❄️", "✨", "🌻", "🐞"];
  const total = fxMode === "lite" ? 14 : 26;
  for (let i = 0; i < total; i++) {
    const piece = document.createElement("span");
    piece.className = "petal-piece";
    piece.textContent = petals[i % petals.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.fontSize = `${16 + Math.random() * 11}px`;
    piece.style.animationDuration = `${2.8 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 5200);
  }
}

async function sendToFormspree(fieldsObj) {
  const formData = new FormData();
  Object.entries(fieldsObj).forEach(([k, v]) => formData.append(k, String(v)));
  const response = await fetch(ANSWER_TRACKING.formspreeEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: formData });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

function setupProposalButtons() {
  const btnYes = document.getElementById("btn-yes");
  const btnTime = document.getElementById("btn-time");
  const proposalBox = document.getElementById("proposal-box");
  const responseScreen = document.getElementById("response-screen");
  const responseIcon = document.getElementById("response-icon");
  const responseMessage = document.getElementById("response-message");
  const resetBtn = document.getElementById("btn-reset-choice");
  const savedSeal = document.getElementById("letter-saved-seal");
  const savedTime = document.getElementById("letter-saved-time");

  function showSavedChoice(iconText, messageText, timestampText = "") {
    proposalBox.classList.add("hidden");
    responseScreen.classList.remove("hidden");
    responseIcon.textContent = iconText;
    responseMessage.textContent = messageText;
    if (savedSeal) {
      savedSeal.classList.remove("hidden");
      if (savedTime && timestampText) savedTime.textContent = timestampText;
    }
  }

  async function recordChoice(choiceLabel, iconText, messageText, withPetals) {
    const answeredAt = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" });
    const payload = { type: "Courtship Answer", recipient: "Paula Jennine R. Mendoza", answer: choiceLabel, message: `Paula Jennine answered: ${choiceLabel}`, answeredAt };
    try { localStorage.setItem(ANSWER_TRACKING.storageKey, JSON.stringify(payload)); } catch (_) {}
    showSavedChoice(iconText, messageText, answeredAt);
    if (withPetals) triggerGentlePetalBurst();
    try { await sendToFormspree(payload); } catch (_) {}
  }

  try {
    const saved = JSON.parse(localStorage.getItem(ANSWER_TRACKING.storageKey) || "null");
    if (saved?.answer === "Yes, you can ♡") showSavedChoice("🌸🩵✨", "Thank you for giving me this chance. I'll do my best to make every moment worth it. ♡", saved.answeredAt || "");
    else if (saved?.answer === "I need more time") showSavedChoice("🌷🤍", "That's okay. Take all the time you need. I respect your feelings, and I don't want you to feel pressured. ♡", saved.answeredAt || "");
  } catch (_) {}

  btnYes.addEventListener("click", () => recordChoice("Yes, you can ♡", "🌸🩵✨", "Thank you for giving me this chance. I'll do my best to make every moment worth it. ♡", true));
  btnTime.addEventListener("click", () => recordChoice("I need more time", "🌷🤍", "That's okay. Take all the time you need. I respect your feelings, and I don't want you to feel pressured. ♡", false));
  resetBtn.addEventListener("click", () => { responseScreen.classList.add("hidden"); proposalBox.classList.remove("hidden"); });
}

function setupNoteForm() {
  const noteForm = document.getElementById("jennine-note-form");
  const noteInput = document.getElementById("jennine-note-input");
  const charCount = document.getElementById("note-char-count");
  const sendBtn = document.getElementById("btn-send-note");
  const statusMsg = document.getElementById("note-status-msg");
  if (!noteForm) return;
  noteInput.addEventListener("input", () => { charCount.textContent = `${noteInput.value.length} / 1200`; });
  noteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const messageText = noteInput.value.trim();
    if (!messageText) { statusMsg.textContent = "Write a little note first if you'd like to send one ♡"; statusMsg.classList.remove("hidden"); noteInput.focus(); return; }
    let previousChoice = "Not clicked yet";
    try { const saved = JSON.parse(localStorage.getItem(ANSWER_TRACKING.storageKey) || "null"); if (saved?.answer) previousChoice = saved.answer; } catch (_) {}
    sendBtn.disabled = true; sendBtn.textContent = "Sending... ♡";
    try {
      const result = await sendToFormspree({ type: "Personal Note from Jennine", recipient: "Paula Jennine R. Mendoza", courtshipAnswerSoFar: previousChoice, message: messageText, sentAt: new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" }) });
      statusMsg.textContent = result.ok ? "Your note was sent to me safely. Thank you for writing to me ♡" : "Could not send right now—please check your Formspree settings ♡";
      if (result.ok) { noteInput.value = ""; charCount.textContent = "0 / 1200"; }
      statusMsg.classList.remove("hidden");
    } catch (_) {
      statusMsg.textContent = "Couldn't send right now—check your connection ♡";
      statusMsg.classList.remove("hidden");
    } finally {
      sendBtn.disabled = false; sendBtn.textContent = "Send Note ♡";
    }
  });
}

function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const wrap = lightbox.querySelector(".lightbox-slideshow-wrap");
  let touchStartX = 0;

  document.getElementById("lightbox-prev").addEventListener("click", (e) => { e.stopPropagation(); stepLightboxPhoto(-1); });
  document.getElementById("lightbox-next").addEventListener("click", (e) => { e.stopPropagation(); stepLightboxPhoto(1); });
  document.getElementById("lightbox-auto-toggle").addEventListener("click", (e) => {
    e.stopPropagation();
    lightboxAutoPaused = !lightboxAutoPaused;
    e.currentTarget.textContent = lightboxAutoPaused ? "▶ Auto On" : "⏸ Auto Off";
    updateAutoPill();
  });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  wrap?.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0]?.clientX || 0; }, { passive: true });
  wrap?.addEventListener("touchend", (e) => {
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 42) stepLightboxPhoto(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightboxPhoto(-1);
    else if (e.key === "ArrowRight") stepLightboxPhoto(1);
  });
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.querySelectorAll("video").forEach((v) => v.pause());
  lightbox.classList.add("hidden");
  clearInterval(lightboxAutoTimer);
  lightboxAutoTimer = null;
}

function updateAutoPill() {
  const pill = document.getElementById("lightbox-auto-pill");
  if (pill) pill.textContent = lightboxPhotos.length <= 1 ? "1 item" : lightboxAutoPaused ? "⏸ Auto Off" : "✨ Auto-transitioning";
}

function renderLightboxSlides(dateText, captionText) {
  const stack = document.getElementById("lightbox-slide-stack");
  const counter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const bgAudio = document.getElementById("bg-music");

  document.getElementById("lightbox-date").textContent = dateText;
  document.getElementById("lightbox-caption").textContent = captionText;
  stack.innerHTML = "";
  const validSlides = [];

  function syncSlideVisuals(slidesList) {
    const total = slidesList.length;
    if (!total) return;
    lightboxIdx = ((lightboxIdx % total) + total) % total;
    slidesList.forEach((entry, i) => {
      const isCurrent = i === lightboxIdx;
      entry.el.classList.toggle("active-slide", isCurrent);
      if (entry.type === "video" && !isCurrent) entry.el.pause();
    });
    if (bgAudio) bgAudio.volume = slidesList[lightboxIdx]?.type === "video" ? 0.15 : 0.65;
    counter.textContent = `${lightboxIdx + 1} / ${total}`;
    prevBtn.disabled = total <= 1;
    nextBtn.disabled = total <= 1;
    updateAutoPill();
  }

  lightboxPhotos.forEach((item) => {
    if (item.type === "video") {
      const vid = document.createElement("video");
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.className = "lightbox-slide-video";
      vid.controls = true; vid.playsInline = true; vid.preload = "metadata";
      applyMediaRotation(vid, item.rotateDeg);
      vid.addEventListener("loadedmetadata", () => { if (!validSlides.some((s) => s.el === vid)) { validSlides.push({ type: "video", el: vid }); syncSlideVisuals(validSlides); } });
      vid.addEventListener("ended", () => { if (validSlides.length > 1 && !lightboxAutoPaused) { lightboxIdx = (lightboxIdx + 1) % validSlides.length; syncSlideVisuals(validSlides); } });
      vid.addEventListener("error", () => vid.remove());
      stack.appendChild(vid);
    } else {
      const img = document.createElement("img");
      img.src = item.src; img.alt = captionText; img.className = "lightbox-slide-img";
      applyMediaRotation(img, item.rotateDeg);
      img.addEventListener("load", () => { if (!validSlides.some((s) => s.el === img)) { validSlides.push({ type: "image", el: img }); syncSlideVisuals(validSlides); } });
      img.addEventListener("error", () => img.remove());
      stack.appendChild(img);
    }
  });

  window.__syncLightboxSlides = () => syncSlideVisuals(validSlides);
  clearInterval(lightboxAutoTimer);
  lightboxAutoTimer = setInterval(() => {
    if (lightboxAutoPaused || validSlides.length <= 1 || document.hidden) return;
    const cur = validSlides[lightboxIdx];
    if (cur && cur.type === "video" && !cur.el.paused && !cur.el.ended) return;
    lightboxIdx = (lightboxIdx + 1) % validSlides.length;
    syncSlideVisuals(validSlides);
  }, 3600);
}

function stepLightboxPhoto(delta) {
  const total = document.getElementById("lightbox-slide-stack").querySelectorAll(".lightbox-slide-img, .lightbox-slide-video").length;
  if (total <= 1) return;
  lightboxIdx = (lightboxIdx + delta + total) % total;
  window.__syncLightboxSlides?.();
}

window.openMemoryAlbum = function (keyOrIndex) {
  const album = keyOrIndex === "photobooth" ? PHOTOBOOTH_ALBUM : keyOrIndex === "jenga" ? JENGA_ALBUM : MEMORY_CARDS[Number(keyOrIndex)];
  if (!album) return;
  const rawList = album.items?.length ? album.items : (album.extraPhotos?.length ? album.extraPhotos : [album.cover]);
  lightboxPhotos = rawList.map((entry) => (typeof entry === "string" ? { type: "image", src: entry } : entry));
  lightboxIdx = 0;
  lightboxAutoPaused = true;
  document.getElementById("lightbox-auto-toggle").textContent = "▶ Auto On";
  renderLightboxSlides(album.date, album.caption);
  document.getElementById("lightbox").classList.remove("hidden");
};
