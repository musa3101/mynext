# AGENT.md — `nuevo rediseño/` (MyNext by Musa)

Guía de contexto rápido para cualquier agente o sesión futura que continúe este rediseño.

## 1. Qué es esta carpeta
- Rediseño completo de **mynextbymusa.com** inspirado en la estructura editorial de `marcocreativo.es` pero adaptado al contenido real, clientes y Brand Book oficial **`MNX-V2.0`** de Musa.
- **Aislamiento**: todo vive en `nuevo rediseño/`. No se modifica la web en producción (`main`) ni los archivos originales de `dev` fuera de esta carpeta hasta que Musa escriba explícitamente: `"Tienes mi OK, haz el merge"`.

## 2. Arquitectura multipágina
Todos los archivos son HTML/CSS/ES Modules vanilla (sin frameworks pesados), compilados por Vite en modo multipágina para preview:

| Archivo | Propósito |
| --- | --- |
| `index.html` + `app.js` | Portada principal en 5 secciones (`#inicio` con banner cutout `MYNEXT BY MUSA`, `#sobre-mi` sin píldora de ubicación, `#proyectos`, `#proceso` con 4 tarjetas sticky al scroll con lerp suave, `#contacto`), reseñas verificadas de Google Maps y carruseles clicables que vuelven arriba (`data-back-top`). **Sin precios visibles en portada.** |
| `proyecto.html` + `proyecto.js` | Ficha individual de cada proyecto (`?slug=<slug>`), abierta en pestaña nueva (`target="_blank"`). Detalla el trabajo real detrás de cada cliente (cartas con alérgenos, idiomas, QR de mesa/reseñas, tarjetas, vinilado de furgoneta, galería ampliable `#img-zoom-dialog`, testimonio y proyectos relacionados). |
| `planes.html` + `planes.js` | Página separada de planes y precios (`280€`, `380€`, `A medida`, `Continuo`), notas `*1–*3`, garantías en lista editorial y 6 FAQ (`<details>`). |
| `reservar.html` + `reservar.js` | Página de reservas con cabecera MyNext, menú móvil unificado `.mobile-drawer` y calendario Cal.com inline responsive (`mynextbymusa/primera-consulta-mynext`), sincronizado con el tema (`dark`+`#F15B21` sobre Azul Oscuro / `light`+`#7C3AED` sobre Pomelo-Rosa), pantalla de agradecimiento tras reservar (`bookingSuccessful` / `bookingSuccessfulV2`) y botón para volver a la web principal. |
| `data.js` | Fuente única de datos (10 proyectos reales sin jerga técnica, planes, notas, reseñas, FAQs, contacto con `hola@mynextbymusa.com` y `consulta@mynextbymusa.com`) y helpers compartidos (tema por defecto `'light'` con clave `mynext-v3-theme`, idioma ES/EN, header inteligente con deadzone de 8px, drawer/modales animados con swipe-to-dismiss y fallback `[data-closing]`, `initScrollReveals`). |
| `styles.css` | Sistema visual completo con tokens de doble tema (`data-theme="light"` **default**: Azul Oscuro `#061B2E` + Naranja `#F15B21` / `data-theme="dark"`: Pomelo-Rosa `#F5B2C0` + Violeta `#7C3AED`), marcas de agua mono de doble contraste, estética editorial anti-píldora, layouts responsive (`390px`, `768px`, `1440px`) y sticky stacking compatible con iOS Safari (`overflow-x: clip`, **nunca** `overflow-x: hidden`). |
| `brand/` | Activos oficiales extraídos del ZIP `MNX-V2.0 NEW BRAND BRIEF- LOGO`: `logos/` (variantes Naranja, Lavanda, Cobalto, Mono, Isotipo `P03C`, Avatar circular, Wordmark), `fonts/` (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) y `favicon/`. |

## 3. Identidad visual y temas (MNX-V2.0)
- **Modo Día (por defecto al entrar, `html[data-theme="light"]`, clave `localStorage: mynext-v3-theme`) — Logo NARANJA + Fondo AZUL OSCURO MARINO**:
  - Base `#061B2E` (inspirado en el navy de referencia `mobile_navy.png`), tinta hielo `#F4F8FC` (`17.64:1`, AAA), acento `#F15B21` (`5.26:1`, AA) / `#FF703B` (`6.41:1`, AA+).
  - Bandas invertidas (`#proceso`, `#resenas`) en `#EEF4FA` claro con tinta azul oscuro y marcas de agua `*_Mono_Negro.svg`; marquees en `#F15B21` con tinta `#061B2E` e isotipo `Isotipo_P03C_Mono_Negro.svg`.
  - Logos limpios sin caja (`_Naranja_FondoOscuro.svg` sobre `#061B2E` y marcas de agua `*_Mono_Blanco.svg`).
