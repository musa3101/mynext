import {
  CONTACT,
  PROJECTS,
  REVIEWS,
  $,
  $$,
  getSavedLang,
  getSavedFilter,
  setSavedFilter,
  initLangSwitcher,
  initThemeToggle,
  initSmartHeader,
  initBackToTopMarquees,
  initDialogsAndDrawer,
  initScrollReveals,
  initContactDraftMemory,
  syncLangBadges,
  renderProjectPicture,
} from './data.js';

const state = {
  lang: getSavedLang(),
  filter: getSavedFilter(),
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
    'about.p2': 'Me encargo del entorno digital completo: web, cartas interactivas con alérgenos e idiomas, códigos QR físicos para mesas y furgonetas, visibilidad en buscadores y mapas locales y propiedad 100% del proyecto para ti.',
    'about.sealCode': 'MNX-V2.0 · ESTUDIO INDEPENDIENTE',
    'metrics.m1.label': 'Casos reales seleccionados',
    'metrics.m1.sub': "Clientes activos en Palma y Port d'Andratx",
    'metrics.m2.label': 'Valoración en reseñas verificadas',
    'metrics.m2.sub': 'Opiniones reales de clientes',
    'metrics.m3.label': 'Comisiones en reservas',
    'metrics.m3.sub': 'Sistemas propios sin cuotas mensuales',
    'metrics.m4.label': 'Propiedad total',
    'metrics.m4.sub': 'Web, dominio y activos a tu nombre',
    'projects.eyebrow': '◊◊ MIS PROYECTOS · SELECCIÓN VERIFICADA',
    'projects.title': 'QUÉ HAY DETRÁS DE CADA TRABAJO',
    'projects.intro': 'Cinco proyectos reales con capturas en ordenador, tablet y móvil. Toca cualquiera para ver exactamente qué servicios se desarrollaron.',
    'projects.fAll': 'TODOS (5)',
    'projects.fHosp': 'RESTAURACIÓN & QR',
    'projects.fLocal': 'NEGOCIOS LOCALES',
    'projects.viewCase': 'VER QUÉ SE HIZO →',
    'p1.title': 'CONSULTORÍA',
    'p1.desc1': 'Todo proyecto empieza escuchando de verdad. Antes de tocar una pantalla, me siento contigo (en persona en Palma o por llamada) para entender cómo funciona tu negocio, quién es tu cliente y qué necesitas resolver: más reservas, una carta QR clara o una imagen que transmita confianza.',
    'p1.desc2': 'Analizo tu ficha local, tus reseñas y tu competencia cercana para detectar oportunidades reales y definir un alcance claro y honesto desde el primer día.',
    'p2.title': 'ARQUITECTURA',
    'p2.desc1': 'Ordeno la estructura para que cualquier persona entienda en 3 segundos qué haces, dónde estás y dónde pulsar para reservar mesa, pedir cita o enviarte un mensaje directo sin rodeos.',
    'p2.desc2': 'Planifico también los idiomas, los alérgenos en hostelería y la conexión con el mundo físico: códigos QR de mesa, carteles exteriores, tarjetas o vinilos de flota.',
    'p3.title': 'DISEÑO & CREACIÓN',
    'p3.desc1': 'Diseño la identidad visual y construyo tu web desde cero, rápida, clara y pensada para convertir visitas en clientes. Cero plantillas lentas ni ataduras.',
    'p3.desc2': 'Cuido cada transición, el contraste Día/Noche, la lectura en móvil, tablet y ordenador y las herramientas a medida que necesites: desde paneles para editar tu carta hasta sistemas propios de reservas.',
    'p4.title': 'DESPEGUE',
    'p4.desc1': 'Publico tu web lista para recibir clientes con dominio propio, conexión segura, carga ultrarrápida, presencia en mapas locales y reseñas verificadas.',
    'p4.desc2': 'El 100% de tu web y tus archivos son tuyos desde el primer día. Y después no desaparezco: sigo disponible por videollamada o correo para cambios, nuevos QR o mejoras futuras.',
    'pricingCta.kicker': '◊◊ TARIFAS EN PÁGINA APARTE',
    'pricingCta.title': '¿QUIERES VER LOS PLANES Y PRECIOS AL DETALLE?',
    'pricingCta.btn': 'VER PLANES Y PRECIOS ↗',
    'pricingCta.desc': 'Para mantener la portada limpia y centrada en el trabajo real, he separado las tarifas y preguntas frecuentes en su propia página.',
    'reviews.eyebrow': '◇◇ 5.0 ESTRELLAS EN RESEÑAS VERIFICADAS',
    'reviews.title': 'LO QUE DICEN LOS NEGOCIOS QUE YA CONFÍAN EN MYNEXT',
    'reviews.cta': 'VER RESEÑAS',
    'reviewModal.kicker': '★★★★★ · 5.0 RESEÑAS VERIFICADAS',
    'reviewModal.cta': 'VER RESEÑAS',
    'footer.linkAgenda': 'Agenda',
    'footer.linkReviews': 'Reseñas',
    'footer.linkPhone': 'Teléfono',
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
    'footer.phEmail': 'Tu email *',
    'footer.phMessage': 'Cuéntame tu proyecto o negocio *',
    'heroModal.eyebrow': '◊◊ SHOWCASE MYNEXT 2026',
    'heroModal.title': 'PROYECTOS REALES SELECCIONADOS',
    'legal.aviso': 'AVISO LEGAL',
    'legal.privacidad': 'PRIVACIDAD',
    'legal.cookies': 'COOKIES',
    'err.email': 'Introduce un correo válido.',
    'err.message': 'Describe brevemente tu proyecto (mín. 10 caracteres).',
    'err.accept': 'Debes aceptar la Política de Privacidad para enviar.',
    'form.success': '¡Mensaje listo! Puedes enviarlo por correo o reservar tu consulta en la agenda.',
    'form.openMail': 'Abrir correo →',
    'form.bookCall': 'Reservar llamada →',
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
    'about.lead': 'I’m Musa. I design and build every project from scratch so your business truly stands out online and on the street.',
    'about.p1': 'No agency layers or slow bloated templates. You talk directly to me from the first idea until the day your website, QR menu, or bookings bring real clients.',
    'about.p2': 'I handle the full digital ecosystem: websites, interactive menus with allergens & languages, physical QR stands for tables and vans, local search & map visibility, and 100% project ownership.',
    'about.sealCode': 'MNX-V2.0 · INDEPENDENT STUDIO',
    'metrics.m1.label': 'Selected real case studies',
    'metrics.m1.sub': "Active businesses in Palma & Port d'Andratx",
    'metrics.m2.label': 'Verified review rating',
    'metrics.m2.sub': 'Real client feedback',
    'metrics.m3.label': 'Booking commissions',
    'metrics.m3.sub': 'Own systems with zero monthly fees',
    'metrics.m4.label': 'Full ownership',
    'metrics.m4.sub': 'Website, domain & assets in your name',
    'projects.eyebrow': '◊◊ MY PROJECTS · VERIFIED SELECTION',
    'projects.title': 'WHAT’S BEHIND EVERY PROJECT',
    'projects.intro': 'Five selected real projects with desktop, tablet & mobile captures. Tap any project to inspect exactly what we built.',
    'projects.fAll': 'ALL (5)',
    'projects.fHosp': 'HOSPITALITY & QR',
    'projects.fLocal': 'LOCAL BUSINESS',
    'projects.viewCase': 'SEE WHAT WE BUILT →',
    'p1.title': 'CONSULTING',
    'p1.desc1': 'Every project begins with real listening. Before opening any design tool, I meet with you (in Palma or on a call) to understand your business, ideal customers, and core goals.',
    'p1.desc2': 'I review your local profile, verified reviews, and nearby competitors to spot practical wins and agree on a clear, honest scope from day one.',
    'p2.title': 'ARCHITECTURE',
    'p2.desc1': 'I organize every section so visitors understand what you offer in 3 seconds and know right where to tap to book a table, schedule a visit, or send a direct message.',
    'p2.desc2': 'I also plan languages, hospitality allergen clarity, and physical touchpoints: table QRs, storefront posters, cards, and fleet wraps.',
    'p3.title': 'DESIGN & CRAFT',
    'p3.desc1': 'I design the visual identity and build your website from scratch—fast, clear, and built to turn visitors into real clients. Zero bloated templates or lock-in.',
    'p3.desc2': 'Every transition, Day/Night contrast pair, phone/tablet/desktop layout, and custom tool (like private menu editors or direct booking flows) is crafted with care.',
    'p4.title': 'LAUNCH',
    'p4.desc1': 'I launch your website ready for customers with custom domain, secure connection, instant loading, local map presence, and verified reviews.',
    'p4.desc2': 'You own 100% of your website and assets from day one—and I stay a call or email away for updates, new QRs, or future growth.',
    'pricingCta.kicker': '◊◊ DEDICATED PRICING PAGE',
    'pricingCta.title': 'WANT TO SEE PLANS & PRICING IN DETAIL?',
    'pricingCta.btn': 'VIEW PLANS & PRICING ↗',
    'pricingCta.desc': 'To keep the main page clean and focused on real work, pricing and FAQs live on their own dedicated page.',
    'reviews.eyebrow': '◇◇ 5.0 STARS IN VERIFIED REVIEWS',
    'reviews.title': 'WHAT BUSINESSES WHO TRUST MYNEXT SAY',
    'reviews.cta': 'VIEW REVIEWS',
    'reviewModal.kicker': '★★★★★ · 5.0 VERIFIED REVIEWS',
    'reviewModal.cta': 'VIEW REVIEWS',
    'footer.linkAgenda': 'Booking',
    'footer.linkReviews': 'Reviews',
    'footer.linkPhone': 'Phone',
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
    'footer.phEmail': 'Your email *',
    'footer.phMessage': 'Tell me about your project or business *',
    'heroModal.eyebrow': '◊◊ MYNEXT SHOWCASE 2026',
    'heroModal.title': 'SELECTED REAL PROJECTS',
    'legal.aviso': 'LEGAL NOTICE',
    'legal.privacidad': 'PRIVACY',
    'legal.cookies': 'COOKIES',
    'err.email': 'Please enter a valid email.',
    'err.message': 'Briefly describe your project (min. 10 chars).',
    'err.accept': 'Please accept the Privacy Policy to submit.',
    'form.success': 'Message ready! Send it via email or book your consultation.',
    'form.openMail': 'Open email →',
    'form.bookCall': 'Book a call →',
  },
  de: {
    skip: 'Zum Hauptinhalt springen',
    'nav.home': 'START',
    'nav.about': 'ÜBER MICH',
    'nav.projects': 'PROJEKTE',
    'nav.process': 'ARBEITSWEISE',
    'nav.pricing': 'PREISE ↗',
    'nav.contact': 'KONTAKT',
    'nav.cta': 'TERMIN BUCHEN',
    'nav.ctaShort': 'TERMIN',
    'hero.playHint': 'SHOWCASE ANSEHEN →',
    'about.title': 'STARKE WEBSITES & DIGITALE SYSTEME NACH MASS',
    'about.cta': 'PROJEKTE ANSEHEN',
    'about.lead': 'Ich bin Musa. Ich gestalte und entwickle jedes Projekt von Grund auf, damit dein Unternehmen online und vor Ort überzeugt.',
    'about.p1': 'Keine Agentur mit Zwischenhändlern und keine langsamen Vorlagen. Du sprichst direkt mit mir – von der ersten Idee bis zu echten Kundenanfragen.',
    'about.p2': 'Ich kümmere mich um dein komplettes digitales Umfeld: Website, interaktive QR-Karten mit Allergenen und Sprachen, Druck-QRs für Tische und Fahrzeuge, lokale Sichtbarkeit und 100 % Eigentum für dich.',
    'about.sealCode': 'MNX-V2.0 · UNABHÄNGIGES STUDIO',
    'metrics.m1.label': 'Ausgewählte echte Projekte',
    'metrics.m1.sub': "Aktive Kunden in Palma & Port d'Andratx",
    'metrics.m2.label': 'Verifizierte Kundenbewertung',
    'metrics.m2.sub': 'Echte Rückmeldungen von Kunden',
    'metrics.m3.label': 'Buchungsprovisionen',
    'metrics.m3.sub': 'Eigene Systeme ohne Monatsgebühr',
    'metrics.m4.label': 'Volles Eigentum',
    'metrics.m4.sub': 'Website, Domain & Daten auf deinen Namen',
    'projects.eyebrow': '◊◊ MEINE PROJEKTE · AUSWAHL',
    'projects.title': 'WAS HINTER JEDEM PROJEKT STECKT',
    'projects.intro': 'Fünf echte Kundenprojekte mit Vorschauen für Desktop, Tablet und Smartphone. Tippe eines an, um genau zu sehen, was umgesetzt wurde.',
    'projects.fAll': 'ALLE (5)',
    'projects.fHosp': 'GASTRO & QR',
    'projects.fLocal': 'LOKALE BETRIEBE',
    'projects.viewCase': 'DETAILS ANSEHEN →',
    'p1.title': 'BERATUNG',
    'p1.desc1': 'Jedes Projekt beginnt mit echtem Zuhören. Bevor ein Entwurf entsteht, besprechen wir (in Palma oder per Anruf), wie dein Betrieb funktioniert und was du erreichen willst.',
    'p1.desc2': 'Ich prüfe dein lokales Profil, bestehende Bewertungen und den Wettbewerb vor Ort, um konkrete Chancen zu erkennen und einen klaren Umfang festzulegen.',
    'p2.title': 'ARCHITEKTUR',
    'p2.desc1': 'Ich ordne die Struktur so, dass Besucher in 3 Sekunden verstehen, was du anbietest, wo du bist und wie sie ohne Umwege reservieren oder eine Direktnachricht senden.',
    'p2.desc2': 'Außerdem plane ich Sprachen, Allergene in der Gastronomie sowie physische Kontaktpunkte: Tisch-QRs, Schilder, Visitenkarten und Fahrzeugbeschriftungen.',
    'p3.title': 'DESIGN & UMSETZUNG',
    'p3.desc1': 'Ich entwickle deine visuelle Identität und baue deine Website von Grund auf – schnell, klar und konversionsstark. Ohne starre Vorlagen oder Bindung.',
    'p3.desc2': 'Ich achte auf flüssige Übergänge, hohen Tag/Nacht-Kontrast, optimale Lesbarkeit auf Smartphone, Tablet und Desktop sowie individuelle Werkzeuge nach Bedarf.',
    'p4.title': 'START',
    'p4.desc1': 'Deine Website geht mit eigener Domain, sicherer Verbindung, blitzschnellen Ladezeiten, lokaler Präsenz und verifizierten Bewertungen live.',
    'p4.desc2': '100 % deiner Website und Dateien gehören dir ab dem ersten Tag. Danach bleibe ich per Anruf oder E-Mail für Anpassungen und neue QR-Medien erreichbar.',
    'pricingCta.kicker': '◊◊ PREISE AUF EIGENER SEITE',
    'pricingCta.title': 'PAKETE UND PREISE IM DETAIL ANSEHEN?',
    'pricingCta.btn': 'PAKETE & PREISE ↗',
    'pricingCta.desc': 'Damit die Startseite klar und auf echte Arbeit fokussiert bleibt, findest du Preise und häufige Fragen auf einer eigenen Seite.',
    'reviews.eyebrow': '◇◇ 5.0 STERNE · VERIFIZIERTE BEWERTUNGEN',
    'reviews.title': 'WAS UNTERNEHMEN ÜBER MYNEXT SAGEN',
    'reviews.cta': 'BEWERTUNGEN ANSEHEN',
    'reviewModal.kicker': '★★★★★ · 5.0 VERIFIZIERTE BEWERTUNGEN',
    'reviewModal.cta': 'BEWERTUNGEN ANSEHEN',
    'footer.linkAgenda': 'Termine',
    'footer.linkReviews': 'Bewertungen',
    'footer.linkPhone': 'Telefon',
    'footer.tagline': 'SPRECHEN WIR ÜBER DEIN PROJEKT. <br />UNVERBINDLICH.',
    'footer.navLabel': 'NAVIGATION',
    'footer.svcLabel': 'LEISTUNGEN',
    'footer.svc1': 'Individuelle Websites',
    'footer.svc2': 'Digitale Karte & QR',
    'footer.svc3': 'Buchungssysteme',
    'footer.svc4': 'Marke & Druckmedien',
    'footer.waBtn': 'TERMIN BUCHEN',
    'footer.formLead': 'Schreib mir kurz, was dein Betrieb braucht, oder buche direkt ein Gespräch – Antwort in unter 24 Stunden.',
    'footer.accept': 'Ich akzeptiere die <a href="./privacidad.html" class="is-accent-text" style="text-decoration:underline;">Datenschutzerklärung</a> zur Beantwortung meiner Anfrage',
    'footer.submit': 'NACHRICHT SENDEN',
    'footer.phEmail': 'Deine E-Mail *',
    'footer.phMessage': 'Erzähl mir kurz von deinem Projekt *',
    'heroModal.eyebrow': '◊◊ MYNEXT SHOWCASE 2026',
    'heroModal.title': 'AUSGEWÄHLTE ECHTE PROJEKTE',
    'legal.aviso': 'IMPRESSUM',
    'legal.privacidad': 'DATENSCHUTZ',
    'legal.cookies': 'COOKIES',
    'err.email': 'Bitte gib eine gültige E-Mail-Adresse ein.',
    'err.message': 'Beschreibe dein Projekt kurz (mind. 10 Zeichen).',
    'err.accept': 'Bitte akzeptiere die Datenschutzerklärung.',
    'form.success': 'Nachricht bereit! Sende sie per E-Mail oder buche direkt deinen Termin.',
    'form.openMail': 'E-Mail öffnen →',
    'form.bookCall': 'Termin buchen →',
  },
};

