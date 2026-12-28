/* ==========================================================================
   MyNext by Musa — Shared Verified Data & UI Helpers (ES / EN)
   Used by index.html, proyecto.html, and planes.html
   ========================================================================== */

export const CONTACT = {
  phone: '34673109486',
  phoneDisplay: '+34 673 109 486',
  email: 'hola@mynextbymusa.com',
  consultaEmail: 'consulta@mynextbymusa.com',
  bookingUrl: './reservar.html',
  calLink: 'mynextbymusa/primera-consulta-mynext',
  calUrl: 'https://cal.com/mynextbymusa/primera-consulta-mynext',
  mapsUrl: 'https://maps.app.goo.gl/VE5ZqxShZFKaAs8M6',
  location: {
    es: 'Palma de Mallorca · CP 07001',
    en: 'Palma de Mallorca · 07001 Spain',
  },
  hours: {
    es: 'Lun–Vie · 09:00–19:00 CET',
    en: 'Mon–Fri · 09:00–19:00 CET',
  },
};

export const PROJECTS = [
  {
    id: 1,
    slug: 'bar-cafeteria-luna-llena',
    group: 'hospitality',
    title: 'Bar Cafetería Luna Llena',
    sector: { es: 'HOSTELERÍA & CAFETERÍA', en: 'HOSPITALITY & CAFE' },
    location: 'Santa Catalina · Palma',
    year: '2026',
    image: '/assets/img/portfolio/porfolio2-v3.webp',
    url: 'https://barlunallena.pages.dev',
    result: { es: 'Carta 3 Idiomas + Alérgenos + QR Mesa', en: '3-Language Menu + Allergens + Table QR' },
    summary: {
      es: 'No fue solo una web: rediseñamos toda la carta con alérgenos y traducción a 3 idiomas, códigos QR físicos para mesas/reseñas y reservas directas sin comisiones.',
      en: 'Not just a website: full menu redesign with allergens and 3-language support, physical table & review QR codes, and commission-free direct bookings.',
    },
    stats: [
      { value: '3 Idiomas', label: { es: 'Carta traducida', en: 'Translated menu' } },
      { value: 'Alérgenos', label: { es: 'Leyenda detallada', en: 'Full allergen guide' } },
      { value: 'QR Mesa', label: { es: 'Carta + reseñas Google', en: 'Menu + Google reviews' } },
      { value: '0€', label: { es: 'Comisiones en reservas', en: 'Booking fees' } },
    ],
    challenge: {
      es: 'Bar Luna Llena tenía únicamente un menú básico y dependía de atención manual o plataformas externas para reservas. Necesitaban una imagen propia en pleno barrio de Santa Catalina, fácil de leer para vecinos y turistas, y con información clara de alérgenos.',
      en: 'Bar Luna Llena only had a basic menu and wanted their own identity in Santa Catalina—easy to browse for locals and tourists, with clear allergen information and zero third-party commissions.',
    },
    solution: {
      es: 'Diseñamos la identidad digital completa desde cero: nueva carta digital interactiva con tarjetas giratorias ("Girar plato"), leyenda de alérgenos completa, traducción a varios idiomas y versión pensada para móvil. Además creamos los códigos QR físicos para colocar en cada mesa (acceso a la carta y captación de reseñas en Google Maps) e integramos el sistema de reservas directas con confirmación instantánea por SMS y correo.',
      en: 'We engineered the full digital experience from scratch: an interactive menu with flip-to-view dish cards, full allergen legend, multi-language support, mobile-first speed, physical QR codes for tables and Google Maps reviews, and instant commission-free table reservations with SMS/email confirmation.',
    },
    deliverables: {
      es: [
        'Rediseño completo de la carta digital con fotos y precios actualizados',
        'Leyenda de alérgenos e intolerancias clara al pie de la carta',
        'Traducciones multiidioma para clientes locales y turistas en Santa Catalina',
        'Tarjetas interactivas de platos ("Girar plato") y sección de terraza Pet Friendly',
        'Diseño de códigos QR físicos para las mesas (carta digital)',
        'Diseño de códigos QR físicos para captación de reseñas en Google Maps (4.8★)',
        'Reservas online directas y gratuitas con confirmación SMS/email',
        'Preguntas frecuentes (take-away, pagos, ubicación en C/ Cotoner 16) y cookies RGPD',
      ],
      en: [
        'Complete digital menu redesign with photos and up-to-date pricing',
        'Clear allergen and intolerance legend directly in the menu',
        'Multi-language experience tailored to locals and tourists in Santa Catalina',
        'Interactive dish cards and Pet Friendly terrace highlights',
        'Physical table QR code designs for instant menu access',
        'Physical QR code designs to capture Google Maps reviews (4.8★)',
        'Commission-free direct online bookings with SMS/email confirmation',
        'Quick FAQ section (take-away, payments, location) & GDPR cookie consent',
      ],
    },
    tech: ['Carta Digital 3 Idiomas', 'Guía de Alérgenos', 'Reservas Directas', 'QR Mesa e Impresos', 'Visibilidad Local'],
    testimonial: {
      name: 'Samira',
      role: { es: 'Dueña · Bar Cafetería Luna Llena', en: 'Owner · Bar Cafetería Luna Llena' },
      quote: {
        es: 'Teníamos un menú básico y nos ayudó a diseñar la carta por completo y a traducirla a 3 idiomas. Además, se encargó de diseñar los códigos QR para las mesas, tanto para la carta como para las reseñas. Ahora tenemos una web con nuestra propia identidad y un sistema de reservas directo totalmente gratis.',
        en: 'We had a basic menu and he helped us design it completely and translate it into 3 languages, plus the QR codes for tables and reviews. Now we have our own identity and a completely free direct booking system.',
      },
    },
  },
  {
    id: 2,
    slug: 'buon-appetito',
    group: 'hospitality',
    title: 'Restaurante Buon Appetito',
    sector: { es: 'ITALIANO & MEDITERRÁNEO', en: 'ITALIAN & MEDITERRANEAN' },
    location: "Port d'Andratx · Mallorca",
    year: '2026',
    image: '/assets/img/portfolio/porfolio10.webp',
    url: 'https://restaurantebuonappetito.com',
    result: { es: 'Web Trilingüe + App Propia de Carta', en: '3-Lang Site + Custom Menu App' },
    summary: {
      es: "Web editorial en 3 idiomas (ES/EN/DE) frente al puerto, más una aplicación propia para editar la carta ellos mismos y reservas sin suscripciones.",
      en: "Editorial 3-language site (ES/EN/DE) at the marina, plus a custom menu-editor app so the team edits dishes anytime without extra subscriptions.",
    },
    stats: [
      { value: 'ES/EN/DE', label: { es: 'Web en 3 idiomas', en: '3-language site' } },
      { value: 'App Propia', label: { es: 'Gestión autónoma de carta', en: 'Self-managed menu app' } },
      { value: 'Sin Gluten', label: { es: 'Opciones celíacos visibles', en: 'Gluten-free clearly marked' } },
      { value: '240+', label: { es: 'Reseñas integradas', en: 'Integrated reviews' } },
    ],
    challenge: {
      es: "Buon Appetito está en primera línea del puerto deportivo de Port d'Andratx y necesitaba proyectar esa categoría gastronómica a turistas españoles, ingleses y alemanes. Además, querían cambiar platos y precios de su carta sin depender de un programador ni pagar cuotas mensuales.",
      en: "Located right on Port d'Andratx marina, Buon Appetito needed to reflect its dining quality in Spanish, English, and German—and update their menu independently without monthly platform subscriptions.",
    },
    solution: {
      es: 'Construimos una web editorial mediterránea con apartado destacado del Calzone artesanal, carta de comida y bodega de vinos, opciones sin gluten y vegetarianas bien visibles, y +240 reseñas integradas. Pero la clave del proyecto fue crear una aplicación privada propia para que el equipo actualice su carta al instante y un sistema de reservas personalizado sin pagar plataformas externas.',
      en: 'We crafted a Mediterranean editorial website showcasing their handmade Calzone, full food & wine menu, gluten-free/vegetarian highlights, and 240+ Google reviews. The centerpiece: a custom private app allowing staff to edit the menu anytime alongside a personalized subscription-free reservation flow.',
    },
    deliverables: {
      es: [
        'Diseño web editorial en 3 idiomas: Español, Inglés y Alemán',
        'Aplicación propia de gestión de carta para cambios al instante desde móvil o PC',
        'Carta de comida, especialidades de horno y bodega de vinos diferenciadas',
        'Destacado visual del Calzone artesanal y platos sin gluten / vegetarianos',
        'Sistema de reservas personalizado integrado sin intermediarios',
        'Integración de +240 reseñas verificadas de Google Maps con fotos de clientes',
        'SEO local enfocado a Port d’Andratx y suroeste de Mallorca (ES/EN/DE)',
      ],
      en: [
        'Editorial web design in 3 languages: Spanish, English & German',
        'Custom private menu-editor app for instant updates on phone or desktop',
        'Dedicated food menu, wood-fired specialties, and wine cellar sections',
        'Signature handmade Calzone showcase & gluten-free / vegetarian flags',
        'Personalized commission-free reservation flow (online + phone)',
        '240+ verified Google Maps reviews integrated with diner photos',
        'Local SEO tailored for Port d’Andratx and Southwest Mallorca',
      ],
    },
    tech: ['Web Editorial Trilingüe', 'App Propia de Carta', 'Reservas sin Cuotas', 'Carga Ultrarrápida', 'Visibilidad Local'],
    testimonial: {
      name: 'Gurpreet Singh (Gary)',
      role: { es: 'Restaurante Buon Appetito', en: 'Restaurante Buon Appetito' },
      quote: {
        es: 'Nos ha hecho la página web y también una aplicación propia para que podamos modificar la carta de nuestra web nosotros mismos, además de un sistema de reservas personalizado sin tener que depender de otras plataformas ni pagar suscripciones adicionales.',
        en: 'He built our website and also a custom app so we can update our own menu ourselves, plus a personalized booking system without depending on third-party platforms or extra subscriptions.',
      },
    },
  },
  {
    id: 3,
    slug: 'blessed-barber-studio',
    group: 'local',
    title: 'Blessed Barber Studio',
    sector: { es: 'BARBERÍA DE ALTA GAMA', en: 'HIGH-END BARBERSHOP' },
    location: 'Palma de Mallorca',
    year: '2026',
    image: '/assets/img/portfolio/porfolio1.webp',
    url: 'https://blessedstudio.pages.dev/',
    result: { es: 'Web + Cartel QR Exterior + Expositor Reseñas', en: 'Site + Exterior Booking QR + Review Stand' },
    summary: {
      es: 'Web interactiva con cita online directa, cartel exterior de horarios con QR y expositor físico para reseñas en Google.',
      en: 'Interactive site with direct online booking, exterior booking QR poster and physical Google Maps review stand.',
    },
    stats: [
      { value: '359+', label: { es: 'Reseñas verificadas (4.85/5)', en: 'Verified reviews (4.85/5)' } },
      { value: '2 Vías', label: { es: 'Cita online + contacto directo', en: 'Online booking + direct chat' } },
      { value: '2 Soportes', label: { es: 'Cartel exterior + QR reseñas', en: 'Exterior poster + review QR' } },
      { value: 'Móvil 100%', label: { es: 'Optimizado para iPhone y Android', en: 'Optimized for mobile' } },
    ],
    challenge: {
      es: 'Un estudio con 359 reseñas excelentes (4.85/5) necesitaba trasladar esa vibra urbana y premium a internet y facilitar las citas tanto a quienes pasan por la puerta como a quienes llegan desde Instagram o Google.',
      en: 'A studio with 359 top reviews (4.85/5) needed to bring its urban premium vibe online and turn walk-by and Google traffic into instant bookings.',
    },
    solution: {
      es: 'Combinamos lo digital con el local físico: web con carta clara de servicios (precios y minutos por corte, barba, mechas), galería de estilos reales y doble vía de reserva (calendario de citas en tiempo real y contacto directo con el estudio). Para la calle diseñamos un cartel de horarios exterior con QR directo a cita y un expositor físico de reseñas para el mostrador.',
      en: 'We merged digital and in-shop touchpoints: a fast website with full service menu (pricing & duration), real haircut gallery, dual booking (real-time appointment calendar or direct message with the studio), plus an exterior hours QR booking poster and countertop Google review stand.',
    },
    deliverables: {
      es: [
        'Web premium con estética urbana, historia del estudio y galería de cortes reales',
        'Carta de servicios completa con precios y duración estimada (fades, barba, color)',
        'Sistema de citas en tiempo real y atención directa desde móvil',
        'Integración de 359 reseñas verificadas (4.85/5) y mapa en C/ Miquel Marquès 12',
        'Diseño de cartel exterior de horarios con código QR de reserva directa',
        'Diseño de expositor físico con código QR para reseñas en Google Maps',
      ],
      en: [
        'Premium urban-style website with studio story and real haircut gallery',
        'Complete service menu with pricing and durations (fades, beard, color)',
        'Dual booking flow: live appointment calendar + direct chat',
        '359 verified client reviews (4.85/5) and Google Maps directions',
        'Print design for exterior business-hours poster with direct booking QR',
        'Print design for countertop Google Maps review QR display stand',
      ],
    },
    tech: ['Diseño a Medida', 'Citas en Tiempo Real', 'Cartel QR Exterior', 'Expositor Reseñas', 'Adaptado a Móvil'],
    galleryTitle: { es: 'MATERIALES FÍSICOS & EXPERIENCIA EN LOCAL', en: 'PHYSICAL MATERIALS & IN-SHOP EXPERIENCE' },
    gallerySub: { es: 'Cartel exterior con QR de reserva y expositor de reseñas para mostrador', en: 'Exterior QR booking poster & countertop Google review stand' },
    gallery: [
      { url: '/assets/img/portfolio/blessed-horario.webp', caption: { es: 'Cartel de horarios exterior con QR de reserva directa', en: 'Exterior hours display with direct booking QR code' } },
      { url: '/assets/img/portfolio/blessed-resena.webp', caption: { es: 'Expositor físico con QR para reseñas en Google Maps', en: 'Physical Google Maps review QR stand' } },
    ],
    testimonial: {
      name: 'Gustavo Coyo Quiñonez',
      role: { es: 'Blessed Barber Studio / Palma Barber Club', en: 'Blessed Barber Studio / Palma Barber Club' },
      quote: {
        es: 'Brutal el curro de MYNEXT con la web de la barbería. Ha clavado el diseño y se adapta perfecto al móvil y al ordenador, que para las citas nos viene de lujo. Nos ha dado muchísima visibilidad y reservas en el día a día.',
        en: 'Amazing work by MYNEXT on the barbershop website. Nailed the design on both mobile and desktop, giving us great visibility and daily appointment bookings.',
      },
    },
  },
  {
    id: 4,
    slug: 'ecuaplac',
    group: 'local',
    title: 'Ecuaplac',
    sector: { es: 'REFORMAS & IDENTIDAD CORPORATIVA', en: 'RENOVATIONS & BRAND IDENTITY' },
    location: 'Palma de Mallorca',
    year: '2026',
    image: '/assets/img/portfolio/porfolio3.webp',
    url: 'https://ecuaplac.com/',
    result: { es: 'Web + Logo + Tarjetas QR + Vinilo Flota', en: 'Web + Logo + QR Cards + Van Wrap' },
    summary: {
      es: 'Ecosistema completo de marca: web trilingüe con comparador Antes y Después, nuevo logotipo corporativo, tarjetas físicas con QR y vinilado de furgonetas.',
      en: 'Full brand ecosystem: trilingual site with Before & After slider, revamped corporate logo, QR business cards, and fleet vehicle vinyl wraps.',
    },
    stats: [
      { value: 'ES/EN/DE', label: { es: 'Web corporativa trilingüe', en: 'Trilingual corporate site' } },
      { value: 'Nuevo Logo', label: { es: 'Identidad renovada', en: 'Revamped identity' } },
      { value: 'Flota QR', label: { es: 'Vinilado de furgonetas', en: 'Fleet van QR wraps' } },
      { value: 'Antes/Desp.', label: { es: 'Comparador interactivo', en: 'Interactive slider' } },
    ],
    challenge: {
      es: 'Con más de 10 años de trayectoria en reformas integrales y pladur en Mallorca, Ecuaplac no tenía una imagen acorde a la calidad real de sus acabados ni una forma rápida de captar presupuestos desde la calle o las obras.',
      en: 'With 10+ years delivering luxury renovations and drywall in Mallorca, Ecuaplac lacked a brand image matching their craftsmanship or an easy QR path from their vehicles to quote requests.',
    },
    solution: {
      es: 'Creamos un ecosistema integral 360°: renovamos el logotipo corporativo, diseñamos la web trilingüe (ES/EN/DE) con comparador deslizable Antes y Después de reformas reales y formulario técnico de presupuestos (m², tipo de obra, rango estimado), e imprimimos identidad física: tarjetas de visita premium con QR dinámico y el diseño de vinilado publicitario con QR para las furgonetas de la flota.',
      en: 'We delivered a 360° brand ecosystem: revamped logo, trilingual site (ES/EN/DE) featuring an interactive Before/After renovation slider and technical quote modal (sqm, project type, estimated budget), plus physical QR business cards and fleet vehicle QR vinyl wrap designs.',
    },
    deliverables: {
      es: [
        'Rediseño del logotipo corporativo y sistema visual Ecuaplac J & G',
        'Web corporativa trilingüe (Español, Inglés y Alemán) con enfoque high-standing',
        'Comparador interactivo Antes y Después de obra real (vestidor con LED, microcemento)',
        'Modal técnico de presupuesto (tipo de reforma, m², ubicación y rango)',
        'Diseño de tarjetas de visita corporativas con nuevo logotipo y código QR dinámico',
        'Diseño de vinilado publicitario con QR directo a la web para las furgonetas de flota',
        'Preguntas frecuentes sobre plazos y cobertura en toda Mallorca',
      ],
      en: [
        'Revamped corporate logo and visual identity system for Ecuaplac J & G',
        'Trilingual corporate website (Spanish, English & German)',
        'Interactive Before & After renovation comparison slider',
        'Technical quote request modal (renovation type, sqm, location, budget range)',
        'Print-ready premium business cards with dynamic QR code integration',
        'Fleet vehicle vinyl wrap design with direct website QR access',
        'FAQ section covering timelines and full-island Mallorca coverage',
      ],
    },
    tech: ['Identidad Visual', 'Web en 3 Idiomas', 'Galería Antes/Después', 'Tarjetas con QR', 'Vinilado de Flota QR'],
    galleryTitle: { es: 'MATERIALES IMPRESOS, TARJETAS & FLOTA QR', en: 'PRINT MATERIALS, CARDS & FLEET QR' },
    gallerySub: { es: 'Tarjetas de visita corporativas y vinilado publicitario para furgonetas', en: 'Corporate business cards & fleet van QR vinyl wrap' },
    gallery: [
      { url: '/assets/img/portfolio/ecuaplac-van-qr.webp', caption: { es: 'Diseño de vinilado para furgoneta de flota con QR directo a la web', en: 'Fleet vehicle vinyl wrap with direct web QR' } },
      { url: '/assets/img/portfolio/ecuaplac-card-layout.webp', caption: { es: 'Diseño de tarjetas de visita corporativas con nuevo logo y QR', en: 'Corporate business cards with new logo & QR' } },
      { url: '/assets/img/portfolio/ecuaplac-card-hand.webp', caption: { es: 'Presentación física de tarjetas en mano', en: 'Physical finish in hand' } },
      { url: '/assets/img/portfolio/ecuaplac-card-desk.webp', caption: { es: 'Presentación corporativa sobre escritorio', en: 'Corporate desktop presentation' } },
    ],
    testimonial: {
      name: 'Goyo J.R.',
      role: { es: 'Dirección Técnica · Ecuaplac', en: 'Technical Director · Ecuaplac' },
      quote: {
        es: 'Musa nos hizo la página web de Ecuaplac desde cero y el resultado ha sido justo lo que buscábamos. Además diseñó nuestras nuevas tarjetas de visita con el nuevo logo y el código QR, y preparó el QR para colocarlo en la furgoneta de la empresa.',
        en: 'Musa built Ecuaplac’s website from scratch and nailed it. He also designed our new business cards with logo and QR code, plus the QR wrap for our company van.',
      },
    },
  },
  {
    id: 5,
    slug: 'tacos-marrakech',
    group: 'hospitality',
    title: 'Tacos Marrakech',
    sector: { es: 'RESTAURACIÓN · 3 LOCALES', en: 'DINING · 3 LOCATIONS' },
    location: 'Palma de Mallorca',
    year: '2026',
    image: '/assets/img/portfolio/porfolio8.webp',
    url: 'https://tacosmarrakech.pages.dev',
    result: { es: '3 Sucursales + Carta ES/EN/FR + Pack QR Mesa', en: '3 Locations + ES/EN/FR Menu + QR Pack' },
    summary: {
      es: 'Web unificada para sus 3 locales en Palma, carta digital interactiva en 3 idiomas (ES/EN/FR), reservas WhatsApp con alérgenos y expositores físicos QR.',
      en: 'Unified site for 3 Palma locations, interactive ES/EN/FR digital menu, allergen-aware WhatsApp bookings, and physical table QR displays.',
    },
    stats: [
      { value: '3 Locales', label: { es: 'Pere Garau · Capità Vila · Columnas', en: '3 Palma branches' } },
      { value: 'ES/EN/FR', label: { es: 'Carta digital interactiva', en: 'Interactive menu' } },
      { value: 'Pack QR', label: { es: 'Expositores mesa + reseñas', en: 'Table + review QR stands' } },
      { value: '4.5 ★', label: { es: 'Reseñas verificadas Google', en: 'Verified Google rating' } },
    ],
    challenge: {
      es: 'Al crecer hasta 3 restaurantes en Palma (Pere Garau, Capità Vila y Francesc Barceló i Combis), necesitaban centralizar ubicaciones, horarios y ofrecer una carta rápida en español, inglés y francés tanto online como escaneando QR en cada mesa.',
      en: 'Growing to 3 restaurants in Palma required centralizing all branches, hours, and fast Spanish/English/French menus both online and via in-table QR scans.',
    },
    solution: {
      es: 'Desarrollamos una web rápida y familiar que agrupa los 3 locales con enlaces directos a Google Maps, carta digital multiidioma (ES/EN/FR), formulario de reserva por WhatsApp con campo de alergias o intolerancias, reseñas integradas y un pack completo de soportes físicos QR para las mesas y la captación de reseñas en sala.',
      en: 'We built a fast, welcoming website grouping all 3 branches with Google Maps links, a trilingual digital menu (ES/EN/FR), WhatsApp booking with allergen/intolerance notes, verified reviews, and a complete physical print pack of table menu and review QR displays.',
    },
    deliverables: {
      es: [
        'Web principal unificada para los 3 restaurantes en Palma de Mallorca',
        'Carta digital interactiva disponible en Español, Inglés y Francés',
        'Formulario de reserva por WhatsApp incluyendo campo de alergias o intolerancias',
        'Galería gastronómica de French Tacos XXL, té moruno y repostería tradicional',
        'Diseño e impresión de expositores físicos con código QR para mesas',
        'Diseño de soportes QR de reseñas de Google Maps para sala',
      ],
      en: [
        'Unified main website for all 3 Palma de Mallorca restaurants',
        'Interactive digital menu in Spanish, English & French',
        'WhatsApp reservation form including allergen/intolerance notes',
        'Food gallery showcasing XXL French Tacos, mint tea & Moroccan sweets',
        'Physical table QR menu display print designs',
        'In-store Google Maps review QR stand designs',
      ],
    },
    tech: ['Web Multi-Sede', 'Carta en 3 Idiomas', 'Reservas con Alérgenos', 'QR Mesas Impresos', 'Visibilidad Local'],
    galleryTitle: { es: 'MATERIALES FÍSICOS & EXPOSITORES QR', en: 'PHYSICAL MATERIALS & QR DISPLAYS' },
    gallerySub: { es: 'Menú QR en mesas y expositores interactivos de reseñas en sala', en: 'Table QR menus & in-store review displays' },
    gallery: [
      { url: '/assets/img/portfolio/tacos-qr-1.webp', caption: { es: 'Soporte con código QR para reseñas de Google', en: 'Google Reviews QR display' } },
      { url: '/assets/img/portfolio/tacos-qr-2.webp', caption: { es: 'Expositor de menú QR para mesas', en: 'Table QR menu display' } },
      { url: '/assets/img/portfolio/tacos-qr-3.webp', caption: { es: 'Diseño e impresión del menú digital', en: 'Digital menu print & design' } },
      { url: '/assets/img/portfolio/tacos-qr-4.webp', caption: { es: 'Presentación del menú QR en local', en: 'In-store QR display' } },
    ],
  },
  {
    id: 6,
    slug: 'tacos-french-pere-garau',
    group: 'hospitality',
    title: 'TACOS FRENCH - PERE G.',
    sector: { es: 'MICRO-WEB & QR EN SALA', en: 'MICRO-SITE & IN-STORE QR' },
    location: 'Plaza Pere Garau · Palma',
    year: '2026',
    image: '/assets/img/portfolio/porfolio9.webp',
    url: 'https://tacosmarrakech.pages.dev/peregarau/',
    result: { es: 'Landing Ultrarrápida QR · 3 Idiomas', en: 'Ultra-fast QR Landing · 3 Languages' },
    summary: {
      es: 'Landing mobile-first dedicada exclusivamente a la sucursal de Plaza Pere Garau para escaneo instantáneo QR, menú ES/EN/FR y pedidos directos.',
      en: 'Mobile-first micro-site dedicated specifically to the Plaza Pere Garau branch for instant QR scanning, ES/EN/FR menus, and direct orders.',
    },
    stats: [
      { value: 'ES/EN/FR', label: { es: 'Carta adaptada a idiomas', en: 'Multi-language menu' } },
      { value: '12:00–00:00', label: { es: 'Horario continuado visible', en: 'Live opening hours' } },
      { value: 'QR Sala', label: { es: 'Apertura inmediata móvil', en: 'Instant mobile load' } },
      { value: '1 Clic', label: { es: 'Llamada + WhatsApp + Maps', en: 'Call + WhatsApp + Maps' } },
    ],
    challenge: {
      es: 'En la sucursal de Plaza de Pere Garau necesitaban una página dedicada que cargase al instante cuando un cliente escanea el QR en la mesa o busca ese local concreto en Google Maps, sin perderse entre las demás tiendas.',
      en: 'The Plaza de Pere Garau branch needed its own instant-loading landing page when diners scan a table QR or search that exact neighborhood in Google Maps.',
    },
    solution: {
      es: 'Creamos una micro-web ultrarrápida optimizada al 100% para móvil que conecta directamente con la carta interactiva en Español, Inglés y Francés, galería del local, horario continuado, llamada en un toque, WhatsApp para pedidos y navegación a Google Maps.',
      en: 'We engineered an ultra-fast mobile micro-site linking straight to the interactive ES/EN/FR menu, branch gallery, continuous opening hours, one-tap calling, WhatsApp ordering, and Google Maps directions.',
    },
    deliverables: {
      es: [
        'Micro-web dedicada al local de Plaza de Pere Garau, 18 (Palma)',
        'Acceso directo a la carta digital en Español, Inglés y Francés',
        'Optimización mobile-first para carga instantánea desde QR en sala',
        'Botones directos de llamada, WhatsApp, TikTok y cómo llegar en Maps',
        'Enlace integrado de vuelta a la web principal del grupo Tacos Marrakech',
      ],
      en: [
        'Dedicated branch micro-site for Plaza de Pere Garau, 18 (Palma)',
        'Direct launch into the ES / EN / FR interactive digital menu',
        'Mobile-first speed tuned for instant in-store QR scanning',
        'One-tap phone call, WhatsApp order, TikTok & Google Maps directions',
        'Seamless navigation back to the main Tacos Marrakech hub',
      ],
    },
    tech: ['Carta Digital Rápida', 'Optimizada para Móvil', 'QR en Sala', '3 Idiomas', 'Localización Directa'],
  },
  {
    id: 7,
    slug: 'gran-marrakech',
    group: 'hospitality',
    title: 'Gran Marrakech',
    sector: { es: 'RESTAURANTE MARROQUÍ HALAL', en: 'HALAL MOROCCAN RESTAURANT' },
    location: 'Plaza Columnas · Palma',
    year: '2026',
    image: '/assets/img/portfolio/porfolio7.webp',
    url: 'https://granmarrakech.pages.dev',
    result: { es: 'Web ES/EN/AR + IB3 TV + Alérgenos', en: 'ES/EN/AR Site + IB3 TV + Allergens' },
    summary: {
      es: 'Web inmersiva en 3 idiomas incluyendo árabe (ES/EN/AR), carta categorizada, reservas WhatsApp con alergias, reportaje en IB3 TV y 679 reseñas.',
      en: 'Immersive trilingual site including Arabic (ES/EN/AR), categorized menu, allergen-aware WhatsApp booking, IB3 TV feature, and 679 reviews.',
    },
    stats: [
      { value: 'ES/EN/AR', label: { es: 'Incluye idioma árabe', en: 'Includes Arabic' } },
      { value: 'IB3 TV', label: { es: 'Reportaje integrado', en: 'Featured TV report' } },
      { value: '679+', label: { es: 'Reseñas Google (4.2★)', en: 'Google reviews (4.2★)' } },
      { value: 'Alérgenos', label: { es: 'Reserva con intolerancias', en: 'Booking allergen notes' } },
    ],
    challenge: {
      es: 'Gran Marrakech es todo un referente halal en Palma (incluso apareció en IB3 Televisió), pero necesitaba una web que estuviera a la altura, hablara también en árabe a su comunidad y permitiera gestionar reservas detalladas.',
      en: 'A beloved halal landmark in Palma (even featured on IB3 TV), Gran Marrakech needed an equally strong digital home speaking Spanish, English, and Arabic with structured reservation requests.',
    },
    solution: {
      es: 'Diseñamos una presencia digital cálida e inmersiva en 3 idiomas (ES / EN / AR) con carta por categorías (Entrantes, Tajín & Cuscús, Especialidades, Dulces & Té), galería visual, modal de vídeo para su reportaje en IB3 Notícies, FAQ completo y reserva por WhatsApp con selector de comensales, fecha, hora y campo de alergias o intolerancias.',
      en: 'We crafted a warm trilingual experience (ES / EN / AR) with categorized menus, gallery, modal video player for their IB3 TV news segment, complete FAQ, and WhatsApp booking capturing party size, date, time, and allergen/intolerance notes.',
    },
    deliverables: {
      es: [
        'Web trilingüe: Español, Inglés y Árabe (ES / EN / AR)',
        'Carta interactiva por categorías (Entrantes, Tajín & Cuscús, Dulces & Té)',
        'Reserva directa por WhatsApp con campo de alergias o intolerancias',
        'Integración y reproductor modal de su reportaje en IB3 Televisió',
        'Integración de 679 opiniones verificadas en Google Maps',
        'Preguntas frecuentes sobre comida halal, vegetarianos, familias y take-away',
      ],
      en: [
        'Trilingual website: Spanish, English & Arabic (ES / EN / AR)',
        'Categorized interactive menu (Starters, Tagine & Couscous, Sweets & Tea)',
        'Direct WhatsApp booking with allergen & intolerance notes',
        'Embedded modal video showcase of their IB3 Televisió feature',
        '679 verified Google Maps reviews integrated',
        'FAQ covering halal, vegetarian options, families & take-away',
      ],
    },
    tech: ['Web Trilingüe (ES/EN/AR)', 'Carta Digital', 'Reservas con Alérgenos', 'Galería & Prensa TV', 'Visibilidad Local'],
  },
  {
    id: 8,
    slug: 'rbari-restaurant',
    group: 'hospitality',
    title: 'RBARI Restaurant',
    sector: { es: 'GASTRONOMÍA · INTERNACIONAL', en: 'GASTRONOMY · INTERNATIONAL' },
    location: 'Birmingham · UK',
    year: '2026',
    image: '/assets/img/portfolio/porfolio4.webp',
    url: 'https://rbari-v1.pages.dev',
    result: { es: 'Web EN/ES + Carta PDF + Asistente WhatsApp', en: 'EN/ES Site + PDF Menu + Booking Bot' },
    summary: {
      es: 'Web bilingüe (EN/ES) para Rajbari Kitchen en Birmingham con carta por pestañas, descarga PDF, asistente de reserva por WhatsApp con alergias y 4.9★.',
      en: 'Bilingual site (EN/ES) for Rajbari Kitchen in Birmingham featuring tabbed menus, PDF download, allergen-aware WhatsApp booking assistant, and 4.9★.',
    },
    stats: [
      { value: 'EN / ES', label: { es: 'Bilingüe internacional', en: 'Bilingual UK launch' } },
      { value: '4.9 / 5', label: { es: '222+ reseñas Google', en: '222+ Google reviews' } },
      { value: '4 Tabs', label: { es: 'Banquetes, dulces y más', en: 'Banquets, sweets & more' } },
      { value: 'Asistente', label: { es: 'Reserva con alergias WA', en: 'Allergen-aware WA bot' } },
    ],
    challenge: {
      es: 'Rajbari Kitchen & Rosh Sweets en Birmingham (Reino Unido) quería una web elegante que destacara tanto su cocina bangladesí como sus dulces artesanales y facilitara las reservas para grupos y familias.',
      en: 'Rajbari Kitchen & Rosh Sweets in Birmingham needed an elegant website spotlighting both Bangladeshi cuisine and handcrafted sweets while streamlining family and group reservations.',
    },
    solution: {
      es: 'Diseñamos una plataforma bilingüe (EN / ES) con navegación por pestañas en la carta (Thali & Combos, Mishti & Sweets, Deshi Breakfasts, Desserts & Drinks), botón de descarga de carta completa en PDF, galería gastronómica, formulario de contacto, llamada directa y un asistente flotante de reserva por WhatsApp que recoge fecha, comensales, turno y alergias o necesidades especiales.',
      en: 'We built a bilingual (EN / ES) platform featuring tabbed menus, full PDF menu download, food gallery, contact form, click-to-call, and a floating WhatsApp booking assistant capturing date, party size, dining preference, and allergies/special needs.',
    },
    deliverables: {
      es: [
        'Sitio web bilingüe (Inglés / Español) para restaurante en Birmingham (UK)',
        'Carta interactiva organizada en pestañas + descarga de menú completo PDF',
        'Asistente flotante de reservas por WhatsApp con campo de alergias',
        'Integración de opciones de reserva por WhatsApp, correo y teléfono directo',
        'Galería visual de platos reales y valoración de 4.9/5 (+222 reseñas)',
      ],
      en: [
        'Bilingual (English / Spanish) website for Birmingham, UK restaurant',
        'Tabbed interactive menu + downloadable full PDF menu',
        'Floating WhatsApp reservation assistant with allergy field',
        'Multi-channel booking via WhatsApp, email, and direct phone call',
        'Real dish photography gallery & 4.9/5 rating (222+ reviews)',
      ],
    },
    tech: ['Web Internacional (EN/ES)', 'Asistente de Reservas', 'Carta Descargable', 'Carga Ultrarrápida'],
  },
  {
    id: 9,
    slug: 'mezquita-arrahma',
    group: 'brand',
    title: 'Mezquita Arrahma',
    sector: { es: 'COMUNIDAD · PROYECTO SOLIDARIO', en: 'COMMUNITY · SOLIDARY PROJECT' },
    location: 'Palma de Mallorca',
    year: '2026',
    image: '/assets/img/portfolio/porfolio6.webp',
    url: 'https://mezquita-arrahma.pages.dev',
    result: { es: '6 Idiomas + Horarios en Vivo + Donación', en: '6 Languages + Live Prayer Times + Charity' },
    summary: {
      es: 'Proyecto solidario diseñado y donado 100% por MYNEXT: portal en 6 idiomas, horarios de oración en vivo, Suras del Corán, Jutbas y consulta confidencial al Imán.',
      en: '100% solidary donated project: 6-language community portal with live prayer times, Quran Surahs, Friday sermons, and confidential Imam Q&A.',
    },
    stats: [
      { value: '6 Idiomas', label: { es: 'ES · AR · FR · EN · BN · UR', en: 'ES · AR · FR · EN · BN · UR' } },
      { value: 'En vivo', label: { es: 'Horarios en tiempo real', en: 'Live prayer times' } },
      { value: 'Solidario', label: { es: '100% donado por MYNEXT', en: '100% donated work' } },
      { value: 'Accesible', label: { es: 'Suras, Jutbas e Imán', en: 'Surahs, sermons & Imam' } },
    ],
    challenge: {
      es: 'La comunidad de la Mezquita Arrahma en Palma es muy diversa y habla distintos idiomas. Necesitaban un punto digital claro, respetuoso y accesible con los horarios de oración siempre al día y un canal confidencial para contactar con el Imán.',
      en: 'Arrahma Mosque serves a multicultural community in Palma speaking six languages and needed an accessible, always-updated hub for prayer schedules, sermons, and confidential Imam guidance.',
    },
    solution: {
      es: 'Diseñamos y donamos de forma benéfica un portal comunitario completo disponible en 6 idiomas (Español, Árabe, Francés, Inglés, Bengalí y Urdu). Integra horarios actualizados automáticamente con cuenta atrás a la próxima oración, descarga de horario mensual, biblioteca filtrable de Suras del Corán, lector modal de Jutbas del viernes, clases de fin de semana, formulario confidencial de Consulta al Imán y modal de donaciones.',
      en: 'We designed and donated a full community platform in 6 languages (Spanish, Arabic, French, English, Bengali & Urdu), featuring live prayer-time sync with countdown, downloadable monthly schedules, filterable Quran Surahs, Friday Khutbah reader modal, weekend classes, confidential Imam inquiry form, and donations info.',
    },
    deliverables: {
      es: [
        'Portal comunitario solidario en 6 idiomas (ES, AR, FR, EN, BN, UR)',
        'Horarios de oración actualizados en vivo + calendario mensual descargable',
        'Biblioteca interactiva y filtrable de Suras esenciales del Corán',
        'Sección de Jutba del Viernes con lector modal de enseñanzas completas',
        'Formulario confidencial de Consulta al Imán (Fatwa, consejería, dudas)',
        'Horarios de clases de fin de semana y modal informativo de donaciones',
      ],
      en: [
        'Donated community portal available in 6 languages (ES, AR, FR, EN, BN, UR)',
        'Live prayer schedule sync + downloadable monthly calendar',
        'Interactive filterable library of essential Quran Surahs',
        'Friday Khutbah section with full-screen reader modal',
        'Confidential Imam inquiry form (guidance, counseling, questions)',
        'Weekend class schedule & donation methods modal',
      ],
    },
    tech: ['Portal en 6 Idiomas', 'Horarios en Vivo', 'Biblioteca y Sermones', 'Accesibilidad Total', 'Proyecto Solidario'],
  },
  {
    id: 10,
    slug: 'next-era',
    group: 'brand',
    title: 'NEXT ERA',
    sector: { es: 'E-COMMERCE CONCEPT', en: 'E-COMMERCE CONCEPT' },
    location: 'Concepto / Demo MYNEXT',
    year: '2026',
    image: '/assets/img/portfolio/porfolio5.webp',
    url: 'https://nexterabymusa.pages.dev',
    result: { es: 'E-Commerce Minimalista Ultrarrápido', en: 'Ultra-fast Minimal E-Commerce' },
    summary: {
      es: 'Prototipo conceptual de tienda online de alto rendimiento para marcas de moda y producto exclusivo, base de colaboración con Teen G.',
      en: 'High-performance online store prototype tailored for fashion and exclusive brands—inspiring collaboration with Teen G.',
    },
    stats: [
      { value: '< 1s', label: { es: 'Enfoque carga extrema', en: 'Ultra-fast load focus' } },
      { value: 'E-Comm', label: { es: 'Catálogo sin fricción', en: 'Frictionless catalog' } },
      { value: 'Minimal', label: { es: 'Estética editorial', en: 'Editorial aesthetic' } },
      { value: '5.0 ★', label: { es: 'Feedback Teen G', en: 'Teen G review' } },
    ],
    challenge: {
      es: 'Muchas tiendas online pierden ventas en móvil por culpa de temas lentos, recargados y confusos. Queríamos demostrar cómo puede verse y sentirse un e-commerce exclusivo construido desde cero.',
      en: 'Many online stores lose mobile sales to bloated, slow templates. We built a clean concept demonstrating how fast and refined a custom-built boutique store can feel.',
    },
    solution: {
      es: 'Creamos un prototipo minimalista de alto rendimiento centrado en el producto, la claridad de compra y tiempos de carga mínimos en móvil. El resultado gustó tanto que dio pie a asesorar a Jhon Soliz en el lanzamiento de Teen G.',
      en: 'We crafted a minimalist, product-first e-commerce prototype focused on crisp hierarchy and lightning-fast mobile UX, sparking our collaboration with Jhon Soliz on Teen G.',
    },
    deliverables: {
      es: [
        'Diseño UI editorial minimalista orientado a marcas de moda y lifestyle',
        'Experiencia de compra rápida y ligera, sin plataformas pesadas ni comisiones',
        'Flujo visual de catálogo y ficha de producto limpio en móvil',
        'Referencia visual reutilizable para marcas que dan el salto a e-commerce',
      ],
      en: [
        'Minimalist editorial UI crafted for fashion and lifestyle brands',
        'Fast, lightweight shopping flow free of bloated store platforms',
        'Clean mobile-first catalog and product-detail flow',
        'Reusable showcase blueprint for emerging online brands',
      ],
    },
    tech: ['Diseño E-Commerce', 'Catálogo Visual', 'Rendimiento Rápido', 'Adaptado a Móvil'],
    testimonial: {
      name: 'Jhon Soliz',
      role: { es: 'Creador · Teen G / Next Era', en: 'Creator · Teen G / Next Era' },
      quote: {
        es: 'Conocí Next Era, un prototipo de ecommerce desarrollado por MyNext, y me gustó mucho el diseño y la imagen que transmitía. Musa me ayudó desde el principio, resolviendo dudas, aportando ideas y entendiendo lo que quería conseguir con mi proyecto.',
        en: 'I discovered Next Era, an ecommerce prototype built by MyNext, and loved its design. Musa helped from day one, answering questions, sharing ideas, and understanding what I wanted for my brand.',
      },
    },
  },
];

