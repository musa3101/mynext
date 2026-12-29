import {
  CONTACT,
  PROJECTS,
  REVIEWS,
  $,
  $$,
  getSavedLang,
  setSavedLang,
  initThemeToggle,
  initSmartHeader,
  initBackToTopMarquees,
  initDialogsAndDrawer,
  initScrollReveals,
  syncLangBadges,
} from './data.js';

const state = {
  lang: getSavedLang(),
  filter: 'all',
};

const i18n = {
  es: {
    skip: 'Saltar al contenido principal',
    'nav.home': 'INICIO',
    'nav.about': 'SOBRE MÍ',
    'nav.projects': 'MIS PROYECTOS',
    'nav.process': 'CÓMO TRABAJO',
    'nav.pricing': 'PRECIOS ↗',
    'nav.contact': 'CONTACTO',
    'nav.cta': 'RESERVAR CITA',
    'nav.ctaShort': 'RESERVAR',
    'hero.playHint': 'VER SHOWCASE →',
    'about.title': 'WEBS MEMORABLES Y SISTEMAS DIGITALES A MEDIDA',
    'about.cta': 'VER MIS PROYECTOS',
    'about.lead': 'Soy Musa. Diseño y programo cada proyecto desde cero para que tu negocio destaque de verdad en internet y en la calle.',
    'about.p1': 'No soy una agencia llena de intermediarios ni trabajo con plantillas lentas. Hablas directamente conmigo desde la primera idea hasta el día en que tu web, tu carta QR o tus reservas empiezan a traer clientes reales.',
    'about.p2': 'Me encargo del entorno digital completo: web, cartas interactivas con alérgenos e idiomas, códigos QR físicos para mesas y furgonetas, posicionamiento en Google Maps y propiedad 100% del código para ti.',
    'about.sealCode': 'MNX-V2.0 · ESTUDIO INDEPENDIENTE',
    'metrics.m1.label': 'Casos reales seleccionados',
    'metrics.m1.sub': "Clientes activos en Palma y Port d'Andratx",
    'metrics.m2.label': 'Valoración en Google Maps',
    'metrics.m2.sub': 'Reseñas reales verificadas',
    'metrics.m3.label': 'Comisiones en reservas',
    'metrics.m3.sub': 'Sistemas propios sin cuotas mensuales',
    'metrics.m4.label': 'Propiedad total',
    'metrics.m4.sub': 'Código fuente, dominio y activos tuyos',
    'projects.eyebrow': '◊◊ MIS PROYECTOS · SELECCIÓN VERIFICADA',
    'projects.title': 'QUÉ HAY DETRÁS DE CADA TRABAJO',
    'projects.intro': 'Cinco proyectos reales con capturas en ordenador, tablet y móvil. Toca cualquiera para ver exactamente qué servicios se desarrollaron.',
    'projects.fAll': 'TODOS (5)',
    'projects.fHosp': 'RESTAURACIÓN & QR',
    'projects.fLocal': 'NEGOCIOS LOCALES',
    'projects.viewCase': 'VER QUÉ SE HIZO →',
    'p1.title': 'CONSULTORÍA',
    'p1.desc1': 'Todo proyecto empieza escuchando de verdad. Antes de tocar una pantalla, me siento contigo (en persona en Palma o por llamada) para entender cómo funciona tu negocio, quién es tu cliente y qué necesitas resolver: más reservas, una carta QR clara o una imagen que transmita confianza.',
    'p1.desc2': 'Analizo tu ficha de Google Maps y tu competencia local para detectar oportunidades reales y definir un alcance claro y honesto desde el primer día.',
    'p2.title': 'ARQUITECTURA',
    'p2.desc1': 'Ordeno la estructura para que cualquier persona entienda en 3 segundos qué haces, dónde estás y dónde pulsar para reservar mesa, pedir cita o escribirte por WhatsApp sin rodeos.',
    'p2.desc2': 'Planifico también los idiomas, los alérgenos en hostelería y la conexión con el mundo físico: códigos QR de mesa, carteles exteriores, tarjetas o vinilos de flota.',
    'p3.title': 'DISEÑO & CREACIÓN',
    'p3.desc1': 'Diseño la identidad visual y construyo tu web desde cero, rápida, clara y pensada para convertir visitas en clientes. Cero plantillas lentas ni ataduras.',
    'p3.desc2': 'Cuido cada transición, el contraste Día/Noche, la lectura en iPhone y Android y las herramientas a medida que necesites: desde apps para editar tu carta hasta sistemas propios de reservas.',
    'p4.title': 'DESPEGUE',
    'p4.desc1': 'Publico tu web lista para recibir clientes con dominio propio, conexión segura, carga ultrarrápida, presencia en Google Maps y reseñas verificadas.',
    'p4.desc2': 'El 100% de tu web y tus archivos son tuyos desde el primer día. Y después no desaparezco: sigo disponible por videollamada o correo para cambios, nuevos QR o mejoras futuras.',
    'pricingCta.kicker': '◊◊ TARIFAS EN PÁGINA APARTE',
    'pricingCta.title': '¿QUIERES VER LOS PLANES Y PRECIOS AL DETALLE?',
    'pricingCta.btn': 'VER PLANES Y PRECIOS ↗',
    'pricingCta.desc': 'Para mantener la portada limpia y centrada en el trabajo real, he separado las tarifas y preguntas frecuentes en su propia página.',
    'reviews.eyebrow': '◇◇ 5.0 ESTRELLAS EN GOOGLE MAPS',
    'reviews.title': 'LO QUE DICEN LOS NEGOCIOS QUE YA CONFÍAN EN MYNEXT',
    'reviews.cta': 'VER EN GOOGLE MAPS',
    'footer.tagline': 'HABLEMOS DE TU PROYECTO. <br />SIN COMPROMISO.',
    'footer.navLabel': 'NAVEGACIÓN',
    'footer.svcLabel': 'SERVICIOS',
    'footer.svc1': 'Webs a medida',
    'footer.svc2': 'Menú digital y QR',
    'footer.svc3': 'Sistemas de reservas',
    'footer.svc4': 'Identidad y material físico',
    'footer.waBtn': 'RESERVAR LLAMADA',
    'footer.formLead': 'Escríbeme qué necesita tu negocio o reserva llamada directa y te respondo en menos de 24h.',
    'footer.accept': 'Acepto la <a href="./privacidad.html" class="is-accent-text" style="text-decoration:underline;">Política de Privacidad</a> para responder mi solicitud',
    'footer.submit': 'ENVIAR MENSAJE',
    'heroModal.eyebrow': '◊◊ SHOWCASE MYNEXT 2026',
    'heroModal.title': 'PROYECTOS REALES SELECCIONADOS',
    'legal.aviso': 'AVISO LEGAL',
    'legal.privacidad': 'PRIVACIDAD',
    'legal.cookies': 'COOKIES',
    'err.email': 'Introduce un correo válido.',
    'err.message': 'Describe brevemente tu proyecto (mín. 10 caracteres).',
    'err.accept': 'Debes aceptar la Política de Privacidad para enviar.',
    'form.success': '¡Mensaje listo! Puedes enviarlo por correo o reservar tu consulta en el calendario.',
  },
  en: {
    skip: 'Skip to main content',
    'nav.home': 'HOME',
    'nav.about': 'ABOUT ME',
    'nav.projects': 'MY PROJECTS',
    'nav.process': 'HOW I WORK',
    'nav.pricing': 'PRICING ↗',
    'nav.contact': 'CONTACT',
    'nav.cta': 'BOOK A CALL',
    'nav.ctaShort': 'BOOK',
    'hero.playHint': 'VIEW SHOWCASE →',
    'about.title': 'MEMORABLE WEBSITES & CUSTOM DIGITAL SYSTEMS',
    'about.cta': 'VIEW MY PROJECTS',
    'about.lead': 'I’m Musa. I design and code every project from scratch so your business truly stands out online and on the street.',
    'about.p1': 'No agency layers or slow bloated templates. You talk directly to me from the first idea until the day your website, QR menu, or bookings bring real clients.',
    'about.p2': 'I handle the full digital ecosystem: websites, interactive menus with allergens & languages, physical QR stands for tables and vans, Google Maps SEO, and 100% code ownership.',
    'about.sealCode': 'MNX-V2.0 · INDEPENDENT STUDIO',
    'metrics.m1.label': 'Selected real case studies',
    'metrics.m1.sub': "Active businesses in Palma & Port d'Andratx",
    'metrics.m2.label': 'Google Maps rating',
    'metrics.m2.sub': 'Verified real reviews',
    'metrics.m3.label': 'Booking commissions',
    'metrics.m3.sub': 'Own systems with zero monthly fees',
    'metrics.m4.label': 'Full ownership',
    'metrics.m4.sub': 'Source code, domain & assets yours',
    'projects.eyebrow': '◊◊ MY PROJECTS · VERIFIED SELECTION',
    'projects.title': 'WHAT’S BEHIND EVERY PROJECT',
    'projects.intro': 'Five selected real projects with desktop, tablet & mobile captures. Tap any project to inspect exactly what we built.',
    'projects.fAll': 'ALL (5)',
    'projects.fHosp': 'HOSPITALITY & QR',
    'projects.fLocal': 'LOCAL BUSINESS',
    'projects.viewCase': 'SEE WHAT WE BUILT →',
    'p1.title': 'CONSULTING',
    'p1.desc1': 'Every project begins with real listening. Before opening any design tool, I meet with you (in Palma or on a call) to understand your business, ideal customers, and core goals.',
    'p1.desc2': 'I audit your Google Maps profile and local competitors to spot practical wins and agree on a clear, honest scope from day one.',
    'p2.title': 'ARCHITECTURE',
    'p2.desc1': 'I organize every section so visitors understand what you offer in 3 seconds and know right where to tap to book or message you on WhatsApp.',
    'p2.desc2': 'I also plan languages, hospitality allergen clarity, and physical touchpoints: table QRs, storefront posters, cards, and fleet wraps.',
    'p3.title': 'DESIGN & CRAFT',
    'p3.desc1': 'I design the visual identity and craft your website from scratch—fast, clear, and built to turn visitors into real clients. Zero bloated templates or lock-in.',
    'p3.desc2': 'Every transition, Day/Night contrast pair, mobile layout, and custom tool (like private menu-editor apps or direct booking flows) is crafted with care.',
    'p4.title': 'LAUNCH',
    'p4.desc1': 'I launch your website ready for customers with custom domain, secure connection, instant loading, Google visibility, and verified reviews.',
    'p4.desc2': 'You own 100% of your website and assets from day one—and I stay a call or email away for updates, new QRs, or future growth.',
    'pricingCta.kicker': '◊◊ DEDICATED PRICING PAGE',
    'pricingCta.title': 'WANT TO SEE PLANS & PRICING IN DETAIL?',
    'pricingCta.btn': 'VIEW PLANS & PRICING ↗',
    'pricingCta.desc': 'To keep the main page clean and focused on real work, pricing and FAQs live on their own dedicated page.',
    'reviews.eyebrow': '◇◇ 5.0 STARS ON GOOGLE MAPS',
    'reviews.title': 'WHAT BUSINESSES WHO TRUST MYNEXT SAY',
    'reviews.cta': 'VIEW ON GOOGLE MAPS',
    'footer.tagline': 'LET’S TALK ABOUT YOUR PROJECT. <br />NO OBLIGATION.',
    'footer.navLabel': 'NAVIGATION',
    'footer.svcLabel': 'SERVICES',
    'footer.svc1': 'Custom websites',
    'footer.svc2': 'Digital menu & QR',
    'footer.svc3': 'Booking systems',
    'footer.svc4': 'Brand & print assets',
    'footer.waBtn': 'BOOK A CALL',
    'footer.formLead': 'Tell me what your business needs or book your consultation directly on the calendar.',
    'footer.accept': 'I accept the <a href="./privacidad.html" class="is-accent-text" style="text-decoration:underline;">Privacy Policy</a> to receive a reply',
    'footer.submit': 'SEND MESSAGE',
    'heroModal.eyebrow': '◊◊ MYNEXT SHOWCASE 2026',
    'heroModal.title': 'SELECTED REAL PROJECTS',
    'legal.aviso': 'LEGAL NOTICE',
    'legal.privacidad': 'PRIVACY',
    'legal.cookies': 'COOKIES',
    'err.email': 'Please enter a valid email.',
    'err.message': 'Briefly describe your project (min. 10 chars).',
    'err.accept': 'Please accept the Privacy Policy to submit.',
    'form.success': 'Message ready! Send it via email or book your consultation on the calendar.',
  },
};

