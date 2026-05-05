// ── NAV MOBILE TOGGLE ──────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.innerHTML = navLinks.classList.contains('open') ? '✕' : '&#9776;';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.innerHTML = '&#9776;';
    });
  });
}

// ── NAVBAR SHRINK ON SCROLL ────────────────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.style.padding = window.scrollY > 60 ? '0.9rem 4rem' : '';
}, { passive: true });

// ── SKILL BAR ANIMATION ────────────────────────────────────
const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  observer.observe(skillsSection);
}

// ── FADE-UP ON SCROLL ──────────────────────────────────────
const fadeTargets = document.querySelectorAll(
  '.project-item, .featured-card, .stat-item, .timeline-item, .faq-item, .skill-category, .interest-item, .badge'
);
if (fadeTargets.length) {
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        fadeObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  fadeTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObs.observe(el);
  });
}

// ── PROJECT FILTER ─────────────────────────────────────────
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.display = show ? '' : 'none';
      if (show) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(16px)';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, 80);
      }
    });
  });
});

// ── CONTACT FORM ───────────────────────────────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.innerHTML = '<span>Sending…</span>';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      form.style.display = 'none';
      if (formSuccess) {
        formSuccess.style.display = 'block';
        formSuccess.style.animation = 'fadeUp 0.5s ease both';
      }
    }, 1200);
  });
}

// ── ACTIVE NAV HIGHLIGHT ────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) link.classList.add('active');
});
