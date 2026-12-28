const state = {
  lang: 'es',
  filter: 'all',
  activeProject: null,
};

const i18n = {
  es: {
    skip: 'Saltar al contenido principal',
    'nav.home': 'INICIO',
    'nav.services': 'SERVICIOS',
    'nav.projects': 'PROYECTOS',
    'nav.process': 'PROCESO',
    'nav.reviews': 'RESEÑAS',
    'nav.cta': 'SOLICITAR PRESUPUESTO',
    'hero.playHint': 'VER SHOWCASE →',
    'manifesto.badge': 'DISEÑO & DESARROLLO WEB · PALMA DE MALLORCA',
    'manifesto.title': 'WEBS MEMORABLES Y SISTEMAS DIGITALES A MEDIDA',
    'manifesto.cta': 'PROCESO CREATIVO',
    'manifesto.lead': 'Diseñamos webs como nos gustaría que nos las hicieran a nosotros: rápidas, limpias, memorables y sin dejar nada al azar.',
    'manifesto.p1': 'Soy <strong>Musa</strong>, creador de <strong>MyNext by Musa</strong> en Palma de Mallorca. Ayudo a negocios locales y empresas a construir una presencia digital sólida, trabajando directamente contigo desde la primera idea hasta el lanzamiento.',
    'manifesto.p2': 'Sin plantillas lentas, sin intermediarios y sin sobrecostes de agencia. El 100% del código, el dominio y los activos son tuyos desde el primer día.',
    'services.eyebrow': '◊◊ ECOSISTEMA DIGITAL MYNEXT BY MUSA',
    'services.title': 'DEJA DE USAR PLANTILLAS LENTAS, TU NEGOCIO MERECE MÁS',
    'services.p1': '¿Y si tu página web cargara al instante, se viera impecable en cualquier móvil y trajera clientes reales cada semana desde Google y WhatsApp?',
    'services.p2': 'Cuatro soluciones claras alineadas con el ecosistema MyNext, Nextool y Apps. Sin letra pequeña ni sorpresas.',
    'card1.title': 'Plan Básico: Web de Impacto',
    'card1.desc': 'Presencia profesional rápida, clara y enfocada en que tus clientes locales te encuentren y contacten en un clic.',
    'card1.cta': 'LO QUIERO',
    'card2.title': 'Plan Business: Web Completa',
    'card2.desc': 'La opción recomendada para negocios que quieren multipágina, estrategia de marca, reseñas Google y soporte prioritario.',
    'card2.cta': 'LO QUIERO',
    'card3.title': 'Cartas Digitales & QR Físico',
    'card3.price': 'A medida',
    'card3.desc': 'Menús interactivos multiidioma para restaurantes y cafeterías junto a carteles QR para mesas, fachadas y reseñas.',
    'card3.cta': 'CONSULTAR',
    'card4.title': 'SEO Local & Mantenimiento',
    'card4.price': 'Continuo',
    'card4.desc': 'Optimización en Google Maps, monitorización 24/7, cambios de contenido y mejoras constantes para seguir creciendo.',
    'card4.cta': 'CONSULTAR',
    'portfolio.eyebrow': '◊◊ CASOS REALES EN PRODUCCIÓN',
    'portfolio.title': 'PROYECTOS QUE YA FUNCIONAN',
    'portfolio.intro': 'Cada caso es un negocio real con un reto concreto: desde barberías y restaurantes con carta QR hasta identidad corporativa y flotas.',
    'portfolio.fAll': 'TODOS (10)',
    'portfolio.fHosp': 'RESTAURACIÓN & QR',
    'portfolio.fLocal': 'NEGOCIOS LOCALES',
    'portfolio.fBrand': 'E-COMMERCE & COMUNIDAD',
    'portfolio.viewCase': 'VER CASO →',
    'portfolio.liveSite': 'EN VIVO ↗',
    'p1.title': 'CONSULTORÍA',
    'p1.desc': 'Todo proyecto empieza escuchando. Antes de diseñar una sola pantalla, entiendo tu negocio, tus clientes ideales y qué te diferencia de la competencia en Palma de Mallorca o en tu sector.',
    'p2.title': 'ARQUITECTURA',
    'p2.desc': 'Ordeno el contenido para que cada visitante entienda qué ofreces en 3 segundos y sepa exactamente dónde pulsar para reservar, pedir presupuesto o escribirte por WhatsApp.',
    'p3.title': 'DISEÑO & CÓDIGO',
    'p3.desc': 'Construyo tu interfaz desde cero con código limpio y moderno (HTML5, TypeScript, Tailwind, Supabase). Nada de plantillas pesadas: carga ultrarrápida y estética impecable en móvil y escritorio.',
    'p4.title': 'DESPEGUE',
    'p4.desc': 'Publico tu web en producción con dominio, certificado SSL, SEO local y vinculación a Google Maps. Te entrego el 100% del código y sigo disponible por WhatsApp para cualquier cambio futuro.',
    'advisory.title': '¿TU WEB ACTUAL REFLEJA EL VALOR DE TU NEGOCIO?',
    'advisory.cta': 'HABLAR POR WHATSAPP',
    'advisory.desc': '¿Tienes una web antigua, dependes de comisiones o empiezas de cero? Escríbeme y te doy una propuesta clara y sin compromiso.',
    'reviews.eyebrow': '◇◇ 5.0 ESTRELLAS EN GOOGLE MAPS',
    'reviews.title': 'LO QUE DICEN LOS NEGOCIOS QUE YA CONFÍAN EN MYNEXT',
    'reviews.cta': 'VER EN GOOGLE MAPS',
    'footer.tagline': 'TU WEB ES LA PRIMERA IMPRESIÓN.<br />HAGÁMOSLA MEMORABLE.',
    'footer.waBtn': 'WHATSAPP DIRECTO',
    'footer.formLead': 'Cuéntame brevemente tu proyecto y te respondo en menos de 24h sin compromiso.',
    'footer.accept': 'Acepto recibir respuesta sobre mi solicitud (<span class="is-accent-text">sin spam</span>)',
    'footer.submit': 'ENVIAR PROPUESTA',
    'heroModal.eyebrow': '◊◊ SHOWCASE MYNEXT 2026',
    'heroModal.title': 'PROYECTOS REALES EN PRODUCCIÓN',
    'modal.visit': 'VISITAR WEB EN VIVO',
    'modal.askSimilar': 'QUIERO ALGO SIMILAR →',
    'err.email': 'Introduce un correo válido.',
    'err.name': 'Indica tu nombre o negocio.',
    'err.message': 'Describe brevemente tu proyecto (mín. 10 caracteres).',
    'err.accept': 'Debes aceptar la casilla para enviar.',
    'form.success': '¡Propuesta lista! Puedes enviarla directamente en tu correo o escribirme por WhatsApp.',
  },
  en: {
    skip: 'Skip to main content',
    'nav.home': 'HOME',
    'nav.services': 'SERVICES',
    'nav.projects': 'PROJECTS',
    'nav.process': 'PROCESS',
    'nav.reviews': 'REVIEWS',
    'nav.cta': 'REQUEST QUOTE',
    'hero.playHint': 'VIEW SHOWCASE →',
    'manifesto.badge': 'WEB DESIGN & DEVELOPMENT · PALMA DE MALLORCA',
    'manifesto.title': 'MEMORABLE WEBSITES & CUSTOM DIGITAL SYSTEMS',
    'manifesto.cta': 'CREATIVE PROCESS',
    'manifesto.lead': 'We build websites the way we would want them built for us: fast, clean, memorable, and with nothing left to chance.',
    'manifesto.p1': 'I’m <strong>Musa</strong>, founder of <strong>MyNext by Musa</strong> in Palma de Mallorca. I help local businesses build a strong digital presence, working directly with you from concept to launch.',
    'manifesto.p2': 'No slow templates, no middlemen, and no agency markups. 100% of your code, domain, and assets belong to you from day one.',
    'services.eyebrow': '◊◊ MYNEXT BY MUSA DIGITAL ECOSYSTEM',
    'services.title': 'STOP USING SLOW TEMPLATES, YOUR BUSINESS DESERVES MORE',
    'services.p1': 'What if your website loaded instantly, looked sharp on every phone, and brought real inquiries every week from Google and WhatsApp?',
    'services.p2': 'Four clear solutions aligned with the MyNext, Nextool, and Apps ecosystem. Zero fine print.',
    'card1.title': 'Basic Plan: Launch Site',
    'card1.desc': 'Fast, clear professional presence focused on helping local clients find you and reach out in one click.',
    'card1.cta': 'I WANT IT',
    'card2.title': 'Business Plan: Full Site',
    'card2.desc': 'Our recommended option for multi-page sites, brand strategy, Google reviews, and priority support.',
    'card2.cta': 'I WANT IT',
    'card3.title': 'Digital QR Menus & Print',
    'card3.price': 'Custom',
    'card3.desc': 'Interactive multi-language menus for restaurants and cafes paired with table QR stands and review displays.',
    'card3.cta': 'ASK NOW',
    'card4.title': 'Local SEO & Care',
    'card4.price': 'Ongoing',
    'card4.desc': 'Google Maps optimization, 24/7 monitoring, content updates, and continuous improvements.',
    'card4.cta': 'ASK NOW',
    'portfolio.eyebrow': '◊◊ LIVE CASE STUDIES',
    'portfolio.title': 'PROJECTS IN PRODUCTION',
    'portfolio.intro': 'Each case is a real business solving a real goal: barbershops, QR restaurants, corporate branding, and fleet identity.',
    'portfolio.fAll': 'ALL (10)',
    'portfolio.fHosp': 'HOSPITALITY & QR',
    'portfolio.fLocal': 'LOCAL BUSINESS',
    'portfolio.fBrand': 'E-COMMERCE & COMMUNITY',
    'portfolio.viewCase': 'VIEW CASE →',
    'portfolio.liveSite': 'LIVE ↗',
    'p1.title': 'CONSULTING',
    'p1.desc': 'Every project starts with listening. Before designing a single screen, I learn about your business, ideal clients, and what sets you apart.',
    'p2.title': 'ARCHITECTURE',
    'p2.desc': 'I structure every section so visitors understand what you offer in 3 seconds and know right where to tap to book or message on WhatsApp.',
    'p3.title': 'DESIGN & CODE',
    'p3.desc': 'Built from scratch with clean modern code (HTML5, TypeScript, Tailwind, Supabase). No bloated templates — ultra-fast on mobile and desktop.',
    'p4.title': 'LAUNCH',
    'p4.desc': 'I deploy to production with domain, SSL, local SEO, and Google Maps wired up. You own 100% of the code and I stay one WhatsApp away.',
    'advisory.title': 'DOES YOUR WEBSITE REFLECT WHAT YOUR BUSINESS IS WORTH?',
    'advisory.cta': 'CHAT ON WHATSAPP',
    'advisory.desc': 'Outdated website, platform commissions, or starting from scratch? Message me for a clear, no-obligation proposal.',
    'reviews.eyebrow': '◇◇ 5.0 STARS ON GOOGLE MAPS',
    'reviews.title': 'WHAT BUSINESSES WHO TRUST MYNEXT SAY',
    'reviews.cta': 'VIEW ON GOOGLE MAPS',
    'footer.tagline': 'YOUR WEBSITE IS YOUR FIRST IMPRESSION.<br />MAKE IT MEMORABLE.',
    'footer.waBtn': 'DIRECT WHATSAPP',
    'footer.formLead': 'Tell me about your project and I will reply in under 24 hours with zero obligation.',
    'footer.accept': 'I agree to receive a reply to my request (<span class="is-accent-text">no spam</span>)',
    'footer.submit': 'SEND PROPOSAL',
    'heroModal.eyebrow': '◊◊ MYNEXT SHOWCASE 2026',
    'heroModal.title': 'REAL PROJECTS IN PRODUCTION',
    'modal.visit': 'VISIT LIVE SITE',
    'modal.askSimilar': 'I WANT SOMETHING SIMILAR →',
    'err.email': 'Please enter a valid email.',
    'err.name': 'Please enter your name or business.',
    'err.message': 'Briefly describe your project (min. 10 chars).',
    'err.accept': 'Please check the box to submit.',
    'form.success': 'Proposal ready! Send it via email or message me directly on WhatsApp.',
  },
};

