# AGENT.md — `nuevo rediseño/` (MyNext by Musa)

Guía de contexto rápido para cualquier agente o sesión futura que continúe este rediseño.

## 1. Qué es esta carpeta
- Rediseño completo de **mynextbymusa.com** inspirado en la estructura editorial de `marcocreativo.es` pero adaptado al contenido real, clientes y Brand Book oficial **`MNX-V2.0`** de Musa.
- **Aislamiento**: todo vive en `nuevo rediseño/`. No se modifica la web en producción (`main`) ni los archivos originales de `dev` fuera de esta carpeta hasta que Musa escriba explícitamente: `"Tienes mi OK, haz el merge"`.

## 2. Arquitectura multipágina
Todos los archivos son HTML/CSS/ES Modules vanilla (sin frameworks pesados), compilados por Vite en modo multipágina para preview:

| Archivo | Propósito |
| --- | --- |
| `index.html` + `app.js` | Portada principal en 5 secciones (`#inicio` con banner cutout panorámico en escritorio y póster legible 2 líneas en móvil, `#sobre-mi`, `#proyectos` con 5 proyectos reales seleccionados en carrusel horizontal móvil + bento desktop/tablet, `#proceso` en sticky stack vertical `100svh` con animación scroll en móvil, tablet y desktop, `#contacto` con wordmark ancho completo, navegación+servicios, formulario compacto y franja legal). **Sin precios visibles en portada.** |
| `proyecto.html` + `proyecto.js` | Ficha corta y directa (`?slug=<slug>`, 5 proyectos reales verificados): mockup multidispositivo (Desktop + Tablet + Móvil), lista factual de servicios realizados, galería física ampliable `#img-zoom-dialog`, testimonio verificado y 2 proyectos relacionados. Aviso amigable si el slug no existe. |
| `planes.html` + `planes.js` | Página separada de planes y precios (`280€`, `380€`, `A medida`, `Continuo`), notas `*1–*3`, garantías en lista editorial y 6 FAQ (`<details>`). |
| `reservar.html` + `reservar.js` | Página de reservas con cabecera MyNext, menú móvil unificado `.mobile-drawer` y calendario Cal.com inline responsive (`mynextbymusa/primera-consulta-mynext`), sincronizado con el tema (`dark`+`#F15B21` sobre Azul Oscuro / `light`+`#7C3AED` sobre Pomelo-Rosa), pantalla de agradecimiento tras reservar (`bookingSuccessful` / `bookingSuccessfulV2`) y botón para volver a la web principal. |
| `aviso-legal.html`, `privacidad.html`, `cookies.html` + `legal.js` | Páginas legales completas ES/EN conformes a LSSI-CE y RGPD (titular: Musa Abdul, DNI `55237858T`, Palma de Mallorca, correos `hola@mynextbymusa.com` y `soporte@mynextbymusa.com`, almacenamiento técnico `mynext-v3-theme` y `Cal.com`). |
| `data.js` | Fuente única de datos (5 proyectos verificados con `services[]` factuales sin jerga ni nombres de herramientas externas, planes, notas, 5 reseñas reales verificadas, FAQs, contacto con `hola@mynextbymusa.com` y `soporte@mynextbymusa.com`) y helpers compartidos. |
| `styles.css` | Sistema visual completo con fuentes WOFF2 precargadas (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), contraste AA/AAA verificado por Lighthouse (`--inv-accent: #B3390B` / `#D8B4FE`), doble tema (`light` Azul Oscuro `#061B2E` + Naranja / `dark` Pomelo-Rosa `#F5B2C0` + Violeta), marcas de agua `0.10–0.13`, header con logo horizontal en todos los tamaños y layouts propios para móvil (`overflow-x: clip`), tablet y escritorio. |
| `brand/` | Activos oficiales `MNX-V2.0`: `logos/` (variantes Naranja, Lavanda, Cobalto, Mono, Isotipo `P03C`, Wordmark), `fonts/` (`.woff2` optimizadas + `.ttf` respaldo), `portfolio/` (mockups multidispositivo `1280×800` WebP y fotos físicas reales) y `favicon/`. |

