import {
  PROJECTS,
  PLANS,
  POST_LAUNCH_OPTIONS,
  EXTRA_SERVICES,
  PLAN_NOTES,
  FAQS,
  $,
  $$,
  getSavedLang,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  initExclusiveDetailsFallback,
  initScrollReveals,
  initLangSwitcher,
  syncLangBadges,
} from './data.js';

let lang = getSavedLang();
let activeExtraIdx = 0;

const copy = {
  es: {
    skip: 'Saltar al contenido principal',
    'nav.home': 'INICIO',
    'nav.about': 'SOBRE MÍ',
    'nav.projects': 'MIS PROYECTOS',
    'nav.process': 'CÓMO TRABAJO',
    'nav.pricing': 'PRECIOS',
    'nav.contact': 'CONTACTO',
    'back.home': 'VOLVER A INICIO',
    'planes.kicker': '◊◊ PRECIOS TRANSPARENTES · SIN LETRA PEQUEÑA',
    'planes.title': 'PLANES Y PRECIOS CLAROS',
    'planes.p1': 'Dos planes de pago único con precio cerrado: Básico (350€) y Business (500€). Sin suscripciones obligatorias ni sorpresas: tu web y tu dominio quedan siempre a tu nombre.',
    'planes.p2': '¿Ya tienes tu web o buscas algo distinto? También ofrecemos acompañamiento y mejoras post-entrega, además de servicios independientes a medida con presupuesto privado.',
    'planes.includedTitle': 'INCLUIDO EN CUALQUIER PROYECTO MYNEXT',
    'planes.inc1': 'Diseño 100% desde cero',
    'planes.inc2': 'Carga ultrarrápida',
    'planes.inc3': 'Adaptable a móvil, tablet y ordenador',
    'planes.inc4': 'Trato directo 1:1 con Musa',
    'post.kicker': '◊◊ DESPUÉS DEL LANZAMIENTO',
    'post.title': 'CUIDAMOS Y HACEMOS CRECER TU WEB',
    'post.lead': 'Cuando tu proyecto ya está en marcha, puedes contar con nosotros de forma puntual o continua. Dos opciones claras, siempre a medida y con presupuesto privado según tus necesidades.',
    'extras.kicker': '◊◊ SOLUCIONES INDEPENDIENTES Y A MEDIDA',
    'extras.title': 'OTROS SERVICIOS',
    'extras.lead': 'Todos estos servicios se pueden añadir a tu nueva web o contratar de forma completamente independiente, sin necesidad de hacer un plan web completo. Cuéntanos qué necesitas y te preparamos una propuesta privada.',
    'extras.cta': 'Consultar este servicio →',
    'zoom.close': 'Cerrar imagen',
    'faq.eyebrow': '◊◊ TRANSPARENCIA TOTAL',
    'faq.title': 'PREGUNTAS FRECUENTES',
    'faq.intro': 'Todo lo que suele preguntar un negocio antes de empezar. Si tienes otra duda, reserva una primera consulta gratuita o escríbenos.',
    'faq.cta': 'RESERVAR CONSULTA',
    'legal.aviso': 'AVISO LEGAL',
    'legal.privacidad': 'PRIVACIDAD',
    'legal.cookies': 'COOKIES',
  },
  en: {
    skip: 'Skip to main content',
    'nav.home': 'HOME',
    'nav.about': 'ABOUT ME',
    'nav.projects': 'MY PROJECTS',
    'nav.process': 'HOW I WORK',
    'nav.pricing': 'PRICING',
    'nav.contact': 'CONTACT',
    'back.home': 'BACK TO HOME',
    'planes.kicker': '◊◊ TRANSPARENT PRICING · ZERO FINE PRINT',
    'planes.title': 'CLEAR PLANS & PRICING',
    'planes.p1': 'Two single-payment plans with fixed pricing: Basic (350€) and Business (500€). No mandatory subscriptions or surprises: your website and domain always stay in your name.',
    'planes.p2': 'Already have a site or need something different? We also offer post-launch care and custom tools, plus standalone services quoted privately.',
    'planes.includedTitle': 'INCLUDED IN EVERY MYNEXT PROJECT',
    'planes.inc1': '100% custom design from scratch',
    'planes.inc2': 'Ultra-fast loading',
    'planes.inc3': 'Responsive across phone, tablet & desktop',
    'planes.inc4': 'Direct 1:1 work with Musa',
    'post.kicker': '◊◊ AFTER LAUNCH',
    'post.title': 'WE CARE FOR & GROW YOUR SITE',
    'post.lead': 'Once your website is live, you can count on us whenever you need updates or new capabilities. Two clear options, always tailored with a private quote based on your needs.',
    'extras.kicker': '◊◊ STANDALONE & CUSTOM SOLUTIONS',
    'extras.title': 'OTHER SERVICES',
    'extras.lead': 'Every service below can be combined with a new website or hired completely standalone—no web plan required. Tell us what you need and we will prepare a private proposal.',
    'extras.cta': 'Ask about this service →',
    'zoom.close': 'Close image',
    'faq.eyebrow': '◊◊ FULL TRANSPARENCY',
    'faq.title': 'FREQUENTLY ASKED QUESTIONS',
    'faq.intro': 'Everything businesses usually ask before starting. Have another question? Book a free first consultation or email us.',
    'faq.cta': 'BOOK A CONSULTATION',
    'legal.aviso': 'LEGAL NOTICE',
    'legal.privacidad': 'PRIVACY',
    'legal.cookies': 'COOKIES',
  },
  de: {
    skip: 'Zum Hauptinhalt springen',
    'nav.home': 'START',
    'nav.about': 'ÜBER MICH',
    'nav.projects': 'PROJEKTE',
    'nav.process': 'ARBEITSWEISE',
    'nav.pricing': 'PREISE',
    'nav.contact': 'KONTAKT',
    'back.home': 'ZUR STARTSEITE',
    'planes.kicker': '◊◊ TRANSPARENTE PREISE · OHNE KLEINGEDRUCKTES',
    'planes.title': 'KLARE PAKETE & PREISE',
    'planes.p1': 'Zwei Pakete mit einmaliger Zahlung und Festpreis: Basic (350€) und Business (500€). Keine Pflicht-Abos, keine Überraschungen: Website und Domain bleiben vollständig in deinem Namen.',
    'planes.p2': 'Du hast schon eine Website oder brauchst etwas Spezielles? Zusätzlich bieten wir Betreuung und Weiterentwicklung nach dem Launch sowie eigenständige Leistungen auf Anfrage.',
    'planes.includedTitle': 'IN JEDEM MYNEXT-PROJEKT ENTHALTEN',
    'planes.inc1': '100 % individuelles Design',
    'planes.inc2': 'Ultraschnelle Ladezeiten',
    'planes.inc3': 'Optimiert für Smartphone, Tablet & Desktop',
    'planes.inc4': 'Direkter 1:1-Kontakt mit Musa',
    'post.kicker': '◊◊ NACH DEM LAUNCH',
    'post.title': 'WIR BETREUEN & ERWEITERN DEINE WEBSITE',
    'post.lead': 'Sobald dein Projekt online ist, stehen wir dir flexibel zur Seite. Zwei klare Optionen – immer individuell und mit privatem Angebot passend zu deinem Bedarf.',
    'extras.kicker': '◊◊ EINZELN & INDIVIDUELL BUCHBAR',
    'extras.title': 'WEITERE LEISTUNGEN',
    'extras.lead': 'Alle folgenden Leistungen lassen sich sowohl zusammen mit einer neuen Website als auch komplett eigenständig buchen – ganz ohne Website-Paket. Sag uns, was du brauchst, und wir erstellen ein privates Angebot.',
    'extras.cta': 'Leistung anfragen →',
    'zoom.close': 'Bild schließen',
    'faq.eyebrow': '◊◊ VOLLE TRANSPARENZ',
    'faq.title': 'HÄUFIGE FRAGEN',
    'faq.intro': 'Alles, was Unternehmen vor dem Start wissen möchten. Noch Fragen? Buche ein kostenloses Erstgespräch oder schreib uns.',
    'faq.cta': 'TERMIN BUCHEN',
    'legal.aviso': 'IMPRESSUM',
    'legal.privacidad': 'DATENSCHUTZ',
    'legal.cookies': 'COOKIES',
  },
};

