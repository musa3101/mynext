# AGENT.md — `nuevo rediseño/` (MyNext by Musa)

Guía de contexto rápido para cualquier agente o sesión futura que continúe este rediseño.

## 0. REGLA INQUEBRANTABLE — PROHIBIDO MENCIONAR STACK, HERRAMIENTAS O PLATAFORMAS
**ESTÁ TERMINANTEMENTE PROHIBIDO** mencionar nombres del stack técnico, plataformas de terceros o herramientas internas en cualquier texto visible de la web (HTML, diccionarios ES/EN/DE, títulos, descripciones, badges, avisos legales o preguntas frecuentes).
- **Prohibidos en copy público**: `Cal.com`, `WhatsApp`, `Google Maps`, `Google`, `Cloudflare`, `Supabase`, `Booksy`, `Bavoli`, `Tally`, `HTML`, `HTML5`, `CSS`, `JavaScript`, `React`, `Vite`, `Tailwind`, `GitHub`, `Vercel`, `Netlify`, `SEO`, `iOS / Android`.
- **Marcas propias permitidas**: `NextCare` y `Nextool` son marcas oficiales propias de MyNext by Musa y **SÍ** pueden (y deben) mencionarse en el copy público cuando corresponda. Todas las prohibiciones anteriores sobre terceros y nombres de stack técnico siguen siendo estrictas.
- **Sustituciones obligatorias (lenguaje natural de negocio)**:
  - `WhatsApp` → *mensajería directa* / *direct messaging* / *Direktnachricht*.
  - `Google Maps` / `Google` → *ficha local y reseñas* / *reseñas verificadas* / *buscadores y mapas locales*.
  - `Cal.com` → *Agenda* / *plataforma de agenda de citas integrada* (los enlaces técnicos `href="https://cal.com/..."` y el embed de `reservar.js` siguen funcionando internamente sin mostrar el nombre).
  - `SEO local` → *Visibilidad local* / *Local visibility* / *Lokale Sichtbarkeit*.
  - `Mobile-First iOS / Android` → *Diseño adaptable a móvil, tablet y ordenador*.

## 1. Qué es esta carpeta
- Rediseño completo de **mynextbymusa.com** inspirado en la estructura editorial de `marcocreativo.es` pero adaptado al contenido real, clientes y Brand Book oficial **`MNX-V2.0`** de Musa.
- **Aislamiento**: todo vive en `nuevo rediseño/`. No se modifica la web en producción (`main`) ni los archivos originales de `dev` fuera de esta carpeta hasta que Musa escriba explícitamente: `"Tienes mi OK, haz el merge"`.
- **REGLA INVIOLABLE — HERO Y PORTADA (`index.html`)**:
  - **El Hero (`#inicio`) de `index.html` NO SE TOCA** (estructura, banner cutout panorámico, composición, tipografía y comportamiento congelados).
  - **`index.html` (Inicio) NUNCA lleva precios ni la mini-sección de servicios extra/independientes**: toda la información de tarifas, planes, `NextCare`, `Nextool` y servicios complementarios vive exclusivamente en `planes.html`.

## 2. Arquitectura multipágina (ES / EN / DE)
Todos los archivos son HTML/CSS/ES Modules vanilla (sin frameworks pesados), compilados por Vite en modo multipágina para preview:

