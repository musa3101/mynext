/* ==========================================================================
   MyNext by Musa — Embedded Cal.com Booking Controller (reservar.html)
   ========================================================================== */
import {
  $,
  $$,
  CONTACT,
  PROJECTS,
  PLANS,
  POST_LAUNCH_OPTIONS,
  EXTRA_SERVICES,
  getSavedLang,
  initLangSwitcher,
  syncLangBadges,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  initScrollReveals,
} from './data.js';

let lang = getSavedLang();
let bookingCompleted = false;

const I18N = {
  es: {
    'nav.home': 'INICIO',
    'nav.about': 'SOBRE MÍ',
    'nav.projects': 'MIS PROYECTOS',
    'nav.process': 'CÓMO TRABAJO',
    'nav.pricing': 'PRECIOS ↗',
    'nav.contact': 'CONTACTO',
    'nav.back': 'VOLVER A LA WEB',
    'bk.kicker': '◊◊ PRIMERA CONSULTA GRATUITA',
    'bk.title': 'RESERVA TU CITA CON MUSA',
    'bk.lead': 'Elige el día y la hora que mejor te venga para hablar directamente sobre tu negocio, sin compromiso y sin salir de nuestra web.',
    'bk.meta1': 'Videollamada o llamada',
    'bk.meta2': 'Sin compromiso',
    'bk.meta3': 'Trato directo 1:1 con Musa',
    'bk.barTitle': 'Agenda en tiempo real · Palma de Mallorca (CET)',
    'bk.externalLink': 'Abrir en ventana externa ↗',
    'bk.emailHelp': '¿Prefieres escribir?',
    'bk.alreadyBooked': 'Ya he reservado mi cita ✓',
    'ok.kicker': '◊◊ RESERVA CONFIRMADA',
    'ok.title': '¡GRACIAS POR RESERVAR!',
    'ok.text': 'Tu primera consulta ha quedado registrada. Revisa tu correo electrónico para ver los detalles de la cita y el enlace de conexión. ¡Qué ganas de hablar sobre tu proyecto!',
    'ok.homeBtn': 'VOLVER A LA WEB PRINCIPAL',
    'ok.projectsBtn': 'VER MIS PROYECTOS',
  },
  en: {
    'nav.home': 'HOME',
    'nav.about': 'ABOUT',
    'nav.projects': 'MY PROJECTS',
    'nav.process': 'HOW I WORK',
    'nav.pricing': 'PRICING ↗',
    'nav.contact': 'CONTACT',
    'nav.back': 'BACK TO SITE',
    'bk.kicker': '◊◊ FREE FIRST CONSULTATION',
    'bk.title': 'BOOK YOUR CALL WITH MUSA',
    'bk.lead': 'Pick the day and time that works best to talk directly about your business—no commitment and right inside our site.',
    'bk.meta1': 'Video or phone call',
    'bk.meta2': 'Zero commitment',
    'bk.meta3': 'Direct 1:1 with Musa',
    'bk.barTitle': 'Live availability · Palma de Mallorca (CET)',
    'bk.externalLink': 'Open in new tab ↗',
    'bk.emailHelp': 'Prefer email?',
    'bk.alreadyBooked': 'I already booked my call ✓',
    'ok.kicker': '◊◊ BOOKING CONFIRMED',
    'ok.title': 'THANK YOU FOR BOOKING!',
    'ok.text': 'Your first consultation is confirmed. Check your inbox for calendar details and your call link. Looking forward to hearing about your project!',
    'ok.homeBtn': 'BACK TO MAIN WEBSITE',
    'ok.projectsBtn': 'VIEW MY PROJECTS',
  },
  de: {
    'nav.home': 'START',
    'nav.about': 'ÜBER MICH',
    'nav.projects': 'PROJEKTE',
    'nav.process': 'ARBEITSWEISE',
    'nav.pricing': 'PREISE ↗',
    'nav.contact': 'KONTAKT',
    'nav.back': 'ZUR WEBSITE',
    'bk.kicker': '◊◊ KOSTENLOSES ERSTGESPRÄCH',
    'bk.title': 'TERMIN MIT MUSA BUCHEN',
    'bk.lead': 'Wähle Tag und Uhrzeit, die am besten passen, um direkt und unverbindlich über dein Projekt zu sprechen – direkt auf unserer Website.',
    'bk.meta1': 'Video- oder Telefongespräch',
    'bk.meta2': 'Unverbindlich',
    'bk.meta3': 'Direkt 1:1 mit Musa',
    'bk.barTitle': 'Verfügbarkeit in Echtzeit · Palma de Mallorca (CET)',
    'bk.externalLink': 'In neuem Fenster öffnen ↗',
    'bk.emailHelp': 'Lieber per E-Mail?',
    'bk.alreadyBooked': 'Ich habe meinen Termin gebucht ✓',
    'ok.kicker': '◊◊ TERMIN BESTÄTIGT',
    'ok.title': 'VIELEN DANK FÜR DEINE BUCHUNG!',
    'ok.text': 'Dein Erstgespräch ist reserviert. Schau in dein E-Mail-Postfach für die Termindetails und den Link zum Gespräch. Ich freue mich auf dein Projekt!',
    'ok.homeBtn': 'ZURÜCK ZUR STARTSEITE',
    'ok.projectsBtn': 'PROJEKTE ANSEHEN',
  },
};

