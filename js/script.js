/* =========================================================================
   HARDIK ARAW — PORTFOLIO SCRIPT
   Vanilla JS only. No dependencies.
   Sections:
   1. Loading screen
   2. Custom cursor
   3. Scroll progress + navbar state
   4. Mobile nav toggle
   5. Particle background (canvas)
   6. Typing animation
   7. Scroll-reveal (Intersection Observer)
   8. Animated counters
   9. Mouse parallax on hero visual
   10. Project filtering
   11. Contact form (front-end only demo)
   12. Back to top
   13. Music toggle (optional ambient tone, no external audio file needed)
   14. Misc (year, smooth anchor scroll)
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. LOADING SCREEN ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('loaded'), 600);
  });
  // Fallback in case 'load' already fired or is slow
  setTimeout(() => loader.classList.add('loaded'), 2500);

  /* ---------- 2. CUSTOM CURSOR ---------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (isFinePointer) {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Smoothly trail the ring behind the dot
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const hoverTargets = 'a, button, .skill-card, .project-card, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.add('active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) cursorRing.classList.remove('active');
    });
  }

  /* ---------- 3. SCROLL PROGRESS + NAVBAR STATE ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;

    navbar.classList.toggle('scrolled', scrollTop > 20);
    backToTop.classList.toggle('visible', scrollTop > 500);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 4. MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('menu-open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 5. PARTICLE BACKGROUND ---------- */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  function resizeCanvas() {
    // The canvas sits inside a position:fixed layer, so it only ever needs to
    // cover the viewport — NOT the full scrollable page height. Sizing it to
    // scrollHeight (old bug) forced the browser to render a huge off-screen
    // buffer every frame, which is why things felt laggy on phones.
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    // Fewer particles on touch/low-power devices to keep animation smooth.
    const divisor = isCoarsePointer ? 34000 : 22000;
    const cap = isCoarsePointer ? 32 : 70;
    const count = Math.min(cap, Math.floor((window.innerWidth * window.innerHeight) / divisor));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.5 + 0.15,
      hue: Math.random() > 0.5 ? '59,130,246' : '139,92,246',
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();
    });
    if (!prefersReducedMotion) requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  /* ---------- 6. TYPING ANIMATION ---------- */
  const typingText = document.getElementById('typingText');
  const phrases = ['Java Developer', 'AI Explorer', 'Cloud Learner', 'Open Source Enthusiast'];

  if (!prefersReducedMotion) {
    let phraseIndex = 0, charIndex = 0, deleting = false;

    function typeLoop() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        typingText.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          return setTimeout(typeLoop, 1600); // pause at full phrase
        }
      } else {
        charIndex--;
        typingText.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 40 : 80);
    }
    typeLoop();
  } else {
    typingText.textContent = phrases[0];
  }

  /* ---------- 7. SCROLL-REVEAL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.revealDelay || 0;
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- 8. ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1500;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => counterObserver.observe(el));

  /* ---------- 9. MOUSE PARALLAX ON HERO VISUAL ---------- */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && isFinePointer && !prefersReducedMotion) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const img = document.getElementById('macbookImg');
      img.style.transform = `rotateY(${relX * 8}deg) rotateX(${relY * -8}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      document.getElementById('macbookImg').style.transform = '';
    });
  }

  /* ---------- 10. PROJECT FILTERING ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = card.dataset.category.split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('filtered-out', !match);
      });
    });
  });

  /* ---------- 11. CONTACT FORM (Formspree — real submission, no redirect) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const formSubmitBtn = contactForm.querySelector('.form-submit');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const formData = new FormData(contactForm);

    formSubmitBtn.disabled = true;
    formNote.style.color = '';
    formNote.textContent = 'Sending your message...';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        formNote.textContent = `Thanks, ${name.split(' ')[0]}! Your message has been sent successfully — I'll get back to you soon.`;
        contactForm.reset();
      } else {
        const data = await response.json().catch(() => null);
        const errorMsg = data && data.errors
          ? data.errors.map((err) => err.message).join(', ')
          : 'Something went wrong. Please try again or email me directly.';
        formNote.style.color = '#f87171';
        formNote.textContent = errorMsg;
      }
    } catch (error) {
      formNote.style.color = '#f87171';
      formNote.textContent = 'Network error — please check your connection and try again.';
    } finally {
      formSubmitBtn.disabled = false;
    }
  });

  /* ---------- 12. BACK TO TOP already wired above ---------- */

  /* ---------- 13. MUSIC TOGGLE (ambient tone via WebAudio, optional) ---------- */
  const musicToggle = document.getElementById('musicToggle');
  let audioCtx, oscillator, gainNode, playing = false;

  musicToggle.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (!playing) {
      oscillator = audioCtx.createOscillator();
      gainNode = audioCtx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 110; // low ambient hum
      gainNode.gain.value = 0.02;
      oscillator.connect(gainNode).connect(audioCtx.destination);
      oscillator.start();
      playing = true;
      musicToggle.setAttribute('aria-pressed', 'true');
    } else {
      oscillator.stop();
      playing = false;
      musicToggle.setAttribute('aria-pressed', 'false');
    }
  });

  /* ---------- 14. MISC ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