const cardLists = {
  card1: {
    es: ['2–3 secciones a medida', 'Google Maps integrado', 'Dominio y hosting básico', 'SEO local inicial'],
    en: ['2–3 custom sections', 'Google Maps linked', 'Domain & basic hosting', 'Initial local SEO'],
  },
  card2: {
    es: ['Todo lo del Plan Básico', 'Estrategia y multipágina', 'Reseñas Google en vivo', 'Soporte prioritario 24/7'],
    en: ['Everything in Basic', 'Strategy & multi-page', 'Live Google reviews', 'Priority 24/7 support'],
  },
  card3: {
    es: ['Carta QR multiidioma', 'Expositores de mesa', 'Tarjetas y vinilos QR', 'Reservas sin comisiones'],
    en: ['Multi-language QR menu', 'Table QR displays', 'QR cards & van wraps', 'Commission-free booking'],
  },
  card4: {
    es: ['Google Business Profile', 'Velocidad Core Web Vitals', 'Cambios y soporte directo', 'Código 100% tuyo'],
    en: ['Google Business Profile', 'Core Web Vitals speed', 'Direct content updates', '100% code ownership'],
  },
};

const processLists = {
  p1: {
    es: ['Reunión breve directa', 'Objetivos y cliente ideal', 'Revisión competencia', 'Alcance y plazo claro'],
    en: ['Direct kickoff call', 'Goals & target audience', 'Competitor check', 'Clear scope & timeline'],
  },
  p2: {
    es: ['Mapa de secciones', 'Jerarquía visual', 'Flujo WhatsApp / Reservas', 'Textos persuasivos', 'SEO local base', 'Optimización móvil'],
    en: ['Section blueprint', 'Visual hierarchy', 'WhatsApp / Booking flow', 'Clear conversion copy', 'Local SEO structure', 'Mobile-first layout'],
  },
  p3: {
    es: ['Diseño exclusivo cero', 'Desarrollo ultrarrápido', 'Animaciones fluidas', 'Carta QR multiidioma', 'Seguridad y cabeceras', 'Pruebas en móvil real'],
    en: ['Bespoke UI design', 'Ultra-fast frontend', 'Smooth micro-motion', 'Multi-language QR menu', 'Security headers', 'Real mobile testing'],
  },
  p4: {
    es: ['Dominio y SSL activo', 'Alta en Google Maps', 'Analítica conectada', 'Entrega 100% del código', 'Formación básica', 'Soporte post-entrega'],
    en: ['Domain & SSL live', 'Google Maps connected', 'Analytics ready', '100% code handover', 'Quick walkthrough', 'Post-launch support'],
  },
};

