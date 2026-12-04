/* ============================================================
   NexaBot — main.js
   Three.js + GSAP + site behavior
   ============================================================ */

'use strict';

/* Hide-then-animate styles apply only when this script is running */
document.documentElement.classList.add('js');

/* ── HEADER SCROLL BEHAVIOR ────────────────────────────────── */
(function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
})();

/* ── ACTIVE NAV LINK ────────────────────────────────────────── */
(function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ── HAMBURGER / MOBILE NAV ─────────────────────────────────── */
(function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  const toggle = () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggle);
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ── SCROLL TO TOP ──────────────────────────────────────────── */
(function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── SCROLL REVEAL ──────────────────────────────────────────── */
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
})();

/* ── FAQ ACCORDION ──────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── PRICING TOGGLE ─────────────────────────────────────────── */
(function initPricingToggle() {
  const toggle = document.querySelector('#pricing-toggle');
  if (!toggle) return;

  const monthlyPrices = { starter: '$29', growth: '$79', enterprise: 'Custom' };
  const annualPrices  = { starter: '$23', growth: '$63', enterprise: 'Custom' };
  const monthlyLabel  = document.querySelector('.toggle-label--monthly');
  const annualLabel   = document.querySelector('.toggle-label--annual');

  toggle.addEventListener('change', () => {
    const isAnnual = toggle.checked;
    const prices = isAnnual ? annualPrices : monthlyPrices;

    document.querySelectorAll('[data-plan]').forEach(el => {
      const plan = el.dataset.plan;
      if (prices[plan]) el.textContent = prices[plan];
    });

    document.querySelectorAll('[data-period]').forEach(el => {
      el.textContent = isAnnual ? '/mo (billed annually)' : '/mo';
    });

    if (monthlyLabel) monthlyLabel.classList.toggle('active-label', !isAnnual);
    if (annualLabel)  annualLabel.classList.toggle('active-label', isAnnual);
  });
})();

/* ── TESTIMONIALS CYCLE ─────────────────────────────────────── */
(function initTestimonials() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('.testimonials__dots button');
  if (!slides.length) return;

  let current = 0;
  let timer;

  const goTo = (index) => {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    clearInterval(timer);
    goTo(i);
    startTimer();
  }));

  const startTimer = () => {
    timer = setInterval(() => goTo(current + 1), 5000);
  };
  startTimer();
})();

/* ── PORTFOLIO FILTER ───────────────────────────────────────── */
(function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.industry === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
})();

/* ── INTEGRATION LOGO LOOP (clone for seamless) ─────────────── */
(function initLogoLoop() {
  const track = document.querySelector('.integration-strip__track');
  if (!track) return;
  const inner = track.innerHTML;
  track.innerHTML = inner + inner; // duplicate for seamless loop
})();

/* ── CONTACT FORM VALIDATION ────────────────────────────────── */
(function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const validate = (input) => {
    const val = input.value.trim();
    const group = input.closest('.form-group');
    const errorEl = group?.querySelector('.form-error');
    let valid = true;
    let message = '';

    if (input.required && !val) {
      valid = false; message = 'This field is required.';
    } else if (input.type === 'email' && val) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(val)) { valid = false; message = 'Please enter a valid email address.'; }
    }

    input.classList.toggle('error', !valid);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.toggle('visible', !valid);
    }
    return valid;
  };

  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validate(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validate(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll('input, select, textarea').forEach(input => {
      if (!validate(input)) allValid = false;
    });
    if (allValid) {
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Message sent!';
      btn.disabled = true;
      setTimeout(() => { btn.textContent = original; btn.disabled = false; form.reset(); }, 3000);
    }
  });
})();

/* ── HERO WORD REVEAL ───────────────────────────────────────── */
(function initHeroReveal() {
  const title = document.querySelector('.hero__title');
  if (!title) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    title.querySelectorAll('.word-inner').forEach(w => {
      w.style.transform = 'translateY(0)';
      w.style.opacity = '1';
    });
    return;
  }

  const wordInners = title.querySelectorAll('.word-inner');
  wordInners.forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease';
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    }, 200 + i * 90);
  });
})();

/* ── THREE.JS 3D MODELS ─────────────────────────────────────── */
(function initThreeJS() {
  if (typeof THREE === 'undefined') return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── HERO ICOSAHEDRON ───── */
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas) {
    const scene   = new THREE.Scene();
    const camera  = new THREE.PerspectiveCamera(55, heroCanvas.clientWidth / heroCanvas.clientHeight, 0.1, 100);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight);

    const geo = new THREE.IcosahedronGeometry(1.6, 1);
    const mat = new THREE.MeshBasicMaterial({ color: 0x6E00B3, wireframe: true, transparent: true, opacity: 0.75 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Outer glow sphere
    const glowGeo = new THREE.IcosahedronGeometry(2, 0);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x9B30FF, wireframe: true, transparent: true, opacity: 0.15 });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    scene.add(glowMesh);

    let scrollY = 0;
    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

    const heroSection = document.querySelector('.hero');
    let visible = true;
    if (heroSection) {
      const obs = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
      obs.observe(heroSection);
    }

    const resize = () => {
      camera.aspect = heroCanvas.clientWidth / heroCanvas.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight);
    };
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        mesh.rotation.x = t * 0.18 + scrollY * 0.001;
        mesh.rotation.y = t * 0.25 + scrollY * 0.002;
        glowMesh.rotation.x = -t * 0.1;
        glowMesh.rotation.y = -t * 0.15;
      }
      renderer.render(scene, camera);
    };
    animate();

    // Fallback for no WebGL
    heroCanvas.style.display = 'block';
  }

  /* ── FEATURES TORUS KNOT ── */
  const featCanvas = document.getElementById('features-canvas');
  if (featCanvas) {
    const scene   = new THREE.Scene();
    const camera  = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ canvas: featCanvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(featCanvas.clientWidth, featCanvas.clientHeight);

    const geo  = new THREE.TorusKnotGeometry(1.2, 0.35, 100, 16);
    const mat  = new THREE.MeshBasicMaterial({ color: 0x6E00B3, wireframe: true, transparent: true, opacity: 0.5 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    let scrollOffset = 0;
    window.addEventListener('scroll', () => { scrollOffset = window.scrollY; }, { passive: true });

    let visible = true;
    if (featCanvas.parentElement) {
      const obs = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
      obs.observe(featCanvas.parentElement);
    }

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        mesh.rotation.x = t * 0.12 + scrollOffset * 0.0008;
        mesh.rotation.y = t * 0.2;
      }
      renderer.render(scene, camera);
    };
    animate();
  }

  /* ── CTA PARTICLE FIELD ── */
  const ctaCanvas = document.getElementById('cta-canvas');
  if (ctaCanvas) {
    const scene   = new THREE.Scene();
    const camera  = new THREE.PerspectiveCamera(60, ctaCanvas.clientWidth / ctaCanvas.clientHeight, 0.1, 100);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ canvas: ctaCanvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(ctaCanvas.clientWidth, ctaCanvas.clientHeight);

    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color: 0x9B30FF, size: 0.08, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    let visible = true;
    if (ctaCanvas.parentElement) {
      const obs = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
      obs.observe(ctaCanvas.parentElement);
    }
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      if (!visible) return;
      if (!prefersReduced) {
        const t = clock.getElapsedTime();
        particles.rotation.y = t * 0.04;
        particles.rotation.x = t * 0.02;
      }
      renderer.render(scene, camera);
    };
    animate();
  }
})();