export const PLANS = [
  {
    id: 'basic',
    tier: { es: '01 · MYNEXT ESENCIAL', en: '01 · MYNEXT ESSENTIAL' },
    badge: { es: 'Ahorra 20€ · Entrega rápida', en: 'Save €20 · Fast launch' },
    name: { es: 'Plan Básico', en: 'Basic Plan' },
    oldPrice: '300€',
    price: '280€',
    note: { es: '50€ por modificación posterior', en: '€50 per future edit' },
    ideal: { es: 'Ideal para lanzar rápido tu presencia profesional local.', en: 'Ideal to launch your local professional presence fast.' },
    desc: {
      es: 'Web diseñada a tu medida para que tus clientes te encuentren en Google, confíen en tu marca y reserven contigo fácilmente.',
      en: 'Custom website so local clients find you on Google, trust your brand, and book with you easily.',
    },
    features: {
      es: [
        'Web diseñada a tu medida (2–3 secciones)',
        'Vinculación directa con Google Maps',
        'Dominio y puesta en marcha incluidos (*1)',
        'Presencia local en Google',
        'Propiedad 100% tuya desde el primer día',
      ],
      en: [
        'Custom-designed website (2–3 sections)',
        'Direct Google Maps integration',
        'Domain & launch setup included (*1)',
        'Local Google visibility',
        '100% ownership from day one',
      ],
    },
    cta: { es: 'ELEGIR PLAN BÁSICO', en: 'CHOOSE BASIC PLAN' },
    variant: 'solution-card--mynext',
    waText: 'Hola Musa, me interesa el Plan Básico (280€) de MYNEXT.',
  },
  {
    id: 'business',
    tier: { es: '02 · RECOMENDADO', en: '02 · RECOMMENDED' },
    badge: { es: 'Ahorra 20€ · Más elegido', en: 'Save €20 · Most popular' },
    name: { es: 'Plan Business', en: 'Business Plan' },
    oldPrice: '400€',
    price: '380€',
    note: { es: 'Mantenimiento ligero incluido (*2)', en: 'Light maintenance included (*2)' },
    ideal: { es: 'Ideal para negocios que quieren crecer y diferenciarse de verdad.', en: 'Ideal for businesses ready to stand out and grow.' },
    desc: {
      es: 'Todo lo del Plan Básico potenciado con estrategia de marca, diseño multipágina, reseñas reales y soporte prioritario directo.',
      en: 'Everything in Basic upgraded with brand strategy, multi-page design, live reviews, and direct priority support.',
    },
    features: {
      es: [
        'Todo lo del Plan Básico, potenciado',
        'Estrategia de marca y diseño a medida (*3)',
        'Gestión total de tu dominio (*1)',
        'Integración de reseñas de Google Maps',
        'Soporte prioritario cuando lo necesites',
      ],
      en: [
        'Everything in the Basic plan, boosted',
        'Brand strategy & custom design (*3)',
        'Full domain management (*1)',
        'Verified Google Maps reviews integration',
        'Direct priority support when you need it',
      ],
    },
    cta: { es: 'ELEGIR PLAN BUSINESS', en: 'CHOOSE BUSINESS PLAN' },
    variant: 'solution-card--flagship',
    waText: 'Hola Musa, me interesa el Plan Business (380€) de MYNEXT.',
  },
  {
    id: 'qr',
    tier: { es: '03 · HOSTELERÍA & QR', en: '03 · HOSPITALITY & QR' },
    badge: { es: 'Digital + Físico', en: 'Digital + Print' },
    name: { es: 'Cartas Digitales & QR', en: 'Digital Menus & QR' },
    oldPrice: '',
    price: { es: 'A medida', en: 'Custom' },
    note: { es: 'Sin cuotas ni comisiones por reserva', en: 'Zero monthly booking fees' },
    ideal: { es: 'Ideal para restaurantes, bares, cafeterías y barberías.', en: 'Ideal for restaurants, bars, cafes & barbershops.' },
    desc: {
      es: 'Cartas interactivas multiidioma con alérgenos, app propia de edición y soportes físicos QR para mesas, fachadas o reseñas.',
      en: 'Multi-language menus with allergens, custom edit apps, and physical QR stands for tables, shopfronts, and reviews.',
    },
    features: {
      es: [
        'Carta interactiva multiidioma + leyenda alérgenos',
        'Diseño de expositores QR para mesa y fachada',
        'Soporte QR para captar reseñas en Google',
        'Sistema de reservas propio (0% comisiones)',
        'Opción de app privada para editar precios/platos',
      ],
      en: [
        'Multi-language menu + allergen legend',
        'Print-ready table & storefront QR displays',
        'Google Maps review capture QR stand',
        'Direct booking flow (0% commissions)',
        'Optional private app to edit dishes & prices',
      ],
    },
    cta: { es: 'PEDIR PRESUPUESTO QR', en: 'ASK FOR QR QUOTE' },
    variant: 'solution-card--cobalt',
    waText: 'Hola Musa, me interesa una Carta Digital / Pack QR a medida para mi negocio.',
  },
  {
    id: 'care',
    tier: { es: '04 · EVOLUCIÓN & SEO', en: '04 · SEO & GROWTH' },
    badge: { es: 'Soporte continuo', en: 'Ongoing care' },
    name: { es: 'SEO Local & Soporte', en: 'Local SEO & Care' },
    oldPrice: '',
    price: { es: 'Continuo', en: 'Ongoing' },
    note: { es: 'Sin permanencia obligatoria', en: 'No lock-in contracts' },
    ideal: { es: 'Ideal para negocios que quieren mejorar cada mes en Google.', en: 'Ideal for businesses growing steadily on Google.' },
    desc: {
      es: 'Acompañamiento continuo tras el lanzamiento: presencia en Google, actualizaciones de contenido y mejoras constantes.',
      en: 'Ongoing post-launch care covering Google presence, content updates, and steady improvements.',
    },
    features: {
      es: [
        'Optimización de ficha de Google y visibilidad local',
        'Monitorización de velocidad y disponibilidad 24/7',
        'Cambios de contenido, fotos y nuevas secciones',
        'Identidad impresa opcional (tarjetas y vinilos QR)',
        'Acompañamiento directo 1:1 con Musa',
      ],
      en: [
        'Google Business Profile & local visibility setup',
        '24/7 uptime & speed monitoring',
        'Content updates, photos & new sections',
        'Optional print identity (QR cards & van wraps)',
        'Direct 1:1 support with Musa',
      ],
    },
    cta: { es: 'CONSULTAR SOPORTE', en: 'ASK ABOUT CARE' },
    variant: 'solution-card--ember',
    waText: 'Hola Musa, quiero información sobre SEO Local y mantenimiento continuo.',
  },
];

