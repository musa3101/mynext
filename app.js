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
    'nav.faq': 'FAQ',
    'nav.reviews': 'RESEÑAS',
    'nav.cta': 'SOLICITAR PRESUPUESTO',
    'hero.playHint': 'VER SHOWCASE →',
    'manifesto.badge': 'DISEÑO & DESARROLLO WEB · PALMA DE MALLORCA',
    'manifesto.title': 'WEBS MEMORABLES Y SISTEMAS DIGITALES A MEDIDA',
    'manifesto.cta': 'PROCESO CREATIVO',
    'manifesto.lead': 'Diseñamos webs como nos gustaría que nos las hicieran a nosotros: rápidas, limpias, memorables y sin dejar nada al azar.',
    'manifesto.p1': 'Soy <strong>Musa</strong>, creador de <strong>MyNext by Musa</strong> en Palma de Mallorca. Ayudo a negocios locales y empresas a construir una presencia digital sólida, trabajando directamente contigo desde la primera idea hasta el lanzamiento.',
    'manifesto.p2': 'Sin plantillas lentas, sin intermediarios y sin sobrecostes de agencia. El 100% del código, el dominio y los activos son tuyos desde el primer día.',
    'manifesto.sealCode': 'MNX-V2.0 · ESTUDIO INDEPENDIENTE',
    'metrics.m1.label': 'Proyectos en producción',
    'metrics.m1.sub': "Palma, Port d'Andratx y Reino Unido",
    'metrics.m2.label': 'Valoración en Google Maps',
    'metrics.m2.sub': '9 reseñas reales verificadas',
    'metrics.m3.label': 'Comisiones en reservas',
    'metrics.m3.sub': 'Sistemas propios sin cuotas de plataformas',
    'metrics.m4.label': 'Propiedad total',
    'metrics.m4.sub': 'Código fuente, dominio y activos a tu nombre',
    'services.eyebrow': '◊◊ ECOSISTEMA DIGITAL MYNEXT BY MUSA',
    'services.title': 'DEJA DE USAR PLANTILLAS LENTAS, TU NEGOCIO MERECE MÁS',
    'services.p1': '¿Y si tu página web cargara al instante, se viera impecable en cualquier móvil y trajera clientes reales cada semana desde Google y WhatsApp?',
    'services.p2': 'Cuatro soluciones claras alineadas con el ecosistema MyNext, Nextool y Apps. Sin letra pequeña ni sorpresas.',
    'card1.scope': 'Entrega 5–7 días',
    'card1.title': 'Plan Básico: Web de Impacto',
    'card1.ideal': 'Ideal para autónomos, barberías y comercios que necesitan presencia profesional ya.',
    'card1.desc': 'Presencia profesional rápida, clara y enfocada en que tus clientes locales te encuentren y contacten en un clic.',
    'card1.cta': 'LO QUIERO',
    'card2.scope': 'Más elegido',
    'card2.title': 'Plan Business: Web Completa',
    'card2.ideal': 'Ideal para negocios consolidados que buscan destacar y captar clientes a diario.',
    'card2.desc': 'La opción recomendada para negocios que quieren multipágina, estrategia de marca, reseñas Google y soporte prioritario.',
    'card2.cta': 'LO QUIERO',
    'card3.scope': 'Hostelería & Locales',
    'card3.title': 'Cartas Digitales & Sistemas QR',
    'card3.ideal': 'Ideal para restaurantes, cafeterías y locales que quieren 0% comisiones.',
    'card3.price': 'A medida',
    'card3.desc': 'Menús interactivos multiidioma, apps propias de gestión y carteles QR para mesas, fachadas y reseñas Google.',
    'card3.cta': 'CONSULTAR',
    'card4.scope': 'Soporte continuo',
    'card4.title': 'SEO Local & Evolución Continua',
    'card4.ideal': 'Ideal para escalar en Google Maps y mantener tu web siempre actualizada.',
    'card4.price': 'Continuo',
    'card4.desc': 'Posicionamiento en Google Maps, monitorización 24/7, cambios de contenido y mejoras constantes sin intermediarios.',
    'card4.cta': 'CONSULTAR',
    'services.includedTitle': 'INCLUIDO EN CUALQUIER PROYECTO MYNEXT',
    'services.inc1': 'Diseño 100% desde cero',
    'services.inc2': 'Velocidad Cloudflare Edge',
    'services.inc3': 'Mobile-First iOS / Android',
    'services.inc4': 'Trato directo 1:1 con Musa',
    'portfolio.eyebrow': '◊◊ CASOS REALES EN PRODUCCIÓN',
    'portfolio.title': 'PROYECTOS QUE YA FUNCIONAN',
    'portfolio.intro': 'Cada caso es un negocio real con un reto concreto: desde barberías y restaurantes con carta QR hasta identidad corporativa y flotas.',
    'portfolio.fAll': 'TODOS (10)',
    'portfolio.fHosp': 'RESTAURACIÓN & QR',
    'portfolio.fLocal': 'NEGOCIOS LOCALES',
    'portfolio.fBrand': 'E-COMMERCE & COMUNIDAD',
    'portfolio.viewCase': 'VER CASO →',
    'portfolio.liveSite': 'EN VIVO ↗',
    'p1.stepPill': 'PASO 01 / 04',
    'p1.title': 'CONSULTORÍA',
    'p1.desc': 'Todo proyecto empieza escuchando sin prisas. Antes de diseñar una sola pantalla, hablo directamente contigo —sin comerciales ni formularios eternos— para entender cómo funciona tu negocio, quién es tu cliente ideal y qué te hace diferente frente a la competencia en Palma de Mallorca o en tu mercado.',
    'p1.desc2': 'Audito tu presencia actual en Google Maps, reseñas y búsquedas locales para detectar oportunidades reales de captación. Salimos de esta primera fase con un alcance cerrado, plazos transparentes y cero letra pequeña.',
    'p2.stepPill': 'PASO 02 / 04',
    'p2.title': 'ARQUITECTURA',
    'p2.desc': 'Una web bonita que no convierte es solo decoración. Estructuro cada sección con intención para que cualquier visitante entienda qué ofreces en menos de 3 segundos y sepa exactamente dónde pulsar para reservar mesa, pedir presupuesto o escribirte por WhatsApp.',
    'p2.desc2': 'Diseño primero el recorrido en móvil —donde llega más del 80% del tráfico local— definiendo jerarquía tipográfica, puntos de prueba social, flujos de reserva directa sin comisiones y estructura SEO pensada para posicionar en tu zona.',
    'p3.stepPill': 'PASO 03 / 04',
    'p3.title': 'DISEÑO & CÓDIGO',
    'p3.desc': 'Construyo tu interfaz desde cero con ingeniería moderna y código limpio (HTML5, TypeScript, Tailwind CSS, Supabase y despliegue en Cloudflare Edge). Aquí no hay plantillas pesadas de WordPress ni plugins que ralentizan o rompen tu web.',
    'p3.desc2': 'Cada detalle se prueba en teléfonos iOS y Android reales: velocidad de carga instantánea, animaciones fluidas, cartas QR multiidioma, contraste accesible y una estética editorial que transmite la calidad real de tu local o empresa.',
    'p4.stepPill': 'PASO 04 / 04',
    'p4.title': 'DESPEGUE',
    'p4.desc': 'Publico tu proyecto en producción con tu dominio configurado, certificado SSL activo, metadatos SEO locales y vinculación directa con tu ficha de Google Maps y WhatsApp Business para empezar a recibir clientes desde el primer día.',
    'p4.desc2': 'Te entrego el 100% del código fuente, accesos y materiales QR a tu nombre —sin ataduras ni permanencias— y sigo disponible por WhatsApp directo para cualquier mejora, nueva sección o evolución futura de tu negocio.',
    'faq.eyebrow': '◊◊ TRANSPARENCIA TOTAL',
    'faq.title': 'PREGUNTAS FRECUENTES',
    'faq.intro': 'Todo lo que necesitas saber antes de empezar tu web con MyNext. Sin letra pequeña, sin permanencias y con trato directo 1:1.',
    'faq.q1': '¿Qué es exactamente MyNext?',
    'faq.a1': 'MyNext es una marca digital independiente especializada en crear páginas web modernas para negocios locales, ecommerce, landing pages y experiencias digitales diseñadas a medida. Cada proyecto se desarrolla desde cero, adaptándose a la identidad, objetivos y necesidades reales de cada negocio.',
    'faq.q2': '¿Por qué elegir MyNext en lugar de una agencia tradicional?',
    'faq.a2': 'Porque aquí hablas directamente con la persona que diseña y desarrolla tu proyecto. No hay intermediarios, cadenas de correos interminables ni procesos innecesariamente complejos. Esto permite una comunicación más cercana, decisiones más rápidas y un resultado final mucho más alineado con lo que realmente necesitas, manteniendo un nivel de calidad comparable al de las mejores agencias.',
    'faq.q3': '¿Cuánto tiempo tarda una página web en estar lista?',
    'faq.a3': 'Depende del tipo de proyecto, pero la mayoría de las webs suelen completarse en 5 a 7 días. Cuando facilitas el contenido solicitado desde el principio, el desarrollo avanza de forma ágil y eficiente con revisiones en vivo.',
    'faq.q4': '¿Trabajas únicamente en Mallorca?',
    'faq.a4': 'No. Aunque MyNext tiene base en Palma de Mallorca, trabajo con clientes de cualquier ciudad o país —incluyendo proyectos activos en Reino Unido. Todo el proceso puede realizarse mediante llamadas, videollamadas y WhatsApp de forma cómoda independientemente de tu ubicación.',
    'faq.q5': '¿La página web será completamente mía al terminar?',
    'faq.a5': 'Sí. Una vez entregado el proyecto, la web, el código fuente, el dominio y todos los activos asociados pertenecen al 100% al cliente. Mi objetivo es que tengas control total sobre tu negocio digital y libertad absoluta en el futuro.',
    'faq.q6': '¿Qué ocurre una vez entregada la web?',
    'faq.a6': 'La entrega no significa el final del proyecto. Si en el futuro necesitas nuevas funcionalidades, cambios en la carta, mejoras de SEO local o soporte técnico, podrás seguir contando conmigo directamente por WhatsApp para que tu web evolucione junto a tu negocio.',
    'advisory.title': '¿TU WEB ACTUAL REFLEJA EL VALOR DE TU NEGOCIO?',
    'advisory.cta': 'HABLAR POR WHATSAPP',
    'advisory.desc': '¿Tienes una web antigua, dependes de comisiones o empiezas de cero? Escríbeme y te doy una propuesta clara y sin compromiso.',
    'reviews.eyebrow': '◇◇ 5.0 ESTRELLAS EN GOOGLE MAPS',
    'reviews.title': 'LO QUE DICEN LOS NEGOCIOS QUE YA CONFÍAN EN MYNEXT',
    'reviews.cta': 'VER EN GOOGLE MAPS',
    'footer.meta.locK': 'UBICACIÓN',
    'footer.meta.hoursK': 'HORARIO',
    'footer.meta.hoursV': 'Lun–Vie 09:00–19:00 CET',
    'footer.meta.phoneK': 'TELÉFONO / WHATSAPP',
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
    'nav.faq': 'FAQ',
    'nav.reviews': 'REVIEWS',
    'nav.cta': 'REQUEST QUOTE',
    'hero.playHint': 'VIEW SHOWCASE →',
    'manifesto.badge': 'WEB DESIGN & DEVELOPMENT · PALMA DE MALLORCA',
    'manifesto.title': 'MEMORABLE WEBSITES & CUSTOM DIGITAL SYSTEMS',
    'manifesto.cta': 'CREATIVE PROCESS',
    'manifesto.lead': 'We build websites the way we would want them built for us: fast, clean, memorable, and with nothing left to chance.',
    'manifesto.p1': 'I’m <strong>Musa</strong>, founder of <strong>MyNext by Musa</strong> in Palma de Mallorca. I help local businesses build a strong digital presence, working directly with you from concept to launch.',
    'manifesto.p2': 'No slow templates, no middlemen, and no agency markups. 100% of your code, domain, and assets belong to you from day one.',
    'manifesto.sealCode': 'MNX-V2.0 · INDEPENDENT STUDIO',
    'metrics.m1.label': 'Projects in production',
    'metrics.m1.sub': "Palma, Port d'Andratx & United Kingdom",
    'metrics.m2.label': 'Google Maps rating',
    'metrics.m2.sub': '9 verified real client reviews',
    'metrics.m3.label': 'Booking commissions',
    'metrics.m3.sub': 'Owned systems with zero platform fees',
    'metrics.m4.label': 'Full ownership',
    'metrics.m4.sub': 'Source code, domain & assets in your name',
    'services.eyebrow': '◊◊ MYNEXT BY MUSA DIGITAL ECOSYSTEM',
    'services.title': 'STOP USING SLOW TEMPLATES, YOUR BUSINESS DESERVES MORE',
    'services.p1': 'What if your website loaded instantly, looked sharp on every phone, and brought real inquiries every week from Google and WhatsApp?',
    'services.p2': 'Four clear solutions aligned with the MyNext, Nextool, and Apps ecosystem. Zero fine print.',
    'card1.scope': '5–7 day delivery',
    'card1.title': 'Basic Plan: Launch Site',
    'card1.ideal': 'Ideal for freelancers, barbershops, and local shops needing a sharp presence fast.',
    'card1.desc': 'Fast, clear professional presence focused on helping local clients find you and reach out in one click.',
    'card1.cta': 'I WANT IT',
    'card2.scope': 'Most popular',
    'card2.title': 'Business Plan: Full Site',
    'card2.ideal': 'Ideal for established businesses ready to stand out and win clients daily.',
    'card2.desc': 'Our recommended option for multi-page sites, brand strategy, Google reviews, and priority support.',
    'card2.cta': 'I WANT IT',
    'card3.scope': 'Hospitality & Venues',
    'card3.title': 'Digital QR Menus & Systems',
    'card3.ideal': 'Ideal for restaurants, cafes, and venues looking for 0% booking fees.',
    'card3.price': 'Custom',
    'card3.desc': 'Interactive multi-language menus, custom menu-editor apps, and physical QR stands for tables and Google reviews.',
    'card3.cta': 'ASK NOW',
    'card4.scope': 'Ongoing care',
    'card4.title': 'Local SEO & Ongoing Evolution',
    'card4.ideal': 'Ideal for ranking higher on Google Maps and keeping your site always fresh.',
    'card4.price': 'Ongoing',
    'card4.desc': 'Google Maps optimization, 24/7 monitoring, content updates, and continuous improvements with zero middlemen.',
    'card4.cta': 'ASK NOW',
    'services.includedTitle': 'INCLUDED IN EVERY MYNEXT PROJECT',
    'services.inc1': '100% custom design from scratch',
    'services.inc2': 'Cloudflare Edge speed',
    'services.inc3': 'Mobile-First iOS / Android',
    'services.inc4': 'Direct 1:1 with Musa',
    'portfolio.eyebrow': '◊◊ LIVE CASE STUDIES',
    'portfolio.title': 'PROJECTS IN PRODUCTION',
    'portfolio.intro': 'Each case is a real business solving a real goal: barbershops, QR restaurants, corporate branding, and fleet identity.',
    'portfolio.fAll': 'ALL (10)',
    'portfolio.fHosp': 'HOSPITALITY & QR',
    'portfolio.fLocal': 'LOCAL BUSINESS',
    'portfolio.fBrand': 'E-COMMERCE & COMMUNITY',
    'portfolio.viewCase': 'VIEW CASE →',
    'portfolio.liveSite': 'LIVE ↗',
    'p1.stepPill': 'STEP 01 / 04',
    'p1.title': 'CONSULTING',
    'p1.desc': 'Every project starts with listening closely. Before designing a single screen, I speak directly with you —no account reps or endless forms— to understand how your business runs, who your ideal clients are, and what sets you apart locally.',
    'p1.desc2': 'I audit your current Google Maps profile, reviews, and local search competitors to spot real growth opportunities. We finish this phase with a clear scope, honest timeline, and zero fine print.',
    'p2.stepPill': 'STEP 02 / 04',
    'p2.title': 'ARCHITECTURE',
    'p2.desc': 'A good-looking site that doesn’t convert is just decoration. I structure every section intentionally so visitors understand what you offer in under 3 seconds and know right where to tap to book, request a quote, or message on WhatsApp.',
    'p2.desc2': 'I design the mobile journey first —where over 80% of local traffic arrives— mapping typography hierarchy, social proof checkpoints, commission-free booking flows, and local SEO foundations.',
    'p3.stepPill': 'STEP 03 / 04',
    'p3.title': 'DESIGN & CODE',
    'p3.desc': 'I engineer your interface from scratch using clean modern code (HTML5, TypeScript, Tailwind CSS, Supabase, and Cloudflare Edge). Zero bloated WordPress templates or fragile plugins slowing your business down.',
    'p3.desc2': 'Every detail is tested on real iOS and Android devices: instant page loads, smooth motion, multi-language QR menus, accessible contrast, and editorial polish that matches the true quality of your business.',
    'p4.stepPill': 'STEP 04 / 04',
    'p4.title': 'LAUNCH',
    'p4.desc': 'I deploy your project to production with domain setup, active SSL certificate, local SEO metadata, and direct links to your Google Maps listing and WhatsApp Business so inquiries start flowing from day one.',
    'p4.desc2': 'You receive 100% of the source code, accounts, and QR print assets in your name —with zero lock-in— and I stay one WhatsApp message away for any future update or expansion.',
    'faq.eyebrow': '◊◊ FULL TRANSPARENCY',
    'faq.title': 'FREQUENTLY ASKED QUESTIONS',
    'faq.intro': 'Everything you need to know before starting your website with MyNext. Zero fine print, zero lock-in, and direct 1:1 support.',
    'faq.q1': 'What exactly is MyNext?',
    'faq.a1': 'MyNext is an independent digital studio focused on building modern websites for local businesses, e-commerce, landing pages, and bespoke digital systems. Every project is crafted from scratch to match your brand identity and real business goals.',
    'faq.q2': 'Why choose MyNext over a traditional agency?',
    'faq.a2': 'Because you talk directly with the person designing and coding your project. No middlemen, no endless email chains, and no bloated processes. That means faster decisions, closer communication, and a final product aligned with what you actually need — at agency-level craft.',
    'faq.q3': 'How long does it take to launch a website?',
    'faq.a3': 'It depends on the scope, but most websites are completed in 5 to 7 days. Once you share your core business content upfront, development moves quickly with live preview reviews along the way.',
    'faq.q4': 'Do you only work in Mallorca?',
    'faq.a4': 'No. While MyNext is based in Palma de Mallorca, I work with clients across Spain and internationally — including live projects in the United Kingdom. Everything can be managed smoothly via calls, video meetings, and WhatsApp.',
    'faq.q5': 'Will the website be 100% mine once finished?',
    'faq.a5': 'Yes. Upon handover, the website, source code, domain, and all associated digital or print assets belong 100% to you. My goal is for you to have total ownership and freedom over your business online.',
    'faq.q6': 'What happens after the website is delivered?',
    'faq.a6': 'Launch is just the beginning. Whenever you need new sections, menu updates, local SEO tweaks, or technical support, you can reach out directly on WhatsApp so your site keeps evolving with your business.',
    'advisory.title': 'DOES YOUR WEBSITE REFLECT WHAT YOUR BUSINESS IS WORTH?',
    'advisory.cta': 'CHAT ON WHATSAPP',
    'advisory.desc': 'Outdated website, platform commissions, or starting from scratch? Message me for a clear, no-obligation proposal.',
    'reviews.eyebrow': '◇◇ 5.0 STARS ON GOOGLE MAPS',
    'reviews.title': 'WHAT BUSINESSES WHO TRUST MYNEXT SAY',
    'reviews.cta': 'VIEW ON GOOGLE MAPS',
    'footer.meta.locK': 'LOCATION',
    'footer.meta.hoursK': 'HOURS',
    'footer.meta.hoursV': 'Mon–Fri 09:00–19:00 CET',
    'footer.meta.phoneK': 'PHONE / WHATSAPP',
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
    es: [
      '2–3 secciones diseñadas desde cero',
      'Botón WhatsApp y mapa Google integrado',
      'Dominio, SSL y hosting Cloudflare Edge',
      'SEO local inicial y carga ultrarrápida',
      'Propiedad 100% del código al entregar',
    ],
    en: [
      '2–3 custom sections built from scratch',
      'WhatsApp button & Google Maps linked',
      'Domain, SSL & Cloudflare Edge hosting',
      'Initial local SEO & instant page loads',
      '100% source code ownership on delivery',
    ],
  },
  card2: {
    es: [
      'Todo lo incluido en el Plan Básico',
      'Arquitectura multipágina y estrategia UI',
      'Reseñas verificadas de Google en vivo',
      'Copywriting orientado a reservas locales',
      'Soporte prioritario 1:1 directo con Musa',
    ],
    en: [
      'Everything included in the Basic Plan',
      'Multi-page architecture & UI strategy',
      'Live verified Google Maps reviews',
      'Conversion copy for local bookings',
      'Priority 1:1 direct support with Musa',
    ],
  },
  card3: {
    es: [
      'Carta QR interactiva en 2–3 idiomas',
      'App propia para editar precios y platos',
      'Expositores QR para mesas y reseñas',
      'Reservas directas con 0% comisiones',
      'Tarjetas y vinilos QR para local o flota',
    ],
    en: [
      'Interactive 2–3 language QR menu',
      'Custom app to edit dishes & prices',
      'Table QR stands & Google review displays',
      'Direct bookings with 0% platform fees',
      'Branded QR cards & fleet vinyl designs',
    ],
  },
  card4: {
    es: [
      'Optimización de Google Business Profile',
      'Auditoría Core Web Vitals y velocidad',
      'Actualización mensual de textos y fotos',
      'Monitorización 24/7 y backups seguros',
      'Sin permanencias: código 100% tuyo',
    ],
    en: [
      'Google Business Profile optimization',
      'Core Web Vitals & speed tuning',
      'Monthly copy, photo & promo updates',
      '24/7 uptime monitoring & safe backups',
      'Zero lock-in: 100% owned by you',
    ],
  },
};

