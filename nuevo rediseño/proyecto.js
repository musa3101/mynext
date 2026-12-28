import {
  CONTACT,
  PROJECTS,
  $,
  $$,
  getSavedLang,
  setSavedLang,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  syncLangBadges,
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
    'back.projects': '← PROYECTOS',
    'back.all': '← TODOS LOS PROYECTOS',
    'btn.visit': 'VISITAR WEB EN VIVO',
    'btn.similar': 'QUIERO ALGO SIMILAR (WHATSAPP) →',
    'btn.pricing': 'VER PLANES Y PRECIOS ↗',
    'story.challengeLabel': '01 · EL RETO',
    'story.challengeTitle': '¿Qué necesitaba el negocio?',
    'story.solutionLabel': '02 · QUÉ HAY DETRÁS',
    'story.solutionTitle': 'Cómo lo resolvimos en MYNEXT',
    'deliv.kicker': '◊◊ TRABAJO REALIZADO',
    'deliv.title': 'TODO LO QUE SE HA HECHO EN ESTE PROYECTO',
    'tech.label': 'STACK & HERRAMIENTAS:',
    'related.kicker': '◊◊ SIGUE EXPLORANDO',
    'related.title': 'OTROS PROYECTOS REALES',
    'related.all': 'VER TODOS (10) →',
    'card.viewCase': 'VER QUÉ SE HIZO →',
  },
  en: {
    skip: 'Skip to main content',
    'nav.home': 'HOME',
    'nav.about': 'ABOUT ME',
    'nav.projects': 'MY PROJECTS',
    'nav.process': 'HOW I WORK',
    'nav.pricing': 'PRICING ↗',
    'nav.contact': 'CONTACT',
    'back.projects': '← PROJECTS',
    'back.all': '← ALL PROJECTS',
    'btn.visit': 'VISIT LIVE SITE',
    'btn.similar': 'I WANT SOMETHING SIMILAR (WHATSAPP) →',
    'btn.pricing': 'VIEW PLANS & PRICING ↗',
    'story.challengeLabel': '01 · THE CHALLENGE',
    'story.challengeTitle': 'What did the business need?',
    'story.solutionLabel': '02 · BEHIND THE SCENES',
    'story.solutionTitle': 'How we built it at MYNEXT',
    'deliv.kicker': '◊◊ REAL DELIVERABLES',
    'deliv.title': 'EVERYTHING BUILT FOR THIS PROJECT',
    'tech.label': 'STACK & TOOLS:',
    'related.kicker': '◊◊ KEEP EXPLORING',
    'related.title': 'OTHER REAL PROJECTS',
    'related.all': 'VIEW ALL (10) →',
    'card.viewCase': 'SEE WHAT WE BUILT →',
  },
};

function getCurrentProject() {
  const slug = new URLSearchParams(window.location.search).get('slug');
  return PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];
}

function render() {
  const project = getCurrentProject();
  const dict = uiCopy[lang];
  syncLangBadges(lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.title = `${project.title} — MyNext by Musa`;
  $('#cp-meta-pill').textContent = `${project.sector[lang]} · ${project.location}`;
  $('#cp-year').textContent = project.year;
  $('#cp-title').textContent = project.title;
  $('#cp-summary').textContent = project.summary[lang];

  $('#cp-live-btn').href = project.url;
  const waMsg =
    lang === 'es'
      ? `¡Hola Musa! He visto el caso de ${project.title} y me gustaría hacer algo similar para mi negocio.`
      : `Hi Musa! I saw the ${project.title} case study and would love something similar for my business.`;
  $('#cp-wa-btn').href = `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(waMsg)}`;

  const cover = $('#cp-cover-img');
  cover.src = project.image;
  cover.alt = project.title;

  $('#cp-stats').innerHTML = project.stats
    .map(
      (s) => `
      <div class="metric-item">
        <span class="metric-item__val">${s.value}</span>
        <strong class="metric-item__label">${s.label[lang]}</strong>
      </div>
    `,
    )
    .join('');

  $('#cp-challenge').textContent = project.challenge[lang];
  $('#cp-solution').textContent = project.solution[lang];

  $('#cp-deliverables').innerHTML = project.deliverables[lang]
    .map((item) => `<li class="deliverable-card">${item}</li>`)
    .join('');

  $('#cp-tech').innerHTML = project.tech
    .map((t) => `<span class="meta-pill">${t}</span>`)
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
          <img src="${g.url}" alt="${g.caption[lang]}" loading="lazy" />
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
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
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
  const toggleLang = () => {
    lang = lang === 'es' ? 'en' : 'es';
    setSavedLang(lang);
    render();
  };
  $('#lang-toggle')?.addEventListener('click', toggleLang);
  $('#lang-toggle-mobile')?.addEventListener('click', toggleLang);

  initThemeToggle();
  initSmartHeader();
  initDialogsAndDrawer();
  render();
});