export const PLAN_NOTES = [
  {
    mark: '*1',
    title: { es: 'GESTIÓN DEL DOMINIO', en: 'DOMAIN MANAGEMENT' },
    text: {
      es: 'El registro y renovación anual del dominio van siempre a tu nombre. Yo me encargo de toda la puesta en marcha para que no tengas que preocuparte de nada.',
      en: 'Domain registration and annual renewal stay in your own name. I handle all setup so you never have to worry about a thing.',
    },
  },
  {
    mark: '*2',
    title: { es: 'PEQUEÑOS AJUSTES', en: 'SMALL UPDATES' },
    text: {
      es: 'En el Plan Business, cualquier ajuste puntual (textos, una foto nueva) está incluido si toma menos de 20 minutos. Para cambios mayores, acordamos antes un precio justo.',
      en: 'In the Business Plan, quick tweaks (text or photo swaps under 20 min) are included. For larger features, we agree on a fair quote upfront.',
    },
  },
  {
    mark: '*3',
    title: { es: 'VISIÓN DE NEGOCIO', en: 'BUSINESS VISION' },
    text: {
      es: 'No solo maqueto webs: me meto en tu negocio para que tu web, tu carta QR y tu Google Maps trabajen juntos y conviertan visitas en clientes reales.',
      en: 'I don’t just design pages: I align your website, QR menus, and Google Maps so every touchpoint turns visitors into real customers.',
    },
  },
];