const projectsData = [
  {
    id: 1,
    slug: 'blessed-barber-studio',
    group: 'local',
    title: 'Blessed Barber Studio',
    category: { es: 'BARBERÍA · PALMA', en: 'BARBERSHOP · PALMA' },
    image: '/assets/img/portfolio/porfolio1.webp',
    url: 'https://blessedstudio.pages.dev/',
    tech: ['HTML5', 'Tailwind', 'JavaScript', 'QR Físico'],
    summary: {
      es: 'Web interactiva, cartel exterior con QR de reserva directa y soporte físico de reseñas Google Maps.',
      en: 'Interactive website, exterior QR booking poster, and physical Google Maps review stand.',
    },
    full: {
      es: 'Solución digital e impresa integral que eleva la experiencia dentro y fuera del local. Expositor exterior con QR de acceso rápido para elegir barbero, tipo de corte y reservar al instante vía Booksy o WhatsApp.',
      en: 'Complete digital and print solution with exterior QR booking display (Booksy & WhatsApp) and physical Google Maps review stands.',
    },
    galleryTitle: { es: 'MATERIALES FÍSICOS & QR', en: 'PHYSICAL MATERIALS & QR' },
    gallerySub: { es: 'Cartel exterior y expositor de reseñas', en: 'Exterior poster and review stand' },
    gallery: [
      { url: '/assets/img/portfolio/blessed-horario.webp', caption: { es: 'Cartel horario con QR reserva', en: 'Exterior hours QR poster' } },
      { url: '/assets/img/portfolio/blessed-resena.webp', caption: { es: 'Expositor QR reseñas Google', en: 'Google reviews QR stand' } },
    ],
  },
  {
    id: 2,
    slug: 'bar-cafeteria-luna-llena',
    group: 'hospitality',
    title: 'Bar Cafetería Luna Llena',
    category: { es: 'HOSTELERÍA · PALMA', en: 'HOSPITALITY · PALMA' },
    image: '/assets/img/portfolio/porfolio2-v3.webp',
    url: 'https://barlunallena.pages.dev',
    tech: ['HTML5', 'Tailwind', 'Carta QR 3 Idiomas', 'Reservas'],
    summary: {
      es: 'Carta digital interactiva en 3 idiomas y sistema de reservas directo sin comisiones.',
      en: 'Interactive 3-language digital menu and commission-free booking system.',
    },
    full: {
      es: 'Carta diseñada desde cero en 3 idiomas, códigos QR para mesas y reseñas, y sistema de reservas directo para eliminar comisiones de plataformas.',
      en: 'Full 3-language digital menu from scratch, table & review QR codes, and direct reservation system without platform fees.',
    },
  },
  {
    id: 3,
    slug: 'ecuaplac',
    group: 'local',
    title: 'Ecuaplac',
    category: { es: 'REFORMAS & IDENTIDAD', en: 'RENOVATIONS & IDENTITY' },
    image: '/assets/img/portfolio/porfolio3.webp',
    url: 'https://ecuaplac.com/',
    tech: ['Web Corporativa', 'Nuevo Logo', 'Tarjetas QR', 'Flota QR'],
    summary: {
      es: 'Web corporativa, nuevo logotipo, tarjetas con QR dinámico y vinilado para flota de furgonetas.',
      en: 'Corporate site, revamped logo, dynamic QR business cards, and fleet van vinyls.',
    },
    full: {
      es: 'Ecosistema completo de marca integrando web corporativa con presencia física: nuevo logotipo, tarjetas de visita premium con QR y vinilado publicitario con QR para la flota.',
      en: 'Full brand ecosystem connecting corporate web with physical presence: new logo, QR business cards, and fleet vehicle QR wraps.',
    },
    galleryTitle: { es: 'IDENTIDAD & FLOTA CORPORATIVA', en: 'CORPORATE IDENTITY & FLEET' },
    gallerySub: { es: 'Tarjetas y vinilado QR para furgonetas', en: 'Business cards & fleet QR wraps' },
    gallery: [
      { url: '/assets/img/portfolio/ecuaplac-van-qr.webp', caption: { es: 'Vinilado QR en furgoneta', en: 'Fleet van QR wrap' } },
      { url: '/assets/img/portfolio/ecuaplac-card-layout.webp', caption: { es: 'Tarjetas corporativas QR', en: 'QR business cards' } },
      { url: '/assets/img/portfolio/ecuaplac-card-hand.webp', caption: { es: 'Acabado físico en mano', en: 'Finish in hand' } },
      { url: '/assets/img/portfolio/ecuaplac-card-desk.webp', caption: { es: 'Presentación escritorio', en: 'Desk presentation' } },
    ],
  },
  {
    id: 4,
    slug: 'buon-appetito',
    group: 'hospitality',
    title: 'Restaurante Buon Appetito',
    category: { es: "ITALIANO · PORT D'ANDRATX", en: "ITALIAN · PORT D'ANDRATX" },
    image: '/assets/img/portfolio/porfolio10.webp',
    url: 'https://restaurantebuonappetito.com',
    tech: ['Editorial UI', 'App Carta Propia', 'Reservas'],
    summary: {
      es: 'Web editorial mediterránea, app propia para editar la carta y reservas directas sin suscripciones.',
      en: 'Mediterranean editorial site, custom menu-editor app, and direct bookings.',
    },
    full: {
      es: "Arquitectura digital frente al puerto de Port d'Andratx. Estética mediterránea, aplicación propia para editar la carta y sistema de reservas sin comisiones.",
      en: "Digital architecture at Port d'Andratx marina with Mediterranean editorial style, custom menu app, and direct reservations.",
    },
  },
  {
    id: 5,
    slug: 'rbari-restaurant',
    group: 'hospitality',
    title: 'RBARI Restaurant',
    category: { es: 'GASTRONOMÍA · BIRMINGHAM UK', en: 'GASTRONOMY · BIRMINGHAM UK' },
    image: '/assets/img/portfolio/porfolio4.webp',
    url: 'https://rbari-v1.pages.dev',
    tech: ['HTML5', 'Tailwind', 'Carta Digital', 'Click-to-Call'],
    summary: {
      es: 'Web informativa con carta gastronómica completa y reservas telefónicas directas en Reino Unido.',
      en: 'Informative website with full digital menu and instant phone bookings in Birmingham.',
    },
    full: {
      es: 'Plataforma diseñada para Rajbari Kitchen en Birmingham, optimizada para mostrar su atmósfera y albergar la carta digital completa.',
      en: 'Built for Rajbari Kitchen in Birmingham to showcase ambience and host the full digital menu.',
    },
  },
  {
    id: 6,
    slug: 'next-era',
    group: 'brand',
    title: 'NEXT ERA',
    category: { es: 'E-COMMERCE CONCEPT', en: 'E-COMMERCE CONCEPT' },
    image: '/assets/img/portfolio/porfolio5.webp',
    url: 'https://nexterabymusa.pages.dev',
    tech: ['HTML5', 'Tailwind', 'E-Commerce UI', 'Speed'],
    summary: {
      es: 'Prototipo de tienda online de alto rendimiento y estética minimalista para marcas exclusivas.',
      en: 'High-performance minimalist online store prototype for exclusive brands.',
    },
    full: {
      es: 'Concepto e-commerce enfocado en carga ultrarrápida, jerarquía visual limpia y experiencia de compra sin fricciones.',
      en: 'E-commerce concept focused on blazing load times, clean visual hierarchy, and frictionless UX.',
    },
  },
  {
    id: 7,
    slug: 'mezquita-arrahma',
    group: 'brand',
    title: 'Mezquita Arrahma',
    category: { es: 'COMUNIDAD · PALMA', en: 'COMMUNITY · PALMA' },
    image: '/assets/img/portfolio/porfolio6.webp',
    url: 'https://mezquita-arrahma.pages.dev',
    tech: ['HTML5', 'Tailwind', 'Bilingüe', 'Accesibilidad'],
    summary: {
      es: 'Portal comunitario solidario y accesible con horarios de oraciones, eventos y donaciones.',
      en: 'Accessible community portal with prayer times, events, and donations.',
    },
    full: {
      es: 'Proyecto solidario rediseñando la presencia digital de Mezquita Arrahma en Palma de Mallorca para mantener conectada a la comunidad.',
      en: 'Solidary redesign connecting the Arrahma Mosque community in Palma de Mallorca.',
    },
  },
  {
    id: 8,
    slug: 'gran-marrakech',
    group: 'hospitality',
    title: 'Gran Marrakech',
    category: { es: 'RESTAURANTE MARROQUÍ', en: 'MOROCCAN RESTAURANT' },
    image: '/assets/img/portfolio/porfolio7.webp',
    url: 'https://granmarrakech.pages.dev',
    tech: ['HTML5', 'Tailwind', 'Menú Interactivo', 'SEO Local'],
    summary: {
      es: 'Web inmersiva con menú interactivo y flujo de reservas optimizado en Palma de Mallorca.',
      en: 'Immersive website with interactive menu and optimized booking flow in Palma.',
    },
    full: {
      es: 'Presencia digital que captura la gastronomía marroquí con carta interactiva y flujo directo de reservas locales.',
      en: 'Digital presence capturing Moroccan gastronomy with interactive menu and direct bookings.',
    },
  },
  {
    id: 9,
    slug: 'tacos-marrakech',
    group: 'hospitality',
    title: 'Tacos Marrakech',
    category: { es: 'RESTAURACIÓN · MENÚ QR', en: 'DINING · QR MENU' },
    image: '/assets/img/portfolio/porfolio8.webp',
    url: 'https://tacosmarrakech.pages.dev',
    tech: ['HTML5', 'Tailwind', 'Multiidioma', 'QR Mesas'],
    summary: {
      es: 'Carta online intuitiva multiidioma y expositores QR físicos para mesas y reseñas.',
      en: 'Multi-language online menu with physical table QR displays and review stands.',
    },
    full: {
      es: 'Experiencia digital rápida desde móvil con menús multiidioma y soportes QR en mesa para carta y reseñas de Google.',
      en: 'Mobile-first multi-language digital menu paired with table QR displays for orders and Google reviews.',
    },
    galleryTitle: { es: 'MATERIALES FÍSICOS & QR', en: 'PHYSICAL MATERIALS & QR' },
    gallerySub: { es: 'Expositores de mesa y captación de reseñas', en: 'Table displays and review capture' },
    gallery: [
      { url: '/assets/img/portfolio/tacos-qr-1.webp', caption: { es: 'Soporte QR reseñas', en: 'Review QR stand' } },
      { url: '/assets/img/portfolio/tacos-qr-2.webp', caption: { es: 'Expositor menú QR', en: 'Menu QR display' } },
      { url: '/assets/img/portfolio/tacos-qr-3.webp', caption: { es: 'Diseño e impresión carta', en: 'Menu print design' } },
      { url: '/assets/img/portfolio/tacos-qr-4.webp', caption: { es: 'Presentación en sala', en: 'In-store display' } },
    ],
  },
  {
    id: 10,
    slug: 'tacos-french-pere-garau',
    group: 'hospitality',
    title: 'TACOS FRENCH - PERE G.',
    category: { es: 'PERE GARAU · PALMA', en: 'PERE GARAU · PALMA' },
    image: '/assets/img/portfolio/porfolio9.webp',
    url: 'https://tacosmarrakech.pages.dev/peregarau/',
    tech: ['HTML5', 'Tailwind', 'Mobile First', 'QR en Sala'],
    summary: {
      es: 'Carta digital ultrarrápida para Plaza Pere Garau con navegación por categorías y precios al día.',
      en: 'Ultra-fast digital menu for Plaza Pere Garau with live category browsing.',
    },
    full: {
      es: 'Web ligera optimizada para móvil con su carta completa de Tacos XXL, Burgers Halal y acceso inmediato vía QR en sala.',
      en: 'Lightweight mobile web experience featuring XXL Tacos and Halal Burgers via instant in-store QR access.',
    },
  },
];

