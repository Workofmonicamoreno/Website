/* ============================================
   DR. MONICA MORENO — PREMIUM INTERACTIONS
   Particle System, Carousel, Lightbox, Cursor
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Preloader ──
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader?.classList.add('done'), 2000);
  });
  // Fallback: force hide after 4s
  setTimeout(() => preloader?.classList.add('done'), 4000);

  // ── Custom Cursor ──
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (cursor && follower && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let cx = 0, cy = 0, fx = 0, fy = 0;
    document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
    const interactives = 'a, button, .nav__link, .gallery__item, .svc, .testi, .faq__q, .gf, .btn, .contact-card, input, select, textarea';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(interactives)) { cursor.classList.add('hover'); follower.classList.add('hover'); }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(interactives)) { cursor.classList.remove('hover'); follower.classList.remove('hover'); }
    });
    (function moveCursor() {
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      fx += (cx - fx) * 0.15;
      fy += (cy - fy) * 0.15;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(moveCursor);
    })();
  }

  // ── Hero Particle System ──
  const canvas = document.getElementById('heroParticles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;
    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.gold = Math.random() > 0.7;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.gold
          ? `rgba(184, 148, 62, ${this.opacity})`
          : `rgba(26, 39, 68, ${this.opacity * 0.5})`;
        ctx.fill();
      }
    }

    const count = Math.min(80, Math.floor(w * h / 15000));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    function animateParticles() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => { p.update(); p.draw(); });

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(184, 148, 62, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // ── Navigation ──
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('nav--scrolled', window.scrollY > 60);
    const btt = document.getElementById('btt');
    btt?.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  navToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    navMenu?.classList.remove('open');
    navToggle?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  // Active link tracking
  const sections = document.querySelectorAll('section[id]');
  const obsNav = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-20% 0px -80% 0px' });
  sections.forEach(s => obsNav.observe(s));

  // ── Scroll Animations ──
  const obsAnim = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('animated'), delay);
        obsAnim.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-animate]').forEach(el => obsAnim.observe(el));

  // ── Counter Animation ──
  const obsCount = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2200;
        const start = performance.now();
        const animate = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        obsCount.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => obsCount.observe(el));

  // ── Testimonial Carousel ──
  const track = document.getElementById('testiTrack');
  const dotsContainer = document.getElementById('testiDots');
  if (track && dotsContainer) {
    const cards = track.querySelectorAll('.testi');
    let current = 0;
    let perView = 3;
    let autoTimer;

    const getPerView = () => {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    const totalPages = () => Math.ceil(cards.length / perView);

    const buildDots = () => {
      dotsContainer.innerHTML = '';
      const pages = totalPages();
      for (let i = 0; i < pages; i++) {
        const dot = document.createElement('div');
        dot.className = `dot${i === current ? ' active' : ''}`;
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    };

    const goTo = (index) => {
      const pages = totalPages();
      current = ((index % pages) + pages) % pages;
      const cardWidth = cards[0].offsetWidth + 24; // gap
      track.style.transform = `translateX(-${current * perView * cardWidth}px)`;
      dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
      resetAuto();
    };

    const resetAuto = () => {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), 5000);
    };

    const init = () => {
      perView = getPerView();
      if (current >= totalPages()) current = 0;
      buildDots();
      goTo(current);
    };

    init();
    window.addEventListener('resize', init);
    document.getElementById('testiPrev')?.addEventListener('click', () => goTo(current - 1));
    document.getElementById('testiNext')?.addEventListener('click', () => goTo(current + 1));

    // Touch swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; clearInterval(autoTimer); }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
      resetAuto();
    }, { passive: true });
  }

  // ── Gallery Filters ──
  const filterBtns = document.querySelectorAll('.gf');
  const galleryItems = document.querySelectorAll('.gallery__item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;
        item.style.transition = 'opacity .3s ease, transform .3s ease';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          item.style.display = show ? '' : 'none';
          if (show) requestAnimationFrame(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; });
        }, 250);
      });
    });
  });

  // ── Gallery Lightbox ──
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let lightboxIndex = 0;
  const lightboxImages = [];

  galleryItems.forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) {
      lightboxImages.push(img.src);
      item.addEventListener('click', () => { lightboxIndex = i; openLightbox(img.src); });
    }
  });

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => {
    if (lightboxImages.length === 0) return;
    lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    lightboxImg.src = lightboxImages[lightboxIndex];
  });
  document.getElementById('lightboxNext')?.addEventListener('click', () => {
    if (lightboxImages.length === 0) return;
    lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
    lightboxImg.src = lightboxImages[lightboxIndex];
  });
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev')?.click();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext')?.click();
  });

  // ── FAQ Accordion ──
  document.querySelectorAll('.faq__item').forEach(item => {
    const q = item.querySelector('.faq__q');
    q?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq__item').forEach(other => { if (other !== item) other.classList.remove('open'); });
      item.classList.toggle('open', !isOpen);
      q.setAttribute('aria-expanded', !isOpen);
    });
  });

  // ── Booking Form → WhatsApp ──
  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(bookingForm);
    const name = fd.get('name') || '';
    const phone = fd.get('phone') || '';
    const email = fd.get('email') || '';
    const service = fd.get('service') || '';
    const level = fd.get('level') || '';
    const target = fd.get('target') || '';
    const message = fd.get('message') || '';

    const waMsg = encodeURIComponent(
      `Hello Dr. Monica! I'd like to book a session.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      (email ? `Email: ${email}\n` : '') +
      `Program: ${service}\n` +
      (level ? `Current Level: ${level}\n` : '') +
      (target ? `Target Band: ${target}\n` : '') +
      (message ? `\nNotes: ${message}\n` : '') +
      `\n(Sent from website)`
    );
    window.open(`https://wa.me/971544228631?text=${waMsg}`, '_blank');
  });

  // ── Back to Top ──
  document.getElementById('btt')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Footer Year ──
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Parallax on scroll (subtle) ──
  const parallaxElements = document.querySelectorAll('.hero__shape, .float-card');
  if (window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      parallaxElements.forEach(el => {
        const speed = el.classList.contains('hero__shape') ? 0.3 : 0.15;
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  // ── Animated Book Stack (scroll-based falling/restacking) ──
  const books = [
    document.getElementById('book1'),
    document.getElementById('book2'),
    document.getElementById('book3'),
    document.getElementById('book4')
  ].filter(Boolean);

  if (books.length) {
    const fallingClasses = ['falling-1', 'falling-2', 'falling-3', 'falling-4'];
    let lastScrollY = 0;
    const docHeight = () => document.documentElement.scrollHeight - window.innerHeight;

    const updateBooks = () => {
      const scrollY = window.scrollY;
      const progress = Math.min(scrollY / (docHeight() * 0.5), 1); // fully fallen by 50% scroll

      books.forEach((book, i) => {
        const threshold = (i + 1) * 0.15; // staggered: 15%, 30%, 45%, 60%
        if (progress > threshold) {
          book.classList.add(fallingClasses[i]);
        } else {
          book.classList.remove(fallingClasses[i]);
        }
      });

      lastScrollY = scrollY;
    };

    window.addEventListener('scroll', updateBooks, { passive: true });
    updateBooks();
  }

  // ── Magnetic button effect ──
  document.querySelectorAll('.btn--gold').forEach(btn => {
    if (!window.matchMedia('(hover:hover)').matches) return;
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translateY(-3px) translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

});