export const REVIEWS = [
  {
    initials: 'S',
    name: 'Samira',
    company: 'Bar Cafetería Luna Llena',
    result: { es: 'Carta 3 idiomas + QR + 0% comisiones', en: '3-lang menu + QR + 0% fees' },
    text: {
      es: 'Teníamos un menú básico y nos ayudó a diseñar la carta por completo y a traducirla a 3 idiomas. Además diseñó los códigos QR para las mesas, tanto para la carta como para las reseñas. Ahora tenemos web propia y reservas directas totalmente gratis.',
      en: 'We had a basic menu and he helped us design it completely in 3 languages, plus QR codes for tables and reviews. Now we have our own site and free direct bookings.',
    },
  },
  {
    initials: 'GS',
    name: 'Gurpreet Singh (Gary)',
    company: 'Restaurante Buon Appetito',
    result: { es: 'App propia para editar la carta', en: 'Custom menu-editor app' },
    text: {
      es: 'Nos ha hecho la página web y también una aplicación propia para que podamos modificar la carta nosotros mismos, además de un sistema de reservas personalizado sin pagar suscripciones adicionales.',
      en: 'He built our website plus a custom app so we can edit our menu ourselves, alongside a personalized booking system with zero extra subscriptions.',
    },
  },
  {
    initials: 'GJ',
    name: 'Goyo J.R.',
    company: 'Ecuaplac',
    result: { es: 'Web + logo + tarjetas + flota QR', en: 'Web + logo + QR cards + van' },
    text: {
      es: 'Musa nos hizo la web de Ecuaplac desde cero y el resultado fue justo lo que buscábamos. Además diseñó las tarjetas de visita con el nuevo logo y QR, y el QR para la furgoneta de la empresa.',
      en: 'Musa built Ecuaplac’s site from scratch and nailed it. He also designed our QR business cards with the new logo and the QR wrap for our company van.',
    },
  },
  {
    initials: 'GC',
    name: 'Gustavo Coyo Quiñonez',
    company: 'Blessed Barber Studio',
    result: { es: 'Más visibilidad y citas diarias', en: 'More visibility & bookings' },
    text: {
      es: 'Brutal el curro de MYNEXT con la web de la barbería. Se adapta perfecto al móvil y al ordenador, y nos ha dado muchísima visibilidad y reservas en el día a día.',
      en: 'Awesome work by MYNEXT on the barbershop site. Flawless on mobile and desktop, driving real visibility and daily appointment bookings.',
    },
  },
  {
    initials: 'JS',
    name: 'Jhon Soliz',
    company: 'Teen G / Next Era',
    result: { es: 'Prototipo e-commerce a medida', en: 'Custom e-commerce concept' },
    text: {
      es: 'Conocí Next Era, un prototipo desarrollado por MyNext, y me gustó mucho su diseño. Musa me ayudó desde el principio resolviendo dudas, aportando ideas y con un trato muy cercano.',
      en: 'Next Era’s design stood out immediately. Musa helped from day one with clear guidance, ideas, and a close working process.',
    },
  },
  {
    initials: 'IE',
    name: 'Ilyas Etaouriri',
    company: 'Cliente Verificado',
    result: { es: 'Puntual y trato directo 1:1', en: 'Punctual & direct 1:1 care' },
    text: {
      es: 'Muy buen chico, lo recomiendo: puntual, profesional, atiende muy bien y se explica con total claridad.',
      en: 'Great guy, highly recommended: punctual, professional, attentive, and explains everything clearly.',
    },
  },
];

