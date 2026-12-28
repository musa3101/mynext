# AGENT.md — `nuevo rediseño/` (MyNext by Musa V2)

Guía de contexto para cualquier agente o sesión futura que trabaje en el rediseño de **mynextbymusa.com** dentro de esta carpeta.

## 1. Qué es esta carpeta
- Rediseño completo e independiente de la web personal/estudio **MyNext by Musa** (`mynextbymusa.com`, Palma de Mallorca), inspirado visualmente en la cadencia editorial y scroll interactivo de `marcocreativo.es` pero adaptado 100% al **Brand Book oficial MNX-V2.0** (logos, tipografías y paletas propias).
- **Aislamiento**: todo vive en `nuevo rediseño/`. No se modifica la web en producción (`main`) ni los archivos originales de `dev` fuera de esta carpeta hasta que Musa escriba explícitamente: `"Tienes mi OK, haz el merge"`.

## 2. Arquitectura multipágina
Todos los archivos son HTML/CSS/ES Modules vanilla (sin frameworks pesados), compilados por Vite en modo multipágina para preview:

| Archivo | Propósito |
| --- | --- |
| `index.html` + `app.js` | Portada principal en 5 secciones (`#inicio` con banner cutout `MYNEXT BY MUSA`, `#sobre-mi`, `#proyectos`, `#proceso` con 4 tarjetas sticky al scroll, `#contacto`), reseñas verificadas de Google Maps y carruseles clicables que vuelven arriba (`data-back-top`). **Sin precios visibles en portada.** |
| `proyecto.html` + `proyecto.js` | Ficha individual de cada proyecto (`?slug=<slug>`), abierta en pestaña nueva (`target="_blank"`). Detalla el trabajo real detrás de cada cliente (cartas con alérgenos, idiomas, QR de mesa/reseñas, tarjetas, vinilado de furgoneta, galería ampliable `#img-zoom-dialog`, testimonio y proyectos relacionados). |
| `planes.html` + `planes.js` | Página separada de planes y precios (`280€`, `380€`, `A medida`, `Continuo`), notas `*1–*3`, garantías y 6 FAQ (`<details>`). |
| `reservar.html` + `reservar.js` | Página de reservas con cabecera MyNext y calendario Cal.com inline responsive (`mynextbymusa/primera-consulta-mynext`), sincronizado con tema Día/Noche, pantalla de agradecimiento tras reservar (`bookingSuccessful`) y botón para volver a la web principal. |
| `data.js` | Fuente única de datos (10 proyectos reales sin jerga técnica, planes, notas, reseñas, FAQs, contacto con `hola@mynextbymusa.com` y `consulta@mynextbymusa.com`) y helpers compartidos (tema, idioma ES/EN, header inteligente, carruseles, modales). |
| `styles.css` | Sistema visual completo con tokens de doble tema (`data-theme="dark"` / `data-theme="light"`), layouts responsive (móvil `390px`, tablet `768px`, escritorio `1440px`) y sticky stacking compatible con iOS Safari (`overflow-x: clip`, **nunca** `overflow-x: hidden`). |
| `brand/` | Activos oficiales extraídos del ZIP `MNX-V2.0 NEW BRAND BRIEF- LOGO`: `logos/` (variantes Naranja, Lavanda, Cobalto, Mono, Isotipo `P03C`, Avatar circular, Wordmark), `fonts/` (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) y `favicon/`. |

## 3. Identidad visual y temas (MNX-V2.0)
- **Modo Noche (por defecto, `html[data-theme="dark"]`)**: Deep Violet Obsidian `#0E0B1D`, superficies `#17122E`, acento Digital Lavender `#8B5CF6` / `#A78BFA`, logos Lavanda oficiales.
- **Modo Día "Pomada" (`html[data-theme="light"]`)**: Pomada Alabaster `#F3F7F0`, superficies `#FFFFFF` / `#E9F0E5`, tinta y bandas invertidas Deep Petroleum Slate `#19323C`, matiz secundario Warm Clay `#8C5E58` (de la paleta Coolors `f2545b-a93f55-19323c-f3f7f0-8c5e58`, evitando el rosa de referencia) y logos/CTAs Naranja oficiales (`#F15B21` / AA `#C84310`).
- **Imágenes de proyectos**: viven en `../public/assets/img/portfolio/` (servidas como `/assets/img/portfolio/...` tanto en Vite local como en `preview-rediseno`).

## 4. Despliegue de Preview (Cloudflare Pages)
- Rama aislada: **`origin/preview-rediseno`**
- URL pública de prueba (no indexada): `https://preview-rediseno.mynextbymusa.pages.dev/`
- Protección obligatoria en `preview-rediseno`:
  - `<meta name="robots" content="noindex, nofollow" />` en todos los HTML.
  - `public/robots.txt` con `Disallow: /`.
  - `public/_headers` con `X-Robots-Tag: noindex, nofollow` y CSP que permite Cal.com (`https://cal.com` y `https://app.cal.com`) en `script-src`, `connect-src` y `frame-src`.
  - `public/_redirects` vacío (sin redirección a producción).
- Proceso: copiar `nuevo rediseño/` a un `git worktree` temporal de `preview-rediseno`, copiar `brand/` a `public/brand/`, reescribir `./brand/` → `/brand/`, actualizar `vite.config.ts` (`rollupOptions.input` con los 4 HTML: `index`, `proyecto`, `planes`, `reservar`), verificar `npm run build`, commitear y `git push origin preview-rediseno`.

## 5. Estado actual
- **Completado**:
  1. **Backup en repo (`origin/dev`)**: toda la carpeta `nuevo rediseño/` + este `AGENT.md` están versionados en la rama `dev` (nunca se toca `main`).
  2. **Modo Día "Pomada"**: `#F3F7F0` + `#19323C` + `#8C5E58` + `#F15B21` aplicado en tokens, tarjetas, hero cutout y bandas invertidas.
  3. **Limpieza total de stack técnico**: eliminadas todas las menciones a `HTML5`, `Tailwind`, `TypeScript`, `Supabase`, `Cloudflare`, `Bavoli`, `Booksy`, `Mawaqit`, `SSL`, `hosting`, etc. en todos los textos visibles.
  4. **Reservas con Cal.com dentro de la web**: nueva página `reservar.html` + `reservar.js` con embed inline responsive y pantalla de agradecimiento con botón de regreso a `index.html`.
  5. **Emails oficiales**: `hola@mynextbymusa.com` y `consulta@mynextbymusa.com` en todas las páginas.

## 6. Reglas importantes
- Responder siempre en **español**.
- **Nunca** hacer push/merge a `main` sin confirmación explícita (`"Tienes mi OK, haz el merge"` + doble confirmación).
- Mantener el banner gigante recortado `MYNEXT BY MUSA` en `#inicio` (a Musa le encanta).
- No poner precios en `index.html` (solo en `planes.html`).
- Mantener cero menciones a stack técnico o herramientas internas en la interfaz pública.
- Mantener `overflow-x: clip` en `html`/`body` para no romper `position: sticky` en iOS Safari.
- Re-verificar siempre con navegador real (móvil `390×844`, tablet `768×1024`, escritorio `1440×900`) antes de dar por terminado un cambio visual.