const reviewsData = [
  {
    name: 'Samira',
    company: 'Bar Cafetería Luna Llena',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Hacía tiempo que quería tener una página web para mi negocio y decidí contactar con Musa. Es un chico estupendo que nos guio paso a paso en todo momento.\n\nNos ayudó a diseñar la carta por completo en 3 idiomas y los códigos QR para las mesas y reseñas. Ahora tenemos web propia y reservas directas totalmente gratis.',
      en: 'I wanted a website for my business and chose Musa. He guided us step by step, designed our 3-language menu and QR codes for tables and reviews. Now we have our own site and commission-free direct bookings.',
    },
  },
  {
    name: 'Gurpreet Singh (Gary)',
    company: 'Restaurante Buon Appetito',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Muy contento con el trabajo de MyNext. Nos ha hecho la página web, una app propia para modificar la carta nosotros mismos y un sistema de reservas personalizado sin pagar suscripciones adicionales.\n\nSiempre atento y dispuesto a ayudar con cada detalle.',
      en: 'Very happy with MyNext. He built our website, a custom app to edit our menu ourselves, and a personalized booking flow without extra subscriptions. Always helpful with every detail.',
    },
  },
  {
    name: 'Goyo J.R.',
    company: 'Ecuaplac',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Musa nos hizo la web de Ecuaplac desde cero y el resultado ha sido justo lo que buscábamos. También diseñó las tarjetas de visita con el nuevo logo y QR, y el QR para la furgoneta de la empresa.\n\nSiempre respondió rápido y escuchó nuestras ideas.',
      en: 'Musa built Ecuaplac’s website from scratch and nailed it. He also designed our QR business cards and fleet van wrap. Super fast communication throughout.',
    },
  },
  {
    name: 'Gustavo Coyo Quiñonez',
    company: 'Palma Barber Club',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Brutal el curro de MYNEXT con la web de la barbería. Se adapta perfecto al móvil y al ordenador, y nos ha dado muchísima visibilidad y reservas en el día a día.',
      en: 'Amazing work by MYNEXT on the barbershop site. Works great on mobile and desktop and boosted our daily appointments.',
    },
  },
  {
    name: 'Jhon Soliz',
    company: 'Teen G / Next Era',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Conocí Next Era, un prototipo desarrollado por MyNext, y me encantó su diseño. Musa me ayudó desde el principio resolviendo dudas y aportando ideas con trato muy cercano.',
      en: 'Next Era’s design stood out immediately. Musa helped from day one with ideas and a close, approachable process.',
    },
  },
  {
    name: 'Ilyas Etaouriri',
    company: 'Cliente Verificado',
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Muy buen chico, lo recomiendo: puntual, profesional, atiende muy bien y se explica con total claridad.',
      en: 'Great guy, highly recommended: punctual, professional, attentive, and explains everything clearly.',
    },
  },
];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function applyTranslations() {
  const dict = i18n[state.lang];
  document.documentElement.lang = state.lang;

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  $$('[data-lang-badge]').forEach((el) => {
    el.classList.toggle('is-current', el.getAttribute('data-lang-badge') === state.lang);
  });

  renderLists();
  renderPortfolio();
  renderReviewsCarousel();
  renderHeroLightbox();
}