- **Modo Noche (toggle, `html[data-theme="dark"]`) — Logo VIOLETA + Fondo POMELO-ROSA**:
  - Base `#F5B2C0` (Pomelo tirando a rosa, variante propia del rosa pastel de referencia `desktop_rosa.png`), tinta `#1B0D2E` (`10.71:1`, AAA), acento `#7C3AED` / `#5B21B6` (`5.24:1`, AA).
  - Bandas invertidas (`#proceso`, `#resenas`) y marquees en `#1B0D2E` con acento `#C4B5FD` / `#F5B2C0` y marcas de agua `*_Mono_Blanco.svg` (isotipo `Lavanda_FondoOscuro` en marquees oscuros).
  - Logos limpios sin caja (`_Lavanda_FondoClaro.svg` sobre `#F5B2C0` y marcas de agua `*_Mono_Negro.svg`).
- **Marcas de agua arquitectónicas**: SVGs mono oficiales de doble contraste (`*_Mono_Blanco.svg` sobre Azul Oscuro, `*_Mono_Negro.svg` sobre Pomelo-Rosa, invertidas en los paneles `#proceso`) en baja opacidad (`0.04–0.065`) y `pointer-events: none` en `#sobre-mi`, `#proyectos`, `#proceso`, banner de planes, drawer móvil y cabeceras de subpáginas.
- **Anti-píldora**: solo `.mc-pill` se reserva para CTAs principales. Filtros son pestañas con subrayado; etiquetas de proyectos, pasos de proceso, reseñas, tecnologías y metas de reserva usan tipografía monoespaciada limpia separada por `·`. Sin píldora `"Palma de Mallorca"` en el inicio.

## 4. Movimiento y UI
- **Menú móvil `.mobile-drawer` unificado en los 4 HTML**: entrada/salida en top-layer con `@starting-style`, `transition-behavior: allow-discrete`, `overlay`, fallback `[data-closing]` + `getAnimations()` (Safari/Firefox), stagger en los 6 enlaces, bloqueo de scroll con `html:has(dialog[open])` y gesto **swipe derecha** para cerrar.
- **Modales `.mc-dialog`**: animación suave `scale(0.95) -> 1` + fade.
- **Scroll fluido**: `[data-reveal]` progresivo con CSS `animation-timeline: view()` + fallback `IntersectionObserver`, stack sticky de `#proceso` con interpolación `lerp` (se detiene solo al reposar, 0% CPU en idle) y header inteligente con deadzone de `8px`.

## 5. Despliegue de Preview (Cloudflare Pages)
- Rama aislada: **`origin/preview-rediseno`**
- URL pública de prueba (no indexada): `https://preview-rediseno.mynextbymusa.pages.dev/`
- Protección obligatoria en `preview-rediseno`:
  - `<meta name="robots" content="noindex, nofollow" />` en todos los HTML.
  - `public/robots.txt` con `Disallow: /`.
  - `public/_headers` con `X-Robots-Tag: noindex, nofollow` y CSP que permite Cal.com (`https://cal.com` y `https://app.cal.com`).
  - `public/_redirects` vacío (sin redirección a producción).
- Proceso: copiar `nuevo rediseño/` a un `git worktree` temporal de `preview-rediseno`, copiar `brand/` a `public/brand/`, reescribir `./brand/` → `/brand/`, actualizar `vite.config.ts` (`rollupOptions.input` con los 4 HTML: `index`, `proyecto`, `planes`, `reservar`), verificar `npm run build`, commitear y `git push origin preview-rediseno`.

## 6. Reglas importantes
- Responder siempre en **español**.
- **Nunca** hacer push/merge a `main` sin confirmación explícita (`"Tienes mi OK, haz el merge"` + doble confirmación).
- Mantener el banner gigante recortado `MYNEXT BY MUSA` en `#inicio`.
- No poner precios en `index.html` (solo en `planes.html`).
- Mantener cero menciones a stack técnico o herramientas internas en la interfaz pública.
- Mantener `overflow-x: clip` en `html`/`body` para no romper `position: sticky` en iOS Safari.
- Re-verificar siempre con navegador real (móvil `390×844`, tablet `768×1024`, escritorio `1440×900`) antes de dar por terminado un cambio visual.
