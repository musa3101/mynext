/* ==========================================================================
   MyNext by Musa — Shared Verified Data & UI Helpers (ES / EN / DE)
   Used by index.html, proyecto.html, planes.html, reservar.html and legal pages
   ========================================================================== */

export const SUPPORTED_LANGS = ['es', 'en', 'de'];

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
    de: 'Palma de Mallorca (Balearen)',
  },
  hours: {
    es: 'Lun–Vie · 09:00–19:00 CET',
    en: 'Mon–Fri · 09:00–19:00 CET',
    de: 'Mo–Fr · 09:00–19:00 CET',
  },
};

export const PROJECTS = [
  {
    id: 1,
    slug: 'ecuaplac',
    group: 'local',
    title: 'Ecuaplac',
    sector: {
      es: 'REFORMAS & IDENTIDAD',
      en: 'RENOVATIONS & BRANDING',
      de: 'SANIERUNG & MARKENIDENTITÄT',
    },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/ecuaplac-mockup.webp',
    imageMobile: './brand/portfolio/ecuaplac-mockup-mobile.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://ecuaplac.com/',
    result: {
      es: 'Web ES/EN/DE · Nuevo Logo · QR Flota y Tarjetas',
      en: 'ES/EN/DE Site · New Logo · Fleet & Card QR',
      de: 'Web ES/EN/DE · Neues Logo · QR für Flotte & Karten',
    },
    summary: {
      es: 'Web corporativa en 3 idiomas (ES, EN y DE), nuevo logotipo, comparador interactivo Antes y Después, tarjetas de visita con QR y vinilado con QR para sus furgonetas.',
      en: 'Corporate site in 3 languages (ES, EN & DE), new corporate logo, interactive Before & After slider, QR business cards, and QR fleet van vinyl wraps.',
      de: 'Unternehmenswebsite in 3 Sprachen (ES, EN & DE), neues Logo, interaktiver Vorher-Nachher-Vergleich, Visitenkarten mit QR-Code und QR-Fahrzeugbeschriftung für die Flotte.',
    },
    services: {
      es: [
        'Diseño y desarrollo web en 3 idiomas (ES / EN / DE)',
        'Nuevo logotipo corporativo e identidad visual',
        'Comparador interactivo Antes y Después de reformas reales',
        'Formularios de contacto y solicitud de presupuesto',
        'Diseño de tarjetas de visita físicas con código QR directo',
        'Diseño de vinilado publicitario con QR para furgonetas de flota',
        'Integración de ficha local y reseñas, y mensajería directa',
      ],
      en: [
        '3-language corporate web design & development (ES / EN / DE)',
        'New corporate logo and visual identity',
        'Interactive Before & After renovation comparison slider',
        'Direct quote request & contact forms',
        'Print business cards featuring direct QR code access',
        'Fleet vehicle vinyl wrap design with website QR access',
        'Local profile & reviews integration, plus direct messaging',
      ],
      de: [
        'Dreisprachige Unternehmenswebsite (ES / EN / DE)',
        'Neues Firmenlogo und einheitliche Markenidentität',
        'Interaktiver Vorher-Nachher-Vergleich echter Renovierungen',
        'Kontakt- und Angebotsanfrage-Formulare',
        'Gedruckte Visitenkarten mit direktem QR-Code zur Website',
        'Fahrzeugbeschriftung mit QR-Code für die Firmenflotte',
        'Einbindung von lokalem Profil, Bewertungen & Direktnachricht',
      ],
    },
    galleryTitle: {
      es: 'MATERIALES IMPRESOS & IDENTIDAD FÍSICA',
      en: 'PRINT MATERIALS & BRAND IDENTITY',
      de: 'DRUCKMATERIALIEN & MARKENAUFTRITT',
    },
    gallerySub: {
      es: 'Tarjetas de visita con el nuevo logo y vinilado QR para flota de vehículos',
      en: 'Business cards with new logo & QR vinyl wrap for company vans',
      de: 'Visitenkarten mit neuem Logo und QR-Folierung für Firmenfahrzeuge',
    },
    gallery: [
      {
        url: './brand/portfolio/ecuaplac-van-qr.webp',
        w: 1024,
        h: 544,
        caption: {
          es: 'Vinilado publicitario para furgoneta de flota con código QR directo a la web',
          en: 'Fleet vehicle vinyl wrap with direct website QR access',
          de: 'Werbefolierung für Firmenfahrzeug mit direktem QR-Code zur Website',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-layout.webp',
        w: 1024,
        h: 776,
        caption: {
          es: 'Diseño de tarjetas de visita corporativas con nuevo logotipo y QR',
          en: 'Corporate business card design with new logo & QR code',
          de: 'Gestaltung der Visitenkarten mit neuem Logo und QR-Code',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-hand.webp',
        w: 1024,
        h: 765,
        caption: {
          es: 'Acabado físico de las tarjetas en mano',
          en: 'Physical printed cards in hand',
          de: 'Gedruckte Visitenkarten in der praktischen Ansicht',
        },
      },
      {
        url: './brand/portfolio/ecuaplac-card-desk.webp',
        w: 1024,
        h: 758,
        caption: {
          es: 'Presentación corporativa sobre escritorio',
          en: 'Corporate desk presentation',
          de: 'Präsentation der Markenmaterialien auf dem Schreibtisch',
        },
      },
    ],
    testimonial: {
      name: 'Goyo J.R.',
      role: { es: 'Ecuaplac', en: 'Ecuaplac', de: 'Ecuaplac' },
      quote: {
        es: 'Musa nos hizo la página web de Ecuaplac desde cero y el resultado ha sido justo lo que buscábamos. Además diseñó nuestras nuevas tarjetas de visita con el nuevo logo y el código QR que lleva directamente a la web, y preparó el QR para colocarlo en la furgoneta de la empresa.',
        en: 'Musa built Ecuaplac’s website from scratch and nailed it. He also designed our new business cards with the new logo and QR code linking straight to the site, plus the QR wrap for our company van.',
        de: 'Musa hat unsere Website von Grund auf erstellt und genau das umgesetzt, was wir gesucht haben. Außerdem gestaltete er unsere neuen Visitenkarten mit Logo und QR-Code zur Website sowie den QR-Code für unseren Firmenwagen.',
      },
    },
  },
  {
    id: 2,
    slug: 'buon-appetito',
    group: 'hospitality',
    title: 'Restaurante Buon Appetito',
    sector: {
      es: 'ITALIANO & MEDITERRÁNEO',
      en: 'ITALIAN & MEDITERRANEAN',
      de: 'ITALIENISCH & MEDITERRAN',
    },
    location: "Port d'Andratx · Mallorca",
    image: './brand/portfolio/buon-appetito-mockup.webp',
    imageMobile: './brand/portfolio/buon-appetito-mockup-mobile.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://restaurantebuonappetito.com',
    result: {
      es: 'Web ES/EN/DE · App Propia de Carta · Reservas',
      en: 'ES/EN/DE Site · Custom Menu App · Bookings',
      de: 'Web ES/EN/DE · Eigene Speisekarten-App · Reservierungen',
    },
    summary: {
      es: "Web editorial en 3 idiomas (ES, EN y DE) frente al puerto de Port d'Andratx, menú digital en 8 categorías con alérgenos, aplicación propia para editar la carta y sistema de reservas.",
      en: "Editorial site in 3 languages (ES, EN & DE) on Port d'Andratx marina, 8-category digital menu with allergens, custom app to edit dishes, and table reservations.",
      de: "Dreisprachige Website (ES, EN & DE) direkt am Hafen von Port d'Andratx, digitale Speisekarte in 8 Kategorien mit Allergenen, eigene App zur Kartenpflege und Tischreservierung.",
    },
    services: {
      es: [
        'Diseño y desarrollo web en 3 idiomas (ES / EN / DE)',
        'Menú digital interactivo en 8 categorías con guía de alérgenos y opciones sin gluten',
        'Aplicación privada propia para que el equipo edite precios y platos al instante',
        'Sistema de reservas online y contacto por teléfono o mensajería directa',
        'Integración de reseñas verificadas y ubicación en mapas locales',
      ],
      en: [
        '3-language editorial web design & development (ES / EN / DE)',
        'Interactive 8-category digital menu with allergen details and gluten-free flags',
        'Custom private app enabling staff to edit prices & dishes anytime',
        'Online table reservation flow plus phone & direct messaging contact',
        'Verified reviews & local map location integration',
      ],
      de: [
        'Dreisprachiges Editorial-Webdesign (ES / EN / DE)',
        'Interaktive digitale Speisekarte in 8 Kategorien inkl. Allergenen & glutenfreien Optionen',
        'Eigene private App, mit der das Team Preise und Gerichte sofort anpasst',
        'Online-Tischreservierung sowie Kontakt per Telefon und Direktnachricht',
        'Einbindung verifizierter Bewertungen und lokaler Kartenansicht',
      ],
    },
    testimonial: {
      name: 'Gurpreet Singh (Gary)',
      role: {
        es: 'Restaurante Buon Appetito',
        en: 'Restaurante Buon Appetito',
        de: 'Restaurante Buon Appetito',
      },
      quote: {
        es: 'Nos ha hecho la página web y también una aplicación propia para que podamos modificar la carta de nuestra web nosotros mismos, además de un sistema de reservas personalizado para nuestro restaurante, sin tener que depender de otras plataformas ni pagar suscripciones adicionales.',
        en: 'He built our website and also a custom application so we can edit our own menu ourselves, plus a personalized reservation system without depending on other platforms or extra subscriptions.',
        de: 'Er hat unsere Website und eine eigene Anwendung entwickelt, mit der wir unsere Speisekarte selbst bearbeiten können, sowie ein maßgeschneidertes Reservierungssystem – ganz ohne Abhängigkeit von Drittanbietern oder zusätzliche Abos.',
      },
    },
  },
  {
    id: 3,
    slug: 'blessed-barber-studio',
    group: 'local',
    title: 'Blessed Barber Studio',
    sector: {
      es: 'BARBERÍA & ESTUDIO',
      en: 'BARBERSHOP & STUDIO',
      de: 'BARBERSHOP & STUDIO',
    },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/blessed-barber-studio-mockup.webp',
    imageMobile: './brand/portfolio/blessed-barber-studio-mockup-mobile.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://blessedstudio.pages.dev/',
    result: {
      es: 'Web · Reservas Online · Cartel y Expositor QR',
      en: 'Website · Online Booking · Print QR Displays',
      de: 'Website · Online-Termine · QR-Plakat & Aufsteller',
    },
    summary: {
      es: 'Web a medida con catálogo de cortes, precios y duración, reservas online y mensajería directa, más cartel exterior de horarios con QR y expositor físico para reseñas verificadas.',
      en: 'Custom website with service prices and durations, online booking & direct messaging, plus exterior QR booking hours poster and countertop stand for verified reviews.',
      de: 'Maßgeschneiderte Website mit Preis- und Dauerübersicht, Online-Terminbuchung & Direktnachricht sowie Außenplakat mit Öffnungszeiten/QR und Thekenaufsteller für verifizierte Bewertungen.',
    },
    services: {
      es: [
        'Diseño y desarrollo web adaptable a móvil, tablet y ordenador',
        'Catálogo de cortes y servicios con precios y duración',
        'Sistema de reservas de cita online y contacto por mensajería directa',
        'Diseño de cartel exterior de horarios con código QR de reserva rápida',
        'Diseño de expositor físico con QR para captar reseñas verificadas',
        'Integración de galería de trabajos, reseñas y mapa local del negocio',
      ],
      en: [
        'Custom website responsive across phone, tablet & desktop',
        'Haircut & styling service catalog with transparent prices and durations',
        'Online appointment booking flow plus direct messaging contact',
        'Printable exterior business-hours poster with quick booking QR code',
        'Countertop physical QR stand to capture verified local reviews',
        'Haircut gallery, verified reviews & local map integration',
      ],
      de: [
        'Individuelle Website, optimiert für Smartphone, Tablet & Desktop',
        'Übersicht aller Haarschnitte und Leistungen mit Preisen und Dauer',
        'Online-Terminbuchung sowie Kontakt per Direktnachricht',
        'Außenplakat mit Öffnungszeiten und QR-Code zur schnellen Buchung',
        'Thekenaufsteller mit QR-Code für verifizierte Kundenbewertungen',
        'Galerie, verifizierte Bewertungen und lokale Kartenintegration',
      ],
    },
    galleryTitle: {
      es: 'MATERIALES FÍSICOS EN LOCAL',
      en: 'PHYSICAL IN-SHOP MATERIALS',
      de: 'DRUCKMATERIALIEN VOR ORT',
    },
    gallerySub: {
      es: 'Cartel exterior con QR de reserva directa y expositor físico de reseñas',
      en: 'Exterior QR booking poster & physical verified review display stand',
      de: 'Außenplakat mit Buchungs-QR und Aufsteller für verifizierte Bewertungen',
    },
    gallery: [
      {
        url: './brand/portfolio/blessed-horario.webp',
        w: 856,
        h: 1200,
        caption: {
          es: 'Cartel exterior de horarios con código QR de reserva directa',
          en: 'Exterior opening hours display with direct booking QR code',
          de: 'Außenplakat mit Öffnungszeiten und direktem Buchungs-QR-Code',
        },
      },
      {
        url: './brand/portfolio/blessed-resena.webp',
        w: 900,
        h: 1200,
        caption: {
          es: 'Expositor físico de mostrador con QR para reseñas verificadas',
          en: 'Physical countertop QR display for verified local reviews',
          de: 'Thekenaufsteller mit QR-Code für verifizierte Bewertungen',
        },
      },
    ],
    testimonial: {
      name: 'Gustavo Coyo Quiñonez',
      role: {
        es: 'Blessed Barber Studio / Palma Barber Club',
        en: 'Blessed Barber Studio / Palma Barber Club',
        de: 'Blessed Barber Studio / Palma Barber Club',
      },
      quote: {
        es: 'Brutal el curro de MYNEXT con la web de la barbería. Ha clavado el diseño y además está genial porque se adapta perfecto al móvil y al ordenador, que para el tema de las citas nos viene de lujo. Nos ha dado muchísima visibilidad y reservas en el día a día.',
        en: 'Brutal work by MYNEXT on the barbershop website. Nailed the design on mobile and desktop, giving us great visibility and daily appointment bookings.',
        de: 'Starke Arbeit von MYNEXT für unseren Barbershop. Das Design passt perfekt auf Smartphone und Desktop, was für Terminbuchungen ideal ist, und bringt uns spürbar mehr Sichtbarkeit und tägliche Termine.',
      },
    },
  },
  {
    id: 4,
    slug: 'tacos-marrakech',
    group: 'hospitality',
    title: 'Tacos Marrakech',
    sector: {
      es: 'RESTAURACIÓN · 3 LOCALES',
      en: 'DINING · 3 LOCATIONS',
      de: 'GASTRONOMIE · 3 STANDORTE',
    },
    location: 'Palma de Mallorca',
    image: './brand/portfolio/tacos-marrakech-mockup.webp',
    imageMobile: './brand/portfolio/tacos-marrakech-mockup-mobile.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://tacosmarrakech.pages.dev',
    result: {
      es: 'Web Multi-Sede · Carta ES/EN/FR · Pack QR Mesa',
      en: 'Multi-Branch Site · ES/EN/FR Menu · QR Pack',
      de: 'Multi-Standort-Web · Karte ES/EN/FR · Tisch-QR-Paket',
    },
    summary: {
      es: 'Web unificada para sus 3 locales en Palma (con landing específica de Pere Garau), carta digital interactiva en ES, EN y FR, reservas por mensajería directa y soportes impresos QR.',
      en: 'Unified site for 3 Palma branches (plus dedicated Pere Garau landing), interactive ES/EN/FR digital menu, direct messaging bookings, and printed table & review QR stands.',
      de: 'Einheitliche Website für alle 3 Standorte in Palma (inkl. eigener Landingpage für Pere Garau), interaktive Speisekarte in ES/EN/FR, Reservierungen per Direktnachricht und gedruckte Tisch- & Bewertungs-QR-Aufsteller.',
    },
    services: {
      es: [
        'Diseño y desarrollo web unificado para sus 3 locales en Palma',
        'Landing específica de acceso rápido para la sucursal de Plaza Pere Garau',
        'Menú digital interactivo disponible en Español, Inglés y Francés',
        'Formulario de reservas conectado por mensajería directa',
        'Diseño de expositores físicos QR para carta en mesa y reseñas verificadas',
        'Diseño de carta física para impresión en sala',
      ],
      en: [
        'Unified web design & development covering all 3 Palma restaurants',
        'Dedicated instant-load landing page for the Plaza Pere Garau branch',
        'Interactive digital menu available in Spanish, English & French',
        'Table reservation form connected to direct messaging',
        'Physical table menu & verified review QR display stands',
        'Printed in-store menu design',
      ],
      de: [
        'Einheitliches Webdesign für alle 3 Restaurants in Palma',
        'Eigene Schnellzugriffs-Landingpage für die Filiale Plaza Pere Garau',
        'Interaktive digitale Speisekarte auf Spanisch, Englisch und Französisch',
        'Tischreservierungsformular mit Anbindung an Direktnachricht',
        'Physische QR-Aufsteller für Tischkarte und verifizierte Bewertungen',
        'Gestaltung der gedruckten Speisekarte für den Gastraum',
      ],
    },
    galleryTitle: {
      es: 'MATERIALES FÍSICOS & EXPOSITORES QR',
      en: 'PHYSICAL MATERIALS & QR DISPLAYS',
      de: 'DRUCKMATERIALIEN & QR-AUFSTELLER',
    },
    gallerySub: {
      es: 'Expositores de carta QR en mesas, reseñas verificadas y diseño de menú impreso',
      en: 'Table QR menu displays, verified reviews stand & printed menu design',
      de: 'QR-Tischaufsteller, Bewertungsdisplay und gedrucktes Kartendesign',
    },
    gallery: [
      {
        url: './brand/portfolio/tacos-qr-1.webp',
        w: 900,
        h: 1200,
        caption: {
          es: 'Soporte QR para captación de reseñas verificadas',
          en: 'Verified Reviews QR display stand',
          de: 'QR-Aufsteller für verifizierte Kundenbewertungen',
        },
      },
      {
        url: './brand/portfolio/tacos-qr-2.webp',
        w: 900,
        h: 1200,
        caption: {
          es: 'Expositor de carta digital QR para mesas',
          en: 'Table QR digital menu stand',
          de: 'Digitaler Speisekarten-QR-Aufsteller für Tische',
        },
      },
      {
        url: './brand/portfolio/tacos-qr-3.webp',
        w: 801,
        h: 1200,
        caption: {
          es: 'Diseño e impresión de carta física en local',
          en: 'Printed in-store menu design',
          de: 'Gestaltung und Druck der Speisekarte vor Ort',
        },
      },
      {
        url: './brand/portfolio/tacos-qr-4.webp',
        w: 900,
        h: 1200,
        caption: {
          es: 'Presentación del menú QR en restaurante',
          en: 'In-restaurant QR menu presentation',
          de: 'Präsentation der QR-Speisekarte im Restaurant',
        },
      },
    ],
  },
  {
    id: 5,
    slug: 'bar-cafeteria-luna-llena',
    group: 'hospitality',
    title: 'Bar Cafetería Luna Llena',
    sector: {
      es: 'BAR & CAFETERÍA',
      en: 'BAR & SPECIALTY CAFE',
      de: 'BAR & CAFÉ',
    },
    location: 'Santa Catalina · Palma',
    image: './brand/portfolio/bar-cafeteria-luna-llena-mockup.webp',
    imageMobile: './brand/portfolio/bar-cafeteria-luna-llena-mockup-mobile.webp',
    imageW: 1280,
    imageH: 800,
    url: 'https://barlunallena.pages.dev',
    result: {
      es: 'Web · Carta 3 Idiomas + Alérgenos · QR y Reservas',
      en: 'Website · 3-Lang Menu + Allergens · QR & Booking',
      de: 'Web · Karte 3 Sprachen + Allergene · QR & Reservierung',
    },
    summary: {
      es: 'Web con identidad propia en Santa Catalina, rediseño completo de la carta digital en 3 idiomas (ES, EN y DE) con alérgenos, códigos QR para mesas y reseñas, y reservas online gratuitas.',
      en: 'Custom website in Santa Catalina featuring a redesigned 3-language digital menu (ES, EN & DE) with allergens, table & review QR codes, and commission-free bookings.',
      de: 'Individuelle Website in Santa Catalina mit komplett überarbeiteter Speisekarte in 3 Sprachen (ES, EN & DE) inkl. Allergenen, QR-Codes für Tische und Bewertungen sowie provisionsfreien Online-Reservierungen.',
    },
    services: {
      es: [
        'Diseño y desarrollo web con identidad propia',
        'Rediseño completo de la carta digital en 3 idiomas (ES / EN / DE) y alérgenos',
        'Tarjetas interactivas para explorar los platos principales',
        'Diseño de códigos QR físicos para carta en mesas y reseñas verificadas',
        'Sistema de reservas online directo sin comisiones de terceros',
      ],
      en: [
        'Custom website design & development',
        'Complete digital menu redesign in 3 languages (ES / EN / DE) with allergens',
        'Interactive dish preview cards across main specialties',
        'Physical table menu & verified review QR code designs',
        'Commission-free direct table reservation system',
      ],
      de: [
        'Individuelles Webdesign mit eigener Markenidentität',
        'Komplettes Redesign der digitalen Speisekarte in 3 Sprachen (ES / EN / DE) inkl. Allergenen',
        'Interaktive Vorschauboxen für die wichtigsten Spezialitäten',
        'Gestaltung physischer QR-Codes für Tischkarten und verifizierte Bewertungen',
        'Direktes Online-Reservierungssystem ohne Provisionen',
      ],
    },
    testimonial: {
      name: 'Samira',
      role: {
        es: 'Dueña · Bar Cafetería Luna Llena',
        en: 'Owner · Bar Cafetería Luna Llena',
        de: 'Inhaberin · Bar Cafetería Luna Llena',
      },
      quote: {
        es: 'Teníamos un menú básico y nos ayudó a diseñar la carta por completo y a traducirla a 3 idiomas. Además, se encargó de diseñar los códigos QR para las mesas, tanto para la carta como para las reseñas. Ahora tenemos una web con nuestra propia identidad y un sistema de reservas directo totalmente gratis, lo que nos ha permitido quitar el gasto y las comisiones de otras plataformas de pago.',
        en: 'We had a basic menu and he helped us design it completely and translate it into 3 languages, plus the QR codes for tables and reviews. Now we have a website with our own identity and a completely free direct booking system, eliminating third-party fees.',
        de: 'Wir hatten eine einfache Karte und er hat sie komplett neu gestaltet und in 3 Sprachen übersetzt – dazu die QR-Codes für Tische und Bewertungen. Jetzt haben wir eine eigene Website und ein kostenloses Direktbuchungssystem ohne Gebühren externer Plattformen.',
      },
    },
  },
];

export const PLANS = [
  {
    id: 'basic',
    tier: {
      es: '01 · MYNEXT ESENCIAL',
      en: '01 · MYNEXT ESSENTIAL',
      de: '01 · MYNEXT ESSENTIAL',
    },
    badge: {
      es: 'Pago único',
      en: 'One-time payment',
      de: 'Einmalzahlung',
    },
    name: {
      es: 'Plan Básico',
      en: 'Basic Plan',
      de: 'Basis-Paket',
    },
    oldPrice: '',
    price: '350€',
    note: {
      es: 'Pago único por proyecto',
      en: 'Single payment per project',
      de: 'Einmalige Projektzahlung',
    },
    ideal: {
      es: 'Ideal para lanzar rápido tu presencia profesional local.',
      en: 'Ideal to launch your local professional presence fast.',
      de: 'Ideal für den schnellen Start deines professionellen lokalen Auftritts.',
    },
    desc: {
      es: 'Web diseñada a tu medida para que tus clientes te encuentren en buscadores y mapas locales, confíen en tu marca y reserven contigo fácilmente.',
      en: 'Custom website so local clients find you in local search & maps, trust your brand, and book with you easily.',
      de: 'Maßgeschneiderte Website, damit lokale Kunden dich in Suche und Karten finden, deiner Marke vertrauen und unkompliziert anfragen.',
    },
    features: {
      es: [
        'Web diseñada a tu medida (2–3 secciones)',
        'Diseño adaptable a móvil, tablet y ordenador',
        'Vinculación directa con ficha local y reseñas',
        'Dominio y puesta en marcha incluidos (*1)',
        'Visibilidad local en buscadores y mapas',
        'Propiedad 100% tuya desde el primer día',
      ],
      en: [
        'Custom-designed website (2–3 sections)',
        'Responsive design for phone, tablet & desktop',
        'Direct local profile & reviews link',
        'Domain & launch setup included (*1)',
        'Local visibility across search & maps',
        '100% ownership from day one',
      ],
      de: [
        'Maßgeschneiderte Website (2–3 Bereiche)',
        'Anpassbares Design für Smartphone, Tablet & Desktop',
        'Direkte Verknüpfung mit lokalem Profil & Bewertungen',
        'Domain und Einrichtung inklusive (*1)',
        'Lokale Sichtbarkeit in Suche & Karten',
        '100% dein Eigentum ab dem ersten Tag',
      ],
    },
    cta: {
      es: 'ELEGIR PLAN BÁSICO',
      en: 'CHOOSE BASIC PLAN',
      de: 'BASIS-PAKET WÄHLEN',
    },
    variant: 'solution-card--mynext',
    waText: 'Hola Musa, me interesa el Plan Básico (350€) de MYNEXT.',
  },
  {
    id: 'business',
    tier: {
      es: '02 · RECOMENDADO',
      en: '02 · RECOMMENDED',
      de: '02 · EMPFOHLEN',
    },
    badge: {
      es: 'Pago único · Recomendado',
      en: 'One-time · Recommended',
      de: 'Einmalzahlung · Empfohlen',
    },
    name: {
      es: 'Plan Business',
      en: 'Business Plan',
      de: 'Business-Paket',
    },
    oldPrice: '',
    price: '500€',
    note: {
      es: 'Pago único por proyecto',
      en: 'Single payment per project',
      de: 'Einmalige Projektzahlung',
    },
    ideal: {
      es: 'Ideal para negocios que quieren crecer y diferenciarse de verdad.',
      en: 'Ideal for businesses ready to stand out and grow.',
      de: 'Ideal für Unternehmen, die sich klar abheben und wachsen wollen.',
    },
    desc: {
      es: 'Todo lo del Plan Básico potenciado con estrategia de marca, diseño multipágina, reseñas verificadas y trato prioritario directo.',
      en: 'Everything in Basic upgraded with brand strategy, multi-page design, verified reviews, and direct priority attention.',
      de: 'Alles aus dem Basis-Paket erweitert um Markenstrategie, mehrseitiges Design, verifizierte Bewertungen und direkte Prioritätsbetreuung.',
    },
    features: {
      es: [
        'Todo lo del Plan Básico, potenciado',
        'Estrategia de marca y estructura multipágina (*3)',
        'Diseño adaptable a móvil, tablet y ordenador',
        'Gestión total de tu dominio (*1)',
        'Integración de reseñas verificadas y mapa local',
        'Acompañamiento directo durante el lanzamiento',
      ],
      en: [
        'Everything in the Basic plan, boosted',
        'Brand strategy & multi-page structure (*3)',
        'Responsive design for phone, tablet & desktop',
        'Full domain management (*1)',
        'Verified reviews & local map integration',
        'Direct hands-on guidance through launch',
      ],
      de: [
        'Alles aus dem Basis-Paket, erweitert',
        'Markenstrategie & mehrseitige Struktur (*3)',
        'Anpassbares Design für Smartphone, Tablet & Desktop',
        'Komplette Domainverwaltung (*1)',
        'Einbindung verifizierter Bewertungen & lokaler Karte',
        'Persönliche Begleitung bis zum erfolgreichen Start',
      ],
    },
    cta: {
      es: 'ELEGIR PLAN BUSINESS',
      en: 'CHOOSE BUSINESS PLAN',
      de: 'BUSINESS-PAKET WÄHLEN',
    },
    variant: 'solution-card--flagship',
    waText: 'Hola Musa, me interesa el Plan Business (500€) de MYNEXT.',
  },
];

export const POST_LAUNCH_OPTIONS = [
  {
    id: 'nextcare',
    num: '01',
    tag: {
      es: 'MANTENIMIENTO OPCIONAL',
      en: 'OPTIONAL CARE',
      de: 'OPTIONALE BETREUUNG',
    },
    name: 'NextCare',
    title: {
      es: 'Mantenimiento y actualizaciones continuas',
      en: 'Ongoing maintenance & updates',
      de: 'Laufende Pflege & Aktualisierungen',
    },
    desc: {
      es: 'Si prefieres olvidarte de los cambios del día a día, me encargo de actualizar textos, fotos, horarios, nuevas secciones y revisar que tu web funcione siempre al cien por cien.',
      en: 'If you prefer not to handle day-to-day edits, I take care of updating copy, photos, opening hours, new sections, and keeping your website running smoothly.',
      de: 'Wenn du dich nicht selbst um Änderungen im Alltag kümmern möchtest, übernehme ich Texte, Fotos, Öffnungszeiten, neue Bereiche und die laufende Betreuung deiner Website.',
    },
    foot: {
      es: 'Presupuesto privado aparte según las necesidades de tu negocio.',
      en: 'Private custom quote tailored to your business needs.',
      de: 'Individuelles Angebot nach Bedarf deines Unternehmens.',
    },
    cta: {
      es: 'CONSULTAR NEXTCARE',
      en: 'ASK ABOUT NEXTCARE',
      de: 'NEXTCARE ANFRAGEN',
    },
  },
  {
    id: 'nextool',
    num: '02',
    tag: {
      es: 'AUTONOMÍA TOTAL',
      en: 'FULL AUTONOMY',
      de: 'VOLLE EIGENSTÄNDIGKEIT',
    },
    name: 'Nextool',
    title: {
      es: 'Panel o app privada para gestionar tu web tú mismo',
      en: 'Private panel or app to manage your site yourself',
      de: 'Eigenes Panel oder private App zur Selbstverwaltung',
    },
    desc: {
      es: 'Una herramienta privada hecha a medida para tu web personal o de negocio, desde la que puedes editar textos, fotos, precios o carta al instante y sin depender de nadie.',
      en: 'A custom private tool built for your personal or business website, letting you update text, photos, prices, or your menu anytime without relying on anyone.',
      de: 'Ein maßgeschneidertes privates Tool für deine persönliche oder geschäftliche Website, mit dem du Texte, Fotos, Preise oder deine Speisekarte jederzeit selbst änderst.',
    },
    foot: {
      es: 'Presupuesto privado aparte según las necesidades de tu negocio.',
      en: 'Private custom quote tailored to your business needs.',
      de: 'Individuelles Angebot nach Bedarf deines Unternehmens.',
    },
    cta: {
      es: 'CONSULTAR NEXTOOL',
      en: 'ASK ABOUT NEXTOOL',
      de: 'NEXTOOL ANFRAGEN',
    },
  },
];

export const EXTRA_SERVICES = [
  {
    id: 'menu-multiidioma',
    num: '01',
    title: {
      es: 'Menú o carta digital en 3–4 idiomas con alérgenos',
      en: 'Digital menu in 3–4 languages with allergens',
      de: 'Digitale Speisekarte in 3–4 Sprachen mit Allergenen',
    },
    tag: {
      es: 'HOSTELERÍA',
      en: 'HOSPITALITY',
      de: 'GASTRONOMIE',
    },
    desc: {
      es: 'Carta digital clara, rápida y adaptable al móvil para bares y restaurantes, traducida a 3–4 idiomas con leyenda de alérgenos y opciones especiales.',
      en: 'Clear, mobile-friendly digital menu for bars and restaurants, translated into 3–4 languages with allergen info and dietary options.',
      de: 'Übersichtliche, mobiloptimierte digitale Speisekarte für Bars und Restaurants in 3–4 Sprachen inklusive Allergenen und besonderen Optionen.',
    },
    image: './brand/portfolio/tacos-marrakech-mockup.webp',
    imageW: 1280,
    imageH: 800,
    imageAlt: {
      es: 'Ejemplo real de web y carta digital multiidioma para restaurante en ordenador, tablet y móvil',
      en: 'Real example of a multi-language digital menu website displayed across desktop, tablet, and phone',
      de: 'Echtes Beispiel einer mehrsprachigen digitalen Speisekarten-Website auf Desktop, Tablet und Smartphone',
    },
  },
  {
    id: 'qr-mesa',
    num: '02',
    title: {
      es: 'Diseño de QR de menú digital para mesas',
      en: 'Table QR design for digital menus',
      de: 'Tisch-QR-Design für digitale Speisekarten',
    },
    tag: {
      es: 'IMPRESIÓN & QR',
      en: 'PRINT & QR',
      de: 'DRUCK & QR',
    },
    desc: {
      es: 'Diseño listo para imprimir de expositores, pegatinas o soportes de mesa con el estilo de tu local para abrir tu carta al instante.',
      en: 'Print-ready design for table stands, stickers, and holders matching your venue identity so guests open your menu instantly.',
      de: 'Druckfertiges Design für Tischaufsteller, Sticker und Halter im Stil deines Lokals für den sofortigen Aufruf der Karte.',
    },
    image: './brand/portfolio/tacos-qr-2.webp',
    imageW: 900,
    imageH: 1200,
    imageAlt: {
      es: 'Expositor QR de menú digital colocado en mesa de restaurante',
      en: 'Digital menu QR display stand on a restaurant table',
      de: 'QR-Aufsteller für die digitale Speisekarte auf einem Restauranttisch',
    },
  },
  {
    id: 'qr-resenas',
    num: '03',
    title: {
      es: 'Diseño de QR de reseñas y expositores',
      en: 'Review QR codes & display stands',
      de: 'QR-Design für Bewertungen & Aufsteller',
    },
    tag: {
      es: 'REPUTACIÓN LOCAL',
      en: 'LOCAL REPUTATION',
      de: 'LOKALE REPUTATION',
    },
    desc: {
      es: 'Expositores de mostrador y tarjetas de mesa con código QR directo para facilitar que tus clientes satisfechos dejen reseñas verificadas.',
      en: 'Countertop displays and table cards with a direct QR code making it effortless for happy clients to leave verified reviews.',
      de: 'Thekenaufsteller und Tischkarten mit direktem QR-Code, damit zufriedene Kunden mühelos verifizierte Bewertungen hinterlassen.',
    },
    image: './brand/portfolio/blessed-resena.webp',
    imageW: 900,
    imageH: 1200,
    imageAlt: {
      es: 'Expositor físico de mostrador con código QR para reseñas verificadas',
      en: 'Physical countertop QR display stand for verified reviews',
      de: 'Physischer Thekenaufsteller mit QR-Code für verifizierte Bewertungen',
    },
  },
  {
    id: 'qr-multilink',
    num: '04',
    title: {
      es: 'Sistema multi-link en un único diseño QR',
      en: 'Multi-link hub in a single QR design',
      de: 'Multi-Link-System in einem einzigen QR-Design',
    },
    tag: {
      es: 'TODO EN UNO',
      en: 'ALL IN ONE',
      de: 'ALLES IN EINEM',
    },
    desc: {
      es: 'Reúne horarios, reservas, carta, mensajería directa, redes y reseñas en un único código QR limpio para escaparate, barra o mostrador.',
      en: 'Bring opening hours, bookings, menu, direct messaging, socials, and reviews together inside one clean QR design for your window or counter.',
      de: 'Bündle Öffnungszeiten, Buchungen, Karte, Direktnachricht, Social Media und Bewertungen in einem einzigen klaren QR-Design.',
    },
    image: './brand/portfolio/blessed-horario.webp',
    imageW: 856,
    imageH: 1200,
    imageAlt: {
      es: 'Cartel exterior con horarios y código QR de acceso multi-link',
      en: 'Exterior opening hours poster featuring a multi-link QR code',
      de: 'Außenplakat mit Öffnungszeiten und Multi-Link-QR-Code',
    },
  },
  {
    id: 'tarjetas-visita',
    num: '05',
    title: {
      es: 'Tarjetas de visita de empresa o personal con QR',
      en: 'Business & personal cards with QR code',
      de: 'Firmen- oder persönliche Visitenkarten mit QR',
    },
    tag: {
      es: 'IDENTIDAD FÍSICA',
      en: 'PRINT IDENTITY',
      de: 'PRINT-IDENTITÄT',
    },
    desc: {
      es: 'Diseño profesional de tarjetas de visita listas para imprenta, con tu logotipo y un código QR que lleva directo a tu web o contacto.',
      en: 'Print-ready business card design featuring your logo and a QR code linking straight to your website or contact details.',
      de: 'Druckfertiges Visitenkartendesign mit deinem Logo und einem QR-Code direkt zu deiner Website oder deinem Kontakt.',
    },
    image: './brand/portfolio/ecuaplac-card-hand.webp',
    imageW: 1024,
    imageH: 765,
    imageAlt: {
      es: 'Tarjetas de visita corporativas con logotipo y código QR en mano',
      en: 'Printed corporate business cards with logo and QR code in hand',
      de: 'Gedruckte Firmenvisitenkarten mit Logo und QR-Code in der Hand',
    },
  },
  {
    id: 'branding-furgonetas',
    num: '06',
    title: {
      es: 'Diseño y branding QR para furgonetas de empresa',
      en: 'QR branding & wrap design for company vans',
      de: 'QR-Design & Branding für Firmenfahrzeuge',
    },
    tag: {
      es: 'FLOTA & VEHÍCULOS',
      en: 'FLEET & VEHICLES',
      de: 'FLOTTE & FAHRZEUGE',
    },
    desc: {
      es: 'Preparamos el diseño visual y código QR de gran formato para rotular tus furgonetas o coches de empresa y convertir cada trayecto en visibilidad local.',
      en: 'Large-format visual layout and QR design prepared for wrapping your company vans or cars, turning every drive into local visibility.',
      de: 'Großformatiges Design und QR-Layout für die Beschriftung deiner Firmenwagen – damit jede Fahrt lokale Sichtbarkeit bringt.',
    },
    image: './brand/portfolio/ecuaplac-van-qr.webp',
    imageW: 1024,
    imageH: 544,
    imageAlt: {
      es: 'Furgoneta de empresa rotulada con identidad visual y código QR',
      en: 'Company van wrapped with brand identity and direct QR code',
      de: 'Firmenwagen mit Markenidentität und direktem QR-Code',
    },
  },
];

export const PLAN_NOTES = [
  {
    mark: '*1',
    title: {
      es: 'GESTIÓN DEL DOMINIO',
      en: 'DOMAIN MANAGEMENT',
      de: 'DOMAINVERWALTUNG',
    },
    text: {
      es: 'El registro y la renovación anual del dominio van siempre a tu nombre. Yo me encargo de toda la puesta en marcha para que no tengas que preocuparte de nada.',
      en: 'Domain registration and annual renewal stay in your own name. I handle all setup so you never have to worry about a thing.',
      de: 'Registrierung und jährliche Verlängerung der Domain laufen immer auf deinen Namen. Ich übernehme die komplette Einrichtung, damit du dich um nichts kümmern musst.',
    },
  },
  {
    mark: '*2',
    title: {
      es: 'PAGO ÚNICO Y EXTRAS PRIVADOS',
      en: 'SINGLE PAYMENT & PRIVATE ADD-ONS',
      de: 'EINMALZAHLUNG & PRIVATE EXTRAS',
    },
    text: {
      es: 'Los dos planes web son un pago único por proyecto, sin cuotas obligatorias ni permanencia. NextCare, Nextool y los servicios independientes se presupuestan en privado aparte según lo que necesites.',
      en: 'Both web plans are a single payment per project with no mandatory fees or lock-in. NextCare, Nextool, and standalone services are quoted privately based on your needs.',
      de: 'Beide Web-Pakete sind eine einmalige Projektzahlung ohne Pflichtabos oder Bindung. NextCare, Nextool und Einzelleistungen werden privat nach Bedarf angeboten.',
    },
  },
  {
    mark: '*3',
    title: {
      es: 'VISIÓN DE NEGOCIO',
      en: 'BUSINESS VISION',
      de: 'GESCHÄFTSBLICK',
    },
    text: {
      es: 'No solo diseño páginas: alineo tu web, tus soportes QR y tu ficha local para que todos trabajen juntos y conviertan visitas en clientes reales.',
      en: 'I don’t just design pages: I align your website, QR materials, and local profile so every touchpoint turns visitors into real customers.',
      de: 'Ich gestalte nicht nur Seiten: Ich stimme Website, QR-Materialien und lokales Profil so aufeinander ab, dass Besucher zu echten Kunden werden.',
    },
  },
];

export const REVIEWS = [
  {
    initials: 'S',
    name: 'Samira',
    company: 'Bar Cafetería Luna Llena',
    result: {
      es: 'Carta 3 idiomas + QR + 0% comisiones',
      en: '3-lang menu + QR + 0% fees',
      de: 'Karte 3 Sprachen + QR + 0% Gebühren',
    },
    text: {
      es: 'Teníamos un menú básico y nos ayudó a diseñar la carta por completo y a traducirla a 3 idiomas. Además diseñó los códigos QR para las mesas, tanto para la carta como para las reseñas. Ahora tenemos web propia y reservas directas totalmente gratis.',
      en: 'We had a basic menu and he helped us design it completely in 3 languages, plus QR codes for tables and reviews. Now we have our own site and free direct bookings.',
      de: 'Wir hatten eine einfache Karte und er hat sie komplett in 3 Sprachen neu gestaltet, samt QR-Codes für Tische und Bewertungen. Jetzt haben wir eine eigene Website und kostenlose Direktbuchungen.',
    },
  },
  {
    initials: 'GS',
    name: 'Gurpreet Singh (Gary)',
    company: 'Restaurante Buon Appetito',
    result: {
      es: 'App propia para editar la carta',
      en: 'Custom menu-editor app',
      de: 'Eigene App zur Kartenpflege',
    },
    text: {
      es: 'Nos ha hecho la página web y también una aplicación propia para que podamos modificar la carta nosotros mismos, además de un sistema de reservas personalizado sin pagar suscripciones adicionales.',
      en: 'He built our website plus a custom app so we can edit our menu ourselves, alongside a personalized booking system with zero extra subscriptions.',
      de: 'Er hat unsere Website plus eine eigene App entwickelt, damit wir die Karte selbst anpassen können – inklusive Reservierungssystem ohne Zusatzabos.',
    },
  },
  {
    initials: 'GJ',
    name: 'Goyo J.R.',
    company: 'Ecuaplac',
    result: {
      es: 'Web + logo + tarjetas + flota QR',
      en: 'Web + logo + QR cards + van',
      de: 'Web + Logo + QR-Karten + Flotte',
    },
    text: {
      es: 'Musa nos hizo la web de Ecuaplac desde cero y el resultado fue justo lo que buscábamos. Además diseñó las tarjetas de visita con el nuevo logo y QR, y el QR para la furgoneta de la empresa.',
      en: 'Musa built Ecuaplac’s site from scratch and nailed it. He also designed our QR business cards with the new logo and the QR wrap for our company van.',
      de: 'Musa hat die Website für Ecuaplac von Grund auf erstellt und genau getroffen. Zudem entwarf er unsere QR-Visitenkarten mit neuem Logo und den QR-Code für unseren Firmenwagen.',
    },
  },
  {
    initials: 'GC',
    name: 'Gustavo Coyo Quiñonez',
    company: 'Blessed Barber Studio',
    result: {
      es: 'Más visibilidad y citas diarias',
      en: 'More visibility & bookings',
      de: 'Mehr Sichtbarkeit & tägliche Termine',
    },
    text: {
      es: 'Brutal el curro de MYNEXT con la web de la barbería. Se adapta perfecto al móvil y al ordenador, y nos ha dado muchísima visibilidad y reservas en el día a día.',
      en: 'Awesome work by MYNEXT on the barbershop site. Flawless on mobile and desktop, driving real visibility and daily appointment bookings.',
      de: 'Großartige Arbeit von MYNEXT für unseren Barbershop. Läuft top auf Smartphone und Desktop und sorgt für spürbar mehr Sichtbarkeit und tägliche Termine.',
    },
  },
  {
    initials: 'IE',
    name: 'Ilyas Etaouriri',
    company: 'Cliente Verificado',
    result: {
      es: 'Puntual y trato directo 1:1',
      en: 'Punctual & direct 1:1 care',
      de: 'Pünktlich & direkter 1:1-Kontakt',
    },
    text: {
      es: 'Muy buen chico, lo recomiendo: puntual, profesional, atiende muy bien y se explica con total claridad.',
      en: 'Great guy, highly recommended: punctual, professional, attentive, and explains everything clearly.',
      de: 'Sehr empfehlenswert: pünktlich, professionell, aufmerksam und erklärt alles klar und verständlich.',
    },
  },
];

export const FAQS = [
  {
    q: {
      es: '¿Qué incluyen el Plan Básico (350€) y el Plan Business (500€)?',
      en: 'What do the Basic Plan (350€) and Business Plan (500€) include?',
      de: 'Was beinhalten das Basis-Paket (350€) und das Business-Paket (500€)?',
    },
    a: {
      es: 'Ambos son un pago único por proyecto, sin cuotas obligatorias ni permanencia. El Plan Básico (350€) cubre una web a medida de 2–3 secciones para lanzar rápido tu negocio local. El Plan Business (500€) amplía el proyecto con estrategia de marca, estructura multipágina y acompañamiento prioritario durante el lanzamiento.',
      en: 'Both are a single payment per project with no mandatory fees or lock-in. The Basic Plan (350€) delivers a custom 2–3 section website to launch your local business fast. The Business Plan (500€) expands it with brand strategy, multi-page structure, and priority guidance through launch.',
      de: 'Beide sind eine einmalige Projektzahlung ohne Pflichtabos oder Bindung. Das Basis-Paket (350€) bietet eine individuelle Website mit 2–3 Bereichen für den schnellen Start. Das Business-Paket (500€) erweitert dies um Markenstrategie, mehrseitige Struktur und persönliche Prioritätsbegleitung bis zum Start.',
    },
  },
  {
    q: {
      es: '¿Cómo funcionan NextCare y Nextool después de entregar la web?',
      en: 'How do NextCare and Nextool work after launch?',
      de: 'Wie funktionieren NextCare und Nextool nach dem Launch?',
    },
    a: {
      es: 'Son dos opciones privadas e independientes del plan web. Con NextCare me encargo del mantenimiento y las actualizaciones continuas por ti. Con Nextool te preparo un panel o app privada para gestionar tú mismo textos, fotos, precios o tu carta. En ambos casos preparamos un presupuesto privado aparte según lo que necesites.',
      en: 'They are two optional private services separate from the web plan. With NextCare, I handle ongoing maintenance and updates for you. With Nextool, I build a private panel or app so you can manage copy, photos, prices, or your menu yourself. Both are quoted privately based on your needs.',
      de: 'Beides sind optionale private Angebote unabhängig vom Web-Paket. Mit NextCare übernehme ich laufende Pflege und Aktualisierungen für dich. Mit Nextool erhältst du ein privates Panel oder eine eigene App, um Texte, Fotos, Preise oder deine Speisekarte selbst zu verwalten. Beide werden individuell und privat angeboten.',
    },
  },
  {
    q: {
      es: '¿Puedo contratar un menú digital QR, tarjetas o diseño para furgonetas sin plan web?',
      en: 'Can I book a digital QR menu, business cards, or van branding without a web plan?',
      de: 'Kann ich eine digitale QR-Karte, Visitenkarten oder Fahrzeugdesign auch ohne Web-Paket buchen?',
    },
    a: {
      es: 'Sí. Todos los servicios complementarios —carta digital multiidioma con alérgenos, QR de mesa, expositores de reseñas, sistema multi-link QR, tarjetas de visita y branding QR para furgonetas— se pueden contratar tanto junto a un plan web como de forma totalmente independiente, con presupuesto privado.',
      en: 'Yes. Every extra service—multi-language digital menus with allergens, table QR stands, review displays, multi-link QR hubs, business cards, and van QR branding—can be booked alongside a web plan or completely standalone, with a private custom quote.',
      de: 'Ja. Alle Zusatzleistungen – mehrsprachige digitale Speisekarte mit Allergenen, Tisch-QR-Aufsteller, Bewertungsdisplays, Multi-Link-QR-System, Visitenkarten und QR-Branding für Firmenfahrzeuge – sind sowohl mit einem Web-Paket als auch völlig unabhängig mit individuellem Angebot buchbar.',
    },
  },
  {
    q: {
      es: '¿Cuánto tiempo tarda una página web en estar lista?',
      en: 'How long does it take to launch a website?',
      de: 'Wie lange dauert es, bis meine Website live geht?',
    },
    a: {
      es: 'La mayoría de proyectos están listos en pocos días una vez me pasas el contenido inicial (fotos, servicios, horarios o carta). Siempre te doy un plazo realista antes de empezar.',
      en: 'Most projects launch in just a few days once initial content (photos, services, hours, or menu) is ready. I always agree on a clear timeline upfront.',
      de: 'Die meisten Projekte sind innerhalb weniger Tage fertig, sobald die ersten Inhalte (Fotos, Leistungen, Öffnungszeiten oder Karte) vorliegen. Vor dem Start nenne ich immer einen realistischen Zeitrahmen.',
    },
  },
  {
    q: {
      es: '¿Trabajas únicamente en Mallorca?',
      en: 'Do you only work in Mallorca?',
      de: 'Arbeitest du nur auf Mallorca?',
    },
    a: {
      es: 'No. Aunque tengo base en Palma de Mallorca, trabajo con negocios de toda España y del extranjero por videollamada o correo directo.',
      en: 'No. While based in Palma de Mallorca, I collaborate with clients anywhere in Spain and internationally via video call or direct email.',
      de: 'Nein. Mein Sitz ist in Palma de Mallorca, ich betreue jedoch Unternehmen in ganz Spanien und international per Videocall oder E-Mail.',
    },
  },
  {
    q: {
      es: '¿La página web será completamente mía al terminar?',
      en: 'Will I fully own my website once finished?',
      de: 'Gehört die Website nach Abschluss vollständig mir?',
    },
    a: {
      es: 'Sí, al 100%. Una vez entregado el proyecto, la web, el contenido, el dominio y todos los archivos te pertenecen. Sin ataduras ni permanencias.',
      en: 'Yes, 100%. Once delivered, the website, content, domain, and all assets belong completely to you with zero lock-in.',
      de: 'Ja, zu 100%. Nach Übergabe gehören Website, Inhalte, Domain und alle Dateien vollständig dir – ohne Bindung oder versteckte Verpflichtungen.',
    },
  },
  {
    q: {
      es: '¿Por qué elegir MyNext frente a una agencia tradicional?',
      en: 'Why choose MyNext over a traditional agency?',
      de: 'Warum MyNext statt einer klassischen Agentur?',
    },
    a: {
      es: 'Porque hablas directamente conmigo, la persona que diseña y construye tu proyecto. Sin intermediarios, sin cadenas de correos y con decisiones rápidas y condiciones claras desde el primer día.',
      en: 'Because you speak directly with the person designing and building your project. No middlemen, no endless email chains, fast decisions, and clear terms from day one.',
      de: 'Weil du direkt mit der Person sprichst, die dein Projekt gestaltet und umsetzt. Ohne Zwischenhändler, ohne endlose E-Mail-Ketten – dafür mit schnellen Entscheidungen und klaren Konditionen ab dem ersten Tag.',
    },
  },
];

/* ==========================================================================
   Shared DOM & UI Initialization Helpers
   ========================================================================== */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const LANG_KEY = 'mynext-v3-lang';
const LEGACY_LANG_KEY = 'mynext-v2-lang';
const THEME_KEY = 'mynext-v3-theme';
const FILTER_KEY = 'mynext-v3-filter';
const DRAFT_KEY = 'mynext-v3-contact-draft';
const ALLOWED_FILTERS = ['all', 'hospitality', 'local'];

function safeGet(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeSet(storage, key, value) {
  try {
    storage?.setItem(key, value);
  } catch {
    /* ignore storage errors (e.g. Safari private mode) */
  }
}

function safeRemove(storage, key) {
  try {
    storage?.removeItem(key);
  } catch {
    /* ignore storage errors */
  }
}

function isValidLang(value) {
  return SUPPORTED_LANGS.includes(value);
}

export function getSavedLang() {
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (isValidLang(paramLang)) {
      safeSet(window.localStorage, LANG_KEY, paramLang);
      return paramLang;
    }
  } catch {
    /* ignore malformed URL or storage restriction */
  }

  const saved = safeGet(window.localStorage, LANG_KEY);
  if (isValidLang(saved)) return saved;

  const legacy = safeGet(window.localStorage, LEGACY_LANG_KEY);
  if (isValidLang(legacy)) {
    safeSet(window.localStorage, LANG_KEY, legacy);
    return legacy;
  }

  try {
    const browserLang = (navigator.language || '').toLowerCase();
    if (browserLang.startsWith('de')) return 'de';
    if (browserLang.startsWith('en')) return 'en';
  } catch {
    /* ignore navigator errors */
  }

  return 'es';
}

export function setSavedLang(lang) {
  const normalized = isValidLang(lang) ? lang : 'es';
  safeSet(window.localStorage, LANG_KEY, normalized);
  document.documentElement.lang = normalized;
  return normalized;
}

export function syncLangBadges(lang) {
  const normalized = isValidLang(lang) ? lang : 'es';
  document.documentElement.lang = normalized;
  $$('[data-lang-btn]').forEach((el) => {
    const active = el.getAttribute('data-lang-btn') === normalized;
    el.classList.toggle('is-current', active);
    el.setAttribute('aria-pressed', String(active));
  });
  $$('[data-lang-badge]').forEach((el) => {
    const active = el.getAttribute('data-lang-badge') === normalized;
    el.classList.toggle('is-current', active);
    if (el.tagName === 'BUTTON') {
      el.setAttribute('aria-pressed', String(active));
    }
  });
}

export function initLangSwitcher(onChange) {
  $$('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang-btn');
      if (!isValidLang(target)) return;
      const next = setSavedLang(target);
      syncLangBadges(next);
      onChange?.(next);
    });
  });

  window.addEventListener('storage', (e) => {
    if (e.key !== LANG_KEY || !isValidLang(e.newValue)) return;
    syncLangBadges(e.newValue);
    onChange?.(e.newValue);
  });
}

