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
| `reservar.html` + `reservar.js` | Página de reservas con cabecera MyNext, menú móvil unificado `.mobile-drawer` y calendario Cal.com inline responsive (`mynextbymusa/primera-consulta-mynext`), sincronizado con el color de marca Violeta/Naranja, pantalla de agradecimiento tras reservar (`bookingSuccessful` / `bookingSuccessfulV2`) y botón para volver a la web principal. |
| `data.js` | Fuente única de datos (10 proyectos reales sin jerga técnica, planes, notas, reseñas, FAQs, contacto con `hola@mynextbymusa.com` y `consulta@mynextbymusa.com`) y helpers compartidos (tema, idioma ES/EN, header inteligente con deadzone de 8px, drawer/modales animados con swipe-to-dismiss y fallback `[data-closing]`, `initScrollReveals`). |
| `styles.css` | Sistema visual completo con tokens de doble tema (`data-theme="dark"` Pomelo+Violeta / `data-theme="light"` Cielo+Naranja), marcas de agua mono oficiales, estética editorial anti-píldora, layouts responsive (`390px`, `768px`, `1440px`) y sticky stacking compatible con iOS Safari (`overflow-x: clip`, **nunca** `overflow-x: hidden`). |
| `brand/` | Activos oficiales extraídos del ZIP `MNX-V2.0 NEW BRAND BRIEF- LOGO`: `logos/` (variantes Naranja, Lavanda, Cobalto, Mono, Isotipo `P03C`, Avatar circular, Wordmark), `fonts/` (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) y `favicon/`. |

## 3. Identidad visual y temas (MNX-V2.0)
- **Modo Noche (por defecto, `html[data-theme="dark"]`) — Logo VIOLETA + Fondo POMELO**:
  - Base `#F6B4AA` (Pomelo cálido, variante propia distinta al rosa pastel de referencia), superficies `#FAD1CB` / `#FCE2DE`, tinta `#1C0D2E` (Imperial Violet-Ink, AAA `10.5:1`), acento `#7C3AED` / `#8B5CF6` / AA `#5B21B6`.
  - Bandas invertidas (`#proceso`, `#resenas`) y marquees en `#1C0D2E` con acento `#C4B5FD` / `#F6B4AA`.
  - Logos limpios sin caja (`_FondoClaro` sobre Pomelo; `Lavanda_FondoOscuro` en marquees oscuros).
- **Modo Día (`html[data-theme="light"]`) — Logo NARANJA + Fondo CIELO MEDITERRÁNEO**:
  - Base `#CBE1F7` (Azul Cielo Mediterráneo vivo, sin vainilla ni rosa), superficies `#DFEEFC` / `#EFF6FE`, tinta `#112636` (Deep Petroleum, AAA `11.6:1`), acento `#F15B21` / AA `#B83A0A`.
  - Bandas invertidas (`#proceso`, `#resenas`) y marquees en `#132A3A` con acento `#FF7A45`.
  - Logos limpios sin caja (`_FondoClaro` sobre Cielo; `Naranja_FondoOscuro` en marquees oscuros).
- **Marcas de agua arquitectónicas**: SVGs mono oficiales (`Isotipo_P03C_Mono_Negro`, `Solo_Wordmark_Mono_Negro`, `Logo_Vertical_Mono_Negro`, `Isotipo_P03C_Mono_Blanco`) en baja opacidad (`0.04–0.065`) y `pointer-events: none` en `#sobre-mi`, `#proyectos`, `#proceso`, banner de planes, drawer móvil y cabeceras de subpáginas.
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