export const FAQS = [
  {
    q: { es: '¿Qué es exactamente MyNext?', en: 'What exactly is MyNext?' },
    a: {
      es: 'MyNext es mi estudio digital independiente en Palma de Mallorca. Diseño y desarrollo webs a medida para negocios locales, cartas digitales QR, e-commerce y herramientas propias. Cada proyecto nace desde cero adaptado a tu negocio real.',
      en: 'MyNext is my independent digital studio in Palma de Mallorca. I design and build custom websites for local businesses, interactive QR menus, e-commerce prototypes, and bespoke tools from scratch.',
    },
  },
  {
    q: { es: '¿Por qué elegir MyNext frente a una agencia tradicional?', en: 'Why choose MyNext over a traditional agency?' },
    a: {
      es: 'Porque hablas directamente conmigo, la persona que diseña y construye tu proyecto. Sin intermediarios, sin cadenas de correos y con decisiones rápidas y precios claros.',
      en: 'Because you speak directly with the person designing and building your project. No middlemen, no endless email chains, fast decisions, and transparent pricing.',
    },
  },
  {
    q: { es: '¿Cuánto tiempo tarda una página web en estar lista?', en: 'How long does it take to launch a website?' },
    a: {
      es: 'La mayoría de proyectos están listos en pocos días una vez me pasas el contenido inicial (fotos, servicios, horarios o carta). Siempre te doy un plazo realista antes de empezar.',
      en: 'Most projects launch in just a few days once initial content (photos, services, hours, or menu) is ready. I always agree on a clear timeline upfront.',
    },
  },
  {
    q: { es: '¿Trabajas únicamente en Mallorca?', en: 'Do you only work in Mallorca?' },
    a: {
      es: 'No. Aunque tengo base en Palma de Mallorca, trabajo con negocios de cualquier ciudad o país (como Rajbari Kitchen en Birmingham, UK) por videollamada o correo directo.',
      en: 'No. While based in Palma de Mallorca, I collaborate with clients anywhere in Spain and internationally (such as Rajbari Kitchen in Birmingham, UK).',
    },
  },
  {
    q: { es: '¿La página web será completamente mía al terminar?', en: 'Will I fully own my website once finished?' },
    a: {
      es: 'Sí, al 100%. Una vez entregado el proyecto, la web, el contenido, el dominio y todos los archivos te pertenecen. Sin ataduras ni permanencias.',
      en: 'Yes, 100%. Once delivered, the website, content, domain, and all assets belong completely to you with zero lock-in.',
    },
  },
  {
    q: { es: '¿Qué ocurre una vez entregada la web?', en: 'What happens after launch?' },
    a: {
      es: 'Sigo disponible por videollamada o correo si necesitas actualizar precios, añadir fotos, crear nuevas secciones o imprimir nuevos soportes QR conforme crezca tu negocio.',
      en: 'I remain a call or email away whenever you need to update pricing, add photos, launch new sections, or design print QR materials.',
    },
  },
];

