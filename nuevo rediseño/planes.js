import {
  PROJECTS,
  PLANS,
  PLAN_NOTES,
  FAQS,
  $,
  $$,
  getSavedLang,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  initScrollReveals,
  initLangSwitcher,
  syncLangBadges,
} from './data.js';

let lang = getSavedLang();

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
    'planes.kicker': '◊◊ TARIFAS TRANSPARENTES · SIN LETRA PEQUEÑA',
    'planes.title': 'PLANES Y PRECIOS CLAROS',
    'planes.p1': 'Sin sorpresas ni presupuestos inflados de agencia. Trabajas directamente conmigo y el 100% de tu web y dominio quedan a tu nombre.',
    'planes.p2': 'Elige el plan que mejor encaje con tu negocio o reserva una llamada si necesitas una carta QR, una aplicación propia o algo a medida.',
    'planes.includedTitle': 'INCLUIDO EN CUALQUIER PROYECTO MYNEXT',
    'planes.inc1': 'Diseño 100% desde cero',
    'planes.inc2': 'Carga ultrarrápida',
    'planes.inc3': 'Adaptable a móvil, tablet y ordenador',
    'planes.inc4': 'Trato directo 1:1 con Musa',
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
    'planes.p1': 'No agency markups or hidden surprises. You work directly with me and own 100% of your website and domain.',
    'planes.p2': 'Choose the plan that fits your business or book a call for custom QR menus, private apps, or bespoke projects.',
    'planes.includedTitle': 'INCLUDED IN EVERY MYNEXT PROJECT',
    'planes.inc1': '100% custom design from scratch',
    'planes.inc2': 'Ultra-fast loading',
    'planes.inc3': 'Responsive across phone, tablet & desktop',
    'planes.inc4': 'Direct 1:1 work with Musa',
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
    'planes.p1': 'Keine überhöhten Agenturpreise oder versteckten Kosten. Du arbeitest direkt mit mir und behältst 100 % deiner Website und Domain.',
    'planes.p2': 'Wähle das passende Paket für dein Unternehmen oder buche ein Erstgespräch für digitale QR-Karten oder individuelle Lösungen.',
    'planes.includedTitle': 'IN JEDEM MYNEXT-PROJEKT ENTHALTEN',
    'planes.inc1': '100 % individuelles Design',
    'planes.inc2': 'Ultraschnelle Ladezeiten',
    'planes.inc3': 'Optimiert für Smartphone, Tablet & Desktop',
    'planes.inc4': 'Direkter 1:1-Kontakt mit Musa',
    'faq.eyebrow': '◊◊ VOLLE TRANSPARENZ',
    'faq.title': 'HÄUFIGE FRAGEN',
    'faq.intro': 'Alles, was Unternehmen vor dem Start wissen möchten. Noch Fragen? Buche ein kostenloses Erstgespräch oder schreib uns.',
    'faq.cta': 'TERMIN BUCHEN',
    'legal.aviso': 'IMPRESSUM',
    'legal.privacidad': 'DATENSCHUTZ',
    'legal.cookies': 'COOKIES',
  },
};

function render() {
  const dict = copy[lang] || copy.es;
  syncLangBadges(lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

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

  $('#planes-faq-list').innerHTML = FAQS.map(
    (item, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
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
});