function renderLists() {
  Object.entries(cardLists).forEach(([id, data]) => {
    const el = $(`#${id}-list`);
    if (el) {
      el.innerHTML = data[state.lang].map((item) => `<li>${item}</li>`).join('');
    }
  });

  Object.entries(processLists).forEach(([id, data]) => {
    const el = $(`#${id}-list`);
    if (el) {
      el.innerHTML = data[state.lang].map((item) => `<li>${item}</li>`).join('');
    }
  });
}

function renderPortfolio() {
  const grid = $('#portfolio-grid');
  if (!grid) return;
  const dict = i18n[state.lang];
  const filtered = state.filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.group === state.filter);

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="case-card" data-open-project="${p.id}">
        <div class="case-card__media">
          <img src="${p.image}" alt="${p.title}" loading="eager" />
        </div>
        <h3 class="case-card__title">${p.title}</h3>
        <p class="case-card__desc">${p.summary[state.lang]}</p>
        <div class="case-card__meta">
          <button type="button" class="case-card__btn" data-open-project="${p.id}">${dict['portfolio.viewCase']}</button>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="case-card__live" data-stop-prop>${dict['portfolio.liveSite']}</a>
        </div>
      </article>
    `,
    )
    .join('');

  grid.querySelectorAll('[data-stop-prop]').forEach((a) => {
    a.addEventListener('click', (e) => e.stopPropagation());
  });

  grid.querySelectorAll('[data-open-project]').forEach((el) => {
    el.addEventListener('click', () => {
      openProjectModal(Number(el.getAttribute('data-open-project')));
    });
  });
}

function renderReviewsCarousel() {
  const track = $('#reviews-track');
  if (!track) return;
  const doubled = [...reviewsData, ...reviewsData];

  track.innerHTML = doubled
    .map(
      (r, idx) => `
      <button type="button" class="review-tile" data-review-idx="${idx % reviewsData.length}">
        <span class="review-tile__stars" aria-hidden="true">★★★★★</span>
        <p class="review-tile__quote">“${r.text[state.lang]}”</p>
        <span class="review-tile__author">
          <strong>${r.name}</strong>
          <span>${r.company}</span>
        </span>
      </button>
    `,
    )
    .join('');

  track.querySelectorAll('[data-review-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openReviewModal(Number(btn.getAttribute('data-review-idx')));
    });
  });
}

function renderHeroLightbox() {
  const grid = $('#hero-lightbox-grid');
  if (!grid) return;
  grid.innerHTML = projectsData
    .slice(0, 8)
    .map(
      (p) => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="lightbox-item">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <span>${p.title} ↗</span>
      </a>
    `,
    )
    .join('');
}

