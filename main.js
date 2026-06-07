/* ══════════════════════════════════════════
   BRYCE MENDEZ PORTFOLIO — main.js
   ══════════════════════════════════════════ */

/* ── Custom Cursor ── */
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let ringX = 0, ringY = 0, dotX = 0, dotY = 0;

document.addEventListener('mousemove', e => {
  dotX = e.clientX; dotY = e.clientY;
  dot.style.left  = dotX + 'px';
  dot.style.top   = dotY + 'px';
});
(function animRing() {
  ringX += (dotX - ringX) * .12;
  ringY += (dotY - ringY) * .12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animRing);
})();

/* ── Nav scroll + toggle ── */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

/* ── Hero canvas particles ── */
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resize() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - .5) * .4;
    this.vy = (Math.random() - .5) * .4;
    this.r  = Math.random() * 1.5 + .5;
    this.a  = Math.random() * .6 + .1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,107,53,${this.a})`;
    ctx.fill();
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
}
for (let i = 0; i < 120; i++) particles.push(new Particle());
(function animParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => p.draw());
  // Draw connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if (d < 80) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255,107,53,${(1 - d/80) * .12})`;
        ctx.lineWidth = .5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animParticles);
})();

/* ── Role typewriter ── */
const roles = [
  'IT Student & Developer',
  'Web Developer',
  'Graphic Designer',
  'AI Tools Enthusiast',
  'Full-Stack Learner',
];
let ri = 0, ci = 0, deleting = false;
const roleEl = document.getElementById('roleText');
function typeRole() {
  const word = roles[ri];
  if (!deleting) {
    roleEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeRole, 1800); return; }
  } else {
    roleEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(typeRole, deleting ? 55 : 110);
}
typeRole();

/* ── Tab switcher ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

/* ── AI Agents floating pills ── */
const agents = [
  { name: 'Claude',     sub: 'Anthropic',        icon: '🟠', col: '#ff6b35', colBg: 'rgba(255,107,53,.18)', glow: 'rgba(255,107,53,.35)', x: 8,  y: 15, dur: 7,  delay: 0   },
  { name: 'ChatGPT',    sub: 'OpenAI',            icon: '🟢', col: '#10a37f', colBg: 'rgba(16,163,127,.18)', glow: 'rgba(16,163,127,.35)', x: 30, y: 55, dur: 8,  delay: .5  },
  { name: 'Gemini',     sub: 'Google DeepMind',   icon: '🔵', col: '#4285f4', colBg: 'rgba(66,133,244,.18)', glow: 'rgba(66,133,244,.35)', x: 55, y: 20, dur: 9,  delay: 1   },
  { name: 'Cursor',     sub: 'AI-first IDE',      icon: '⚡', col: '#a78bfa', colBg: 'rgba(167,139,250,.18)', glow: 'rgba(167,139,250,.35)', x: 72, y: 58, dur: 7.5,delay: .3 },
  { name: 'Windsurf',   sub: 'Codeium',           icon: '🌊', col: '#4cc9f0', colBg: 'rgba(76,201,240,.18)', glow: 'rgba(76,201,240,.35)', x: 15, y: 70, dur: 8.5,delay: .8 },
  { name: 'Kiro',       sub: 'AI Agent',          icon: '🔮', col: '#f72585', colBg: 'rgba(247,37,133,.18)', glow: 'rgba(247,37,133,.35)', x: 44, y: 72, dur: 6.5,delay: 1.2 },
  { name: 'Antigravity',sub: 'AI Platform',       icon: '🚀', col: '#ff9f1c', colBg: 'rgba(255,159,28,.18)', glow: 'rgba(255,159,28,.35)', x: 82, y: 30, dur: 9.5,delay: .6 },
];
const arena = document.getElementById('aiFloatArena');
arena.innerHTML = '<span class="ai-arena-label">Active AI Workspace</span>';
agents.forEach(a => {
  const pill = document.createElement('div');
  pill.className = 'ai-agent-pill';
  pill.style.cssText = `
    left: ${a.x}%;
    top: ${a.y}%;
    --col: ${a.col};
    --col-bg: ${a.colBg};
    --glow: ${a.glow};
    --dur: ${a.dur}s;
    --delay: ${a.delay}s;
  `;
  pill.innerHTML = `
    <span class="pill-icon">${a.icon}</span>
    <span>
      <span class="pill-name">${a.name}</span>
      <span class="pill-sub">${a.sub}</span>
    </span>
  `;
  arena.appendChild(pill);
});

/* ── Tools Grid ── */
const tools = [
  { icon: '🐬', name: 'MySQL',              cat: 'Database' },
  { icon: '🐳', name: 'Docker',             cat: 'DevOps' },
  { icon: '📮', name: 'Postman',            cat: 'API Testing' },
  { icon: '🌀', name: 'Sublime Text',       cat: 'Text Editor' },
  { icon: '💙', name: 'VS Code',            cat: 'IDE' },
  { icon: '📱', name: 'Android Studio',     cat: 'Mobile IDE' },
  { icon: '🔥', name: 'Firebase',           cat: 'Backend / BaaS' },
  { icon: '🪟', name: 'Visual Studio',      cat: 'IDE (Community)' },
  { icon: '🌐', name: 'Netlify',            cat: 'Deployment' },
  { icon: '🐙', name: 'GitHub',             cat: 'Version Control' },
];
const toolsGrid = document.getElementById('toolsGrid');
tools.forEach((t, i) => {
  const card = document.createElement('div');
  card.className = 'tool-card reveal';
  card.style.transitionDelay = (i * 60) + 'ms';
  card.innerHTML = `
    <div class="tool-icon">${t.icon}</div>
    <div class="tool-name">${t.name}</div>
    <div class="tool-cat">${t.cat}</div>
  `;
  toolsGrid.appendChild(card);
});

/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // For service cards
      if (e.target.classList.contains('service-card')) {
        e.target.classList.add('visible');
      }
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal, .service-card, .tool-card').forEach(el => {
  revealObserver.observe(el);
});

/* ── Contact form (demo) ── */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#10a37f';
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});