/* ==========================================================================
   Shared DOM & UI Initialization Helpers
   ========================================================================== */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function getSavedLang() {
  return localStorage.getItem('mynext-v2-lang') === 'en' ? 'en' : 'es';
}

export function setSavedLang(lang) {
  localStorage.setItem('mynext-v2-lang', lang);
}

export function initThemeToggle() {
  const btn = $('#theme-toggle');
  const saved = localStorage.getItem('mynext-v2-theme');
  const initial = saved === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', initial);
  if (btn) {
    btn.setAttribute('aria-pressed', String(initial === 'light'));
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      btn.setAttribute('aria-pressed', String(next === 'light'));
      localStorage.setItem('mynext-v2-theme', next);
    });
  }
}

export function initSmartHeader() {
  const header = $('#site-header');
  if (!header) return;
  let lastY = window.scrollY;
  const DEADZONE = 8;
  window.addEventListener(
    'scroll',
    () => {
      const y = Math.max(0, window.scrollY);
      header.classList.toggle('is-sticky', y > 36);
      const delta = y - lastY;
      if (y <= 140) {
        header.classList.remove('is-hidden');
        lastY = y;
        return;
      }
      if (Math.abs(delta) < DEADZONE) return;
      header.classList.toggle('is-hidden', delta > 0);
      lastY = y;
    },
    { passive: true },
  );
}