## 3. Identidad visual y temas (MNX-V2.0)
- **Modo Día (por defecto al entrar, `html[data-theme="light"]`, clave `localStorage: mynext-v3-theme`) — Logo NARANJA + Fondo AZUL OSCURO MARINO**:
  - Base `#061B2E`, texto `#D9E4EF`, acento `#F15B21` / `#FF824D`.
  - Bandas invertidas (`#proceso`, `#resenas`) en `#EEF4FA` con tinta azul oscuro y `--inv-accent: #B3390B` (`5.46:1` AA+).
  - Logos limpios sin caja (`_Naranja_FondoOscuro.svg` sobre `#061B2E`, visible en tamaño completo también en header móvil) y marcas de agua `*_Mono_Blanco.svg` (`0.105–0.13`).
- **Modo Noche (toggle, `html[data-theme="dark"]`) — Logo VIOLETA + Fondo POMELO-ROSA**:
  - Base `#F5B2C0`, tinta `#1B0D2E`, cuerpo `#2A1640`, acento `#4C1D95` / `#7C3AED`.
  - Bandas invertidas (`#proceso`, `#resenas`) y marquees en `#1B0D2E` con acento `#D8B4FE` y marcas de agua `*_Mono_Blanco.svg`.
  - Logos limpios sin caja (`_Lavanda_FondoClaro.svg` sobre `#F5B2C0`) y marcas de agua `*_Mono_Negro.svg`.
- **Anti-píldora**: solo `.mc-pill` se reserva para CTAs principales. El selector `ES / EN`, redes del footer y el sello isotipo van limpios sin caja ni píldora.

## 4. Movimiento y UI
- **Carrusel horizontal en móvil (`<=767px`)**: sección `#proyectos` con `scroll-snap-type: x mandatory` + controles táctiles/botones (`#portfolio-prev/next`).
- **Sección `#proceso` (`CONSULTORÍA · ARQUITECTURA · DISEÑO & CREACIÓN · DESPEGUE`)**: sticky stacking vertical `100svh` con interpolación `lerp` en móvil, tablet y escritorio (replicando el efecto scroll vertical de la web de referencia).
- **Tablet (`768–1023px`)**: proyecto destacado bento a 2 columnas.
- **Desktop (`>=1024px`)**: proyecto destacado bento 2 columnas y layouts completos.
- **Menú móvil `.mobile-drawer` unificado en los 7 HTML**: entrada/salida en top-layer con `@starting-style`, `transition-behavior: allow-discrete`, fallback `[data-closing]`, gesto **swipe derecha** y bloqueo de scroll con `html:has(dialog[open])`.

## 5. Despliegue de Preview (Cloudflare Pages)
- Rama aislada: **`origin/preview-rediseno`**
- URL pública de prueba (no indexada): `https://preview-rediseno.mynextbymusa.pages.dev/`
- Protección obligatoria en `preview-rediseno`:
  - `<meta name="robots" content="noindex, nofollow" />` en los 7 HTML (`index`, `proyecto`, `planes`, `reservar`, `aviso-legal`, `privacidad`, `cookies`).
  - `public/robots.txt` con `Disallow: /`.
  - `public/_headers` con `X-Robots-Tag: noindex, nofollow` y CSP que permite Cal.com (`https://cal.com`, `https://app.cal.com`) y `https://static.cloudflareinsights.com`.
  - `public/_redirects` vacío (sin redirección a producción).
- Proceso: copiar `nuevo rediseño/` a un `git worktree` temporal de `preview-rediseno`, copiar `brand/` a `public/brand/`, reescribir `./brand/` → `/brand/`, actualizar `vite.config.ts` (`rollupOptions.input` con los 7 HTML), verificar `npm run build`, commitear y `git push origin preview-rediseno`.

## 6. Reglas importantes
- Responder siempre en **español**.
- **Nunca** hacer push/merge a `main` sin confirmación explícita (`"Tienes mi OK, haz el merge"` + doble confirmación).
- Mantener el banner gigante recortado `MYNEXT BY MUSA` en `#inicio`.
- No poner precios en `index.html` (solo en `planes.html`).
- Mantener cero menciones a stack técnico o herramientas internas en la interfaz pública.
- Mantener `overflow-x: clip` en `html`/`body` para no romper `position: sticky` en iOS Safari.
- Re-verificar siempre con navegador real (móvil `390×844`, tablet `768×1024`, escritorio `1440×900`) antes de dar por terminado un cambio visual.