const processLists = {
  p1: {
    es: ['Reunión directa 1:1', 'Auditoría Google Maps', 'Objetivos y cliente ideal', 'Estudio competencia', 'Alcance y plazo claro', 'Sin intermediarios'],
    en: ['Direct 1:1 kickoff', 'Google Maps audit', 'Goals & target audience', 'Local competitor review', 'Clear scope & timeline', 'Zero middlemen'],
  },
  p2: {
    es: ['Mapa de secciones', 'Flujo de reservas', 'Idiomas y alérgenos', 'Materiales físicos QR', 'SEO local base', 'Enfoque Mobile-First'],
    en: ['Section blueprint', 'Direct booking flow', 'Languages & allergens', 'Physical QR touchpoints', 'Local SEO base', 'Mobile-first layout'],
  },
  p3: {
    es: ['Diseño exclusivo cero', 'Código limpio rápido', 'Modo Día / Noche', 'Apps de gestión propias', 'Seguridad y cabeceras', 'Pruebas en móvil real'],
    en: ['Bespoke UI design', 'Clean fast codebase', 'Day / Night themes', 'Custom admin apps', 'Security headers', 'Real mobile testing'],
  },
  p4: {
    es: ['Dominio propio activo', 'Carga ultrarrápida', 'Alta Google Maps', 'Propiedad 100% tuya', 'Guía rápida de uso', 'Soporte post-entrega'],
    en: ['Custom domain live', 'Ultra-fast loading', 'Google Maps synced', '100% yours from day one', 'Quick handover guide', 'Post-launch support'],
  },
};