| Archivo | Propósito |
| --- | --- |
| `index.html` + `app.js` | Portada principal en 5 secciones (`#inicio` **intocable** con banner cutout panorámico en escritorio y póster legible 2 líneas en móvil, `#sobre-mi`, `#proyectos` con 5 proyectos reales seleccionados en carrusel horizontal móvil + bento desktop/tablet y mockups sobre fondo negro, `#proceso` en sticky stack vertical `100svh` con animación scroll en móvil, tablet y desktop, `#contacto` con wordmark ancho completo, navegación+servicios, formulario compacto con memoria de borrador y franja legal). **Nunca lleva precios ni catálogo de servicios extra.** |
| `proyecto.html` + `proyecto.js` | Ficha corta y directa (`?slug=<slug>`, 5 proyectos reales verificados): mockup adaptativo sobre fondo negro (2 disp. móvil / 3 disp. tablet y desktop), lista factual de servicios realizados, galería física ampliable `#img-zoom-dialog`, testimonio verificado y 2 proyectos relacionados. Aviso amigable si el slug no existe. |
| `planes.html` + `planes.js` | Página separada de planes y precios: únicamente **2 planes web de pago único por proyecto** (`Plan Básico: 350€` y `Plan Business: 500€`, sin precios tachados, sin tarifas de edición ni otros números de precio visibles), bloque de **opciones privadas post-lanzamiento** (`NextCare` y `Nextool`, presupuesto privado aparte según necesidad), **mini-sección `#otros-servicios`** con 6 servicios independientes/complementarios (contratables con o sin plan web, sin precios públicos), notas editoriales `*1–*3` y **FAQ exclusivo** con `<details name="planes-faq">` más fallback ligero feature-detected (`initExclusiveDetailsFallback`). |
| `reservar.html` + `reservar.js` | Página de reservas con cabecera MyNext, menú móvil unificado `.mobile-drawer` y agenda integrada responsive, sincronizada con el tema (`dark`+`#F15B21` sobre Azul Oscuro / `light`+`#7C3AED` sobre Pomelo-Rosa), pantalla de agradecimiento tras reservar y botón para volver a la web principal. |
| `aviso-legal.html`, `privacidad.html`, `cookies.html` + `legal.js` | Páginas legales completas **ES/EN/DE** conformes a LSSI-CE y RGPD (titular: Musa Abdul, DNI `55237858T`, Palma de Mallorca, correos `hola@mynextbymusa.com` y `soporte@mynextbymusa.com`). Presentación en **estilo documento editorial abierto** (sin cajas ni tarjetas envolviendo cláusulas) y barra `.legal-nav` en una sola fila con subrayado activo. |
| `data.js` | Fuente única de datos trilingüe (`es`, `en`, `de`) para los 5 proyectos verificados (`image` 3-disp + `imageMobile` 2-disp), los 2 planes web (`PLANS`: `basic` y `business`), `POST_LAUNCH_OPTIONS` (`NextCare` y `Nextool`), `EXTRA_SERVICES` (6 servicios con dimensiones WebP reales), `PLAN_NOTES`, 5 reseñas verificadas (`REVIEWS`), `FAQS`, `CONTACT`, `initExclusiveDetailsFallback` y helpers de memoria/UI/sincronización entre pestañas. |
| `styles.css` | Sistema visual completo con fuentes WOFF2 precargadas (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), contraste AA/AAA, doble tema (`light` Azul Oscuro `#061B2E` + Naranja / `dark` Pomelo-Rosa `#F5B2C0` + Violeta), escenarios `#050507` para mockups, selector limpio `ES / EN / DE` sin píldoras, header con logo horizontal en todos los tamaños y layouts propios para móvil (`overflow-x: clip`), tablet y escritorio. |
| `brand/` | Activos oficiales `MNX-V2.0`: `logos/`, `fonts/` (`.woff2` optimizadas + `.ttf` respaldo), `portfolio/` (10 mockups negros `1280×800` WebP: `*-mockup.webp` 3-disp y `*-mockup-mobile.webp` 2-disp + fotos físicas reales) y `favicon/`. |

## 3. Identidad visual y temas (MNX-V2.0)
- **Modo Día (por defecto al entrar, `html[data-theme="light"]`, clave `localStorage: mynext-v3-theme`) — Logo NARANJA + Fondo AZUL OSCURO MARINO**:
  - Base `#061B2E`, texto `#D9E4EF`, acento `#F15B21` / `#FF824D`.
  - Bandas invertidas (`#proceso`, `#resenas`) en **Azul Cobalto Profundo (`#0E2B47`)** con tinta `#F4F8FC`, superficies `#15385A`, `--inv-accent: #FF9466` (`5.17:1–6.2:1` AA+) y marcas de agua `*_Mono_Blanco.svg`.
  - Logos limpios sin caja (`_Naranja_FondoOscuro.svg` sobre `#061B2E`) y marcas de agua `*_Mono_Blanco.svg` (`0.045–0.055`, siempre íntegras y sin recortar en el borde).
- **Modo Noche (toggle, `html[data-theme="dark"]`) — Logo VIOLETA + Fondo POMELO-ROSA**:
  - Base `#F5B2C0`, tinta `#1B0D2E`, cuerpo `#2A1640`, acento `#4C1D95` / `#7C3AED`.
  - Bandas invertidas (`#proceso`, `#resenas`) y marquees en `#1B0D2E` con acento `#D8B4FE` y marcas de agua `*_Mono_Blanco.svg`.
  - Logos limpios sin caja (`_Lavanda_FondoClaro.svg` sobre `#F5B2C0`) y marcas de agua `*_Mono_Negro.svg` (`0.045–0.055`, siempre íntegras y sin recortar en el borde).