function openProjectModal(id) {
  const project = projectsData.find((p) => p.id === id);
  const dialog = $('#project-dialog');
  if (!project || !dialog) return;

  state.activeProject = project;
  $('#pd-category').textContent = project.category[state.lang];
  $('#pd-title').textContent = project.title;
  const img = $('#pd-img');
  img.src = project.image;
  img.alt = project.title;
  $('#pd-desc').textContent = project.full[state.lang];
  $('#pd-tech').innerHTML = project.tech.map((t) => `<span class="meta-pill">${t}</span>`).join('');
  $('#pd-live').href = project.url;

  const gWrap = $('#pd-gallery-wrap');
  const gEl = $('#pd-gallery');
  if (project.gallery && project.gallery.length) {
    $('#pd-gallery-title').textContent = project.galleryTitle[state.lang];
    $('#pd-gallery-sub').textContent = project.gallerySub[state.lang];
    gEl.innerHTML = project.gallery
      .map(
        (g) => `
        <figure>
          <img src="${g.url}" alt="${g.caption[state.lang]}" />
          <figcaption>${g.caption[state.lang]}</figcaption>
        </figure>
      `,
      )
      .join('');
    gWrap.hidden = false;
  } else {
    gWrap.hidden = true;
    gEl.innerHTML = '';
  }

  dialog.showModal();
}