function updatePortfolioCounter() {
  const grid = $('#portfolio-grid');
  const counter = $('#portfolio-counter');
  if (!grid || !counter) return;
  const cards = $$('.case-card', grid);
  const total = cards.length;
  if (!total) {
    counter.textContent = '00 / 00';
    return;
  }
  const pad = (n) => String(n).padStart(2, '0');
  const scrollLeft = grid.scrollLeft;
  let activeIdx = 0;
  let bestDist = Infinity;
  cards.forEach((c, i) => {
    const dist = Math.abs(c.offsetLeft - grid.offsetLeft - scrollLeft);
    if (dist < bestDist) {
      bestDist = dist;
      activeIdx = i;
    }
  });
  counter.textContent = `${pad(activeIdx + 1)} / ${pad(total)}`;
}

function applyTranslations() {
  const dict = i18n[state.lang];
  syncLangBadges(state.lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  Object.entries(processLists).forEach(([id, data]) => {
    const el = $(`#${id}-list`);
    if (el) el.innerHTML = data[state.lang].map((item) => `<li>${item}</li>`).join('');
  });

  renderPortfolio();
  renderReviewsCarousel();
  renderHeroLightbox();
}

function renderPortfolio() {
  const grid = $('#portfolio-grid');
  if (!grid) return;
  const dict = i18n[state.lang];
  const filtered = state.filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.group === state.filter);

  grid.innerHTML = filtered
    .map(
      (p, idx) => `
      <a href="./proyecto.html?slug=${p.slug}" target="_blank" rel="noopener noreferrer" class="case-card${state.filter === 'all' && idx === 0 ? ' case-card--featured' : ''}">
        <div class="case-card__media">
          <img src="${p.image}" alt="${p.title}" width="${p.imageW || 1280}" height="${p.imageH || 800}" loading="${idx < 2 ? 'eager' : 'lazy'}" />
        </div>
        <div class="case-card__body">
          <div class="case-card__tags">
            <span class="case-sector-pill">${p.sector[state.lang]}</span>
            <span class="case-result-pill">${p.result[state.lang]}</span>
          </div>
          <h3 class="case-card__title">${p.title}</h3>
          <p class="case-card__desc">${p.summary[state.lang]}</p>
          <div class="case-card__meta">
            <span class="case-card__btn">${dict['projects.viewCase']}</span>
            <span class="case-card__loc">${p.location}</span>
          </div>
        </div>
      </a>
    `,
    )
    .join('');

  grid.scrollTo({ left: 0 });
  updatePortfolioCounter();
}