function applyLang() {
  const dict = I18N[lang] || I18N.es;
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  syncLangBadges(lang);
  renderContextPill();
}

function renderContextPill() {
  const pill = $('#booking-context-pill');
  if (!pill) return;
  const params = new URLSearchParams(window.location.search);
  const planId = params.get('plan');
  const serviceId = params.get('servicio');
  const slug = params.get('proyecto');

  if (planId) {
    const label = lang === 'de' ? 'Thema' : lang === 'en' ? 'Topic' : 'Interés';
    const plan = PLANS.find((p) => p.id === planId);
    if (plan) {
      pill.textContent = `${label}: ${plan.name[lang] || plan.name.es}`;
      pill.hidden = false;
      return;
    }
    const postOpt = POST_LAUNCH_OPTIONS.find((o) => o.id === planId);
    if (postOpt) {
      pill.textContent = `${label}: ${postOpt.name}`;
      pill.hidden = false;
      return;
    }
  }
  if (serviceId) {
    const svc = EXTRA_SERVICES.find((s) => s.id === serviceId);
    if (svc) {
      const label = lang === 'de' ? 'Leistung' : lang === 'en' ? 'Service' : 'Servicio';
      pill.textContent = `${label}: ${svc.title[lang] || svc.title.es}`;
      pill.hidden = false;
      return;
    }
  }
  if (slug) {
    const proj = PROJECTS.find((p) => p.slug === slug);
    if (proj) {
      const label = lang === 'de' ? 'Referenz' : lang === 'en' ? 'Reference' : 'Referencia';
      pill.textContent = `${label}: ${proj.title}`;
      pill.hidden = false;
      return;
    }
  }
  pill.hidden = true;
}