const processLists = {
  p1: {
    es: ['Reunión directa 1:1', 'Revisión de ficha local', 'Objetivos y cliente ideal', 'Estudio competencia', 'Alcance y plazo claro', 'Sin intermediarios'],
    en: ['Direct 1:1 kickoff', 'Local profile review', 'Goals & target audience', 'Local competitor review', 'Clear scope & timeline', 'Zero middlemen'],
    de: ['Direktes 1:1-Gespräch', 'Prüfung lokales Profil', 'Ziele & Zielgruppe', 'Wettbewerbsanalyse', 'Klarer Umfang & Zeitplan', 'Ohne Zwischenhändler'],
  },
  p2: {
    es: ['Mapa de secciones', 'Flujo de reservas', 'Idiomas y alérgenos', 'Materiales físicos QR', 'Visibilidad local base', 'Enfoque adaptable'],
    en: ['Section blueprint', 'Direct booking flow', 'Languages & allergens', 'Physical QR touchpoints', 'Local visibility base', 'Adaptive layout'],
    de: ['Seitenstruktur', 'Direkter Buchungsfluss', 'Sprachen & Allergene', 'Physische QR-Medien', 'Lokale Sichtbarkeit', 'Flexibles Layout'],
  },
  p3: {
    es: ['Diseño exclusivo cero', 'Carga rápida y limpia', 'Modo Día / Noche', 'Paneles de gestión', 'Seguridad y privacidad', 'Pruebas en móvil real'],
    en: ['Bespoke design', 'Fast clean build', 'Day / Night themes', 'Custom management tools', 'Security & privacy', 'Real mobile testing'],
    de: ['Individuelles Design', 'Schnelle Umsetzung', 'Tag / Nacht-Modus', 'Eigene Verwaltung', 'Sicherheit & Schutz', 'Tests auf echten Geräten'],
  },
  p4: {
    es: ['Dominio propio activo', 'Carga ultrarrápida', 'Presencia en mapas', 'Propiedad 100% tuya', 'Guía rápida de uso', 'Soporte post-entrega'],
    en: ['Custom domain live', 'Ultra-fast loading', 'Local map presence', '100% yours from day one', 'Quick handover guide', 'Post-launch support'],
    de: ['Eigene Domain aktiv', 'Ultraschnelle Ladezeit', 'Präsenz in Karten', '100 % dein Eigentum', 'Kurze Einweisung', 'Support nach dem Start'],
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
  const dict = i18n[state.lang] || i18n.es;
  syncLangBadges(state.lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  const emailInput = $('#cf-email');
  const msgInput = $('#cf-message');
  if (emailInput && dict['footer.phEmail']) emailInput.placeholder = dict['footer.phEmail'];
  if (msgInput && dict['footer.phMessage']) msgInput.placeholder = dict['footer.phMessage'];

  Object.entries(processLists).forEach(([id, data]) => {
    const el = $(`#${id}-list`);
    if (el) el.innerHTML = (data[state.lang] || data.es).map((item) => `<li>${item}</li>`).join('');
  });

  // Sync active filter button highlight with saved state
  $$('.filter-chip[data-filter]').forEach((b) => {
    b.classList.toggle('is-active', (b.getAttribute('data-filter') || 'all') === state.filter);
  });

  renderPortfolio();
  renderReviewsCarousel();
  renderHeroLightbox();
}

function renderPortfolio() {
  const grid = $('#portfolio-grid');
  if (!grid) return;
  const dict = i18n[state.lang] || i18n.es;
  const filtered = state.filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.group === state.filter);

  grid.innerHTML = filtered
    .map(
      (p, idx) => `
      <a href="./proyecto.html?slug=${p.slug}" target="_blank" rel="noopener noreferrer" class="case-card${state.filter === 'all' && idx === 0 ? ' case-card--featured' : ''}">
        <div class="case-card__media">
          ${renderProjectPicture(p, { eager: idx < 2, alt: p.title })}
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
      ${renderProjectPicture(p, { eager: false, alt: p.title })}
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
      setSavedFilter(state.filter);
      renderPortfolio();
    });
  });
}

function initForm() {
  const form = $('#contact-form');
  if (!form) return;
  const draftMemory = initContactDraftMemory(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = i18n[state.lang] || i18n.es;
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
    feedback.innerHTML = `${dict['form.success']}<br><a href="${mailUrl}" style="text-decoration:underline;margin-right:16px;">${dict['form.openMail']}</a><a href="./reservar.html" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">${dict['form.bookCall']}</a>`;
    draftMemory?.clear?.();
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLangSwitcher((nextLang) => {
    state.lang = nextLang;
    applyTranslations();
  });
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