function escapeAttr(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function openExtraZoom(idx) {
  const svc = EXTRA_SERVICES[idx];
  const dialog = $('#planes-img-zoom-dialog');
  const img = $('#planes-zoom-img');
  const caption = $('#planes-zoom-caption');
  if (!svc || !dialog || !img || !caption) return;
  img.src = svc.image;
  img.alt = svc.imageAlt[lang] || svc.imageAlt.es;
  caption.textContent = `${svc.title[lang] || svc.title.es} — ${svc.tag[lang] || svc.tag.es}`;
  dialog.showModal();
}

function renderExtrasStage() {
  const stageEl = $('#planes-extras-stage');
  if (!stageEl || !EXTRA_SERVICES.length) return;
  const dict = copy[lang] || copy.es;
  const safeIdx = Math.max(0, Math.min(activeExtraIdx, EXTRA_SERVICES.length - 1));
  activeExtraIdx = safeIdx;
  const active = EXTRA_SERVICES[safeIdx];
  const alt = escapeAttr(active.imageAlt[lang] || active.imageAlt.es);

  stageEl.innerHTML = `
    <button type="button" class="extra-services-stage__zoom" data-zoom-extra="${safeIdx}" aria-label="${alt}">
      <img src="${active.image}" alt="${alt}" width="${active.imageW}" height="${active.imageH}" loading="lazy" />
    </button>
    <div class="extra-services-stage__meta">
      <span class="is-mono-kicker">${active.num} · ${active.tag[lang]}</span>
      <h3 class="extra-services-stage__title">${active.title[lang]}</h3>
      <p class="body-copy extra-services-stage__desc">${active.desc[lang]}</p>
      <a href="./reservar.html?servicio=${encodeURIComponent(active.id)}" class="editorial-link">${dict['extras.cta']}</a>
    </div>
  `;

  stageEl.querySelector('[data-zoom-extra]')?.addEventListener('click', () => {
    openExtraZoom(safeIdx);
  });
}

function setActiveExtra(nextIdx) {
  if (nextIdx < 0 || nextIdx >= EXTRA_SERVICES.length) return;
  if (nextIdx === activeExtraIdx) return;
  activeExtraIdx = nextIdx;

  $$('#planes-extras-list .extra-service-row').forEach((row, idx) => {
    const isActive = idx === activeExtraIdx;
    row.classList.toggle('is-active', isActive);
    const trigger = row.querySelector('.extra-service-row__trigger');
    if (trigger) trigger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });

  renderExtrasStage();
}

function renderExtras() {
  const listEl = $('#planes-extras-list');
  if (!listEl || !EXTRA_SERVICES.length) return;
  const dict = copy[lang] || copy.es;
  if (activeExtraIdx >= EXTRA_SERVICES.length) activeExtraIdx = 0;

  listEl.innerHTML = EXTRA_SERVICES.map((svc, idx) => {
    const isActive = idx === activeExtraIdx;
    const alt = escapeAttr(svc.imageAlt[lang] || svc.imageAlt.es);
    return `
      <div class="extra-service-row${isActive ? ' is-active' : ''}" data-extra-id="${escapeAttr(svc.id)}">
        <button type="button" class="extra-service-row__trigger" aria-expanded="${isActive ? 'true' : 'false'}" data-extra-idx="${idx}">
          <span class="extra-service-row__num">${svc.num}</span>
          <span class="extra-service-row__title">${svc.title[lang]}</span>
          <span class="extra-service-row__tag">${svc.tag[lang]}</span>
          <span class="extra-service-row__icon" aria-hidden="true"></span>
        </button>
        <div class="extra-service-row__detail">
          <p class="body-copy">${svc.desc[lang]}</p>
          <div class="extra-service-row__media">
            <button type="button" class="extra-service-row__zoom" data-zoom-extra="${idx}" aria-label="${alt}">
              <img src="${svc.image}" alt="${alt}" width="${svc.imageW}" height="${svc.imageH}" loading="lazy" />
            </button>
          </div>
          <a href="./reservar.html?servicio=${encodeURIComponent(svc.id)}" class="editorial-link">${dict['extras.cta']}</a>
        </div>
      </div>
    `;
  }).join('');

  const finePointer = window.matchMedia('(pointer: fine)').matches;

  listEl.querySelectorAll('.extra-service-row__trigger').forEach((btn) => {
    const idx = Number(btn.getAttribute('data-extra-idx'));
    btn.addEventListener('click', () => setActiveExtra(idx));
    btn.addEventListener('focus', () => setActiveExtra(idx));
    if (finePointer) {
      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          setActiveExtra(idx);
        }
      });
    }
  });

  listEl.querySelectorAll('[data-zoom-extra]').forEach((btn) => {
    const idx = Number(btn.getAttribute('data-zoom-extra'));
    btn.addEventListener('click', () => openExtraZoom(idx));
  });

  renderExtrasStage();
}

