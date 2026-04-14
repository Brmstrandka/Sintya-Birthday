/* ============================================================
   BIRTHDAY — script.js
   Elegant · Refined · Luxury Adult

   Sections:
   1.  INIT & LOADING
   2.  PAGE MANAGEMENT
   3.  PAGE 1 — LOGIN
   4.  PAGE 2 — BIRTH DATE
   5.  ERROR HELPER
   6.  PARTICLES
   7.  CONFETTI
   8.  SCROLL REVEAL
   9.  PARALLAX
   10. TYPING ANIMATION
   11. MUSIC PLAYER
   12. SUBTLE CLICK SOUND
   ============================================================ */

'use strict';

/* ============================================================
   1. INIT & LOADING
   ============================================================ */
window.addEventListener('load', () => {
  // Set footer year
  const fyEl = document.getElementById('footer-year');
  if (fyEl) fyEl.textContent = new Date().getFullYear();

  const loader = document.getElementById('loading-screen');
  setTimeout(() => {
    loader.style.transition = 'opacity 0.8s ease';
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.remove();
      initParticles();
      showPage('page-login');
    }, 800);
  }, 2400);
});

/* ============================================================
   2. PAGE MANAGEMENT
   ============================================================ */

/**
 * Show a page by id.
 * page-main gets special treatment (scrollable, not fixed).
 */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => {
    if (p.id !== id) {
      p.classList.remove('active');
      if (p.id === 'page-main') p.style.display = 'none';
    }
  });

  const target = document.getElementById(id);
  if (!target) return;

  if (id === 'page-main') {
    target.style.cssText =
      'display:block; position:relative; inset:unset; ' +
      'min-height:100vh; overflow-y:auto; overflow-x:hidden; z-index:10;';
    requestAnimationFrame(() => {
      target.classList.add('active');
      setTimeout(() => {
        initScrollReveal();
        initParallax();
        initTyping();
      }, 100);
    });
  } else {
    target.style.display = 'flex';
    requestAnimationFrame(() => target.classList.add('active'));
  }
}

/**
 * Fade out fromId, then show toId.
 */
function transitionTo(fromId, toId) {
  const from = document.getElementById(fromId);
  from.style.transition = 'opacity 0.5s ease';
  from.style.opacity = '0';
  setTimeout(() => {
    from.classList.remove('active');
    from.style.display = 'none';
    from.style.opacity = '';
    showPage(toId);
  }, 500);
}

/* ============================================================
   3. PAGE 1 — LOGIN
   Edit ALLOWED to control who can enter.
   ============================================================ */
const ALLOWED = [
  'luh sintya arditya dewi',
  'sintya',
  'sintya arditya',
  'sisin',
  'bebeh',
  'bb'
];

let guestName = 'Sintya';

document.getElementById('login-btn').addEventListener('click', doLogin);
document.getElementById('name-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doLogin();
});

function doLogin() {
  const inp   = document.getElementById('name-input');
  const errEl = document.getElementById('login-error');
  const val   = inp.value.trim();

  softClick();

  if (!val) {
    triggerError(errEl, 'Please enter your name');
    return;
  }

  if (ALLOWED.includes(val.toLowerCase())) {
    guestName = val.trim();
    errEl.classList.remove('visible');
    transitionTo('page-login', 'page-date');
  } else {
    triggerError(errEl, 'Wrong name — try again');
    inp.animate(
      [
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)'  },
        { transform: 'translateX(-3px)' },
        { transform: 'translateX(0)'    }
      ],
      { duration: 350, easing: 'ease' }
    );
  }
}

/* ============================================================
   4. PAGE 2 — BIRTH DATE
   Edit BIRTH_DAY and BIRTH_MONTH to match the birthday.
   BIRTH_MONTH is 0-indexed (0 = January, 3 = April, …).
   ============================================================ */
const BIRTH_DAY   = 15;
const BIRTH_MONTH = 3; // April

