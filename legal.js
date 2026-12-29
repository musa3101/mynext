/* ==========================================================================
   MyNext by Musa — Legal Pages Controller (aviso-legal, privacidad, cookies)
   Reuses shared UI & ES/EN/DE helpers from ./data.js
   ========================================================================== */
import {
  $$,
  getSavedLang,
  initLangSwitcher,
  initThemeToggle,
  initSmartHeader,
  initDialogsAndDrawer,
  initScrollReveals,
  syncLangBadges,
} from './data.js';

let lang = getSavedLang();

const PAGE_META = {
  aviso: {
    es: {
      title: 'Aviso Legal — MyNext by Musa',
      description:
        'Aviso Legal de MyNext by Musa (Musa Abdul, DNI 55237858T) conforme al art. 10 de la LSSI-CE. Palma de Mallorca (Illes Balears), España.',
    },
    en: {
      title: 'Legal Notice — MyNext by Musa',
      description:
        'Legal Notice for MyNext by Musa (Musa Abdul, ID 55237858T) under Spanish LSSI-CE Art. 10. Palma de Mallorca (Illes Balears), Spain.',
    },
    de: {
      title: 'Impressum — MyNext by Musa',
      description:
        'Impressum von MyNext by Musa (Musa Abdul, DNI 55237858T) gemäß Art. 10 LSSI-CE. Palma de Mallorca (Illes Balears), Spanien.',
    },
  },
  privacidad: {
    es: {
      title: 'Política de Privacidad — MyNext by Musa',
      description:
        'Política de Privacidad de MyNext by Musa (Musa Abdul, DNI 55237858T). Cómo tratamos tus consultas y reservas de cita en nuestra plataforma de agenda de citas integrada conforme al RGPD y LOPDGDD.',
    },
    en: {
      title: 'Privacy Policy — MyNext by Musa',
      description:
        'Privacy Policy for MyNext by Musa (Musa Abdul, ID 55237858T). How we process direct inquiries and appointments booked via our embedded booking scheduler under GDPR and Spanish LOPDGDD.',
    },
    de: {
      title: 'Datenschutzerklärung — MyNext by Musa',
      description:
        'Datenschutzerklärung von MyNext by Musa (Musa Abdul, DNI 55237858T). Wie wir Anfragen und Termine über unsere integrierte Terminbuchungsplattform gemäß DSGVO und LOPDGDD verarbeiten.',
    },
  },
  cookies: {
    es: {
      title: 'Política de Cookies — MyNext by Musa',
      description:
        'Política de Cookies y almacenamiento técnico de MyNext by Musa. Cero cookies publicitarias: solo preferencias técnicas en el navegador y cookies técnicas de la plataforma de agenda de citas integrada.',
    },
    en: {
      title: 'Cookie Policy — MyNext by Musa',
      description:
        'Cookie & local storage Policy for MyNext by Musa. Zero behavioral ad cookies: only technical browser preferences and technical cookies from our embedded booking scheduler when booking.',
    },
    de: {
      title: 'Cookie-Richtlinie — MyNext by Musa',
      description:
        'Cookie- und Speicher-Richtlinie von MyNext by Musa. Keine Werbe-Cookies: nur technische Browsereinstellungen und technische Cookies der integrierten Terminbuchungsplattform bei der Buchung.',
    },
  },
};