- **Mockups sobre fondo negro puro (`#050507`)**:
  - **Móvil (`<=767px`)**: `<slug>-mockup-mobile.webp` — **2 dispositivos grandes (Desktop + Móvil, sin iPad/Tablet)**.
  - **Tablet y Desktop (`>=768px`)**: `<slug>-mockup.webp` — **3 dispositivos (Desktop + Tablet + Móvil)**.
- **Anti-píldora**: solo `.mc-pill` se reserva para CTAs principales. El selector `ES / EN / DE`, redes del footer y el sello isotipo van limpios sin caja ni píldora.

### 3.1. Regla Anti-Bloques, Anti-Cuadrados y Anti-Píldoras
- **Prohibido** envolver cláusulas legales, navegación legal, notas `*1–*3`, entregables, opciones post-lanzamiento o enlaces secundarios en tarjetas redondeadas, cajas o píldoras.
- **Usar en su lugar**: divisores finos (`1px solid var(--line)`), numeración en fuente monospace, subrayado activo en navegación de una sola fila y espacio negativo generoso.
- **Superficies con fondo y/o borde reservadas exclusivamente a**:
  1. Marcos de mockup y fotografía.
  2. Los 2 planes web principales (`Plan Básico` y `Plan Business`).
  3. Tarjetas del carrusel de reseñas.
  4. Diálogos modales y calendario interactivo.
- **`.mc-pill`** se usa **únicamente** para CTAs principales.
- **Integridad de logotipos y marcas de agua**: nunca colocar isotipos pequeños sueltos junto a textos o coordenadas ni duplicarlos en el pie de página debajo del wordmark principal; los logotipos oficiales se muestran únicamente íntegros en header, drawer móvil y wordmark del footer. Las marcas de agua de fondo van siempre sutiles (`0.045–0.055`), proporcionales (`clamp()`) e íntegras dentro de márgenes positivos (nunca recortadas en los bordes del viewport). Las coordenadas de Palma (`39.5696° N, 2.6502° E`) van separadas en los datos de ubicación del footer.

## 4. Movimiento, UI y compatibilidad de navegador
- **Carrusel horizontal en móvil (`<=767px`)**: sección `#proyectos` con `scroll-snap-type: x mandatory` + controles táctiles/botones (`#portfolio-prev/next`).
- **Sección `#proceso` (`CONSULTORÍA · ARQUITECTURA · DISEÑO & CREACIÓN · DESPEGUE`)**: sticky stacking vertical `100svh` con interpolación `lerp` en móvil, tablet y escritorio (replicando el efecto scroll vertical de la web de referencia).
- **Tablet (`768–1023px`)**: proyecto destacado bento a 2 columnas.
- **Desktop (`>=1024px`)**: proyecto destacado bento 2 columnas y layouts completos.
- **Menú móvil `.mobile-drawer` unificado en los 7 HTML**: entrada/salida en top-layer con `@starting-style`, `transition-behavior: allow-discrete`, fallback `[data-closing]`, gesto **swipe derecha** y bloqueo de scroll con `html:has(dialog[open])`.
- **Soporte de navegador (features *Newly Available* de Modern Web Guidance)**: se utilizan de forma progresiva `<details name="...">` (acordeón exclusivo en FAQ de `planes.html`), `::details-content`, `interpolate-size` y `@container`. Cada mejora incluye un fallback ligero sin dependencias externas (por ejemplo, `initExclusiveDetailsFallback()` feature-detected en `data.js` usando `Object.hasOwn(HTMLDetailsElement.prototype, 'name')` y `[data-closing]` / `IntersectionObserver` para transiciones y reveals) garantizando degradación limpia en navegadores anteriores.