const processLists = {
  p1: {
    es: [
      'Llamada o café directo con Musa',
      'Definición de cliente ideal',
      'Auditoría de Google Maps local',
      'Análisis de competencia directa',
      'Propuesta cerrada sin sorpresas',
      'Calendario y entregas claras',
    ],
    en: [
      'Direct kickoff call with Musa',
      'Ideal local customer profile',
      'Google Maps & reviews audit',
      'Local competitor teardown',
      'Fixed-scope honest proposal',
      'Clear milestone timeline',
    ],
  },
  p2: {
    es: [
      'Mapa de secciones y navegación',
      'Jerarquía visual y tipográfica',
      'Flujo WhatsApp y reservas 0%',
      'Textos claros de conversión',
      'Estructura SEO local por zona',
      'Recorrido Mobile-First (iOS/Android)',
    ],
    en: [
      'Section & navigation blueprint',
      'Visual & typographic hierarchy',
      'WhatsApp & 0%-fee booking flow',
      'Clear conversion copywriting',
      'Geo-targeted local SEO structure',
      'Mobile-First journey (iOS/Android)',
    ],
  },
  p3: {
    es: [
      'Diseño exclusivo sin plantillas',
      'Código HTML5, TS y Tailwind',
      'Despliegue en Cloudflare Edge',
      'Micro-animaciones fluidas 60fps',
      'Carta QR multiidioma y Supabase',
      'Seguridad y pruebas en móvil real',
    ],
    en: [
      'Bespoke UI with zero templates',
      'Clean HTML5, TS & Tailwind code',
      'Cloudflare Edge global hosting',
      'Smooth 60fps micro-interactions',
      'Multi-language QR & Supabase',
      'Security & real-device QA',
    ],
  },
  p4: {
    es: [
      'Dominio propio y SSL activo',
      'Conexión con Google Maps',
      'Analítica y metas Open Graph',
      'Entrega 100% del código fuente',
      'Guía rápida de uso y gestión',
      'Soporte directo por WhatsApp',
    ],
    en: [
      'Custom domain & active SSL',
      'Google Maps profile connected',
      'Analytics & Open Graph metadata',
      '100% source code handover',
      'Quick management walkthrough',
      'Direct WhatsApp post-launch care',
    ],
  },
};

