import {
  PROJECTS,
  $,
  $$,
  getSavedLang,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  initScrollReveals,
  initLangSwitcher,
  syncLangBadges,
  renderProjectPicture,
} from './data.js';

let lang = getSavedLang();

const uiCopy = {
  es: {
    skip: 'Saltar al contenido principal',
    'nav.home': 'INICIO',
    'nav.about': 'SOBRE MÍ',
    'nav.projects': 'MIS PROYECTOS',
    'nav.process': 'CÓMO TRABAJO',
    'nav.pricing': 'PRECIOS ↗',
    'nav.contact': 'CONTACTO',
    'back.projects': 'PROYECTOS',
    'back.all': '← TODOS LOS PROYECTOS',
    'btn.visit': 'VISITAR WEB EN VIVO',
    'btn.similar': 'RESERVAR CONSULTA SIMILAR →',
    'btn.pricing': 'VER PLANES Y PRECIOS ↗',
    'deliv.kicker': '◊◊ TRABAJO REALIZADO',
    'deliv.title': 'QUÉ HICIMOS EN ESTE PROYECTO',
    'related.kicker': '◊◊ SIGUE EXPLORANDO',
    'related.title': 'OTROS PROYECTOS REALES',
    'related.all': 'VER TODOS (5) →',
    'card.viewCase': 'VER QUÉ SE HIZO →',
    'notfound.notice': 'El proyecto solicitado no está en el portfolio actual. Mostramos nuestro primer proyecto destacado.',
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
    'nav.pricing': 'PRICING ↗',
    'nav.contact': 'CONTACT',
    'back.projects': 'PROJECTS',
    'back.all': '← ALL PROJECTS',
    'btn.visit': 'VISIT LIVE SITE',
    'btn.similar': 'BOOK A SIMILAR PROJECT →',
    'btn.pricing': 'VIEW PLANS & PRICING ↗',
    'deliv.kicker': '◊◊ REAL WORK DELIVERED',
    'deliv.title': 'WHAT WE BUILT FOR THIS PROJECT',
    'related.kicker': '◊◊ KEEP EXPLORING',
    'related.title': 'OTHER REAL PROJECTS',
    'related.all': 'VIEW ALL (5) →',
    'card.viewCase': 'SEE WHAT WE BUILT →',
    'notfound.notice': 'The requested project is no longer in the curated portfolio. Showing our featured case study instead.',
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
    'nav.pricing': 'PREISE ↗',
    'nav.contact': 'KONTAKT',
    'back.projects': 'PROJEKTE',
    'back.all': '← ALLE PROJEKTE',
    'btn.visit': 'LIVE-WEBSITE ANSEHEN',
    'btn.similar': 'ÄHNLICHES PROJEKT ANFRAGEN →',
    'btn.pricing': 'PAKETE & PREISE ↗',
    'deliv.kicker': '◊◊ UMSETZUNG',
    'deliv.title': 'WAS WIR UMGESETZT HABEN',
    'related.kicker': '◊◊ WEITER ENTDECKEN',
    'related.title': 'WEITERE ECHTE PROJEKTE',
    'related.all': 'ALLE ANSEHEN (5) →',
    'card.viewCase': 'DETAILS ANSEHEN →',
    'notfound.notice': 'Das gesuchte Projekt ist nicht mehr im Portfolio enthalten. Wir zeigen dir unser erstes Referenzprojekt.',
    'legal.aviso': 'IMPRESSUM',
    'legal.privacidad': 'DATENSCHUTZ',
    'legal.cookies': 'COOKIES',
  },
};

function getCurrentProject() {
  const rawSlug = new URLSearchParams(window.location.search).get('slug');
  const normalizedSlug = rawSlug === 'tacos-french-pere-garau' ? 'tacos-marrakech' : rawSlug;
  const found = PROJECTS.find((p) => p.slug === normalizedSlug);
  return {
    project: found || PROJECTS[0],
    notFound: Boolean(rawSlug && !found),
  };
}

function render() {
  const { project, notFound } = getCurrentProject();
  const dict = uiCopy[lang] || uiCopy.es;
  syncLangBadges(lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  const nfBanner = $('#cp-notfound-banner');
  if (nfBanner) nfBanner.hidden = !notFound;

  document.title = `${project.title} — MyNext by Musa`;
  $('#cp-meta-pill').textContent = `${project.sector[lang]} · ${project.location}`;
  $('#cp-title').textContent = project.title;
  $('#cp-summary').textContent = project.summary[lang];

  $('#cp-live-btn').href = project.url;
  $('#cp-wa-btn').href = `./reservar.html?proyecto=${encodeURIComponent(project.slug)}`;

  const coverMobile = $('#cp-cover-mobile');
  if (coverMobile) {
    coverMobile.srcset = project.imageMobile || project.image;
  }
  const cover = $('#cp-cover-img');
  cover.src = project.image;
  cover.width = project.imageW || 1280;
  cover.height = project.imageH || 800;
  cover.alt =
    lang === 'de'
      ? `${project.title} — Vorschau auf Desktop, Tablet und Smartphone`
      : lang === 'en'
        ? `${project.title} — Desktop, tablet & mobile preview`
        : `${project.title} — Vista en ordenador, tablet y móvil`;

  $('#cp-services').innerHTML = project.services[lang]
    .map((item) => `<li class="deliverable-card">${item}</li>`)
    .join('');

  const galSection = $('#cp-gallery-section');
  if (project.gallery && project.gallery.length > 0) {
    $('#cp-gallery-title').textContent = project.galleryTitle[lang];
    $('#cp-gallery-sub').textContent = project.gallerySub[lang];
    const galEl = $('#cp-gallery');
    galEl.innerHTML = project.gallery
      .map(
        (g, idx) => `
        <button type="button" class="case-gallery-item" data-zoom-idx="${idx}">
          <img src="${g.url}" alt="${g.caption[lang]}" width="${g.w || 900}" height="${g.h || 1200}" loading="lazy" />
          <span>${g.caption[lang]}</span>
        </button>
      `,
      )
      .join('');
    galEl.querySelectorAll('[data-zoom-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = project.gallery[Number(btn.getAttribute('data-zoom-idx'))];
        $('#zoom-img').src = g.url;
        $('#zoom-img').alt = g.caption[lang];
        $('#zoom-caption').textContent = g.caption[lang];
        $('#img-zoom-dialog')?.showModal();
      });
    });
    galSection.hidden = false;
  } else {
    galSection.hidden = true;
  }

  const testSection = $('#cp-testimonial-section');
  if (project.testimonial) {
    $('#cp-quote').textContent = `“${project.testimonial.quote[lang]}”`;
    $('#cp-quote-name').textContent = project.testimonial.name;
    $('#cp-quote-role').textContent = project.testimonial.role[lang];
    testSection.hidden = false;
  } else {
    testSection.hidden = true;
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);
  $('#cp-related').innerHTML = related
    .map(
      (p) => `
      <a href="./proyecto.html?slug=${p.slug}" class="case-card">
        <div class="case-card__media">
          ${renderProjectPicture(p, { eager: false, alt: p.title })}
        </div>
        <div class="case-card__tags">
          <span class="case-sector-pill">${p.sector[lang]}</span>
          <span class="case-result-pill">${p.result[lang]}</span>
        </div>
        <h3 class="case-card__title">${p.title}</h3>
        <p class="case-card__desc">${p.summary[lang]}</p>
        <div class="case-card__meta">
          <span class="case-card__btn">${dict['card.viewCase']}</span>
          <span class="case-card__loc">${p.location}</span>
        </div>
      </a>
    `,
    )
    .join('');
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
