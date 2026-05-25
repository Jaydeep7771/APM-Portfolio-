// ── Star Canvas ──────────────────────────────────────────────────────────────
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 8000);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.003 + 0.001,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function drawStars(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    const a = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed * 60));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${a * 0.7})`;
    ctx.fill();
  });
  // occasional white star
  stars.forEach((s, i) => {
    if (i % 7 === 0) {
      const a = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed * 40 + 1));
      ctx.beginPath();
      ctx.arc(s.x + 50, s.y + 30, s.r * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226,232,240,${a * 0.5})`;
      ctx.fill();
    }
  });
}

let raf;
function animate(t) {
  drawStars(t / 1000);
  raf = requestAnimationFrame(animate);
}

resize();
initStars();
requestAnimationFrame(animate);
window.addEventListener('resize', () => { resize(); initStars(); });

// ── Navbar scroll ─────────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ────────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Smooth active nav highlight ───────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + e.target.id ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.3 });
sections.forEach(s => io.observe(s));

// ── Scroll reveal ─────────────────────────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.about-text, .about-highlights, .skill-group, .timeline-item, .proj-card, .side-card, .thinking-card, .writing-card, .highlight-card, .contact-btn, .contact-form'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// Stagger children in grids
document.querySelectorAll('.proj-grid, .side-grid, .thinking-grid, .writing-grid, .about-highlights').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});

// ── Contact form ──────────────────────────────────────────────────────────────
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const msg = document.getElementById('cf-message').value.trim();
  const mailtoLink = `mailto:manchandajaydeep@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Enquiry from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + msg)}`;
  window.location.href = mailtoLink;
  note.textContent = '✓ Opening your email client...';
  setTimeout(() => { note.textContent = ''; }, 4000);
});

// ── Typing cursor effect on hero tagline ─────────────────────────────────────
// Subtle gold glow pulse on stat numbers
document.querySelectorAll('.stat-num, .h-num, .metric-num').forEach(el => {
  el.style.textShadow = '0 0 20px rgba(201,168,76,0)';
  el.addEventListener('mouseenter', () => {
    el.style.textShadow = '0 0 20px rgba(201,168,76,0.4)';
  });
  el.addEventListener('mouseleave', () => {
    el.style.textShadow = '0 0 20px rgba(201,168,76,0)';
  });
});