function openReviewModal(idx) {
  const review = reviewsData[idx];
  const dialog = $('#review-dialog');
  if (!review || !dialog) return;

  $('#rd-name').textContent = review.name;
  $('#rd-company').textContent = review.company;
  $('#rd-text').textContent = review.text[state.lang];
  $('#rd-time').textContent = review.time[state.lang];
  dialog.showModal();
}

function initThemeToggle() {
  const btn = $('#theme-toggle');
  if (!btn) return;
  const saved = localStorage.getItem('mynext-v2-theme');
  const initial = saved === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', initial);
  btn.setAttribute('aria-pressed', String(initial === 'light'));

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    btn.setAttribute('aria-pressed', String(next === 'light'));
    localStorage.setItem('mynext-v2-theme', next);
  });
}

function initSmartHeader() {
  const header = $('#site-header');
  if (!header) return;
  let lastY = window.scrollY;

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      header.classList.toggle('is-sticky', y > 40);
      if (y > 160 && y > lastY) {
        header.classList.add('is-hidden');
      } else {
        header.classList.remove('is-hidden');
      }
      lastY = y;
    },
    { passive: true },
  );
}

function initDialogs() {
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
    });
    d.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => d.close());
    });
  });

  const mobileDrawer = $('#mobile-nav-dialog');
  $('#mobile-menu-open')?.addEventListener('click', () => mobileDrawer?.showModal());
  $('#mobile-menu-close')?.addEventListener('click', () => mobileDrawer?.close());
  $$('[data-mobile-link]').forEach((a) => {
    a.addEventListener('click', () => mobileDrawer?.close());
  });

  $('#hero-lightbox-trigger')?.addEventListener('click', () => {
    $('#hero-lightbox')?.showModal();
  });

  $('#pd-contact-cta')?.addEventListener('click', () => {
    $('#project-dialog')?.close();
    const msg = $('#cf-message');
    if (msg && state.activeProject) {
      msg.value =
        state.lang === 'es'
          ? `Hola Musa, quiero un proyecto similar a ${state.activeProject.title}.`
          : `Hi Musa, I'd like a project similar to ${state.activeProject.title}.`;
    }
    $('#contacto')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function initFiltersAndPlans() {
  $$('.filter-chip[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-chip[data-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.filter = btn.getAttribute('data-filter') || 'all';
      renderPortfolio();
    });
  });

  $$('.plan-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan');
      const select = $('#cf-plan');
      if (select && plan) {
        select.value = plan;
      }
      $('#contacto')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#cf-email')?.focus(), 450);
    });
  });
}