function showThankYou(detailsText = '') {
  if (bookingCompleted) return;
  bookingCompleted = true;
  const calSection = $('#booking-calendar-section');
  const successSection = $('#booking-success');
  const detailsBox = $('#booking-success-details');
  if (calSection) calSection.hidden = true;
  if (successSection) successSection.hidden = false;
  if (detailsBox && detailsText) {
    detailsBox.textContent = detailsText;
    detailsBox.hidden = false;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function currentCalTheme() {
  // data-theme="light" is Azul Oscuro (#061B2E) -> dark Cal UI; data-theme="dark" is Pomelo-Rosa (#F5B2C0) -> light Cal UI
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
}

function currentCalBrandColor() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? '#F15B21' : '#7C3AED';
}

function mountCalIframeFallback() {
  const host = $('#my-cal-inline');
  if (!host || host.querySelector('iframe')) return;
  const theme = currentCalTheme();
  const src = `${CONTACT.calUrl}?embed=true&theme=${theme}&layout=month_view`;
  host.innerHTML = `<iframe class="cal-fallback-iframe" src="${src}" title="Reservar primera consulta con MyNext by Musa" loading="eager" allow="camera; microphone; fullscreen"></iframe>`;
}

function mountCalEmbed() {
  const theme = currentCalTheme();
  const brandColor = currentCalBrandColor();
  const host = $('#my-cal-inline');
  if (!host) return;
  host.innerHTML = '';

  // Official Cal.com inline embed loader
  (function (C, A, L) {
    const p = function (a, ar) { a.q.push(ar); };
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      const ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const s = d.createElement('script');
        s.src = A;
        s.async = true;
        s.onerror = () => mountCalIframeFallback();
        d.head.appendChild(s);
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ['initNamespace', namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');

  try {
    const nsName = 'primera-consulta-mynext';
    window.Cal('init', nsName, { origin: 'https://app.cal.com' });
    window.Cal.ns[nsName]('inline', {
      elementOrSelector: '#my-cal-inline',
      config: { layout: 'month_view', theme },
      calLink: CONTACT.calLink,
    });
    window.Cal.ns[nsName]('ui', {
      theme,
      styles: {
        branding: { brandColor },
      },
      hideEventTypeDetails: false,
      layout: 'month_view',
    });
    const handleBookingSuccess = (e) => {
      const data = e?.detail?.data;
      const title = data?.title || '';
      const date = data?.date || data?.startTime || '';
      const formatted = [title, date].filter(Boolean).join(' · ');
      showThankYou(formatted);
    };
    window.Cal.ns[nsName]('on', {
      action: 'bookingSuccessful',
      callback: handleBookingSuccess,
    });
    window.Cal.ns[nsName]('on', {
      action: 'bookingSuccessfulV2',
      callback: handleBookingSuccess,
    });
  } catch {
    mountCalIframeFallback();
  }

  // Safety fallback if embed script fails to render an iframe within 5s
  setTimeout(() => {
    if (!bookingCompleted && host && !host.querySelector('iframe')) {
      mountCalIframeFallback();
    }
  }, 5000);
}

// Also listen to raw Cal.com postMessage booking events for iframe fallback
window.addEventListener('message', (event) => {
  if (!event || typeof event.origin !== 'string') return;
  if (!event.origin.includes('cal.com')) return;
  const payload = event.data;
  const type = payload?.type || payload?.action || '';
  if (
    type === 'bookingSuccessful' ||
    type === 'bookingSuccessfulV2' ||
    type === 'CAL:bookingSuccessful' ||
    type === 'CAL:bookingSuccessfulV2' ||
    type === 'bookingConfirmed'
  ) {
    const title = payload?.data?.title || '';
    const start = payload?.data?.startTime || payload?.data?.date || '';
    showThankYou([title, start].filter(Boolean).join(' · '));
  }
});

function syncCalThemeUI() {
  if (bookingCompleted) return;
  const theme = currentCalTheme();
  const brandColor = currentCalBrandColor();
  const ns = window.Cal?.ns?.['primera-consulta-mynext'];
  if (ns) {
    ns('ui', {
      theme,
      styles: { branding: { brandColor } },
    });
  }
  const iframe = $('#my-cal-inline iframe');
  if (iframe && iframe.src) {
    try {
      const url = new URL(iframe.src);
      if (url.searchParams.get('theme') !== theme) {
        url.searchParams.set('theme', theme);
        iframe.src = url.toString();
      }
    } catch {
      if (iframe.classList.contains('cal-fallback-iframe')) {
        iframe.src = `${CONTACT.calUrl}?embed=true&theme=${theme}&layout=month_view`;
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle(() => {
    setTimeout(syncCalThemeUI, 60);
  });
  initLangSwitcher((nextLang) => {
    lang = nextLang;
    applyLang();
  });
  initSmartHeader();
  initDialogsAndDrawer();
  initScrollReveals();

  $('#manual-confirm-btn')?.addEventListener('click', () => showThankYou());

  applyLang();
  mountCalEmbed();
});