function renderReviewsCarousel() {
  const track = $('#reviews-track');
  if (!track) return;
  const doubled = [...REVIEWS, ...REVIEWS];

  track.innerHTML = doubled
    .map(
      (r, idx) => `
      <button type="button" class="review-tile" data-review-idx="${idx % REVIEWS.length}">
        <div class="review-tile__top">
          <span class="review-tile__stars" aria-hidden="true">★★★★★</span>
          <span class="review-result-chip">${r.result[state.lang]}</span>
        </div>
        <p class="review-tile__quote">“${r.text[state.lang]}”</p>
        <span class="review-tile__author">
          <span class="review-avatar" aria-hidden="true">${r.initials}</span>
          <span class="review-author-meta">
            <strong>${r.name}</strong>
            <span>${r.company}</span>
          </span>
        </span>
      </button>
    `,
    )
    .join('');

  track.querySelectorAll('[data-review-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = REVIEWS[Number(btn.getAttribute('data-review-idx'))];
      if (!r) return;
      $('#rd-name').textContent = r.name;
      $('#rd-company').textContent = r.company;
      $('#rd-text').textContent = r.text[state.lang];
      $('#rd-result').textContent = r.result[state.lang];
      $('#review-dialog')?.showModal();
    });
  });
}

function renderHeroLightbox() {
  const grid = $('#hero-lightbox-grid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(
    (p) => `
    <a href="./proyecto.html?slug=${p.slug}" target="_blank" rel="noopener noreferrer" class="lightbox-item">
      <img src="${p.image}" alt="${p.title}" width="${p.imageW || 1280}" height="${p.imageH || 800}" loading="lazy" />
      <span>${p.title} →</span>
    </a>
  `,
  ).join('');
}