function initForm() {
  const form = $('#contact-form');
  if (!form) return;

  const emailEl = $('#cf-email');
  const nameEl = $('#cf-name');
  const msgEl = $('#cf-message');
  const acceptEl = $('#cf-accept');
  const feedback = $('#form-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = i18n[state.lang];

    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    const okName = nameEl.value.trim().length >= 2;
    const okMsg = msgEl.value.trim().length >= 10;
    const okAccept = acceptEl.checked;

    emailEl.classList.toggle('is-invalid', !okEmail);
    nameEl.classList.toggle('is-invalid', !okName);
    msgEl.classList.toggle('is-invalid', !okMsg);

    $('#err-email').textContent = okEmail ? '' : dict['err.email'];
    $('#err-name').textContent = okName ? '' : dict['err.name'];
    $('#err-message').textContent = okMsg ? '' : dict['err.message'];
    $('#err-accept').textContent = okAccept ? '' : dict['err.accept'];

    if (!okEmail || !okName || !okMsg || !okAccept) return;

    const plan = $('#cf-plan').value;
    const body = `Hola Musa,\n\nNombre/Negocio: ${nameEl.value.trim()}\nEmail: ${emailEl.value.trim()}\nPlan: ${plan}\n\nMensaje:\n${msgEl.value.trim()}`;
    const mailUrl = `mailto:mynextbymusa@gmail.com?subject=${encodeURIComponent(`Nuevo Proyecto (${plan}) | MYNEXT`)}&body=${encodeURIComponent(body)}`;
    const waUrl = `https://wa.me/34673109486?text=${encodeURIComponent(body)}`;

    feedback.className = 'mc-feedback is-success';
    feedback.innerHTML = `${dict['form.success']}<br><a href="${mailUrl}" style="text-decoration:underline;margin-right:16px;">Abrir Email →</a><a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">Enviar por WhatsApp →</a>`;
    form.reset();
  });
}

function initScrollSpy() {
  const navLinks = $$('.nav-desktop .nav-link');
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeId);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
  );

  sections.forEach((sec) => observer.observe(sec));
}

document.addEventListener('DOMContentLoaded', () => {
  const handleLangToggle = () => {
    state.lang = state.lang === 'es' ? 'en' : 'es';
    applyTranslations();
  };
  $('#lang-toggle')?.addEventListener('click', handleLangToggle);
  $('#lang-toggle-mobile')?.addEventListener('click', handleLangToggle);

  initThemeToggle();
  initSmartHeader();
  initScrollSpy();
  initDialogs();
  initFiltersAndPlans();
  initForm();
  applyTranslations();
});