const MONTH_MAP = {
  januari:0,  january:0,   jan:0,
  februari:1, february:1,  feb:1,
  maret:2,    march:2,     mar:2,
  april:3,    apr:3,
  mei:4,      may:4,
  juni:5,     june:5,      jun:5,
  juli:6,     july:6,      jul:6,
  agustus:7,  august:7,    aug:7,
  september:8,sep:8,       sept:8,
  oktober:9,  october:9,   oct:9,
  november:10,nov:10,
  desember:11,december:11, dec:11
};

document.getElementById('date-btn').addEventListener('click', doDate);
document.getElementById('date-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doDate();
});

function doDate() {
  const inp   = document.getElementById('date-input');
  const errEl = document.getElementById('date-error');
  const raw   = inp.value.trim();

  softClick();

  if (!raw) {
    triggerError(errEl, 'Please enter a date');
    return;
  }

  let day = null, month = null, year = null;

  // Format "15 April 2007" or "15 April"
  const named = raw.match(/^(\d{1,2})\s+([a-zA-Z]+)(?:\s+(\d{4}))?$/);
  if (named) {
    day   = parseInt(named[1], 10);
    month = MONTH_MAP[named[2].toLowerCase()];
    year  = named[3] ? parseInt(named[3], 10) : null;
  }

  // Format "15/04/2007" or "15-04"
  if (!named) {
    const numeric = raw.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{4}))?$/);
    if (numeric) {
      day   = parseInt(numeric[1], 10);
      month = parseInt(numeric[2], 10) - 1;
      year  = numeric[3] ? parseInt(numeric[3], 10) : null;
    }
  }

  if (day === null || month === undefined || month === null || isNaN(month)) {
    triggerError(errEl, 'Unrecognised format — try "15 April 2007"');
    return;
  }

  if (day === BIRTH_DAY && month === BIRTH_MONTH) {
    const thisYear  = new Date().getFullYear();
    const birthYear = (year && year > 1900 && year < thisYear) ? year : 2007;
    const age       = thisYear - birthYear;
    errEl.classList.remove('visible');
    showBdayReveal(age);
  } else {
    triggerError(errEl, 'Wrong date — try again');
  }
}

function showBdayReveal(age) {
  const overlay = document.getElementById('bday-reveal');
  const heading = document.getElementById('bday-heading');
  heading.textContent = `Selamat Ulang Tahun ke‑${age}, Sayang`;
  overlay.classList.remove('hidden');
  launchElegantConfetti();
}

document.getElementById('goto-main').addEventListener('click', () => {
  stopConfetti();

  const heroEl   = document.getElementById('hero-name-display');
  const footerEl = document.getElementById('footer-name-display');
  const name     = guestName || 'Sintya';

  if (heroEl)   heroEl.textContent   = `Happy Birthday, ${name}`;
  if (footerEl) footerEl.textContent = `Happy Birthday, ${name}`;

  transitionTo('page-date', 'page-main');
});

/* ============================================================
   5. ERROR HELPER
   ============================================================ */
function triggerError(el, msg) {
  el.textContent = msg;
  el.classList.remove('visible');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('visible');
}

/* ============================================================
   6. PARTICLES — refined gold dust, no hearts / emojis
   ============================================================ */
let pCanvas, pCtx, pList = [];

function initParticles() {
  pCanvas = document.getElementById('particle-canvas');
  pCtx    = pCanvas.getContext('2d');
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);
  buildParticles(50);
  renderParticles();
}

function resizeParticleCanvas() {
  pCanvas.width  = window.innerWidth;
  pCanvas.height = window.innerHeight;
}

function buildParticles(n) {
  pList = [];
  for (let i = 0; i < n; i++) pList.push(makeParticle());
}

function makeParticle() {
  const type = Math.random() < 0.6 ? 'dot' : 'cross';
  return {
    x:     Math.random() * window.innerWidth,
    y:     Math.random() * window.innerHeight,
    type,
    size:  type === 'dot' ? 1 + Math.random() * 1.5 : 2 + Math.random() * 2,
    speed: 0.12 + Math.random() * 0.22,
    alpha: 0.08 + Math.random() * 0.22,
    drift: (Math.random() - 0.5) * 0.18,
    phase: Math.random() * Math.PI * 2,
    gold:  Math.random() < 0.5 // gold vs rose
  };
}

function renderParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  const t = Date.now() * 0.0008;

  pList.forEach(p => {
    const a = p.alpha * (0.6 + 0.4 * Math.sin(t + p.phase));
    pCtx.save();
    pCtx.globalAlpha = a;
    pCtx.fillStyle   = p.gold ? '#c9a96e' : '#c0616e';
    pCtx.strokeStyle = p.gold ? '#c9a96e' : '#c0616e';
    pCtx.lineWidth   = 0.8;

    if (p.type === 'dot') {
      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      pCtx.fill();
    } else {
      // Small cross / plus
      const s = p.size;
      pCtx.beginPath();
      pCtx.moveTo(p.x - s, p.y); pCtx.lineTo(p.x + s, p.y);
      pCtx.moveTo(p.x, p.y - s); pCtx.lineTo(p.x, p.y + s);
      pCtx.stroke();
    }

    pCtx.restore();

    p.y -= p.speed;
    p.x += p.drift;

    // Wrap around when particle leaves screen
    if (p.y < -10) {
      p.y = window.innerHeight + 10;
      p.x = Math.random() * window.innerWidth;
    }
  });

  requestAnimationFrame(renderParticles);
}

/* ============================================================
   7. CONFETTI — elegant gold & rose petal shapes
   ============================================================ */
let cCanvas, cCtx, cPieces = [], cRunning = false;

const CONFETTI_PALETTE = [
  '#c9a96e', '#e8d5b0', '#c0616e', '#e8a0a8',
  '#f5efe8', '#9e4e59', '#b08040'
];

function launchElegantConfetti() {
  cCanvas = document.getElementById('confetti-canvas');
  cCtx    = cCanvas.getContext('2d');
  cCanvas.width  = window.innerWidth;
  cCanvas.height = window.innerHeight;
  cPieces = [];

  for (let i = 0; i < 70; i++) {
    cPieces.push({
      x:     Math.random() * window.innerWidth,
      y:     -10 - Math.random() * 150,
      w:     3 + Math.random() * 5,
      h:     8 + Math.random() * 12,
      color: CONFETTI_PALETTE[Math.floor(Math.random() * CONFETTI_PALETTE.length)],
      rot:   Math.random() * Math.PI * 2,
      rotV:  (Math.random() - 0.5) * 0.08,
      vx:    (Math.random() - 0.5) * 1.2,
      vy:    0.8 + Math.random() * 1.6,
      alpha: 0.7 + Math.random() * 0.3,
      type:  Math.random() < 0.5 ? 'rect' : 'line'
    });
  }

  cRunning = true;
  drawConfetti();
}

function drawConfetti() {
  if (!cRunning) return;
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);

  cPieces.forEach(p => {
    cCtx.save();
    cCtx.globalAlpha = p.alpha;
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.fillStyle   = p.color;
    cCtx.strokeStyle = p.color;
    cCtx.lineWidth   = 1.5;

    if (p.type === 'rect') {
      cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    } else {
      cCtx.beginPath();
      cCtx.moveTo(0, -p.h / 2);
      cCtx.lineTo(0,  p.h / 2);
      cCtx.stroke();
    }

    cCtx.restore();

    p.x   += p.vx;
    p.y   += p.vy;
    p.rot += p.rotV;
    p.alpha = Math.max(0, p.alpha - 0.0015);

    // Reset piece when it exits the bottom
    if (p.y > cCanvas.height + 20) {
      p.y     = -10;
      p.x     = Math.random() * cCanvas.width;
      p.alpha = 0.7 + Math.random() * 0.3;
    }
  });

  requestAnimationFrame(drawConfetti);
}

function stopConfetti() {
  cRunning = false;
  if (cCtx) cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
}

/* ============================================================
   8. SCROLL REVEAL
   Uses IntersectionObserver to animate elements with class .reveal
   ============================================================ */
