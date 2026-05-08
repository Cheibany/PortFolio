/* ============================================================
   CIRÉ SALL — PORTFOLIO  ·  Interactions & Animations
   ============================================================ */

/* ─── TERMINAL INTRO ─────────────────────────────────────── */

const LINES = [
  { t: '> Initializing portfolio.exe ...', c: 'dim',    d: 38 },
  { t: '> Authenticating  →  cire_sall', c: 'dim',    d: 35 },
  { t: '> Loading modules ............', c: 'dim',    d: 28 },
  { t: ' ',                               c: '',       d: 0  },
  { t: '  Name     :  Ciré Sall',         c: 'bright', d: 28 },
  { t: '  Role     :  Data Analyst & Developer', c: 'bright', d: 22 },
  { t: '  Location :  Rabat 🇲🇦',        c: 'bright', d: 28 },
  { t: '  Status   :  [ OPEN TO OPPORTUNITIES ]', c: 'ok', d: 22 },
  { t: ' ',                               c: '',       d: 0  },
  { t: '> Press any key to enter ▮',     c: 'hi',     d: 32 },
];

const tBody    = document.getElementById('t-body');
const introEl  = document.getElementById('intro');
const mainEl   = document.getElementById('main');

let introReady = false;
let autoTimer;

const wait = ms => new Promise(r => setTimeout(r, ms));

async function typeLine(line) {
  const el = document.createElement('div');
  el.className = 'tl' + (line.c ? ' ' + line.c : '');
  tBody.appendChild(el);

  if (!line.t.trim()) { el.innerHTML = '&nbsp;'; return; }

  for (let i = 0; i <= line.t.length; i++) {
    el.textContent = line.t.slice(0, i);
    if (line.d > 0) await wait(line.d);
  }
}

async function runIntro() {
  await wait(380);
  for (let i = 0; i < LINES.length; i++) {
    await typeLine(LINES[i]);
    await wait(i < 3 ? 160 : 220);
  }
  introReady = true;
  autoTimer = setTimeout(exitIntro, 3200);
}

function exitIntro() {
  if (!introReady) return;
  clearTimeout(autoTimer);
  introEl.classList.add('out');
  mainEl.style.opacity = '1';
  setTimeout(() => { introEl.style.display = 'none'; }, 900);
}

document.addEventListener('keydown', exitIntro);
document.addEventListener('click',   exitIntro);

runIntro();

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */

const cur     = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a,button,.skill-card,.proj-card,.svc-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cur.classList.add('big');    curRing.classList.add('big'); });
  el.addEventListener('mouseleave', () => { cur.classList.remove('big'); curRing.classList.remove('big'); });
});

/* ─── PARTICLE CANVAS ────────────────────────────────────── */

const cvs = document.getElementById('ptc');
const ctx = cvs.getContext('2d');

function resize() { cvs.width = innerWidth; cvs.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

const P = Array.from({ length: 55 }, () => ({
  x:  Math.random() * innerWidth,
  y:  Math.random() * innerHeight,
  vx: (Math.random() - .5) * .28,
  vy: (Math.random() - .5) * .28,
  r:  Math.random() * 1.4 + .4,
  a:  Math.random() * .35 + .08,
}));

(function drawP() {
  ctx.clearRect(0, 0, cvs.width, cvs.height);

  for (const p of P) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = cvs.width;
    if (p.x > cvs.width) p.x = 0;
    if (p.y < 0) p.y = cvs.height;
    if (p.y > cvs.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(168,85,247,${p.a})`;
    ctx.fill();
  }

  for (let i = 0; i < P.length; i++) {
    for (let j = i + 1; j < P.length; j++) {
      const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 115) {
        ctx.beginPath();
        ctx.moveTo(P[i].x, P[i].y);
        ctx.lineTo(P[j].x, P[j].y);
        ctx.strokeStyle = `rgba(168,85,247,${.07 * (1 - d / 115)})`;
        ctx.lineWidth = .6;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawP);
})();

/* ─── NAVBAR ─────────────────────────────────────────────── */

const navbar = document.getElementById('nav');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', scrollY > 70);
  highlightNav();
}, { passive: true });

function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  let active = '';
  sections.forEach(s => {
    if (s.offsetTop - 120 <= scrollY) active = s.id;
  });
  document.querySelectorAll('#nav .nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + active);
  });
}

/* ─── SCROLL REVEAL ──────────────────────────────────────── */

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ─── ROLE TEXT CYCLING ──────────────────────────────────── */

const ROLES  = ['Data Analyst', 'BI Developer', 'Data Engineer', 'ML Practitioner'];
let roleIdx  = 0;
const roleEl = document.getElementById('role-txt');

function cycleRole() {
  roleEl.style.opacity = '0';
  roleEl.style.transform = 'translateY(-10px)';
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % ROLES.length;
    roleEl.textContent = roleEl.dataset.base = ROLES[roleIdx];
    roleEl.style.opacity = '1';
    roleEl.style.transform = 'translateY(0)';
  }, 380);
}
setInterval(cycleRole, 3200);

/* ─── METRICS COUNT-UP ───────────────────────────────────── */

function countUp(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.sfx || '+';
  const dur    = 1800;
  const step   = target / (dur / 16);
  let   val    = 0;

  const tick = setInterval(() => {
    val += step;
    if (val >= target) { val = target; clearInterval(tick); }
    el.textContent = Math.floor(val) + suffix;
  }, 16);
}

const metObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.met-val[data-target]').forEach(countUp);
      metObs.unobserve(e.target);
    }
  });
}, { threshold: 0.35 });

const metSec = document.getElementById('metrics');
if (metSec) metObs.observe(metSec);

/* ─── STACK FILTER ───────────────────────────────────────── */

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.skill-card').forEach(card => {
      card.classList.toggle('dim', cat !== 'all' && card.dataset.cat !== cat);
    });
  });
});

/* ─── CONTACT FORM ───────────────────────────────────────── */

const ctForm = document.getElementById('ct-form');
if (ctForm) {
  ctForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = ctForm.querySelector('.fsub');
    btn.textContent = 'Message sent ✓';
    btn.style.background = '#10b981';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.disabled = false;
      ctForm.reset();
    }, 3200);
  });
}