function initCarousels() {
  // Mobile horizontal portfolio controls
  const pGrid = $('#portfolio-grid');
  if (pGrid) {
    let scrollTick = null;
    pGrid.addEventListener(
      'scroll',
      () => {
        if (scrollTick) return;
        scrollTick = requestAnimationFrame(() => {
          updatePortfolioCounter();
          scrollTick = null;
        });
      },
      { passive: true },
    );

    const stepPortfolio = (dir) => {
      const card = pGrid.querySelector('.case-card');
      const step = card ? card.getBoundingClientRect().width + 16 : 300;
      pGrid.scrollBy({ left: dir * step, behavior: 'smooth' });
    };
    $('#portfolio-prev')?.addEventListener('click', () => stepPortfolio(-1));
    $('#portfolio-next')?.addEventListener('click', () => stepPortfolio(1));
  }

  // Mobile horizontal process carousel tabs + arrows
  const procTrack = $('#process-track');
  const tabs = $$('.process-tab');
  if (procTrack && tabs.length) {
    const panels = $$('.process-panel', procTrack);
    const setActiveTab = (idx) => {
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
    };

    const scrollToStep = (idx) => {
      const target = panels[Math.max(0, Math.min(panels.length - 1, idx))];
      if (target) {
        procTrack.scrollTo({ left: target.offsetLeft - procTrack.offsetLeft - 18, behavior: 'smooth' });
      }
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        const idx = Number(t.getAttribute('data-step') || 0);
        scrollToStep(idx);
        setActiveTab(idx);
      });
    });

    const getCurrentProcIndex = () => {
      const left = procTrack.scrollLeft;
      let best = 0;
      let dist = Infinity;
      panels.forEach((p, i) => {
        const d = Math.abs(p.offsetLeft - procTrack.offsetLeft - 18 - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      return best;
    };

    $('#process-prev')?.addEventListener('click', () => scrollToStep(getCurrentProcIndex() - 1));
    $('#process-next')?.addEventListener('click', () => scrollToStep(getCurrentProcIndex() + 1));

    let procTick = null;
    procTrack.addEventListener(
      'scroll',
      () => {
        if (procTick) return;
        procTick = requestAnimationFrame(() => {
          setActiveTab(getCurrentProcIndex());
          procTick = null;
        });
      },
      { passive: true },
    );
  }
}

function initProcessStackMotion() {
  const panels = $$('.process-panel');
  if (!panels.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const stateItems = panels.map((panel, i) => ({
    panel,
    inner: panel.querySelector('.process-panel__inner'),
    img: panel.querySelector('.process-panel__right img'),
    next: panels[i + 1] || null,
    currScale: 1,
    currOpacity: 1,
    currImgY: 0,
  }));

  let rafId = null;
  const LERP = 0.14;

  const step = () => {
    // Only run sticky card depth compression on Desktop >= 1024px (Mobile uses horizontal carousel, Tablet uses 2x2 grid)
    if (window.innerWidth < 1024) {
      stateItems.forEach((item) => {
        if (item.inner) {
          item.inner.style.transform = '';
          item.inner.style.opacity = '';
        }
        if (item.img) item.img.style.transform = '';
      });
      rafId = null;
      return;
    }

    const vh = window.innerHeight || 1;
    let active = false;

    stateItems.forEach((item) => {
      if (!item.inner) return;
      let targetScale = 1;
      let targetOpacity = 1;
      let targetImgY = 0;

      if (item.next) {
        const nextTop = item.next.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (vh - nextTop) / vh));
        targetScale = 1 - progress * 0.06;
        targetOpacity = 1 - progress * 0.38;
        targetImgY = -progress * 18;
      }

      const dS = targetScale - item.currScale;
      const dO = targetOpacity - item.currOpacity;
      const dY = targetImgY - item.currImgY;

      if (Math.abs(dS) > 0.0005 || Math.abs(dO) > 0.0005 || Math.abs(dY) > 0.05) {
        item.currScale += dS * LERP;
        item.currOpacity += dO * LERP;
        item.currImgY += dY * LERP;
        active = true;
      } else {
        item.currScale = targetScale;
        item.currOpacity = targetOpacity;
        item.currImgY = targetImgY;
      }

      item.inner.style.transform = `scale(${item.currScale.toFixed(4)})`;
      item.inner.style.opacity = item.currOpacity.toFixed(3);
      if (item.img) {
        item.img.style.transform = `translate3d(0, ${item.currImgY.toFixed(1)}px, 0)`;
      }
    });

    if (active) {
      rafId = window.requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  };

  const kick = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(step);
    }
  };

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  step();
}