function initScrollReveal() {
  const main = document.getElementById('page-main');
  const els  = main.querySelectorAll('.reveal');

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px', root: main });

  els.forEach(el => io.observe(el));
}

/* ============================================================
   9. PARALLAX — subtle depth on hero section
   ============================================================ */
function initParallax() {
  const main  = document.getElementById('page-main');
  const atmos = main.querySelector('.hero-atmosphere');
  const hCont = main.querySelector('.hero-content');

  main.addEventListener('scroll', () => {
    const s = main.scrollTop;
    if (atmos) atmos.style.transform = `translateY(${s * 0.35}px)`;
    if (hCont) hCont.style.transform = `translateY(${s * 0.18}px)`;
  }, { passive: true });
}

/* ============================================================
   10. TYPING ANIMATION
   Cycles through LINES with typewriter effect.
   ============================================================ */
const LINES = [
  'A year more beautiful than the last.',
  'Semoga setiap momen terasa seperti puisi.',
  'You are everything and more.',
  'Perjalanan yang masih panjang dan indah.',
  'Every day you exist is a gift.'
];

let tIdx = 0, cIdx = 0, deleting = false;

function initTyping() {
  const el = document.getElementById('typing-target');
  if (!el) return;
  el.textContent = '';
  // Reset state in case initTyping is called more than once
  tIdx = 0; cIdx = 0; deleting = false;
  tickTyping(el);
}

function tickTyping(el) {
  const line = LINES[tIdx];

  if (!deleting) {
    cIdx++;
    el.textContent = line.slice(0, cIdx);
    if (cIdx === line.length) {
      setTimeout(() => { deleting = true; tickTyping(el); }, 2600);
      return;
    }
    setTimeout(() => tickTyping(el), 52);
  } else {
    cIdx--;
    el.textContent = line.slice(0, cIdx);
    if (cIdx === 0) {
      deleting = false;
      tIdx = (tIdx + 1) % LINES.length;
      setTimeout(() => tickTyping(el), 500);
      return;
    }
    setTimeout(() => tickTyping(el), 26);
  }
}

/* ============================================================
   11. MUSIC PLAYER
   Controls for the <audio> element in the music section.
   ============================================================ */
const audio    = document.getElementById('audio-player');
const playBtn  = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const progFill = document.getElementById('prog-fill');
const curTime  = document.getElementById('cur-time');
const totTime  = document.getElementById('tot-time');
const volSldr  = document.getElementById('vol-slider');
const vinyl    = document.getElementById('vinyl');

playBtn.addEventListener('click', () => {
  softClick();
  if (audio.paused) {
    audio.play().catch(() => {});
    playIcon.innerHTML = '&#9646;&#9646;';
    vinyl.classList.add('spinning');
  } else {
    audio.pause();
    playIcon.innerHTML = '&#9654;';
    vinyl.classList.remove('spinning');
  }
});

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  progFill.style.width = (audio.currentTime / audio.duration * 100) + '%';
  curTime.textContent  = fmtTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  totTime.textContent = fmtTime(audio.duration);
});

document.getElementById('prog-bar').addEventListener('click', function (e) {
  const r = this.getBoundingClientRect();
  if (audio.duration) {
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  }
});

volSldr.addEventListener('input', () => { audio.volume = +volSldr.value; });
audio.volume = 0.6;

/** Format seconds → "m:ss" */
function fmtTime(s) {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

/* ============================================================
   12. SUBTLE CLICK SOUND
   A soft, short tone played on button clicks using Web Audio API.
   ============================================================ */
function softClick() {
  try {
    const ac  = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator();
    const g   = ac.createGain();
    osc.connect(g);
    g.connect(ac.destination);
    osc.frequency.setValueAtTime(1200, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ac.currentTime + 0.08);
    g.gain.setValueAtTime(0.04, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.1);
    osc.start();
    osc.stop(ac.currentTime + 0.1);
  } catch (_) { /* silently ignore if Web Audio is unavailable */ }
}
