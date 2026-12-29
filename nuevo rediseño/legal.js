/* ==========================================================================
   MyNext by Musa — Legal Pages Controller (aviso-legal, privacidad, cookies)
   Reuses shared UI & ES/EN helpers from ./data.js
   ========================================================================== */
import {
  $,
  $$,
  getSavedLang,
  setSavedLang,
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
  },
  privacidad: {
    es: {
      title: 'Política de Privacidad — MyNext by Musa',
      description:
        'Política de Privacidad de MyNext by Musa (Musa Abdul, DNI 55237858T). Cómo tratamos tus consultas y reservas de cita mediante Cal.com conforme al RGPD y LOPDGDD.',
    },
    en: {
      title: 'Privacy Policy — MyNext by Musa',
      description:
        'Privacy Policy for MyNext by Musa (Musa Abdul, ID 55237858T). How we process direct inquiries and Cal.com bookings under GDPR and Spanish LOPDGDD.',
    },
  },
  cookies: {
    es: {
      title: 'Política de Cookies — MyNext by Musa',
      description:
        'Política de Cookies y almacenamiento local de MyNext by Musa. Cero cookies publicitarias: solo preferencias técnicas en localStorage y cookies técnicas de Cal.com al reservar cita.',
    },
    en: {
      title: 'Cookie Policy — MyNext by Musa',
      description:
        'Cookie & localStorage Policy for MyNext by Musa. Zero behavioral ad cookies: only technical preferences in localStorage and Cal.com technical cookies when booking.',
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
      'Todos los elementos propios de este sitio —incluidos el diseño visual, código fuente, arquitectura, textos, logotipos e isotipos de MyNext by Musa— pertenecen a Musa Abdul o cuentan con licencia legítima para su uso. Queda prohibida su reproducción, distribución o transformación con fines comerciales sin autorización previa y expresa.',
    'aviso.s3.p2':
      'Las marcas, nombres comerciales y capturas pertenecientes a clientes o proyectos mostrados en el portfolio figuran únicamente a título demostrativo de los trabajos realizados y pertenecen a sus respectivos titulares.',
    'aviso.s4.kicker': '04 · RESPONSABILIDAD Y ENLACES',
    'aviso.s4.title': 'Exclusión de garantías y enlaces externos',
    'aviso.s4.p1':
      'El titular procura mantener el sitio actualizado y disponible de forma continua, aunque no garantiza la ausencia absoluta de interrupciones técnicas, errores puntuales o fallos ajenos derivados de redes de telecomunicaciones o servicios externos.',
    'aviso.s4.p2':
      'Esta web puede incluir enlaces a páginas de proyectos de clientes o herramientas de terceros (como la agenda de reservas en Cal.com). El titular no ejerce control editorial sobre los contenidos o políticas de dichos sitios externos ni asume responsabilidad por su disponibilidad o contenido posterior.',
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
      'Información clara y honesta sobre cómo tratamos los datos personales que compartes al escribirnos o al reservar una cita a través de Cal.com.',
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
      'Reservas una primera consulta gratuita a través del calendario de <strong>Cal.com</strong> (<a href="https://cal.com/mynextbymusa/primera-consulta-mynext" target="_blank" rel="noopener noreferrer">cal.com/mynextbymusa/primera-consulta-mynext</a>) para coordinar fecha, hora y enlace de videollamada.',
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
      'Solo intervienen como encargados o proveedores técnicos estrictamente necesarios nuestra infraestructura de correo electrónico y <strong>Cal.com</strong> cuando reservas una cita en <a href="./reservar.html">reservar.html</a>, sujetos a garantías adecuadas de seguridad y confidencialidad.',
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
      'Política honesta: cero publicidad comportamental, cero rastreo oculto. Solo almacenamiento técnico local para recordar tu tema e idioma, y cookies técnicas de Cal.com cuando reservas cita.',
    'cook.s1.kicker': '01 · ALMACENAMIENTO LOCAL TÉCNICO',
    'cook.s1.title': 'Preferencias técnicas en localStorage',
    'cook.s1.p1':
      'En la web principal (https://mynextbymusa.com) no utilizamos cookies publicitarias ni analíticas invasivas. Empleamos únicamente almacenamiento técnico local del navegador (localStorage), estrictamente necesario para recordar tus preferencias de interfaz:',
    'cook.s1.li1':
      '<code>mynext-v3-theme</code> — Guarda tu elección visual de modo Día / Noche (<code>light</code> / <code>dark</code>). No realiza perfilado ni tiene caducidad publicitaria.',
    'cook.s1.li2':
      '<code>mynext-v2-lang</code> — Guarda tu preferencia de idioma (<code>es</code> / <code>en</code>) al navegar entre páginas.',
    'cook.s2.kicker': '02 · COOKIES DE TERCEROS (CAL.COM)',
    'cook.s2.title': 'Calendario de reservas en reservar.html',
    'cook.s2.p1':
      'Únicamente cuando accedes e interactúas con el calendario incrustado de <strong>Cal.com</strong> en <a href="./reservar.html">reservar.html</a>, dicho servicio puede establecer cookies técnicas propias necesarias para mostrar tu zona horaria, gestionar la sesión de reserva y proteger el formulario frente a abusos automatizados.',
    'cook.s2.p2':
      'Puedes consultar la política de privacidad de Cal.com en <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">cal.com/privacy</a> o reservar escribiendo directamente a <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> si prefieres no cargar el widget.',
    'cook.s3.kicker': '03 · COMPROMISO CERO PUBLICIDAD',
    'cook.s3.title': 'Cero cookies de publicidad comportamental',
    'cook.s3.p1':
      'MyNext by Musa no instala píxeles de seguimiento comercial, redes publicitarias de retargeting ni cookies de publicidad comportamental en ninguna de sus páginas.',
    'cook.s3.p2':
      'Por este motivo, el almacenamiento técnico de preferencias de diseño e idioma está exento de consentimiento publicitario conforme al art. 22.2 de la LSSI-CE y las guías de la AEPD.',
    'cook.s4.kicker': '04 · GESTIÓN EN NAVEGADORES',
    'cook.s4.title': 'Cómo gestionar o borrar cookies',
    'cook.s4.p1':
      'Puedes permitir, bloquear o eliminar en cualquier momento tanto las cookies como los datos de localStorage desde la configuración de tu navegador:',
    'cook.s4.li1':
      '<strong>Safari:</strong> <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">support.apple.com (Safari)</a>',
    'cook.s4.li2':
      '<strong>Google Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647?hl=es" target="_blank" rel="noopener noreferrer">support.google.com (Chrome)</a>',
    'cook.s4.li3':
      '<strong>Mozilla Firefox:</strong> <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer">support.mozilla.org (Firefox)</a>',
    'cook.s4.li4':
      '<strong>Microsoft Edge:</strong> <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">support.microsoft.com (Edge)</a>',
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
      'All original elements of this site—including visual design, source code, architecture, copy, logos, and MyNext by Musa marks—belong to Musa Abdul or are used under valid license. Commercial reproduction, distribution, or modification without prior express permission is prohibited.',
    'aviso.s3.p2':
      'Client brands, trade names, and screenshots displayed in the portfolio are shown strictly to illustrate completed work and remain the property of their respective owners.',
    'aviso.s4.kicker': '04 · LIABILITY & EXTERNAL LINKS',
    'aviso.s4.title': 'Disclaimer and external links',
    'aviso.s4.p1':
      'The owner strives to keep the website up to date and available, though uninterrupted availability or the absence of occasional technical issues caused by telecommunications networks or external providers cannot be guaranteed.',
    'aviso.s4.p2':
      'This site may link to client websites or third-party tools (such as the Cal.com booking scheduler). The owner has no editorial control over external websites or their policies and assumes no liability for their availability or subsequent content.',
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
      'Clear and honest information about how we handle personal data you share when contacting us or booking an appointment via Cal.com.',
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
      'Schedule a free first consultation through <strong>Cal.com</strong> (<a href="https://cal.com/mynextbymusa/primera-consulta-mynext" target="_blank" rel="noopener noreferrer">cal.com/mynextbymusa/primera-consulta-mynext</a>) to coordinate date, time, and call details.',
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
      'Only strictly necessary technical providers—our email infrastructure and <strong>Cal.com</strong> when you book an appointment on <a href="./reservar.html">reservar.html</a>—process data on our behalf under appropriate security and confidentiality safeguards.',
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
      'An honest policy: zero behavioral advertising, zero hidden trackers. Only local technical storage for your theme and language, plus Cal.com technical cookies when booking.',
    'cook.s1.kicker': '01 · TECHNICAL LOCAL STORAGE',
    'cook.s1.title': 'Technical preferences in localStorage',
    'cook.s1.p1':
      'On the main website (https://mynextbymusa.com), we do not use advertising or invasive analytics cookies. We rely solely on browser localStorage, strictly necessary to remember your UI preferences:',
    'cook.s1.li1':
      '<code>mynext-v3-theme</code> — Stores your Day / Night theme preference (<code>light</code> / <code>dark</code>). No profiling and no advertising expiration.',
    'cook.s1.li2':
      '<code>mynext-v2-lang</code> — Stores your language preference (<code>es</code> / <code>en</code>) across pages.',
    'cook.s2.kicker': '02 · THIRD-PARTY COOKIES (CAL.COM)',
    'cook.s2.title': 'Booking calendar on reservar.html',
    'cook.s2.p1':
      'Only when you open and interact with the embedded <strong>Cal.com</strong> calendar on <a href="./reservar.html">reservar.html</a>, Cal.com may set its own technical cookies required to detect your timezone, manage the booking session, and protect against automated abuse.',
    'cook.s2.p2':
      'You can review Cal.com’s privacy policy at <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">cal.com/privacy</a> or book directly by emailing <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> if you prefer not to load the widget.',
    'cook.s3.kicker': '03 · ZERO ADVERTISING COMMITMENT',
    'cook.s3.title': 'Zero behavioral advertising cookies',
    'cook.s3.p1':
      'MyNext by Musa does not install marketing tracking pixels, ad-retargeting networks, or behavioral advertising cookies on any page.',
    'cook.s3.p2':
      'Accordingly, storing technical theme and language preferences is exempt from ad-consent banners under Article 22.2 of Spanish LSSI-CE and AEPD guidance.',
    'cook.s4.kicker': '04 · BROWSER CONTROLS',
    'cook.s4.title': 'How to manage or delete cookies',
    'cook.s4.p1':
      'You can allow, block, or clear both cookies and localStorage data at any time through your browser settings:',
    'cook.s4.li1':
      '<strong>Safari:</strong> <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">support.apple.com (Safari)</a>',
    'cook.s4.li2':
      '<strong>Google Chrome:</strong> <a href="https://support.google.com/chrome/answer/95647?hl=en" target="_blank" rel="noopener noreferrer">support.google.com (Chrome)</a>',
    'cook.s4.li3':
      '<strong>Mozilla Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer">support.mozilla.org (Firefox)</a>',
    'cook.s4.li4':
      '<strong>Microsoft Edge:</strong> <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">support.microsoft.com (Edge)</a>',
    'cook.s5.title': 'Controller & inquiries',
    'cook.s5.p1':
      'Owner: <strong>Musa Abdul</strong> (ID 55237858T) · Palma de Mallorca (Illes Balears), Spain. Email us at <a href="mailto:hola@mynextbymusa.com">hola@mynextbymusa.com</a> or <a href="mailto:soporte@mynextbymusa.com">soporte@mynextbymusa.com</a>.',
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
  const toggleLang = () => {
    lang = lang === 'es' ? 'en' : 'es';
    setSavedLang(lang);
    applyLang();
  };

  $('#lang-toggle')?.addEventListener('click', toggleLang);
  $('#lang-toggle-mobile')?.addEventListener('click', toggleLang);

  initThemeToggle();
  initSmartHeader();
  initDialogsAndDrawer();
  initScrollReveals();
  applyLang();
});
