/* ===================================================
   CHISNE INNOVATIONS — Main JavaScript
   Web Design | Data Science | Cyber Security
   =================================================== */

'use strict';

/* ──────────────────────────────────────────────────
   Particles Canvas
   ────────────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;
  let visible = true;

  const COLORS = ['rgba(6,182,212,', 'rgba(139,92,246,', 'rgba(16,185,129,'];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 1,
      color,
      opacity: Math.random() * 0.5 + 0.15,
    };
  }

  function initParticleSet() {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 80);
    particles = Array.from({ length: count }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.opacity + ')';
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(6,182,212,${0.1 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    if (visible) rafId = requestAnimationFrame(draw);
  }

  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !rafId) rafId = requestAnimationFrame(draw);
    if (!visible) { cancelAnimationFrame(rafId); rafId = null; }
  });
  observer.observe(canvas.parentElement);

  resize();
  initParticleSet();
  rafId = requestAnimationFrame(draw);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      initParticleSet();
    }, 200);
  });
})();

/* ──────────────────────────────────────────────────
   Typing Effect
   ────────────────────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typingOut');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = 'Web Design';
    return;
  }

  const words = [
    'Web Design',
    'Data Science',
    'Cyber Security',
    'Digital Innovation',
  ];
  let wi = 0, ci = 0, deleting = false;
  const PAUSE = 2200, SPEED_TYPE = 90, SPEED_DEL = 45;

  function tick() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(tick, 350);
        return;
      }
    }
    setTimeout(tick, deleting ? SPEED_DEL : SPEED_TYPE);
  }

  setTimeout(tick, 600);
})();

/* ──────────────────────────────────────────────────
   Hero Showcase Carousel
   ────────────────────────────────────────────────── */
(function initHeroCarousel() {
  const track = document.getElementById('showcaseTrack');
  const dotsWrap = document.getElementById('scDots');
  const prevBtn = document.getElementById('scPrev');
  const nextBtn = document.getElementById('scNext');
  if (!track) return;

  const slides = track.querySelectorAll('.showcase-slide');
  const dots = dotsWrap ? dotsWrap.querySelectorAll('.scdot') : [];
  let current = 0;
  let autoTimer = null;
  const DELAY = 4500;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) { dots[current].classList.remove('active'); dots[current].setAttribute('aria-pressed', 'false'); }
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) { dots[current].classList.add('active'); dots[current].setAttribute('aria-pressed', 'true'); }
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => goTo(current + 1), DELAY);
  }

  function stopAuto() {
    clearInterval(autoTimer);
    autoTimer = null;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAuto(); });
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) startAuto();
})();

/* ──────────────────────────────────────────────────
   About Carousel
   ────────────────────────────────────────────────── */
(function initAboutCarousel() {
  const track = document.getElementById('acTrack');
  const dotsWrap = document.getElementById('acDots');
  if (!track) return;

  const slides = track.querySelectorAll('.ac-slide');
  const dots = dotsWrap ? dotsWrap.querySelectorAll('.acdot') : [];
  let current = 0;
  const DELAY = 4000;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) { dots[current].classList.remove('active'); dots[current].setAttribute('aria-pressed', 'false'); }
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) { dots[current].classList.add('active'); dots[current].setAttribute('aria-pressed', 'true'); }
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => goTo(current + 1), DELAY);
  }
})();

/* ──────────────────────────────────────────────────
   Scroll Reveal (IntersectionObserver)
   ────────────────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
    observer.observe(el);
  });
})();

/* ──────────────────────────────────────────────────
   Counter Animation
   ────────────────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => { el.textContent = el.dataset.count; });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1600;
      const start = performance.now();
      observer.unobserve(el);

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────────────────────
   Mobile Menu
   ────────────────────────────────────────────────── */
(function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('nav-links');
  if (!btn || !nav) return;

  function close() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
})();

/* ──────────────────────────────────────────────────
   Active Nav Link on Scroll
   ────────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();

/* ──────────────────────────────────────────────────
   Modal System
   ────────────────────────────────────────────────── */
(function initModals() {
  const modals = document.querySelectorAll('.modal');
  if (!modals.length) return;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    const firstFocusable = modal.querySelector('.modal-close');
    if (firstFocusable) firstFocusable.focus();
  }

  function closeModal(modal) {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(btn.dataset.modal);
      }
    });
  });

  modals.forEach(modal => {
    modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      modals.forEach(modal => { if (!modal.hidden) closeModal(modal); });
    }
  });
})();

/* ──────────────────────────────────────────────────
   Contact Form
   ────────────────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const btnTxt = submitBtn ? submitBtn.querySelector('.btn-txt') : null;
  const btnSpin = submitBtn ? submitBtn.querySelector('.btn-spin') : null;

  form.addEventListener('submit', () => {
    if (submitBtn) {
      submitBtn.disabled = true;
      if (btnTxt) btnTxt.style.display = 'none';
      if (btnSpin) btnSpin.style.display = 'flex';
    }
  });
})();

/* ──────────────────────────────────────────────────
   Footer Year
   ────────────────────────────────────────────────── */
(function setYear() {
  const el = document.getElementById('fyear');
  if (el) el.textContent = new Date().getFullYear();
})();