function initOffscreenAnimationPause() {
  if (!('IntersectionObserver' in window)) return;
  const targets = [$('#inicio'), ...$$('.mc-marquee'), $('#resenas')].filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    },
    { rootMargin: '120px 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

function initScrollSpy() {
  const links = $$('.nav-desktop .nav-link[href^="#"]');
  const sections = links.map((l) => $(l.getAttribute('href'))).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
  );
  sections.forEach((s) => observer.observe(s));
}

function initFilters() {
  $$('.filter-chip[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-chip[data-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.filter = btn.getAttribute('data-filter') || 'all';
      renderPortfolio();
    });
  });
}

function initForm() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = i18n[state.lang];
    const emailEl = $('#cf-email');
    const msgEl = $('#cf-message');
    const acceptEl = $('#cf-accept');
    const feedback = $('#form-feedback');

    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    const okMsg = msgEl.value.trim().length >= 10;
    const okAccept = acceptEl.checked;

    emailEl.classList.toggle('is-invalid', !okEmail);
    msgEl.classList.toggle('is-invalid', !okMsg);

    $('#err-email').textContent = okEmail ? '' : dict['err.email'];
    $('#err-message').textContent = okMsg ? '' : dict['err.message'];
    $('#err-accept').textContent = okAccept ? '' : dict['err.accept'];

    if (!okEmail || !okMsg || !okAccept) return;

    const body = `Hola Musa,\n\nEmail: ${emailEl.value.trim()}\n\nMensaje:\n${msgEl.value.trim()}`;
    const mailUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Nuevo Proyecto | MYNEXT')}&body=${encodeURIComponent(body)}`;

    feedback.className = 'mc-feedback is-success';
    feedback.innerHTML = `${dict['form.success']}<br><a href="${mailUrl}" style="text-decoration:underline;margin-right:16px;">Abrir Email →</a><a href="./reservar.html" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">Reservar llamada →</a>`;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const toggleLang = () => {
    state.lang = state.lang === 'es' ? 'en' : 'es';
    setSavedLang(state.lang);
    applyTranslations();
  };
  $('#lang-toggle')?.addEventListener('click', toggleLang);
  $('#lang-toggle-mobile')?.addEventListener('click', toggleLang);
  $('#hero-lightbox-trigger')?.addEventListener('click', () => $('#hero-lightbox')?.showModal());

  initThemeToggle();
  initSmartHeader();
  initProcessStackMotion();
  initOffscreenAnimationPause();
  initCarousels();
  initScrollSpy();
  initBackToTopMarquees();
  initDialogsAndDrawer();
  initScrollReveals();
  initFilters();
  initForm();
  applyTranslations();
});
