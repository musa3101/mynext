/* ==========================================================================
   MyNext by Musa — Shared Verified Data & UI Helpers (ES / EN)
   Used by index.html, proyecto.html, and planes.html
   ========================================================================== */

export const CONTACT = {
  phone: '34673109486',
  phoneDisplay: '+34 673 109 486',
  email: 'hola@mynextbymusa.com',
  supportEmail: 'soporte@mynextbymusa.com',
  bookingUrl: './reservar.html',
  calLink: 'mynextbymusa/primera-consulta-mynext',
  calUrl: 'https://cal.com/mynextbymusa/primera-consulta-mynext',
  mapsUrl: 'https://maps.app.goo.gl/VE5ZqxShZFKaAs8M6',
  location: {
    es: 'Palma de Mallorca (Illes Balears)',
    en: 'Palma de Mallorca (Balearic Islands)',
  },
  hours: {
    es: 'Lun–Vie · 09:00–19:00 CET',
    en: 'Mon–Fri · 09:00–19:00 CET',
  },
};

export const PROJECTS = [
  {
    id: 1,
    slug: 'ecuaplac',
    group: 'local',
    title: 'Ecuaplac',
    sector: { es: 'REFORMAS & IDENTIDAD', en: 'RENOVATIONS & BRANDING' },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/ecuaplac-mockup.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://ecuaplac.com/',
    result: {
      es: 'Web ES/EN/DE · Nuevo Logo · QR Flota y Tarjetas',
      en: 'ES/EN/DE Site · New Logo · Fleet & Card QR',
    },
    summary: {
      es: 'Web corporativa en 3 idiomas (ES, EN y DE), nuevo logotipo, comparador interactivo Antes y Después, tarjetas de visita con QR y vinilado con QR para sus furgonetas.',
      en: 'Corporate site in 3 languages (ES, EN & DE), new corporate logo, interactive Before & After slider, QR business cards, and QR fleet van vinyl wraps.',
    },
    services: {
      es: [
        'Diseño y desarrollo web en 3 idiomas (ES / EN / DE)',
        'Nuevo logotipo corporativo e identidad visual',
        'Comparador interactivo Antes y Después de reformas reales',
        'Formularios de contacto y solicitud de presupuesto',
        'Diseño de tarjetas de visita físicas con código QR directo',
        'Diseño de vinilado publicitario con QR para furgonetas de flota',
        'Integración con Google Maps, reseñas y WhatsApp',
      ],
      en: [
        '3-language corporate web design & development (ES / EN / DE)',
        'New corporate logo and visual identity',
        'Interactive Before & After renovation comparison slider',
        'Direct quote request & contact forms',
        'Print business cards featuring direct QR code access',
        'Fleet vehicle vinyl wrap design with website QR access',
        'Google Maps, reviews & direct WhatsApp integration',
      ],
    },
    galleryTitle: { es: 'MATERIALES IMPRESOS & IDENTIDAD FÍSICA', en: 'PRINT MATERIALS & BRAND IDENTITY' },
    gallerySub: {
      es: 'Tarjetas de visita con el nuevo logo y vinilado QR para flota de vehículos',
      en: 'Business cards with new logo & QR vinyl wrap for company vans',
    },
    gallery: [
      {
        url: './brand/portfolio/ecuaplac-van-qr.webp',
        w: 1024,
        h: 544,
        caption: {
          es: 'Vinilado publicitario para furgoneta de flota con código QR directo a la web',
          en: 'Fleet vehicle vinyl wrap with direct website QR access',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-layout.webp',
        w: 1024,
        h: 776,
        caption: {
          es: 'Diseño de tarjetas de visita corporativas con nuevo logotipo y QR',
          en: 'Corporate business card design with new logo & QR code',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-hand.webp',
        w: 1024,
        h: 765,
        caption: {
          es: 'Acabado físico de las tarjetas en mano',
          en: 'Physical printed cards in hand',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-desk.webp',
        w: 1024,
        h: 758,
        caption: {
          es: 'Presentación corporativa sobre escritorio',
          en: 'Corporate desk presentation',
        },
      },
    ],
    testimonial: {
      name: 'Goyo J.R.',
      role: { es: 'Ecuaplac', en: 'Ecuaplac' },
      quote: {
        es: 'Musa nos hizo la página web de Ecuaplac desde cero y el resultado ha sido justo lo que buscábamos. Además diseñó nuestras nuevas tarjetas de visita con el nuevo logo y el código QR que lleva directamente a la web, y preparó el QR para colocarlo en la furgoneta de la empresa.',
        en: 'Musa built Ecuaplac’s website from scratch and nailed it. He also designed our new business cards with the new logo and QR code linking straight to the site, plus the QR wrap for our company van.',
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
    image: './brand/portfolio/buon-appetito-mockup.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://restaurantebuonappetito.com',
    result: {
      es: 'Web ES/EN/DE · App Propia de Carta · Reservas',
      en: 'ES/EN/DE Site · Custom Menu App · Bookings',
    },
    summary: {
      es: "Web editorial en 3 idiomas (ES, EN y DE) frente al puerto de Port d'Andratx, menú digital en 8 categorías con alérgenos, aplicación propia para editar la carta y sistema de reservas.",
      en: "Editorial site in 3 languages (ES, EN & DE) on Port d'Andratx marina, 8-category digital menu with allergens, custom app to edit dishes, and table reservations.",
    },
    services: {
      es: [
        'Diseño y desarrollo web en 3 idiomas (ES / EN / DE)',
        'Menú digital interactivo en 8 categorías con guía de alérgenos y opciones sin gluten',
        'Aplicación privada propia para que el equipo edite precios y platos al instante',
        'Sistema de reservas online y contacto telefónico/WhatsApp directo',
        'Integración de reseñas y ubicación en Google Maps',
      ],
      en: [
        '3-language editorial web design & development (ES / EN / DE)',
        'Interactive 8-category digital menu with allergen details and gluten-free flags',
        'Custom private app enabling staff to edit prices & dishes anytime',
        'Online table reservation flow plus direct phone & WhatsApp contact',
        'Google Maps location & verified reviews integration',
      ],
    },
    testimonial: {
      name: 'Gurpreet Singh (Gary)',
      role: { es: 'Restaurante Buon Appetito', en: 'Restaurante Buon Appetito' },
      quote: {
        es: 'Nos ha hecho la página web y también una aplicación propia para que podamos modificar la carta de nuestra web nosotros mismos, además de un sistema de reservas personalizado para nuestro restaurante, sin tener que depender de otras plataformas ni pagar suscripciones adicionales.',
        en: 'He built our website and also a custom application so we can edit our own menu ourselves, plus a personalized reservation system without depending on other platforms or extra subscriptions.',
      },
    },
  },
  {
    id: 3,
    slug: 'blessed-barber-studio',
    group: 'local',
    title: 'Blessed Barber Studio',
    sector: { es: 'BARBERÍA & ESTUDIO', en: 'BARBERSHOP & STUDIO' },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/blessed-barber-studio-mockup.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://blessedstudio.pages.dev/',
    result: {
      es: 'Web · Reservas Online · Cartel y Expositor QR',
      en: 'Website · Online Booking · Print QR Displays',
    },
    summary: {
      es: 'Web a medida con catálogo de cortes, precios y duración, reservas online y WhatsApp directo, más cartel exterior de horarios con QR y expositor físico para reseñas Google.',
      en: 'Custom website with service prices and durations, online & WhatsApp appointment booking, plus exterior QR booking hours poster and Google review counter stand.',
    },
    services: {
      es: [
        'Diseño y desarrollo web a medida adaptado a móvil y ordenador',
        'Catálogo de cortes y servicios con precios y duración',
        'Sistema de reservas de cita online y contacto directo por WhatsApp',
        'Diseño de cartel exterior de horarios con código QR de reserva rápida',
        'Diseño de expositor físico con QR para captar reseñas en Google Maps',
        'Integración de galería de trabajos, reseñas y mapa del local',
      ],
      en: [
        'Custom responsive website design & development',
        'Haircut & styling service catalog with transparent prices and durations',
        'Online appointment booking flow plus direct WhatsApp booking',
        'Printable exterior business-hours poster with quick booking QR code',
        'Countertop physical QR stand to capture Google Maps reviews',
        'Haircut gallery, verified reviews & local map integration',
      ],
    },
    galleryTitle: { es: 'MATERIALES FÍSICOS EN LOCAL', en: 'PHYSICAL IN-SHOP MATERIALS' },
    gallerySub: {
      es: 'Cartel exterior con QR de reserva directa y expositor físico de reseñas',
      en: 'Exterior QR booking poster & physical Google review display stand',
    },
    gallery: [
      {
        url: './brand/portfolio/blessed-horario.webp',
        w: 856,
        h: 1200,
        caption: {
          es: 'Cartel exterior de horarios con código QR de reserva directa',
          en: 'Exterior opening hours display with direct booking QR code',
        },
      },
      {
        url: './brand/portfolio/blessed-resena.webp',
        w: 900,
        h: 1200,
        caption: {
          es: 'Expositor físico de mostrador con QR para reseñas en Google Maps',
          en: 'Physical countertop QR display for Google Maps reviews',
        },
      },
    ],
    testimonial: {
      name: 'Gustavo Coyo Quiñonez',
      role: { es: 'Blessed Barber Studio / Palma Barber Club', en: 'Blessed Barber Studio / Palma Barber Club' },
      quote: {
        es: 'Brutal el curro de MYNEXT con la web de la barbería. Ha clavado el diseño y además está genial porque se adapta perfecto al móvil y al ordenador, que para el tema de las citas nos viene de lujo. Nos ha dado muchísima visibilidad y reservas en el día a día.',
        en: 'Brutal work by MYNEXT on the barbershop website. Nailed the design on mobile and desktop, giving us great visibility and daily appointment bookings.',
      },
    },
  },
  {
    id: 4,
    slug: 'tacos-marrakech',
    group: 'hospitality',
    title: 'Tacos Marrakech',
    sector: { es: 'RESTAURACIÓN · 3 LOCALES', en: 'DINING · 3 LOCATIONS' },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/tacos-marrakech-mockup.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://tacosmarrakech.pages.dev',
    result: {
      es: 'Web Multi-Sede · Carta ES/EN/FR · Pack QR Mesa',
      en: 'Multi-Branch Site · ES/EN/FR Menu · QR Pack',
    },
    summary: {
      es: 'Web unificada para sus 3 locales en Palma (con landing específica de Pere Garau), carta digital interactiva en ES, EN y FR, reservas por WhatsApp y soportes impresos QR.',
      en: 'Unified site for 3 Palma branches (plus dedicated Pere Garau landing), interactive ES/EN/FR digital menu, WhatsApp bookings, and printed table & review QR stands.',
    },
    services: {
      es: [
        'Diseño y desarrollo web unificado para sus 3 locales en Palma',
        'Landing específica de acceso rápido para la sucursal de Plaza Pere Garau',
        'Menú digital interactivo disponible en Español, Inglés y Francés',
        'Formulario de reservas con envío directo por WhatsApp',
        'Diseño de expositores físicos QR para carta en mesa y reseñas Google',
        'Diseño de carta física para impresión en sala',
      ],
      en: [
        'Unified web design & development covering all 3 Palma restaurants',
        'Dedicated instant-load landing page for the Plaza Pere Garau branch',
        'Interactive digital menu available in Spanish, English & French',
        'Table reservation form connected directly to WhatsApp',
        'Physical table menu & Google review QR display stands',
        'Printed in-store menu design',
      ],
    },
    galleryTitle: { es: 'MATERIALES FÍSICOS & EXPOSITORES QR', en: 'PHYSICAL MATERIALS & QR DISPLAYS' },
    gallerySub: {
      es: 'Expositores de carta QR en mesas, reseñas Google y diseño de menú impreso',
      en: 'Table QR menu displays, Google reviews stand & printed menu design',
    },
    gallery: [
      {
        url: './brand/portfolio/tacos-qr-1.webp',
        w: 900,
        h: 1200,
        caption: { es: 'Soporte QR para captación de reseñas en Google', en: 'Google Reviews QR display stand' },
      },
      {
        url: './brand/portfolio/tacos-qr-2.webp',
        w: 900,
        h: 1200,
        caption: { es: 'Expositor de carta digital QR para mesas', en: 'Table QR digital menu stand' },
      },
      {
        url: './brand/portfolio/tacos-qr-3.webp',
        w: 801,
        h: 1200,
        caption: { es: 'Diseño e impresión de carta física en local', en: 'Printed in-store menu design' },
      },
      {
        url: './brand/portfolio/tacos-qr-4.webp',
        w: 900,
        h: 1200,
        caption: { es: 'Presentación del menú QR en restaurante', en: 'In-restaurant QR menu presentation' },
      },
    ],
  },
  {
    id: 5,
    slug: 'bar-cafeteria-luna-llena',
    group: 'hospitality',
    title: 'Bar Cafetería Luna Llena',
    sector: { es: 'BAR & CAFETERÍA', en: 'BAR & SPECIALTY CAFE' },
    location: 'Santa Catalina · Palma',
    image: './brand/portfolio/bar-cafeteria-luna-llena-mockup.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://barlunallena.pages.dev',
    result: {
      es: 'Web · Carta 3 Idiomas + Alérgenos · QR y Reservas',
      en: 'Website · 3-Lang Menu + Allergens · QR & Booking',
    },
    summary: {
      es: 'Web con identidad propia en Santa Catalina, rediseño completo de la carta digital en 3 idiomas (ES, EN y DE) con alérgenos, códigos QR para mesas y reseñas, y reservas online gratuitas.',
      en: 'Custom website in Santa Catalina featuring a redesigned 3-language digital menu (ES, EN & DE) with allergens, table & review QR codes, and commission-free bookings.',
    },
    services: {
      es: [
        'Diseño y desarrollo web con identidad propia',
        'Rediseño completo de la carta digital en 3 idiomas (ES / EN / DE) y alérgenos',
        'Tarjetas interactivas para explorar los platos principales',
        'Diseño de códigos QR físicos para carta en mesas y reseñas en Google',
        'Sistema de reservas online directo sin comisiones de terceros',
      ],
      en: [
        'Custom website design & development',
        'Complete digital menu redesign in 3 languages (ES / EN / DE) with allergens',
        'Interactive dish preview cards across main specialties',
        'Physical table menu & Google review QR code designs',
        'Commission-free direct table reservation system',
      ],
    },
    testimonial: {
      name: 'Samira',
      role: { es: 'Dueña · Bar Cafetería Luna Llena', en: 'Owner · Bar Cafetería Luna Llena' },
      quote: {
        es: 'Teníamos un menú básico y nos ayudó a diseñar la carta por completo y a traducirla a 3 idiomas. Además, se encargó de diseñar los códigos QR para las mesas, tanto para la carta como para las reseñas. Ahora tenemos una web con nuestra propia identidad y un sistema de reservas directo totalmente gratis, lo que nos ha permitido quitar el gasto y las comisiones de otras plataformas de pago.',
        en: 'We had a basic menu and he helped us design it completely and translate it into 3 languages, plus the QR codes for tables and reviews. Now we have a website with our own identity and a completely free direct booking system, eliminating third-party fees.',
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
      es: 'MyNext es mi estudio digital independiente en Palma de Mallorca. Diseño y desarrollo webs a medida para negocios locales, cartas digitales QR y herramientas propias. Cada proyecto nace desde cero adaptado a tu negocio real.',
      en: 'MyNext is my independent digital studio in Palma de Mallorca. I design and build custom websites for local businesses, interactive QR menus, and bespoke tools from scratch.',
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
      es: 'No. Aunque tengo base en Palma de Mallorca, trabajo con negocios de toda España y del extranjero por videollamada o correo directo.',
      en: 'No. While based in Palma de Mallorca, I collaborate with clients anywhere in Spain and internationally via video call or direct email.',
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
  const saved = localStorage.getItem('mynext-v3-theme');
  const initial = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', initial);
  if (btn) {
    btn.setAttribute('aria-pressed', String(initial === 'dark'));
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      btn.setAttribute('aria-pressed', String(next === 'dark'));
      localStorage.setItem('mynext-v3-theme', next);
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