const COPY = {
  es: {
    skip: 'Saltar al contenido principal',
    'nav.home': 'INICIO',
    'nav.about': 'SOBRE MÍ',
    'nav.projects': 'MIS PROYECTOS',
    'nav.process': 'CÓMO TRABAJO',
    'nav.pricing': 'PRECIOS',
    'nav.contact': 'CONTACTO',
    'back.home': 'VOLVER A INICIO',
    'legal.backHome': '← VOLVER A INICIO',
    'legal.badge': 'TRANSPARENCIA LEGAL',
    'legal.updated': 'VIGENTE · 2026',
    'legal.nav.aviso': 'AVISO LEGAL',
    'legal.nav.privacidad': 'PRIVACIDAD',
    'legal.nav.cookies': 'COOKIES',
    'legal.contact.kicker': '06 · CONTACTO DIRECTO',
    'legal.contact.title': '¿Tienes alguna duda legal?',
    'legal.contact.body':
      'Puedes escribir directamente a <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> o <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>, o llamar al <a href="tel:+34673109486">+34 673 109 486</a>.',
    'legal.cta.book': 'RESERVAR CONSULTA',
    'legal.footer.copy':
      '© 2026 MyNext by Musa · Musa Abdul · Palma de Mallorca (Illes Balears), España',
    'legal.footer.book': 'RESERVAR CITA',

    /* Aviso Legal */
    'aviso.kicker': '◊◊ LSSI-CE ARTÍCULO 10 · INFORMACIÓN GENERAL',
    'aviso.title': 'AVISO LEGAL',
    'aviso.lead':
      'Datos identificativos del titular, objeto de este portfolio personal y condiciones de acceso, propiedad intelectual y legislación aplicable.',
    'aviso.s1.kicker': '01 · TITULARIDAD (LSSI-CE ART. 10)',
    'aviso.s1.title': 'Datos del titular del sitio web',
    'aviso.s1.p1':
      'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa que el sitio web <strong>https://mynextbymusa.com</strong> pertenece a:',
    'aviso.s1.li1': '<strong>Titular:</strong> Musa Abdul (persona física).',
    'aviso.s1.li2': '<strong>DNI:</strong> 55237858T.',
    'aviso.s1.li3': '<strong>Actividad:</strong> Portfolio personal de diseño y desarrollo web.',
    'aviso.s1.li4': '<strong>Ubicación:</strong> Palma de Mallorca (Illes Balears), España.',
    'aviso.s1.li5':
      '<strong>Correos de contacto:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> y <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'aviso.s1.li6': '<strong>Teléfono:</strong> <a href="tel:+34673109486">+34 673 109 486</a>.',
    'aviso.s2.kicker': '02 · OBJETO Y ACCESO',
    'aviso.s2.title': 'Objeto del sitio y uso responsable',
    'aviso.s2.p1':
      'El presente sitio web tiene carácter informativo y de contacto profesional: muestra el portfolio personal de diseño y desarrollo web de Musa Abdul bajo la marca MyNext by Musa, presenta casos de estudio, tarifas orientativas y permite solicitar una primera consulta o contactar directamente por correo electrónico o teléfono.',
    'aviso.s2.p2':
      'El acceso y navegación por el sitio atribuyen la condición de usuario e implican un uso diligente, lícito y respetuoso con la normativa vigente, la buena fe y los derechos de terceros, absteniéndose de realizar acciones que dañen, sobrecarguen o alteren el funcionamiento normal de la web.',
    'aviso.s3.kicker': '03 · PROPIEDAD INTELECTUAL',
    'aviso.s3.title': 'Propiedad intelectual e industrial',
    'aviso.s3.p1':
      'Todos los elementos propios de este sitio —incluidos el diseño visual, arquitectura, textos, logotipos e isotipos de MyNext by Musa— pertenecen a Musa Abdul o cuentan con licencia legítima para su uso. Queda prohibida su reproducción, distribución o transformación con fines comerciales sin autorización previa y expresa.',
    'aviso.s3.p2':
      'Las marcas, nombres comerciales y capturas pertenecientes a clientes o proyectos mostrados en el portfolio figuran únicamente a título demostrativo de los trabajos realizados y pertenecen a sus respectivos titulares.',
    'aviso.s4.kicker': '04 · RESPONSABILIDAD Y ENLACES',
    'aviso.s4.title': 'Exclusión de garantías y enlaces externos',
    'aviso.s4.p1':
      'El titular procura mantener el sitio actualizado y disponible de forma continua, aunque no garantiza la ausencia absoluta de interrupciones técnicas, errores puntuales o fallos ajenos derivados de redes de telecomunicaciones o servicios externos.',
    'aviso.s4.p2':
      'Esta web puede incluir enlaces a páginas de proyectos de clientes o herramientas de terceros (como la plataforma de agenda de citas integrada). El titular no ejerce control editorial sobre los contenidos o políticas de dichos sitios externos ni asume responsabilidad por su disponibilidad o contenido posterior.',
    'aviso.s5.kicker': '05 · LEGISLACIÓN APLICABLE',
    'aviso.s5.title': 'Normativa vigente y jurisdicción',
    'aviso.s5.p1':
      'Las presentes condiciones y cualquier relación derivada del acceso o uso de https://mynextbymusa.com se rigen íntegramente por la legislación española vigente.',
    'aviso.s5.p2':
      'Para la resolución de cualquier controversia que pudiera surgir respecto a la interpretación o aplicación de este Aviso Legal, las partes se someterán a los juzgados y tribunales que correspondan conforme a Derecho en España.',

    /* Privacidad */
    'priv.kicker': '◊◊ RGPD · LOPDGDD · PROTECCIÓN DE DATOS',
    'priv.title': 'POLÍTICA DE PRIVACIDAD',
    'priv.lead':
      'Información clara y honesta sobre cómo tratamos los datos personales que compartes al escribirnos o al reservar una cita mediante nuestra plataforma de agenda de citas integrada.',
    'priv.s1.kicker': '01 · RESPONSABLE DEL TRATAMIENTO',
    'priv.s1.title': '¿Quién trata tus datos?',
    'priv.s1.li1':
      '<strong>Responsable:</strong> Musa Abdul (titular persona física de MyNext by Musa).',
    'priv.s1.li2': '<strong>DNI:</strong> 55237858T.',
    'priv.s1.li3': '<strong>Ubicación:</strong> Palma de Mallorca (Illes Balears), España.',
    'priv.s1.li4':
      '<strong>Correos de privacidad y contacto:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> y <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s1.li5':
      '<strong>Teléfono:</strong> <a href="tel:+34673109486">+34 673 109 486</a> · Sitio web: <strong>https://mynextbymusa.com</strong>.',
    'priv.s2.kicker': '02 · DATOS Y FINALIDAD',
    'priv.s2.title': '¿Qué datos recogemos y para qué?',
    'priv.s2.p1':
      'Únicamente tratamos los datos identificativos y de contacto (nombre, correo electrónico, teléfono y detalles de tu consulta o negocio) que tú nos facilitas de forma directa y voluntaria cuando:',
    'priv.s2.li1':
      'Nos escribes mediante el formulario de contacto de la web, correo electrónico o llamada telefónica para solicitar información o presupuesto.',
    'priv.s2.li2':
      'Reservas una primera consulta gratuita a través de nuestra <strong>plataforma de agenda de citas integrada</strong> (<a href="https://cal.com/mynextbymusa/primera-consulta-mynext" target="_blank" rel="noopener noreferrer">enlace de agenda</a>) para coordinar fecha, hora y detalles de la videollamada.',
    'priv.s3.kicker': '03 · BASE LEGAL (LEGITIMACIÓN)',
    'priv.s3.title': '¿Por qué podemos tratar tus datos?',
    'priv.s3.li1':
      '<strong>Consentimiento del interesado (art. 6.1.a RGPD):</strong> al enviarnos voluntariamente una consulta o aceptar la casilla de privacidad en el formulario.',
    'priv.s3.li2':
      '<strong>Medidas precontractuales o contractuales (art. 6.1.b RGPD):</strong> cuando solicitas presupuesto, reservas una primera consulta o iniciamos un proyecto de diseño y desarrollo web.',
    'priv.s4.kicker': '04 · CONSERVACIÓN',
    'priv.s4.title': '¿Cuánto tiempo guardamos tus datos?',
    'priv.s4.p1':
      'Conservaremos tus datos únicamente durante el tiempo imprescindible para responder a tu consulta, gestionar la cita reservada o mantener la relación profesional si decides contratar un servicio.',
    'priv.s4.p2':
      'Una vez finalizada dicha finalidad, los datos se suprimirán o permanecerán debidamente bloqueados únicamente durante los plazos de prescripción legal aplicables en España.',
    'priv.s5.kicker': '05 · DESTINATARIOS',
    'priv.s5.title': '¿Con quién se comparten tus datos?',
    'priv.s5.p1':
      'No vendemos, alquilamos ni cedemos tus datos personales a terceros con fines comerciales o publicitarios.',
    'priv.s5.p2':
      'Solo intervienen como encargados o proveedores técnicos estrictamente necesarios nuestra infraestructura de correo electrónico y la <strong>plataforma de agenda de citas integrada</strong> cuando reservas una cita en la <a href="./reservar.html">página de reservas</a>, sujetos a garantías adecuadas de seguridad y confidencialidad.',
    'priv.s6.kicker': '06 · TUS DERECHOS Y AEPD',
    'priv.s6.title': '¿Cómo puedes ejercer tus derechos?',
    'priv.s6.p1':
      'Puedes ejercer en cualquier momento tus derechos de <strong>acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad</strong>, así como retirar tu consentimiento, escribiendo a <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> o <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s6.p2':
      'Si consideras que el tratamiento no se ajusta a la normativa, también tienes derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>.',

    /* Cookies */
    'cook.kicker': '◊◊ LSSI-CE ARTÍCULO 22.2 · ALMACENAMIENTO TÉCNICO',
    'cook.title': 'POLÍTICA DE COOKIES',
    'cook.lead':
      'Política honesta: cero publicidad comportamental, cero rastreo oculto. Solo memoria técnica local para recordar tus preferencias y cookies técnicas de la plataforma de agenda de citas integrada cuando reservas.',
    'cook.s1.kicker': '01 · ALMACENAMIENTO LOCAL TÉCNICO',
    'cook.s1.title': 'Preferencias técnicas en el navegador',
    'cook.s1.p1':
      'En la web principal (https://mynextbymusa.com) no utilizamos cookies publicitarias ni analíticas invasivas. Empleamos únicamente almacenamiento técnico local y de sesión del navegador, estrictamente necesario para recordar tus preferencias de uso:',
    'cook.s1.li1':
      '<code>mynext-v3-theme</code> (localStorage) — Guarda tu elección visual de modo Día / Noche (<code>light</code> / <code>dark</code>). Sin perfilado ni caducidad publicitaria.',
    'cook.s1.li2':
      '<code>mynext-v3-lang</code> (localStorage) — Guarda tu preferencia de idioma (<code>es</code> / <code>en</code> / <code>de</code>) al navegar entre páginas y sincroniza pestañas abiertas.',
    'cook.s1.li3':
      '<code>mynext-v3-filter</code> (localStorage) — Recuerda el último filtro de proyectos seleccionado (<code>all</code>, <code>restauracion</code> o <code>negocios</code>).',
    'cook.s1.li4':
      '<code>mynext-v3-contact-draft</code> (sessionStorage) — Guarda temporalmente tu borrador del formulario de contacto (nombre, correo y mensaje) mientras navegas y se borra automáticamente al enviarlo.',
    'cook.s2.kicker': '02 · COOKIES TÉCNICAS DE AGENDA',
    'cook.s2.title': 'Calendario de la página de reservas',
    'cook.s2.p1':
      'Únicamente cuando accedes e interactúas con la <strong>plataforma de agenda de citas integrada</strong> en la <a href="./reservar.html">página de reservas</a>, dicho servicio puede establecer cookies técnicas propias necesarias para mostrar tu zona horaria, gestionar la sesión de reserva y proteger el formulario frente a abusos automatizados.',
    'cook.s2.p2':
      'Puedes consultar la <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad del proveedor de agenda</a> o reservar escribiendo directamente a <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> si prefieres no cargar el calendario integrado.',
    'cook.s3.kicker': '03 · COMPROMISO CERO PUBLICIDAD',
    'cook.s3.title': 'Cero cookies de publicidad comportamental',
    'cook.s3.p1':
      'MyNext by Musa no instala píxeles de seguimiento comercial, redes publicitarias de retargeting ni cookies de publicidad comportamental en ninguna de sus páginas.',
    'cook.s3.p2':
      'Por este motivo, el almacenamiento técnico de preferencias de diseño, idioma, filtro y borrador temporal está exento de consentimiento publicitario conforme al art. 22.2 de la LSSI-CE y las guías de la AEPD.',
    'cook.s4.kicker': '04 · GESTIÓN EN NAVEGADORES',
    'cook.s4.title': 'Cómo gestionar o borrar cookies',
    'cook.s4.p1':
      'Puedes permitir, bloquear o eliminar en cualquier momento tanto las cookies como los datos guardados localmente desde la configuración de tu navegador:',
    'cook.s4.li1':
      '<strong>Safari:</strong> <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">ayuda de Safari</a>',
    'cook.s4.li2':
      '<strong>Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647?hl=es" target="_blank" rel="noopener noreferrer">ayuda de Chrome</a>',
    'cook.s4.li3':
      '<strong>Firefox:</strong> <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer">ayuda de Firefox</a>',
    'cook.s4.li4':
      '<strong>Edge:</strong> <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">ayuda de Edge</a>',
    'cook.s5.kicker': '05 · CONTACTO Y DOCUMENTOS',
    'cook.s5.title': 'Responsable y consultas',
    'cook.s5.p1':
      'Titular: <strong>Musa Abdul</strong> (DNI 55237858T) · Palma de Mallorca (Illes Balears), España. Escríbenos a <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> o <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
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
    'legal.backHome': '← BACK TO HOME',
    'legal.badge': 'LEGAL TRANSPARENCY',
    'legal.updated': 'EFFECTIVE · 2026',
    'legal.nav.aviso': 'LEGAL NOTICE',
    'legal.nav.privacidad': 'PRIVACY',
    'legal.nav.cookies': 'COOKIES',
    'legal.contact.kicker': '06 · DIRECT CONTACT',
    'legal.contact.title': 'Have a legal question?',
    'legal.contact.body':
      'Write directly to <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> or <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>, or call <a href="tel:+34673109486">+34 673 109 486</a>.',
    'legal.cta.book': 'BOOK CONSULTATION',
    'legal.footer.copy':
      '© 2026 MyNext by Musa · Musa Abdul · Palma de Mallorca (Illes Balears), Spain',
    'legal.footer.book': 'BOOK A CALL',

    /* Legal Notice */
    'aviso.kicker': '◊◊ SPANISH LSSI-CE ARTICLE 10 · GENERAL INFORMATION',
    'aviso.title': 'LEGAL NOTICE',
    'aviso.lead':
      'Identification details of the owner, purpose of this personal portfolio, conditions of access, intellectual property, and applicable Spanish law.',
    'aviso.s1.kicker': '01 · OWNERSHIP (LSSI-CE ART. 10)',
    'aviso.s1.title': 'Website owner details',
    'aviso.s1.p1':
      'Pursuant to Article 10 of Spanish Law 34/2002 (LSSI-CE), the website <strong>https://mynextbymusa.com</strong> is owned and operated by:',
    'aviso.s1.li1': '<strong>Owner:</strong> Musa Abdul (individual / natural person).',
    'aviso.s1.li2': '<strong>National ID (DNI):</strong> 55237858T.',
    'aviso.s1.li3': '<strong>Activity:</strong> Personal web design and development portfolio.',
    'aviso.s1.li4': '<strong>Location:</strong> Palma de Mallorca (Illes Balears), Spain.',
    'aviso.s1.li5':
      '<strong>Contact emails:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> and <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'aviso.s1.li6': '<strong>Phone:</strong> <a href="tel:+34673109486">+34 673 109 486</a>.',
    'aviso.s2.kicker': '02 · PURPOSE & ACCESS',
    'aviso.s2.title': 'Site purpose and responsible use',
    'aviso.s2.p1':
      'This website is informational and for direct professional contact: it showcases Musa Abdul’s personal web design and development portfolio under the MyNext by Musa brand, presents case studies and transparent pricing, and lets visitors request a first consultation or reach out by email or phone.',
    'aviso.s2.p2':
      'Accessing and browsing this website grants user status and requires lawful, diligent use in good faith, respecting applicable law and third-party rights and refraining from any action that could damage, overload, or impair normal operation.',
    'aviso.s3.kicker': '03 · INTELLECTUAL PROPERTY',
    'aviso.s3.title': 'Intellectual & industrial property',
    'aviso.s3.p1':
      'All original elements of this site—including visual design, structure, copy, logos, and MyNext by Musa marks—belong to Musa Abdul or are used under valid license. Commercial reproduction, distribution, or modification without prior express permission is prohibited.',
    'aviso.s3.p2':
      'Client brands, trade names, and screenshots displayed in the portfolio are shown strictly to illustrate completed work and remain the property of their respective owners.',
    'aviso.s4.kicker': '04 · LIABILITY & EXTERNAL LINKS',
    'aviso.s4.title': 'Disclaimer and external links',
    'aviso.s4.p1':
      'The owner strives to keep the website up to date and available, though uninterrupted availability or the absence of occasional technical issues caused by telecommunications networks or external providers cannot be guaranteed.',
    'aviso.s4.p2':
      'This site may link to client websites or third-party tools (such as our embedded booking scheduler). The owner has no editorial control over external websites or their policies and assumes no liability for their availability or subsequent content.',
    'aviso.s5.kicker': '05 · GOVERNING LAW',
    'aviso.s5.title': 'Applicable law and jurisdiction',
    'aviso.s5.p1':
      'These terms and any relationship arising from accessing or using https://mynextbymusa.com are governed exclusively by applicable Spanish law.',
    'aviso.s5.p2':
      'Any dispute concerning the interpretation or enforcement of this Legal Notice shall be submitted to the competent courts and tribunals in Spain in accordance with the law.',

    /* Privacy Policy */
    'priv.kicker': '◊◊ GDPR · SPANISH LOPDGDD · DATA PROTECTION',
    'priv.title': 'PRIVACY POLICY',
    'priv.lead':
      'Clear and honest information about how we handle personal data you share when contacting us or booking an appointment via our embedded booking scheduler.',
    'priv.s1.kicker': '01 · DATA CONTROLLER',
    'priv.s1.title': 'Who processes your data?',
    'priv.s1.li1':
      '<strong>Controller:</strong> Musa Abdul (individual owner of MyNext by Musa).',
    'priv.s1.li2': '<strong>National ID (DNI):</strong> 55237858T.',
    'priv.s1.li3': '<strong>Location:</strong> Palma de Mallorca (Illes Balears), Spain.',
    'priv.s1.li4':
      '<strong>Privacy & contact emails:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> and <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s1.li5':
      '<strong>Phone:</strong> <a href="tel:+34673109486">+34 673 109 486</a> · Website: <strong>https://mynextbymusa.com</strong>.',
    'priv.s2.kicker': '02 · DATA & PURPOSE',
    'priv.s2.title': 'What data we collect and why',
    'priv.s2.p1':
      'We only process the identifying and contact details (name, email, phone number, and project inquiry details) that you provide directly and voluntarily when you:',
    'priv.s2.li1':
      'Contact us via the website form, email, or phone call to request information or a project quote.',
    'priv.s2.li2':
      'Schedule a free first consultation through our <strong>embedded booking scheduler</strong> (<a href="https://cal.com/mynextbymusa/primera-consulta-mynext" target="_blank" rel="noopener noreferrer">booking link</a>) to coordinate date, time, and call details.',
    'priv.s3.kicker': '03 · LEGAL BASIS',
    'priv.s3.title': 'Legal grounds for processing',
    'priv.s3.li1':
      '<strong>Your consent (Art. 6(1)(a) GDPR):</strong> when you voluntarily send an inquiry or accept the privacy checkbox in the contact form.',
    'priv.s3.li2':
      '<strong>Pre-contractual or contractual steps (Art. 6(1)(b) GDPR):</strong> when you request a quote, book a first consultation, or start a web design and development project.',
    'priv.s4.kicker': '04 · RETENTION',
    'priv.s4.title': 'How long we keep your data',
    'priv.s4.p1':
      'We retain your data only for as long as necessary to answer your inquiry, manage your scheduled consultation, or support an active professional relationship.',
    'priv.s4.p2':
      'Once that purpose ends, data are deleted or kept securely blocked solely for the statutory limitation periods applicable in Spain.',
    'priv.s5.kicker': '05 · RECIPIENTS',
    'priv.s5.title': 'Who receives your data?',
    'priv.s5.p1':
      'We never sell, rent, or transfer your personal data to third parties for commercial or advertising purposes.',
    'priv.s5.p2':
      'Only strictly necessary technical providers—our email infrastructure and our <strong>embedded booking scheduler</strong> when you book an appointment on the <a href="./reservar.html">booking page</a>—process data on our behalf under appropriate security and confidentiality safeguards.',
    'priv.s6.kicker': '06 · YOUR RIGHTS & AEPD',
    'priv.s6.title': 'How to exercise your rights',
    'priv.s6.p1':
      'At any time you may exercise your rights of <strong>access, rectification, erasure, objection, restriction of processing, and data portability</strong>, or withdraw consent, by emailing <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> or <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s6.p2':
      'If you believe your data rights have not been respected, you also have the right to lodge a complaint with the <strong>Spanish Data Protection Agency (AEPD)</strong> at <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>.',

    /* Cookie Policy */
    'cook.kicker': '◊◊ LSSI-CE ARTICLE 22.2 · TECHNICAL STORAGE',
    'cook.title': 'COOKIE POLICY',
    'cook.lead':
      'An honest policy: zero behavioral advertising, zero hidden trackers. Only local technical storage for your preferences, plus technical cookies from the embedded booking scheduler when booking.',
    'cook.s1.kicker': '01 · TECHNICAL LOCAL STORAGE',
    'cook.s1.title': 'Technical preferences in your browser',
    'cook.s1.p1':
      'On the main website (https://mynextbymusa.com), we do not use advertising or invasive analytics cookies. We rely solely on technical browser storage, strictly necessary to remember your preferences:',
    'cook.s1.li1':
      '<code>mynext-v3-theme</code> (localStorage) — Stores your Day / Night theme preference (<code>light</code> / <code>dark</code>). No profiling and no advertising expiration.',
    'cook.s1.li2':
      '<code>mynext-v3-lang</code> (localStorage) — Stores your language preference (<code>es</code> / <code>en</code> / <code>de</code>) across pages and syncs open tabs.',
    'cook.s1.li3':
      '<code>mynext-v3-filter</code> (localStorage) — Remembers the last selected project filter (<code>all</code>, <code>restauracion</code>, or <code>negocios</code>).',
    'cook.s1.li4':
      '<code>mynext-v3-contact-draft</code> (sessionStorage) — Temporarily keeps your contact form draft (name, email, and message) while browsing and clears automatically upon submission.',
    'cook.s2.kicker': '02 · SCHEDULER TECHNICAL COOKIES',
    'cook.s2.title': 'Calendar on the booking page',
    'cook.s2.p1':
      'Only when you open and interact with our <strong>embedded booking scheduler</strong> on the <a href="./reservar.html">booking page</a>, that service may set its own technical cookies required to detect your timezone, manage the booking session, and protect against automated abuse.',
    'cook.s2.p2':
      'You can review the <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">booking platform privacy policy</a> or book directly by emailing <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> if you prefer not to load the scheduler.',
    'cook.s3.kicker': '03 · ZERO ADVERTISING COMMITMENT',
    'cook.s3.title': 'Zero behavioral advertising cookies',
    'cook.s3.p1':
      'MyNext by Musa does not install marketing tracking pixels, ad-retargeting networks, or behavioral advertising cookies on any page.',
    'cook.s3.p2':
      'Accordingly, storing technical theme, language, filter, and temporary draft preferences is exempt from ad-consent banners under Article 22.2 of Spanish LSSI-CE and AEPD guidance.',
    'cook.s4.kicker': '04 · BROWSER CONTROLS',
    'cook.s4.title': 'How to manage or delete cookies',
    'cook.s4.p1':
      'You can allow, block, or clear both cookies and locally stored data at any time through your browser settings:',
    'cook.s4.li1':
      '<strong>Safari:</strong> <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari Help</a>',
    'cook.s4.li2':
      '<strong>Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647?hl=en" target="_blank" rel="noopener noreferrer">Chrome Help</a>',
    'cook.s4.li3':
      '<strong>Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">Firefox Help</a>',
    'cook.s4.li4':
      '<strong>Edge:</strong> <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Edge Help</a>',
    'cook.s5.kicker': '05 · CONTACT & DOCUMENTS',
    'cook.s5.title': 'Controller & inquiries',
    'cook.s5.p1':
      'Owner: <strong>Musa Abdul</strong> (ID 55237858T) · Palma de Mallorca (Illes Balears), Spain. Email us at <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> or <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
  },
  de: {
    skip: 'Zum Hauptinhalt springen',
    'nav.home': 'START',
    'nav.about': 'ÜBER MICH',
    'nav.projects': 'PROJEKTE',
    'nav.process': 'ABLAUF',
    'nav.pricing': 'PREISE',
    'nav.contact': 'KONTAKT',
    'back.home': 'ZURÜCK ZUR STARTSEITE',
    'legal.backHome': '← ZURÜCK ZUR STARTSEITE',
    'legal.badge': 'RECHTLICHE TRANSPARENZ',
    'legal.updated': 'STAND · 2026',
    'legal.nav.aviso': 'IMPRESSUM',
    'legal.nav.privacidad': 'DATENSCHUTZ',
    'legal.nav.cookies': 'COOKIES',
    'legal.contact.kicker': '06 · DIREKTER KONTAKT',
    'legal.contact.title': 'Haben Sie eine rechtliche Frage?',
    'legal.contact.body':
      'Schreiben Sie direkt an <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> oder <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>, oder rufen Sie an unter <a href="tel:+34673109486">+34 673 109 486</a>.',
    'legal.cta.book': 'BERATUNG BUCHEN',
    'legal.footer.copy':
      '© 2026 MyNext by Musa · Musa Abdul · Palma de Mallorca (Illes Balears), Spanien',
    'legal.footer.book': 'TERMIN BUCHEN',

    /* Impressum */
    'aviso.kicker': '◊◊ SPANISCHES LSSI-CE ARTIKEL 10 · ALLGEMEINE ANGABEN',
    'aviso.title': 'IMPRESSUM',
    'aviso.lead':
      'Angaben zum Betreiber, Zweck dieses persönlichen Portfolios, Nutzungsbedingungen, Urheberrecht und anwendbares spanisches Recht.',
    'aviso.s1.kicker': '01 · ANBIETERKENNZEICHNUNG (LSSI-CE ART. 10)',
    'aviso.s1.title': 'Angaben zum Website-Betreiber',
    'aviso.s1.p1':
      'Gemäß Artikel 10 des spanischen Gesetzes 34/2002 (LSSI-CE) wird mitgeteilt, dass die Website <strong>https://mynextbymusa.com</strong> betrieben wird von:',
    'aviso.s1.li1': '<strong>Betreiber:</strong> Musa Abdul (natürliche Person).',
    'aviso.s1.li2': '<strong>Ausweisnummer (DNI):</strong> 55237858T.',
    'aviso.s1.li3': '<strong>Tätigkeit:</strong> Persönliches Portfolio für Webdesign und Entwicklung.',
    'aviso.s1.li4': '<strong>Standort:</strong> Palma de Mallorca (Illes Balears), Spanien.',
    'aviso.s1.li5':
      '<strong>Kontakt-E-Mail:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> und <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'aviso.s1.li6': '<strong>Telefon:</strong> <a href="tel:+34673109486">+34 673 109 486</a>.',
    'aviso.s2.kicker': '02 · ZWECK & NUTZUNG',
    'aviso.s2.title': 'Zweck der Website und verantwortungsvolle Nutzung',
    'aviso.s2.p1':
      'Diese Website dient der Information und direkten geschäftlichen Kontaktaufnahme: Sie präsentiert das persönliche Webdesign-Portfolio von Musa Abdul unter der Marke MyNext by Musa, zeigt Fallstudien und transparente Preise und ermöglicht die Anfrage eines Erstgesprächs per E-Mail oder Telefon.',
    'aviso.s2.p2':
      'Mit dem Zugriff auf die Website verpflichten sich Besucher zu einer rechtmäßigen, sorgfältigen und fairen Nutzung unter Beachtung geltender Gesetze und Rechte Dritter.',
    'aviso.s3.kicker': '03 · GEISTIGES EIGENTUM',
    'aviso.s3.title': 'Urheber- und Markenrecht',
    'aviso.s3.p1':
      'Alle eigenen Inhalte dieser Website — einschließlich Design, Aufbau, Texten, Logos und Zeichen von MyNext by Musa — gehören Musa Abdul oder werden rechtmäßig lizenziert genutzt. Eine kommerzielle Vervielfältigung, Verbreitung oder Änderung ohne vorherige ausdrückliche Genehmigung ist untersagt.',
    'aviso.s3.p2':
      'Kundenmarken, Handelsnamen und Projektansichten im Portfolio dienen ausschließlich der Darstellung realisierter Arbeiten und bleiben Eigentum der jeweiligen Rechteinhaber.',
    'aviso.s4.kicker': '04 · HAFTUNG & EXTERNE LINKS',
    'aviso.s4.title': 'Haftungsausschluss und externe Verweise',
    'aviso.s4.p1':
      'Der Betreiber bemüht sich um eine aktuelle und durchgängig erreichbare Website, kann jedoch keine absolute Fehlerfreiheit oder unterbrechungsfreie Verfügbarkeit externer Netze und Dienste garantieren.',
    'aviso.s4.p2':
      'Diese Website kann Links zu Kundenprojekten oder externen Diensten (wie unserer integrierten Terminbuchungsplattform) enthalten. Auf Inhalte oder Datenschutzrichtlinien dieser externen Seiten besteht kein redaktioneller Einfluss.',
    'aviso.s5.kicker': '05 · ANWENDBARES RECHT',
    'aviso.s5.title': 'Geltendes Recht und Gerichtsstand',
    'aviso.s5.p1':
      'Diese Bedingungen sowie sämtliche Rechtsbeziehungen aus der Nutzung von https://mynextbymusa.com unterliegen ausschließlich spanischem Recht.',
    'aviso.s5.p2':
      'Für etwaige Streitigkeiten im Zusammenhang mit der Auslegung oder Anwendung dieses Impressums sind die nach spanischem Recht zuständigen Gerichte maßgeblich.',

    /* Datenschutz */
    'priv.kicker': '◊◊ DSGVO · LOPDGDD · DATENSCHUTZ',
    'priv.title': 'DATENSCHUTZERKLÄRUNG',
    'priv.lead':
      'Klare und transparente Informationen darüber, wie wir personenbezogene Daten verarbeiten, die Sie uns bei einer Anfrage oder Terminbuchung über unsere integrierte Terminbuchungsplattform mitteilen.',
    'priv.s1.kicker': '01 · VERANTWORTLICHER',
    'priv.s1.title': 'Wer verarbeitet Ihre Daten?',
    'priv.s1.li1':
      '<strong>Verantwortlicher:</strong> Musa Abdul (Betreiber von MyNext by Musa).',
    'priv.s1.li2': '<strong>Ausweisnummer (DNI):</strong> 55237858T.',
    'priv.s1.li3': '<strong>Standort:</strong> Palma de Mallorca (Illes Balears), Spanien.',
    'priv.s1.li4':
      '<strong>Datenschutz & Kontakt:</strong> <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> und <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s1.li5':
      '<strong>Telefon:</strong> <a href="tel:+34673109486">+34 673 109 486</a> · Website: <strong>https://mynextbymusa.com</strong>.',
    'priv.s2.kicker': '02 · DATEN & ZWECK',
    'priv.s2.title': 'Welche Daten wir erheben und wofür',
    'priv.s2.p1':
      'Wir verarbeiten ausschließlich die Identifikations- und Kontaktdaten (Name, E-Mail, Telefonnummer und Projektangaben), die Sie uns freiwillig und direkt bereitstellen, wenn Sie:',
    'priv.s2.li1':
      'uns über das Kontaktformular, per E-Mail oder telefonisch kontaktieren, um Informationen oder ein Angebot anzufordern.',
    'priv.s2.li2':
      'über unsere <strong>integrierte Terminbuchungsplattform</strong> (<a href="https://cal.com/mynextbymusa/primera-consulta-mynext" target="_blank" rel="noopener noreferrer">Buchungslink</a>) ein kostenloses Erstgespräch vereinbaren, um Datum, Uhrzeit und Videocall-Details abzustimmen.',
    'priv.s3.kicker': '03 · RECHTSGRUNDLAGE',
    'priv.s3.title': 'Rechtsgrundlagen der Verarbeitung',
    'priv.s3.li1':
      '<strong>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO):</strong> wenn Sie freiwillig eine Anfrage senden oder der Datenschutzerklärung im Formular zustimmen.',
    'priv.s3.li2':
      '<strong>Vorvertragliche oder vertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO):</strong> wenn Sie ein Angebot anfordern, ein Erstgespräch buchen oder ein Projekt starten.',
    'priv.s4.kicker': '04 · SPEICHERDAUER',
    'priv.s4.title': 'Wie lange wir Ihre Daten speichern',
    'priv.s4.p1':
      'Wir speichern Ihre Daten nur so lange, wie es zur Beantwortung Ihrer Anfrage, zur Durchführung des vereinbarten Termins oder im Rahmen einer aktiven Geschäftsbeziehung erforderlich ist.',
    'priv.s4.p2':
      'Nach Wegfall dieses Zwecks werden die Daten gelöscht oder ausschließlich für die in Spanien geltenden gesetzlichen Aufbewahrungs- und Verjährungsfristen gesperrt.',
    'priv.s5.kicker': '05 · EMPFÄNGER',
    'priv.s5.title': 'Wer erhält Ihre Daten?',
    'priv.s5.p1':
      'Wir verkaufen, vermieten oder übermitteln Ihre personenbezogenen Daten niemals zu Werbe- oder Marketingzwecken an Dritte.',
    'priv.s5.p2':
      'Nur zwingend erforderliche technische Dienstleister — unsere E-Mail-Infrastruktur und die <strong>integrierte Terminbuchungsplattform</strong> bei einer Buchung über die <a href="./reservar.html">Buchungsseite</a> — verarbeiten Daten unter geeigneten Sicherheits- und Vertraulichkeitsgarantien.',
    'priv.s6.kicker': '06 · IHRE RECHTE & AEPD',
    'priv.s6.title': 'So machen Sie Ihre Rechte geltend',
    'priv.s6.p1':
      'Sie können jederzeit Ihre Rechte auf <strong>Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung der Verarbeitung und Datenübertragbarkeit</strong> ausüben oder eine Einwilligung widerrufen: <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> oder <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
    'priv.s6.p2':
      'Zudem haben Sie das Recht, Beschwerde bei der spanischen Datenschutzbehörde <strong>AEPD</strong> unter <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a> einzulegen.',

    /* Cookie-Richtlinie */
    'cook.kicker': '◊◊ LSSI-CE ARTIKEL 22.2 · TECHNISCHE SPEICHERUNG',
    'cook.title': 'COOKIE-RICHTLINIE',
    'cook.lead':
      'Eine ehrliche Richtlinie: keine verhaltensbasierte Werbung, kein verstecktes Tracking. Nur technischer Browserspeicher für Ihre Einstellungen sowie technische Cookies der integrierten Terminbuchungsplattform bei einer Buchung.',
    'cook.s1.kicker': '01 · TECHNISCHER LOKALER SPEICHER',
    'cook.s1.title': 'Technische Einstellungen im Browser',
    'cook.s1.p1':
      'Auf der Hauptwebsite (https://mynextbymusa.com) setzen wir keine Werbe- oder Analyse-Cookies ein. Wir nutzen ausschließlich technisch notwendigen lokalen und Sitzungsspeicher des Browsers:',
    'cook.s1.li1':
      '<code>mynext-v3-theme</code> (localStorage) — Speichert Ihre Darstellungswahl Tag / Nacht (<code>light</code> / <code>dark</code>). Ohne Profiling und ohne Werbelaufzeit.',
    'cook.s1.li2':
      '<code>mynext-v3-lang</code> (localStorage) — Speichert Ihre Sprachwahl (<code>es</code> / <code>en</code> / <code>de</code>) seitenübergreifend und synchronisiert offene Tabs.',
    'cook.s1.li3':
      '<code>mynext-v3-filter</code> (localStorage) — Merkt sich den zuletzt gewählten Projektfilter (<code>all</code>, <code>restauracion</code> oder <code>negocios</code>).',
    'cook.s1.li4':
      '<code>mynext-v3-contact-draft</code> (sessionStorage) — Speichert Ihren Kontaktformular-Entwurf (Name, E-Mail, Nachricht) vorübergehend und löscht ihn automatisch beim Absenden.',
    'cook.s2.kicker': '02 · TECHNISCHE BUCHUNGS-COOKIES',
    'cook.s2.title': 'Kalender auf der Buchungsseite',
    'cook.s2.p1':
      'Nur wenn Sie unsere <strong>integrierte Terminbuchungsplattform</strong> auf der <a href="./reservar.html">Buchungsseite</a> öffnen und nutzen, kann dieser Dienst eigene technische Cookies setzen, um Ihre Zeitzone zu erkennen, die Buchungssitzung zu verwalten und vor automatisiertem Missbrauch zu schützen.',
    'cook.s2.p2':
      'Die <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzrichtlinie der Buchungsplattform</a> können Sie direkt einsehen. Alternativ können Sie jederzeit per E-Mail an <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> einen Termin vereinbaren.',
    'cook.s3.kicker': '03 · KEINE WERBE-COOKIES',
    'cook.s3.title': 'Null verhaltensbasierte Werbung',
    'cook.s3.p1':
      'MyNext by Musa installiert auf keiner Seite Marketing-Tracking-Pixel, Retargeting-Netzwerke oder Werbe-Cookies.',
    'cook.s3.p2':
      'Daher ist die technische Speicherung von Design-, Sprach-, Filter- und Entwurfseinstellungen gemäß Art. 22.2 LSSI-CE und den Leitlinien der AEPD von Werbe-Einwilligungsbannern befreit.',
    'cook.s4.kicker': '04 · BROWSER-EINSTELLUNGEN',
    'cook.s4.title': 'Cookies verwalten oder löschen',
    'cook.s4.p1':
      'Sie können Cookies und lokal gespeicherte Daten jederzeit über die Einstellungen Ihres Browsers zulassen, blockieren oder löschen:',
    'cook.s4.li1':
      '<strong>Safari:</strong> <a href="https://support.apple.com/de-de/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari-Hilfe</a>',
    'cook.s4.li2':
      '<strong>Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647?hl=de" target="_blank" rel="noopener noreferrer">Chrome-Hilfe</a>',
    'cook.s4.li3':
      '<strong>Firefox:</strong> <a href="https://support.mozilla.org/de/kb/verbesserter-schutz-vor-aktivitaetenverfolgung-in-firefox-desktop" target="_blank" rel="noopener noreferrer">Firefox-Hilfe</a>',
    'cook.s4.li4':
      '<strong>Edge:</strong> <a href="https://support.microsoft.com/de-de/microsoft-edge/cookies-in-microsoft-edge-l%C3%B6schen-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Edge-Hilfe</a>',
    'cook.s5.kicker': '05 · KONTAKT & DOKUMENTE',
    'cook.s5.title': 'Verantwortlicher & Anfragen',
    'cook.s5.p1':
      'Betreiber: <strong>Musa Abdul</strong> (DNI 55237858T) · Palma de Mallorca (Illes Balears), Spanien. Schreiben Sie uns an <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> oder <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
  },
};

function applyLang() {
  const dict = COPY[lang] || COPY.es;
  const pageKey = document.body.getAttribute('data-legal-page');
  const meta = PAGE_META[pageKey]?.[lang];

  if (meta) {
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }

  syncLangBadges(lang);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  $$('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) el.innerHTML = dict[key];
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLangSwitcher((next) => {
    lang = next;
    applyLang();
  });
  initThemeToggle();
  initSmartHeader();
  initDialogsAndDrawer();
  initScrollReveals();
  applyLang();
});
