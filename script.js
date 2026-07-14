// Orbit tilt follows cursor slightly (parallax on top of auto-spin)
  const orbitWrap = document.getElementById('orbitWrap');
  const orbitScene = document.getElementById('orbitScene');
  if (orbitWrap && orbitScene) {
    orbitWrap.addEventListener('mousemove', (e) => {
      const r = orbitWrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      orbitScene.style.setProperty('--px', x);
      orbitScene.style.marginTop = (y * 20) + 'px';
    });
  }

  // Tilt effect for cards
  document.querySelectorAll('.tilt-card, .project-card, .edu-card, .profile-card, .cert-card, .service-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateY(0) rotateX(0) translateY(0)';
    });
  });

  // Scroll reveal with stagger
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => { 
      if(en.isIntersecting){ 
        setTimeout(() => {
          en.target.classList.add('in'); 
        }, i * 80);
        io.unobserve(en.target); 
      } 
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Mobile nav toggle
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavClose = document.getElementById('mobileNavClose');

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mobileNavClose && mobileNav) {
    mobileNavClose.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ---- BOOT SEQUENCE ----
  (function boot(){
    const screen = document.getElementById('boot-screen');
    const fill = document.getElementById('bootFill');
    const pct = document.getElementById('bootPct');
    const name = document.getElementById('bootName');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { screen.classList.add('hidden'); return; }
    let p = 0;
    const step = () => {
      p += Math.random() * 14 + 6;
      if (p >= 100) { p = 100; }
      fill.style.width = p + '%';
      pct.textContent = Math.floor(p) + '%';
      if (p < 100) { setTimeout(step, 90); }
      else {
        name.classList.add('show');
        setTimeout(() => screen.classList.add('hidden'), 650);
      }
    };
    setTimeout(step, 200);
  })();

  // ---- PARTICLE FIELD ----
  (function particles(){
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, points = [];
    function resize(){
      w = canvas.width = window.innerWidth;
      h = canvas.height = Math.min(window.innerHeight, 900);
    }
    resize();
    window.addEventListener('resize', resize);
    const count = Math.min(70, Math.floor(w / 22));
    for (let i = 0; i < count; i++){
      points.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25
      });
    }
    function draw(){
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(0,229,255,0.55)';
      for (const pt of points){
        pt.x += pt.vx; pt.y += pt.vy;
        if (pt.x < 0 || pt.x > w) pt.vx *= -1;
        if (pt.y < 0 || pt.y > h) pt.vy *= -1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < points.length; i++){
        for (let j = i + 1; j < points.length; j++){
          const a = points[i], b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120){
            ctx.strokeStyle = 'rgba(123,97,255,' + (0.12 * (1 - d / 120)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    }
    draw();
  })();

  // ---- LIVE GITHUB STATS ----
  (function githubStats(){
    const el = document.getElementById('githubStats');
    if (!el) return;
    fetch('https://api.github.com/users/siddharthsinghtomar')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        el.innerHTML =
          '<div class="gh-stat"><b>' + (data.public_repos ?? '—') + '</b><span>Public Repos</span></div>' +
          '<div class="gh-stat"><b>' + (data.followers ?? '—') + '</b><span>Followers</span></div>' +
          '<div class="gh-stat"><b>' + (data.following ?? '—') + '</b><span>Following</span></div>';
      })
      .catch(() => {
        el.innerHTML = '<div class="gh-stat-error">Live GitHub data unavailable right now — <a href="https://github.com/siddharthsinghtomar" target="_blank" rel="noopener">view profile directly →</a></div>';
      });
  })();

  // ---- SCROLL PROGRESS BAR ----
  (function scrollProgress(){
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    function update(){
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
      bar.style.width = (isFinite(scrolled) ? scrolled : 0) + '%';
    }
    document.addEventListener('scroll', update, { passive: true });
    update();
  })();

  // ---- CURSOR SPOTLIGHT (desktop only) ----
  (function cursorGlow(){
    const glow = document.getElementById('cursor-glow');
    if (!glow || window.matchMedia('(max-width: 860px)').matches) return;
    window.addEventListener('mousemove', (e) => {
      glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
    });
  })();

  // ---- FLOATING NAV SCROLL EFFECT ----
  (function floatingNav(){
    const header = document.getElementById('main-header');
    if (!header) return;
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  })();

  // ---- ACTIVE NAV LINK ON SCROLL ----
  (function activeNavOnScroll(){
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[data-section]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

    sections.forEach(section => observer.observe(section));
  })();

  // ---- ANIMATED COUNTERS ----
  (function animatedCounters(){
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target'));
          const duration = 2000;
          const start = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);
            counter.textContent = current + (target > 5 ? '+' : '');

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target + '+';
            }
          }

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  })();

  // ---- SKILL BAR ANIMATION ----
  (function skillBars(){
    const bars = document.querySelectorAll('.bar .fill');
    if (!bars.length) return;

    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width');
          if (targetWidth) {
            setTimeout(() => {
              bar.style.width = targetWidth;
            }, 200);
          }
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    bars.forEach(bar => barObserver.observe(bar));
  })();

  // ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
  (function smoothScroll(){
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          const headerOffset = 100;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  })();

  // ---- PROJECT CARD INTERACTIONS ----
  (function projectCards(){
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        // Add a subtle click ripple effect
        card.style.transform = 'perspective(700px) rotateY(0) rotateX(0) translateY(-2px) scale(0.98)';
        setTimeout(() => {
          card.style.transform = '';
        }, 150);
      });
    });
  })();