function render() {
  const dict = copy[lang] || copy.es;
  syncLangBadges(lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const zoomCloseBtn = $('#planes-img-zoom-dialog [data-close-dialog]');
  if (zoomCloseBtn && dict['zoom.close']) {
    zoomCloseBtn.setAttribute('aria-label', dict['zoom.close']);
  }

  $('#planes-cards-grid').innerHTML = PLANS.map((p) => {
    const priceText = typeof p.price === 'string' ? p.price : p.price[lang];
    const bookUrl = `./reservar.html?plan=${encodeURIComponent(p.id)}`;
    return `
      <article class="solution-card ${p.variant}">
        <div class="solution-card__top">
          <div class="solution-card__meta">
            <span class="solution-card__tier">${p.tier[lang]}</span>
            <span class="solution-card__badge">${p.badge[lang]}</span>
          </div>
          <h2 class="solution-card__title">${p.name[lang]}</h2>
          <p class="solution-card__price">
            ${p.oldPrice ? `<del class="price-old">${p.oldPrice}</del> ` : ''}${priceText}
          </p>
          <p class="solution-card__note">${p.note[lang]}</p>
          <p class="solution-card__ideal">${p.ideal[lang]}</p>
          <p class="solution-card__desc">${p.desc[lang]}</p>
          <ul class="solution-card__list">
            ${p.features[lang].map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <a href="${bookUrl}" target="_blank" rel="noopener noreferrer" class="mc-pill mc-pill--card">
          <span class="mc-pill__label">${p.cta[lang]}</span>
          <span class="mc-pill__arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </span>
        </a>
      </article>
    `;
  }).join('');

  $('#planes-notes-grid').innerHTML = PLAN_NOTES.map(
    (n) => `
      <article class="plan-note-card">
        <span class="plan-note-card__mark">${n.mark}</span>
        <h3 class="plan-note-card__title">${n.title[lang]}</h3>
        <p class="body-copy">${n.text[lang]}</p>
      </article>
    `,
  ).join('');

  const postLaunchGrid = $('#planes-postlaunch-grid');
  if (postLaunchGrid) {
    postLaunchGrid.innerHTML = POST_LAUNCH_OPTIONS.map(
      (opt) => `
        <article class="post-launch-item">
          <span class="post-launch-item__num">${opt.num}</span>
          <span class="post-launch-item__tag">${opt.tag[lang]}</span>
          <h3 class="post-launch-item__title">${opt.title[lang]}</h3>
          <p class="body-copy">${opt.desc[lang]}</p>
          <span class="post-launch-item__foot">${opt.foot[lang]}</span>
          <a href="./reservar.html?plan=${encodeURIComponent(opt.id)}" class="editorial-link">${opt.cta[lang]}</a>
        </article>
      `,
    ).join('');
  }

  renderExtras();

  $('#planes-faq-list').innerHTML = FAQS.map(
    (item, idx) => `
      <details class="faq-item" name="planes-faq"${idx === 0 ? ' open' : ''}>
        <summary class="faq-item__summary">
          <span class="faq-item__num">0${idx + 1}</span>
          <span class="faq-item__q">${item.q[lang]}</span>
          <span class="faq-item__icon" aria-hidden="true"></span>
        </summary>
        <div class="faq-item__body">
          <p class="body-copy">${item.a[lang]}</p>
        </div>
      </details>
    `,
  ).join('');
  void PROJECTS;
}

document.addEventListener('DOMContentLoaded', () => {
  initLangSwitcher((nextLang) => {
    lang = nextLang;
    render();
  });
  initThemeToggle();
  initSmartHeader();
  initDialogsAndDrawer();
  initScrollReveals();
  render();
  initExclusiveDetailsFallback(document);
});
