/* ============================================
   SIMPA SIB — Main JavaScript
   ============================================ */

(function() {
  'use strict';

  /* ---------- SVG Icons Library ---------- */
  const icons = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.35 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    /* Service icons */
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    thermometer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    shovel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22l1-1h3l9-9"/><path d="M13 6l6-3 2 2-3 6-2 2-5-5 2-2z"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><line x1="8" y1="6" x2="10" y2="6"/><line x1="14" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h18l-2 13H5L3 3z"/><path d="M3 3l-1.5 9h21L21 3"/><path d="M7.5 12v9"/><path d="M16.5 12v9"/><path d="M4.5 21h15"/></svg>',
  };

  window.SIMPAIcons = icons;

  /* ---------- Logo SVG ---------- */
  const logoSVG = `<svg viewBox="0 0 180 42" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 28C4 28 6 20 12 16C18 12 14 6 14 6C14 6 22 12 18 20C16 24 20 26 20 26" stroke="#E8720C" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 34V28C8 28 8 24 12 22C16 20 16 16 16 16" stroke="#E8720C" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    <text x="30" y="30" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="28" fill="#FFFFFF" letter-spacing="3">SIMPA</text>
    <text x="132" y="30" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="28" fill="#E8720C" letter-spacing="2">SIB</text>
  </svg>`;

  /* ---------- Header Component ---------- */
  function createHeader(activePage) {
    const nav = [
      { href: 'index.html', label: 'Acas\u0103', id: 'home' },
      { href: 'servicii.html', label: 'Servicii', id: 'servicii' },
      { href: 'calculator.html', label: 'Calculator Pre\u021B', id: 'calculator' },
      { href: 'portofoliu.html', label: 'Portofoliu', id: 'portofoliu' },
      { href: 'despre.html', label: 'Despre Noi', id: 'despre' },
      { href: 'blog.html', label: 'Blog', id: 'blog' },
      { href: 'contact.html', label: 'Contact', id: 'contact' },
    ];

    const navLinks = nav.map(n =>
      `<a href="${n.href}" ${n.id === activePage ? 'class="active"' : ''}>${n.label}</a>`
    ).join('');

    const mobileLinks = nav.map(n =>
      `<a href="${n.href}" ${n.id === activePage ? 'class="active"' : ''}>${n.label}</a>`
    ).join('');

    return `
    <header class="header header--transparent" id="mainHeader">
      <div class="header__inner">
        <a href="index.html" class="header__logo" aria-label="Simpa SIB - Acas\u0103">
          ${logoSVG}
        </a>
        <nav class="header__nav" aria-label="Navigare principal\u0103">
          ${navLinks}
        </nav>
        <div class="header__cta">
          <a href="tel:+40723323933" class="header__phone" aria-label="Sun\u0103 acum">
            ${icons.phone}
            <span>0723 323 933</span>
          </a>
        </div>
        <button class="hamburger" id="hamburgerBtn" aria-label="Meniu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu" role="dialog" aria-label="Meniu navigare">
      ${mobileLinks}
    </div>`;
  }

  /* ---------- Footer Component ---------- */
  function createFooter() {
    return `
    <footer class="footer">
      <div class="footer__main">
        <div class="container">
          <div class="footer__grid">
            <div class="footer__brand">
              <a href="index.html" class="header__logo" style="margin-bottom:8px;display:inline-flex;">
                ${logoSVG}
              </a>
              <p>Instal\u0103m viitorul casei tale. De la proiect p\u00e2n\u0103 la cheie, suntem partenerul t\u0103u de \u00eencredere pentru toate tipurile de instala\u021Bii.</p>
              <div class="footer__social">
                <a href="#" aria-label="Facebook">${icons.facebook}</a>
                <a href="#" aria-label="Instagram">${icons.instagram}</a>
                <a href="#" aria-label="YouTube">${icons.youtube}</a>
                <a href="#" aria-label="LinkedIn">${icons.linkedin}</a>
              </div>
            </div>
            <div>
              <h4 class="footer__heading">Servicii</h4>
              <ul class="footer__links">
                <li><a href="servicii.html">Bran\u0219amente Ap\u0103/Canal/Gaz</a></li>
                <li><a href="servicii.html">\u00CEnc\u0103lzire \u00een Pardoseal\u0103</a></li>
                <li><a href="servicii.html">Instala\u021Bii Termice</a></li>
                <li><a href="servicii.html">Instala\u021Bii Sanitare</a></li>
                <li><a href="servicii.html">Proiectare</a></li>
                <li><a href="servicii.html">Automatiz\u0103ri</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer__heading">Companie</h4>
              <ul class="footer__links">
                <li><a href="despre.html">Despre Noi</a></li>
                <li><a href="portofoliu.html">Portofoliu</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="calculator.html">Calculator Pre\u021B</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer__heading">Contact</h4>
              <div class="footer__contact-item">
                ${icons.phone}
                <span>0723 323 933</span>
              </div>
              <div class="footer__contact-item">
                ${icons.mail}
                <span>contact@simpasib.ro</span>
              </div>
              <div class="footer__contact-item">
                ${icons.mapPin}
                <span>Sibiu, Str. Exemplu nr. 10,<br>Jude\u021Bul Sibiu, Rom\u00e2nia</span>
              </div>
              <div class="footer__map">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d44258.54122842!2d24.12!3d45.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474c6788fbc0bc6d%3A0x3e202990a498ebd2!2sSibiu!5e0!3m2!1sro!2sro!4v1" allowfullscreen="" loading="lazy" title="Hart\u0103 Sibiu"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="footer__bottom">
          <p class="footer__copyright">\u00a9 ${new Date().getFullYear()} Simpa SIB. Toate drepturile rezervate.</p>
          <div class="footer__certifications">
            <span>ISO 9001</span>
            <span>Autorizat ANRE</span>
            <span>Autorizat ISCIR</span>
          </div>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- Inject Header & Footer ---------- */
  function injectComponents() {
    const headerSlot = document.getElementById('header-slot');
    const footerSlot = document.getElementById('footer-slot');
    const activePage = document.body.dataset.page || 'home';

    if (headerSlot) headerSlot.innerHTML = createHeader(activePage);
    if (footerSlot) footerSlot.innerHTML = createFooter();
  }

  /* ---------- Header Scroll Behavior ---------- */
  function initHeaderScroll() {
    const header = document.getElementById('mainHeader');
    if (!header) return;

    let lastScroll = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 60) {
        header.classList.remove('header--transparent');
        header.classList.add('header--solid');
      } else {
        header.classList.add('header--transparent');
        header.classList.remove('header--solid');
      }
      lastScroll = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    const btn = document.getElementById('hamburgerBtn');
    const menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
      const isOpen = btn.classList.toggle('active');
      menu.classList.toggle('active');
      btn.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        btn.classList.remove('active');
        menu.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll Reveal (IntersectionObserver) ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => observer.observe(el));
  }

  /* ---------- Counter Animation ---------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.counter, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = prefix + value.toLocaleString('ro-RO') + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(el => observer.observe(el));
  }

  /* ---------- Testimonial Slider ---------- */
  function initTestimonialSlider() {
    const track = document.querySelector('.testimonials-track');
    const prevBtn = document.querySelector('.slider-btn--prev');
    const nextBtn = document.querySelector('.slider-btn--next');
    const dotsContainer = document.querySelector('.slider-dots');
    if (!track) return;

    const cards = track.querySelectorAll('.testimonial-card');
    let perView = 3;
    let current = 0;

    function updatePerView() {
      if (window.innerWidth < 768) perView = 1;
      else if (window.innerWidth < 1024) perView = 2;
      else perView = 3;
    }

    function maxSlide() {
      return Math.max(0, cards.length - perView);
    }

    function updateSlider() {
      const pct = (current / cards.length) * 100;
      track.style.transform = `translateX(-${pct}%)`;
      if (dotsContainer) {
        dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
          d.classList.toggle('active', i === current);
        });
      }
    }

    function buildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      for (let i = 0; i <= maxSlide(); i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
        dot.addEventListener('click', () => { current = i; updateSlider(); });
        dotsContainer.appendChild(dot);
      }
    }

    updatePerView();
    buildDots();
    updateSlider();

    if (prevBtn) prevBtn.addEventListener('click', () => {
      current = Math.max(0, current - 1);
      updateSlider();
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
      current = Math.min(maxSlide(), current + 1);
      updateSlider();
    });

    window.addEventListener('resize', () => {
      updatePerView();
      current = Math.min(current, maxSlide());
      buildDots();
      updateSlider();
    });
  }

  /* ---------- Portfolio Filters ---------- */
  function initPortfolioFilters() {
    const buttons = document.querySelectorAll('.portfolio-filters button');
    const items = document.querySelectorAll('.portfolio-item');
    if (!buttons.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        items.forEach(item => {
          const match = filter === 'all' || item.dataset.category === filter;
          item.style.display = match ? '' : 'none';
          if (match) {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 0.4s, transform 0.4s';
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            });
          }
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        const data = JSON.parse(el.dataset.lightbox);
        lightbox.querySelector('.lightbox__image img').src = data.img;
        lightbox.querySelector('.lightbox__image img').alt = data.title;
        lightbox.querySelector('.lightbox__title').textContent = data.title;

        const meta = lightbox.querySelector('.lightbox__meta');
        meta.innerHTML = `
          <div class="lightbox__meta-item">${icons.mapPin}<span class="lightbox__meta-label">Loca\u021Bie:</span> ${data.location}</div>
          <div class="lightbox__meta-item">${icons.layers}<span class="lightbox__meta-label">Suprafa\u021B\u0103:</span> ${data.area}</div>
          <div class="lightbox__meta-item">${icons.clock}<span class="lightbox__meta-label">Durat\u0103:</span> ${data.duration}</div>
          <div class="lightbox__meta-item">${icons.wrench}<span class="lightbox__meta-label">Servicii:</span> ${data.services}</div>
        `;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFAQ() {
    document.querySelectorAll('.faq-item__question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasActive = item.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

        if (!wasActive) item.classList.add('active');
      });
    });
  }

  /* ---------- Hero Particles ---------- */
  function initParticles() {
    const container = document.querySelector('.hero__particles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'hero__particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (6 + Math.random() * 6) + 's';
      p.style.width = (2 + Math.random() * 3) + 'px';
      p.style.height = p.style.width;
      container.appendChild(p);
    }
  }

  /* ---------- Smooth Scroll for anchor links ---------- */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- Calculator Logic ---------- */
  function initCalculator() {
    const calc = document.getElementById('calculator');
    if (!calc) return;
    // Skip if page has its own inline calculator logic
    if (calc.dataset.inlineCalc) return;

    let currentStep = 0;
    const panels = calc.querySelectorAll('.calculator__panel');
    const indicators = calc.querySelectorAll('.calculator__step-indicator');

    // State
    const state = {
      type: 'casa',
      area: 150,
      services: [],
      baths: 2,
      floors: 1,
      floorType: 'gresie',
      newBoiler: true,
    };

    function showStep(step) {
      panels.forEach((p, i) => {
        p.classList.toggle('active', i === step);
      });
      indicators.forEach((ind, i) => {
        ind.classList.remove('active', 'completed');
        if (i < step) ind.classList.add('completed');
        if (i === step) ind.classList.add('active');
      });
      currentStep = step;
    }

    // Type selection
    calc.querySelectorAll('.type-option').forEach(opt => {
      opt.addEventListener('click', () => {
        calc.querySelectorAll('.type-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        state.type = opt.dataset.type;
      });
    });

    // Area slider
    const areaSlider = calc.querySelector('#areaSlider');
    const areaValue = calc.querySelector('#areaValue');
    if (areaSlider) {
      areaSlider.addEventListener('input', () => {
        state.area = parseInt(areaSlider.value);
        if (areaValue) areaValue.textContent = state.area + ' mp';
      });
    }

    // Service checkboxes
    calc.querySelectorAll('.checkbox-option').forEach(opt => {
      opt.addEventListener('click', () => {
        opt.classList.toggle('selected');
        const svc = opt.dataset.service;
        if (opt.classList.contains('selected')) {
          if (!state.services.includes(svc)) state.services.push(svc);
        } else {
          state.services = state.services.filter(s => s !== svc);
        }
      });
    });

    // Detail fields
    const bathsSelect = calc.querySelector('#bathsSelect');
    const floorsSelect = calc.querySelector('#floorsSelect');
    const floorTypeSelect = calc.querySelector('#floorTypeSelect');
    const boilerToggle = calc.querySelector('#boilerToggle');

    if (bathsSelect) bathsSelect.addEventListener('change', () => state.baths = parseInt(bathsSelect.value));
    if (floorsSelect) floorsSelect.addEventListener('change', () => state.floors = parseInt(floorsSelect.value));
    if (floorTypeSelect) floorTypeSelect.addEventListener('change', () => state.floorType = floorTypeSelect.value);
    if (boilerToggle) boilerToggle.addEventListener('change', () => state.newBoiler = boilerToggle.checked);

    // Navigation
    calc.querySelectorAll('[data-calc-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentStep < panels.length - 1) {
          if (currentStep === 2) calculatePrice();
          showStep(currentStep + 1);
        }
      });
    });

    calc.querySelectorAll('[data-calc-prev]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentStep > 0) showStep(currentStep - 1);
      });
    });

    // Price calculation
    function calculatePrice() {
      let minTotal = 0;
      let maxTotal = 0;
      const breakdown = [];

      const area = state.area;
      const multiplier = state.type === 'comercial' ? 1.2 : (state.type === 'apartament' ? 0.85 : 1);

      state.services.forEach(svc => {
        let min = 0, max = 0, label = '';

        switch (svc) {
          case 'incalzire':
            min = area * 25 * multiplier;
            max = area * 35 * multiplier;
            label = '\u00CEnc\u0103lzire \u00een pardoseal\u0103';
            break;
          case 'sanitare':
            min = (state.baths * 1500 + 800) * multiplier;
            max = (state.baths * 3000 + 1500) * multiplier;
            label = 'Instala\u021Bii sanitare';
            break;
          case 'centrala':
            if (state.newBoiler) {
              min = 2000 * multiplier;
              max = 4500 * multiplier;
            } else {
              min = 800 * multiplier;
              max = 1500 * multiplier;
            }
            label = 'Central\u0103 termic\u0103 + montaj';
            break;
          case 'bransament-apa':
            min = 800; max = 2000;
            label = 'Bran\u0219ament ap\u0103';
            break;
          case 'bransament-canal':
            min = 1000; max = 2500;
            label = 'Bran\u0219ament canal';
            break;
          case 'bransament-gaz':
            min = 1200; max = 3000;
            label = 'Bran\u0219ament gaz';
            break;
          case 'proiectare':
            min = area * 3;
            max = area * 5;
            label = 'Proiectare instala\u021Bii';
            break;
          case 'sapaturi':
            const ml = 20 + (area / 230) * 20;
            min = ml * 15;
            max = ml * 25;
            label = 'S\u0103p\u0103turi \u0219i terasamente';
            break;
          case 'automatizari':
            min = 1500 * multiplier;
            max = 3500 * multiplier;
            label = 'Automatiz\u0103ri / Smart Home';
            break;
        }

        min = Math.round(min);
        max = Math.round(max);
        if (min > 0) {
          breakdown.push({ label, min, max });
          minTotal += min;
          maxTotal += max;
        }
      });

      // Package discount
      let discount = 0;
      if (state.services.length >= 4) {
        discount = 10;
        minTotal = Math.round(minTotal * 0.9);
        maxTotal = Math.round(maxTotal * 0.9);
      }

      // Render result
      const resultPanel = calc.querySelector('#resultPanel');
      if (!resultPanel) return;

      const breakdownHTML = breakdown.map(b =>
        `<div class="result-breakdown__item">
          <span class="result-breakdown__label">${b.label}</span>
          <span class="result-breakdown__value">${b.min.toLocaleString('ro-RO')} - ${b.max.toLocaleString('ro-RO')} EUR</span>
        </div>`
      ).join('');

      const discountHTML = discount > 0
        ? `<div class="result-discount">${icons.zap} Reducere pachet complet: -${discount}%</div>`
        : '';

      resultPanel.innerHTML = `
        <div class="result-panel">
          <div class="result-panel__icon">${icons.check}</div>
          <div class="result-panel__price" id="priceCounter" data-min="${minTotal}" data-max="${maxTotal}">
            ${minTotal.toLocaleString('ro-RO')} - ${maxTotal.toLocaleString('ro-RO')} EUR
          </div>
          <p class="result-panel__range">Pre\u021B estimativ pentru ${area} mp \u2022 ${state.services.length} servicii selectate</p>
          ${discountHTML}
          <div class="result-breakdown">
            ${breakdownHTML}
            <div class="result-breakdown__total">
              <span class="result-breakdown__label">Total estimativ</span>
              <span class="result-breakdown__value">${minTotal.toLocaleString('ro-RO')} - ${maxTotal.toLocaleString('ro-RO')} EUR</span>
            </div>
          </div>
          <div class="result-note">
            Pre\u021Bul exact se stabile\u0219te dup\u0103 vizita tehnic\u0103 gratuit\u0103. Estimarea de mai sus este orientativ\u0103 \u0219i poate varia \u00een func\u021Bie de complexitatea lucr\u0103rii.
          </div>
          <div class="result-actions">
            <button class="btn btn--primary" onclick="document.getElementById('offerModal').classList.add('active')">
              ${icons.send} Trimite Cererea de Ofert\u0103
            </button>
            <button class="btn btn--outline" onclick="window.SIMPACalc.downloadPDF()">
              ${icons.download} Descarc\u0103 Oferta PDF
            </button>
          </div>
        </div>
      `;

      // Animate price counter
      animatePriceReveal(minTotal, maxTotal);
    }

    function animatePriceReveal(min, max) {
      const el = document.getElementById('priceCounter');
      if (!el) return;
      const duration = 1500;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentMin = Math.round(eased * min);
        const currentMax = Math.round(eased * max);
        el.textContent = currentMin.toLocaleString('ro-RO') + ' - ' + currentMax.toLocaleString('ro-RO') + ' EUR';
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // Download PDF (simple print-based)
    window.SIMPACalc = {
      downloadPDF: function() {
        const resultPanel = calc.querySelector('#resultPanel');
        if (!resultPanel) return;
        const printWin = window.open('', '_blank');
        printWin.document.write(`<!DOCTYPE html><html><head><title>Ofert\u0103 Simpa SIB</title>
          <style>
            body { font-family: 'DM Sans', Arial, sans-serif; padding: 40px; color: #0A1628; }
            h1 { font-size: 28px; margin-bottom: 8px; }
            h2 { color: #E8720C; font-size: 20px; margin-bottom: 20px; }
            .item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .total { font-weight: bold; font-size: 18px; border-top: 2px solid #0A1628; margin-top: 12px; padding-top: 12px; }
            .note { margin-top: 24px; padding: 16px; background: #f5f6fa; border-radius: 8px; font-size: 14px; color: #666; }
            .logo { font-size: 32px; font-weight: 800; letter-spacing: 3px; }
            .logo span { color: #E8720C; }
          </style>
        </head><body>
          <div class="logo">SIMPA <span>SIB</span></div>
          <h1>Ofert\u0103 Estimativ\u0103</h1>
          <h2>Instala\u021Bii Complete pentru Casa Ta</h2>
          <p><strong>Tip:</strong> ${state.type} | <strong>Suprafa\u021B\u0103:</strong> ${state.area} mp | <strong>B\u0103i:</strong> ${state.baths} | <strong>Etaje:</strong> ${state.floors}</p>
          <hr>
          ${resultPanel.querySelector('.result-breakdown') ? resultPanel.querySelector('.result-breakdown').innerHTML : ''}
          <div class="note">Pre\u021Bul exact se stabile\u0219te dup\u0103 vizita tehnic\u0103 gratuit\u0103. Acest document este doar o estimare orientativ\u0103.</div>
          <p style="margin-top:32px; font-size: 13px; color: #999;">\u00a9 ${new Date().getFullYear()} Simpa SIB | contact@simpasib.ro | 0723 323 933</p>
        </body></html>`);
        printWin.document.close();
        printWin.print();
      }
    };

    showStep(0);
  }

  /* ---------- Modal ---------- */
  function initModals() {
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = document.getElementById(btn.dataset.modalOpen);
        if (modal) {
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-overlay');
        if (modal) {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
  }

  /* ---------- Lazy Load Images ---------- */
  function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    if (!images.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    images.forEach(img => observer.observe(img));
  }

  /* ---------- Preloader ---------- */
  function initPreloader() {
    // Inject preloader HTML
    var preloaderHTML = '<div class="preloader" id="preloader">'
      + '<div class="preloader__flame">'
      + '  <div class="preloader__flame-outer"></div>'
      + '  <div class="preloader__flame-core"></div>'
      + '  <div class="preloader__flame-glow"></div>'
      + '  <div class="preloader__pipes">'
      + '    <div class="preloader__pipe preloader__pipe--left"></div>'
      + '    <div class="preloader__pipe preloader__pipe--right"></div>'
      + '    <div class="preloader__pipe preloader__pipe--bottom"></div>'
      + '  </div>'
      + '</div>'
      + '<div class="preloader__logo">'
      + '  <span>S</span><span>I</span><span>M</span><span>P</span><span>A</span>'
      + '  <span>&nbsp;</span>'
      + '  <span class="accent">S</span><span class="accent">I</span><span class="accent">B</span>'
      + '</div>'
      + '<div class="preloader__line"></div>'
      + '<div class="preloader__sub">Instalații &bull; Sibiu, România</div>'
      + '</div>';

    document.body.insertAdjacentHTML('afterbegin', preloaderHTML);

    // Hide preloader after animations complete
    var preloader = document.getElementById('preloader');
    setTimeout(function() {
      preloader.classList.add('hidden');
      // Remove from DOM after transition
      setTimeout(function() {
        preloader.remove();
      }, 600);
    }, 2800);
  }

  /* ---------- Favicon ---------- */
  function initFavicon() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
      + '<rect width="64" height="64" rx="12" fill="#0A1628"/>'
      + '<g transform="translate(32,38)">'
      + '  <ellipse cx="0" cy="8" rx="12" ry="4" fill="rgba(232,114,12,0.3)"/>'
      + '  <path d="M0-22c0 0-14 12-14 22s6 12 14 12 14-2 14-12S0-22 0-22z" fill="url(#fg)"/>'
      + '  <path d="M0-10c0 0-7 6-7 12s3 7 7 7 7-1 7-7S0-10 0-10z" fill="#ffcc33" opacity="0.9"/>'
      + '  <defs><linearGradient id="fg" x1="0" y1="-22" x2="0" y2="12" gradientUnits="userSpaceOnUse">'
      + '    <stop offset="0%" stop-color="#ffcc33"/>'
      + '    <stop offset="50%" stop-color="#ff9a3c"/>'
      + '    <stop offset="100%" stop-color="#E8720C"/>'
      + '  </linearGradient></defs>'
      + '</g>'
      + '</svg>';

    var link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  /* ---------- Init All ---------- */
  function init() {
    initPreloader();
    initFavicon();
    injectComponents();
    initHeaderScroll();
    initMobileMenu();
    initReveal();
    initCounters();
    initTestimonialSlider();
    initPortfolioFilters();
    initLightbox();
    initFAQ();
    initParticles();
    initSmoothScroll();
    initCalculator();
    initModals();
    initLazyLoad();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