export function initBackToTopMarquees() {
  $$('[data-back-top]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

export async function closeDialogAnimated(dialog, onClosed) {
  if (!dialog || !dialog.open || dialog.hasAttribute('data-closing')) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 420)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.style.transform = '';
  dialog.classList.remove('is-dragging');
  dialog.close();
  onClosed?.();
}

export function initDialogsAndDrawer() {
  const mobileDrawer = $('#mobile-nav-dialog');
  const openBtn = $('#mobile-menu-open');
  const setExpanded = (val) => openBtn?.setAttribute('aria-expanded', String(val));

  $$('dialog').forEach((d) => {
    const isDrawer = d === mobileDrawer;
    d.addEventListener('click', (e) => {
      if (e.target === d) closeDialogAnimated(d, () => isDrawer && setExpanded(false));
    });
    d.addEventListener('cancel', (e) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDialogAnimated(d, () => isDrawer && setExpanded(false));
      }
    });
    d.addEventListener('close', () => {
      d.removeAttribute('data-closing');
      d.style.transform = '';
      d.classList.remove('is-dragging');
      if (isDrawer) setExpanded(false);
    });
    d.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => closeDialogAnimated(d, () => isDrawer && setExpanded(false)));
    });
  });

  if (mobileDrawer) {
    openBtn?.addEventListener('click', () => {
      mobileDrawer.removeAttribute('data-closing');
      mobileDrawer.showModal();
      setExpanded(true);
    });
    $('#mobile-menu-close')?.addEventListener('click', () => {
      closeDialogAnimated(mobileDrawer, () => setExpanded(false));
    });
    $$('[data-mobile-link]').forEach((a) => {
      a.addEventListener('click', () => {
        closeDialogAnimated(mobileDrawer, () => setExpanded(false));
      });
    });

    // Touch swipe-right-to-dismiss with momentum velocity tracking
    const panel = mobileDrawer.querySelector('.mobile-drawer__panel');
    if (panel) {
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let deltaX = 0;
      let tracking = false;
      let horizontalLock = false;

      panel.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1 || !mobileDrawer.open) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          startTime = Date.now();
          deltaX = 0;
          tracking = true;
          horizontalLock = false;
        },
        { passive: true },
      );

      panel.addEventListener(
        'touchmove',
        (e) => {
          if (!tracking || e.touches.length !== 1) return;
          const dx = e.touches[0].clientX - startX;
          const dy = e.touches[0].clientY - startY;
          if (!horizontalLock) {
            if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
              tracking = false;
              return;
            }
            if (dx > 8) {
              horizontalLock = true;
              mobileDrawer.classList.add('is-dragging');
            }
          }
          if (horizontalLock && dx > 0) {
            deltaX = dx;
            mobileDrawer.style.transform = `translateX(${dx.toFixed(1)}px)`;
          }
        },
        { passive: true },
      );

      const finishSwipe = () => {
        if (!tracking) return;
        tracking = false;
        mobileDrawer.classList.remove('is-dragging');
        if (!horizontalLock) return;
        const elapsed = Math.max(1, Date.now() - startTime);
        const velocity = deltaX / elapsed;
        if (deltaX >= 72 || velocity > 0.11) {
          closeDialogAnimated(mobileDrawer, () => setExpanded(false));
        } else {
          mobileDrawer.style.transform = '';
        }
      };

      panel.addEventListener('touchend', finishSwipe, { passive: true });
      panel.addEventListener('touchcancel', finishSwipe, { passive: true });
    }
  }
}

export function initScrollReveals() {
  const targets = $$('[data-reveal]');
  if (!targets.length) return;
  const nativeSupported =
    window.CSS?.supports?.('(animation-timeline: view()) and (animation-range: entry)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (nativeSupported || reduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

export function syncLangBadges(lang) {
  document.documentElement.lang = lang;
  $$('[data-lang-badge]').forEach((el) => {
    el.classList.toggle('is-current', el.getAttribute('data-lang-badge') === lang);
  });
}