const projectsData = [
  {
    id: 1,
    slug: 'blessed-barber-studio',
    group: 'local',
    title: 'Blessed Barber Studio',
    category: { es: 'BARBERÍA · PALMA', en: 'BARBERSHOP · PALMA' },
    resultTag: { es: 'QR Reservas + Expositor Google', en: 'QR Booking + Google Stand' },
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
    resultTag: { es: 'Carta 3 Idiomas + 0% Comisiones', en: '3-Lang Menu + 0% Fees' },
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
    category: { es: 'REFORMAS · PALMA', en: 'RENOVATIONS · PALMA' },
    resultTag: { es: 'Web + Logo + Vinilo Flota', en: 'Web + Logo + Fleet Wrap' },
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
    resultTag: { es: 'App Propia de Carta', en: 'Custom Menu App' },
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
    resultTag: { es: 'Carta Digital + Click-to-Call', en: 'Digital Menu + Click-to-Call' },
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
    resultTag: { es: 'Storefront Ultrarrápido', en: 'Ultra-Fast Storefront' },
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
    resultTag: { es: 'Portal Bilingüe Accesible', en: 'Accessible Bilingual Portal' },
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
    category: { es: 'RESTAURANTE · PALMA', en: 'RESTAURANT · PALMA' },
    resultTag: { es: 'Menú Interactivo + Reservas', en: 'Interactive Menu + Bookings' },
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
    resultTag: { es: 'Expositores QR + Carta Multiidioma', en: 'QR Displays + Multi-Lang Menu' },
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
    resultTag: { es: 'Carta QR Instantánea', en: 'Instant In-Store QR Menu' },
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
    initials: 'SA',
    company: 'Bar Cafetería Luna Llena',
    resultChip: { es: '0% Comisiones', en: '0% Commissions' },
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Hacía tiempo que quería tener una página web para mi negocio y decidí contactar con Musa. Es un chico estupendo que nos guio paso a paso en todo momento.\n\nNos ayudó a diseñar la carta por completo en 3 idiomas y los códigos QR para las mesas y reseñas. Ahora tenemos web propia y reservas directas totalmente gratis.',
      en: 'I wanted a website for my business and chose Musa. He guided us step by step, designed our 3-language menu and QR codes for tables and reviews. Now we have our own site and commission-free direct bookings.',
    },
  },
  {
    name: 'Gurpreet Singh (Gary)',
    initials: 'GS',
    company: 'Restaurante Buon Appetito',
    resultChip: { es: 'App de Carta Propia', en: 'Custom Menu App' },
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Muy contento con el trabajo de MyNext. Nos ha hecho la página web, una app propia para modificar la carta nosotros mismos y un sistema de reservas personalizado sin pagar suscripciones adicionales.\n\nSiempre atento y dispuesto a ayudar con cada detalle.',
      en: 'Very happy with MyNext. He built our website, a custom app to edit our menu ourselves, and a personalized booking flow without extra subscriptions. Always helpful with every detail.',
    },
  },
  {
    name: 'Goyo J.R.',
    initials: 'GJ',
    company: 'Ecuaplac',
    resultChip: { es: 'Flota + Tarjetas QR', en: 'Fleet + QR Cards' },
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Musa nos hizo la web de Ecuaplac desde cero y el resultado ha sido justo lo que buscábamos. También diseñó las tarjetas de visita con el nuevo logo y QR, y el QR para la furgoneta de la empresa.\n\nSiempre respondió rápido y escuchó nuestras ideas.',
      en: 'Musa built Ecuaplac’s website from scratch and nailed it. He also designed our QR business cards and fleet van wrap. Super fast communication throughout.',
    },
  },
  {
    name: 'Gustavo Coyo Quiñonez',
    initials: 'GC',
    company: 'Palma Barber Club',
    resultChip: { es: 'Más Citas Diarias', en: 'More Daily Bookings' },
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Brutal el curro de MYNEXT con la web de la barbería. Se adapta perfecto al móvil y al ordenador, y nos ha dado muchísima visibilidad y reservas en el día a día.',
      en: 'Amazing work by MYNEXT on the barbershop site. Works great on mobile and desktop and boosted our daily appointments.',
    },
  },
  {
    name: 'Jhon Soliz',
    initials: 'JS',
    company: 'Teen G / Next Era',
    resultChip: { es: 'Diseño a Medida', en: 'Bespoke Design' },
    time: { es: 'Google Maps · Verificada', en: 'Google Maps · Verified' },
    text: {
      es: 'Conocí Next Era, un prototipo desarrollado por MyNext, y me encantó su diseño. Musa me ayudó desde el principio resolviendo dudas y aportando ideas con trato muy cercano.',
      en: 'Next Era’s design stood out immediately. Musa helped from day one with ideas and a close, approachable process.',
    },
  },
  {
    name: 'Ilyas Etaouriri',
    initials: 'IE',
    company: 'Cliente Verificado',
    resultChip: { es: 'Trato Directo 1:1', en: 'Direct 1:1 Care' },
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
        <div class="case-card__pills">
          <span class="case-card__sector">${p.category[state.lang]}</span>
          <span class="case-card__result">${p.resultTag[state.lang]}</span>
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
        <div class="review-tile__top">
          <span class="review-tile__stars" aria-hidden="true">★★★★★</span>
          <span class="review-tile__chip">${r.resultChip[state.lang]}</span>
        </div>
        <p class="review-tile__quote">“${r.text[state.lang]}”</p>
        <div class="review-tile__author-row">
          <span class="review-tile__avatar" aria-hidden="true">${r.initials}</span>
          <span class="review-tile__author">
            <strong>${r.name}</strong>
            <span>${r.company}</span>
          </span>
        </div>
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

function initProcessStackMotion() {
  const panels = $$('.process-panel');
  if (panels.length < 2) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = 0;

  const resetStyles = () => {
    panels.forEach((panel) => {
      const inner = panel.querySelector('.process-panel__inner');
      if (inner) {
        inner.style.transform = '';
        inner.style.opacity = '';
      }
    });
  };

  const updateStack = () => {
    rafId = 0;
    if (reducedMotion.matches) {
      resetStyles();
      return;
    }

    const vh = window.innerHeight || 1;
    for (let i = 0; i < panels.length - 1; i += 1) {
      const currentInner = panels[i].querySelector('.process-panel__inner');
      const nextPanel = panels[i + 1];
      if (!currentInner || !nextPanel) continue;

      const nextTop = nextPanel.getBoundingClientRect().top;
      // Progress goes from 0 (next panel at bottom of viewport) to 1 (next panel docked at top)
      const raw = (vh - nextTop) / vh;
      const progress = Math.max(0, Math.min(1, raw));

      const scale = 1 - progress * 0.06; // 1 -> 0.94
      const opacity = 1 - progress * 0.45; // 1 -> 0.55

      currentInner.style.transform = `scale(${scale.toFixed(4)})`;
      currentInner.style.opacity = opacity.toFixed(3);
    }
  };

  const requestTick = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateStack);
    }
  };

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  reducedMotion.addEventListener?.('change', requestTick);
  updateStack();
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

function initBackToTopMarquees() {
  $$('[data-back-top]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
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
  initProcessStackMotion();
  initScrollSpy();
  initBackToTopMarquees();
  initDialogs();
  initFiltersAndPlans();
  initForm();
  applyTranslations();
});