const THEME_CHROME = {
  light: { bg: '#061B2E', colorScheme: 'dark' },
  dark: { bg: '#F5B2C0', colorScheme: 'light' },
};

const THEME_COOKIE = 'mnx_theme';

function readThemeCookie() {
  try {
    const match = document.cookie.match(/(?:^|;\s*)mnx_theme=(dark|light)(?:;|$)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function writeThemeCookie(mode) {
  try {
    document.cookie = `${THEME_COOKIE}=${mode}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    /* ignore cookie restrictions */
  }
}

function syncSafariTopChrome(bg, forceReplace = false) {
  if (!document.body) return;
  const existing = document.getElementById('mnx-safari-chrome-top');
  if (!existing) {
    const fresh = document.createElement('div');
    fresh.id = 'mnx-safari-chrome-top';
    fresh.setAttribute('aria-hidden', 'true');
    fresh.style.backgroundColor = bg;
    document.body.prepend(fresh);
    return;
  }
  if (forceReplace) {
    // WebKit caches a sampled fixed element's tint color until the node is replaced in the DOM
    const fresh = existing.cloneNode(false);
    fresh.style.backgroundColor = bg;
    existing.replaceWith(fresh);
    return;
  }
  existing.style.backgroundColor = bg;
}

function applyThemeChrome(theme, forceReplace = false) {
  const mode = theme === 'dark' ? 'dark' : 'light';
  const { bg, colorScheme } = THEME_CHROME[mode];
  const root = document.documentElement;
  root.setAttribute('data-theme', mode);
  root.style.colorScheme = colorScheme;
  root.style.backgroundColor = bg;
  if (document.body) {
    document.body.style.backgroundColor = bg;
  }

  if (document.head) {
    let csMeta = document.head.querySelector('meta[name="color-scheme"]');
    if (!csMeta) {
      csMeta = document.createElement('meta');
      csMeta.setAttribute('name', 'color-scheme');
      document.head.appendChild(csMeta);
    }
    csMeta.setAttribute('content', colorScheme);

    let meta = document.head.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      meta.setAttribute('id', 'mnx-theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', bg);
  }

  syncSafariTopChrome(bg, forceReplace);
  return mode;
}

export function initThemeToggle(onThemeChange) {
  const btn = $('#theme-toggle');
  const readMode = () => {
    const stored = safeGet(window.localStorage, THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    const fromCookie = readThemeCookie();
    if (fromCookie === 'dark' || fromCookie === 'light') {
      safeSet(window.localStorage, THEME_KEY, fromCookie);
      return fromCookie;
    }
    return 'light';
  };

  const persistMode = (mode) => {
    safeSet(window.localStorage, THEME_KEY, mode);
    writeThemeCookie(mode);
  };

  const syncFromStorage = (notify = true, forceReplace = false) => {
    const prev = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = readMode();
    persistMode(next);
    applyThemeChrome(next, forceReplace || next !== prev);
    if (btn) btn.setAttribute('aria-pressed', String(next === 'dark'));
    if (notify && next !== prev) onThemeChange?.(next);
  };

  syncFromStorage(false, false);

  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'light' ? 'dark' : 'light';
      persistMode(next);
      applyThemeChrome(next, true);
      btn.setAttribute('aria-pressed', String(next === 'dark'));
      onThemeChange?.(next);
    });
  }

  window.addEventListener('storage', (e) => {
    if (e.key !== THEME_KEY) return;
    const next = e.newValue === 'dark' ? 'dark' : 'light';
    writeThemeCookie(next);
    applyThemeChrome(next, true);
    if (btn) btn.setAttribute('aria-pressed', String(next === 'dark'));
    onThemeChange?.(next);
  });

  window.addEventListener('pageshow', (e) => syncFromStorage(true, Boolean(e.persisted)));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncFromStorage(true, false);
  });
}

export function getSavedFilter() {
  const saved = safeGet(window.localStorage, FILTER_KEY);
  return ALLOWED_FILTERS.includes(saved) ? saved : 'all';
}

export function setSavedFilter(filter) {
  const normalized = ALLOWED_FILTERS.includes(filter) ? filter : 'all';
  safeSet(window.localStorage, FILTER_KEY, normalized);
  return normalized;
}

export function initContactDraftMemory(formEl) {
  if (!formEl) return null;
  const fieldNames = ['name', 'email', 'message'];

  const readDraft = () => {
    const raw = safeGet(window.sessionStorage, DRAFT_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  };

  const saved = readDraft();
  if (saved) {
    fieldNames.forEach((field) => {
      const el = formEl.elements?.[field];
      if (el && typeof saved[field] === 'string' && !el.value) {
        el.value = saved[field];
      }
    });
  }

  const persist = () => {
    const draft = {};
    let hasValue = false;
    fieldNames.forEach((field) => {
      const el = formEl.elements?.[field];
      if (el && typeof el.value === 'string') {
        draft[field] = el.value;
        if (el.value.trim().length > 0) hasValue = true;
      }
    });
    if (hasValue) {
      safeSet(window.sessionStorage, DRAFT_KEY, JSON.stringify(draft));
    } else {
      safeRemove(window.sessionStorage, DRAFT_KEY);
    }
  };

  const clear = () => safeRemove(window.sessionStorage, DRAFT_KEY);

  fieldNames.forEach((field) => {
    const el = formEl.elements?.[field];
    if (el) el.addEventListener('input', persist);
  });
  formEl.addEventListener('submit', clear);

  return { clear };
}

function escapeAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderProjectPicture(project, { eager = false, alt = project.title } = {}) {
  const mobileSrc = escapeAttr(project.imageMobile || project.image);
  const desktopSrc = escapeAttr(project.image);
  const safeAlt = escapeAttr(alt);
  const width = project.imageW || 1280;
  const height = project.imageH || 800;
  const loading = eager ? 'eager' : 'lazy';
  return `<picture><source media="(max-width: 767px)" srcset="${mobileSrc}" type="image/webp" /><img src="${desktopSrc}" alt="${safeAlt}" width="${width}" height="${height}" loading="${loading}" /></picture>`;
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

export function initExclusiveDetailsFallback(root = document) {
  if (Object.hasOwn(HTMLDetailsElement.prototype, 'name')) return;
  root.addEventListener(
    'toggle',
    (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open || !details.hasAttribute('name')) return;
      const groupName = CSS.escape(details.getAttribute('name'));
      root.querySelectorAll(`details[name="${groupName}"]`).forEach((other) => {
        if (other !== details) other.open = false;
      });
    },
    { capture: true },
  );
}

