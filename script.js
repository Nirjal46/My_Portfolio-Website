// <!-- ============ JAVASCRIPT ============ -->

/* ---- Theme System ---- */
const html = document.documentElement;
const saved = localStorage.getItem('ng-theme') || 'cool';
setTheme(saved);

function setTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('ng-theme', t);
  document.querySelectorAll('.theme-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.t === t);
  });
}

document.getElementById('theme-switcher').addEventListener('click', e => {
  const btn = e.target.closest('.theme-btn');
  if (btn) setTheme(btn.dataset.t);
});

/* ---- Mobile Menu ---- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ---- Custom Cursor ---- */
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  cursor.style.transform = 'translate(-50%,-50%)';
});

function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    cursorRing.style.width = '60px';
    cursorRing.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
  });
});

/* ---- Typing Animation ---- */
const phrases = [
  'Aspiring Full-Stack Developer',
  'Flutter App Builder',
  'Java Enthusiast',
  'CS Student @ APU',
  'Passionate Learner',
  'Future Tech Creator',
];
let pi = 0, ci = 0, del = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const cur = phrases[pi];
  if (!del) {
    typedEl.textContent = cur.slice(0, ci + 1);
    ci++;
    if (ci === cur.length) { del = true; setTimeout(typeLoop, 2000); return; }
  } else {
    typedEl.textContent = cur.slice(0, ci - 1);
    ci--;
    if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(typeLoop, del ? 55 : 90);
}
typeLoop();

/* ---- Particle System ---- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function getAccentColor() {
  const theme = html.getAttribute('data-theme');
  const map = { cool: '#3af0ff', hacker: '#00ff41', normal: '#c2580a', minimal: '#333' };
  return map[theme] || '#3af0ff';
}

function spawnParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.5 + 0.1,
  };
}

for (let i = 0; i < 80; i++) particles.push(spawnParticle());

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const color = getAccentColor();
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
  });

  // Draw connecting lines
  ctx.globalAlpha = 1;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.globalAlpha = (1 - dist / 100) * 0.12;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ---- Scroll Reveal ---- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
document.querySelectorAll('.timeline-item').forEach(el => revealObs.observe(el));

/* ---- Skill Bars Animate ---- */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('#skills-grid').forEach(el => skillObs.observe(el));

/* ---- Counter Animation ---- */
function animCount(el, target, dur = 1800) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const prog = Math.min((timestamp - start) / dur, 1);
    const val = Math.round(prog * target);
    el.textContent = val.toLocaleString();
    if (prog < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(el => {
        animCount(el, parseInt(el.dataset.count));
      });
      countObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
countObs.observe(document.querySelector('.stats-row'));

/* ---- Active Nav Highlight ---- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) cur = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}, { passive: true });

/* ---- Contact Form ---- */
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    msg.className = 'error';
    msg.textContent = '⚠️ Please fill in all required fields.';
    msg.style.display = 'block';
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    msg.className = 'error';
    msg.textContent = '⚠️ Please enter a valid email address.';
    msg.style.display = 'block';
    return;
  }

  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Send email using FormSubmit AJAX API
  fetch("https://formsubmit.co/ajax/nirjalgiri7@gmail.com", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      name: name,
      email: email,
      subject: subject || 'New Portfolio Message',
      message: message,
      _replyto: email, // Enables you to reply directly to the sender
      _captcha: "false", // Disable captcha for AJAX to prevent silent failures
      _template: "box" // Use a nicer email template
    })
  })
    .then(response => response.json())
    .then(data => {
      if (data.success || data.success === "true") {
        msg.className = 'success';
        msg.textContent = '✅ Message sent! I\'ll get back to you soon.';
        this.reset();
      } else {
        msg.className = 'error';
        msg.textContent = '⚠️ Failed to send message. Please try again later.';
      }
      msg.style.display = 'block';
    })
    .catch(error => {
      console.error('Error:', error);
      msg.className = 'error';
      msg.textContent = '⚠️ An error occurred. Please try again.';
      msg.style.display = 'block';
    })
    .finally(() => {
      btn.textContent = 'Send Message ✉️';
      btn.disabled = false;
      setTimeout(() => { msg.style.display = 'none'; }, 6000);
    });
});

/* ---- Hacker Mode: Matrix Rain Easter Egg ---- */
let matrixActive = false;
let matrixCanvas, matrixCtx;

function startMatrix() {
  if (matrixCanvas) return;
  matrixCanvas = document.createElement('canvas');
  matrixCanvas.style.cssText = 'position:fixed;inset:0;z-index:999;pointer-events:none;opacity:0.12';
  document.body.appendChild(matrixCanvas);
  matrixCtx = matrixCanvas.getContext('2d');
  matrixCanvas.width = window.innerWidth;
  matrixCanvas.height = window.innerHeight;

  const cols = Math.floor(matrixCanvas.width / 16);
  const drops = Array(cols).fill(1);
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function draw() {
    if (html.getAttribute('data-theme') !== 'hacker') {
      matrixCanvas.remove(); matrixCanvas = null; return;
    }
    matrixCtx.fillStyle = 'rgba(2,8,2,0.05)';
    matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
    matrixCtx.fillStyle = '#00ff41';
    matrixCtx.font = '14px monospace';
    drops.forEach((y, i) => {
      const c = chars[Math.floor(Math.random() * chars.length)];
      matrixCtx.fillText(c, i * 16, y * 16);
      if (y * 16 > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// Watch for hacker theme
const observer = new MutationObserver(() => {
  if (html.getAttribute('data-theme') === 'hacker') startMatrix();
});
observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
if (html.getAttribute('data-theme') === 'hacker') startMatrix();

/* ---- Tilt Effect on Cards ---- */
document.querySelectorAll('.project-card, .about-card, .skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = (y / rect.height) * 10;
    const tiltY = -(x / rect.width) * 10;
    card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ---- Keyboard shortcut: T cycles themes ---- */


// const themeOrder = ['cool','hacker','normal','minimal'];
// document.addEventListener('keydown', e => {
//   if (e.key === 't' || e.key === 'T') {
//     const cur = html.getAttribute('data-theme');
//     const idx = themeOrder.indexOf(cur);
//     setTheme(themeOrder[(idx + 1) % themeOrder.length]);
//   }
// });

/* ---- Language System ---- */
const savedLang = localStorage.getItem('ng-lang') || 'en';
setLanguage(savedLang);

function setLanguage(l) {
  localStorage.setItem('ng-lang', l);
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.l === l);
  });
  const currentLangSpan = document.getElementById('current-lang');
  if (currentLangSpan) {
    if (l === 'en') {
      currentLangSpan.textContent = 'Language';
    } else {
      const activeBtn = document.querySelector(`.lang-btn[data-l="${l}"]`);
      if (activeBtn) {
        currentLangSpan.textContent = activeBtn.textContent;
      }
    }
  }

  if (typeof translations !== 'undefined' && translations[l]) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[l][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[l][key];
        } else {
          el.innerHTML = translations[l][key];
        }
      }
    });
  }
}

const langSwitcher = document.getElementById('lang-switcher');
if (langSwitcher) {
  langSwitcher.addEventListener('click', e => {
    const btn = e.target.closest('.lang-btn');
    if (btn) {
      setLanguage(btn.dataset.l);
    }
  });
}