## 5. Memoria persistente de la web (y sincronización entre pestañas)
Todas las páginas incluyen un script inline en `<head>` que restaura tema, `color-scheme`, fondo raíz, `<meta name="theme-color">` e idioma antes del primer pintado (sin parpadeos) y `data.js` gestiona las claves técnicas con `try/catch` (compatible con navegación privada en Safari):
- **Sincronización de navegador/iOS (`theme-color`, `color-scheme` y `#mnx-safari-chrome-top`)**: todos los HTML incluyen `<meta name="color-scheme" content="dark light">`, `<meta name="theme-color" id="mnx-theme-color">` (actualizados antes del primer pintado) y el centinela estático `<div id="mnx-safari-chrome-top" aria-hidden="true"></div>` como primer hijo de `<body>` (`height: calc(14px + env(safe-area-inset-top, 0px))`, `top: -9px`, `z-index: 101`, `background-color: var(--bg)`). Al cambiar de tema, `data.js` reemplaza el nodo con `existing.replaceWith(existing.cloneNode(false))` para invalidar la caché de color de WebKit en Safari 26/27. `.site-header` debe mantener `backdrop-filter: saturate(100%)` (sin `background-color` en `transition`) para no competir con `#mnx-safari-chrome-top` ni provocar colores atascados. Todo se resincroniza en `storage`, `pageshow` (bfcache de iOS Safari) y `visibilitychange`, con respaldo en cookie `mnx_theme`.
- **`localStorage['mynext-v3-theme']`**: tema elegido (`light` Azul Oscuro / `dark` Pomelo-Rosa), sincronizado en tiempo real entre pestañas mediante evento `storage`.
- **`localStorage['mynext-v3-lang']`**: idioma elegido (`es` / `en` / `de`), con prioridad `URL ?lang=` → `mynext-v3-lang` → migración desde `mynext-v2-lang` → `navigator.language` → `'es'`, sincronizado entre pestañas.
- **`localStorage['mynext-v3-filter']`**: último filtro de proyectos seleccionado (`all` / `hospitality` / `local`).
- **`sessionStorage['mynext-v3-contact-draft']`**: borrador automático del formulario de contacto (`email`, `message`), restaurado al recargar y limpiado al enviar.

## 6. Despliegue de Preview (Cloudflare Pages)
- Rama aislada: **`origin/preview-rediseno`**
- URL pública de prueba (no indexada): `https://preview-rediseno.mynextbymusa.pages.dev/`
- Protección obligatoria en `preview-rediseno`:
  - `<meta name="robots" content="noindex, nofollow" />` en los 7 HTML (`index`, `proyecto`, `planes`, `reservar`, `aviso-legal`, `privacidad`, `cookies`).
  - `public/robots.txt` con `Disallow: /`.
  - `public/_headers` con `X-Robots-Tag: noindex, nofollow` y CSP que permite el embed de agenda y métricas.
  - `public/_redirects` vacío (sin redirección a producción).
- Proceso: copiar `nuevo rediseño/` a un `git worktree` temporal de `preview-rediseno`, copiar `brand/` a `public/brand/`, reescribir `./brand/` → `/brand/`, actualizar `vite.config.ts`, verificar `npm run build`, commitear y `git push origin preview-rediseno`.

## 7. Reglas importantes
- Responder siempre en **español**.
- **Nunca** hacer push/merge a `main` sin confirmación explícita (`"Tienes mi OK, haz el merge"` + doble confirmación).
- **NO TOCAR el Hero (`#inicio`) de `index.html`** ni su banner gigante recortado `MYNEXT BY MUSA`.
- **Nunca** poner precios ni la mini-sección de servicios extra/independientes en `index.html` (todo vive en `planes.html`).
- **Minimalismo de precios en `planes.html`**: mostrar únicamente los precios de los 2 planes web principales (`Plan Básico: 350€`, `Plan Business: 500€`, pago único por proyecto). Cero precios tachados, cero tarifas de edición y cero precios en `NextCare`, `Nextool` o servicios extra (todos bajo presupuesto privado).
- **Cero menciones** a stack técnico, herramientas o plataformas externas en la interfaz pública (ver sección `0`; `NextCare` y `Nextool` sí están permitidas como marcas propias de MyNext).
- Respetar siempre la **Sección 3.1 (Regla Anti-Bloques, Anti-Cuadrados y Anti-Píldoras)**.
- Mantener `overflow-x: clip` en `html`/`body` para no romper `position: sticky` en iOS Safari.
- Re-verificar siempre con navegador real (móvil `390×844`, tablet `834×1194`, escritorio `1440×900`, `320×568`) en `ES`, `EN` y `DE` antes de dar por terminado un cambio visual.
