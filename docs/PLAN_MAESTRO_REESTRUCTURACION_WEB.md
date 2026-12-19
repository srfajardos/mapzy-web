# Plan Maestro de Reestructuración, Limpieza y Empate Integral — `mapzy-web`

> **Propósito de este documento:** Especificación técnica ejecutable paso a paso basada en una auditoría profunda del repositorio `/home/zaky/mapzy-web` (commit base `7207f9f`). Diseñado para que **Gemini Hidrogen** (o el agente ejecutor asignado) implemente todas las mejoras sin re-explorar el código innecesariamente, cuidando rendimiento, seguridad, SEO y estilo oficial de **Mapzy S.A.S.**

---

## 0. Reglas innegociables antes de tocar una sola línea

1. **NO romper integraciones críticas activas:**
   * Formulario de contacto GIS (`/api/contacto` + subida a Google Drive `Archivos Mapzy GIS`).
   * Pipeline automático de noticias (`/api/cron/noticias`, `/noticias`, `/api/noticias/suscribir`, `/api/noticias/baja`, tablas `public.noticias_sector` y `public.suscriptores_radar` en Supabase, Resend).
   * Sanity Studio (`/studio`) debe seguir funcionando para publicar contenido cuando el usuario quiera.
   * GA4 (`G-6CL0HNBH8K`), verificación Search Console y Schema JSON-LD (`https://www.mapzy.com.co`).
2. **Design System obligatorio (`GUIA_CONTENIDO_Y_DESARROLLO.md`):**
   * Colores oficiales: `#1a2a44` (azul institucional), `#facc15` / `yellow-400` (acento), `#020617` (tarjetas técnicas oscuras), `#f8fafc` / `#ffffff` (lectura editorial).
   * TypeScript estricto (`0 any` nuevos), `0` errores y `0` warnings en ESLint (`npx tsc --noEmit && npm run lint`), build limpio con `RESEND_API_KEY=re_dummy_build_check npm run build`.
   * Terminología legal y técnica oficial de Colombia (CTM12 EPSG:9377, ANM, ANLA, CAR, UPME, IGAC, Res. 0940/2026 MGEPEA, Decreto 1033/2025 LASolar, Ley 685/2001, Ley 1274/2009, Ley 1523/2012).
3. **Privacidad / Anonimización:**
   * Nunca publicar nombres de clientes confidenciales, cédulas, folios de matrícula inmobiliaria (FMI) ni coordenadas sensibles.
4. **Seguridad en envío de correos:**
   * `/api/cotizacion/enviar` envía correos vía Resend con el dominio corporativo. **NUNCA** dejarlo como relay abierto sin verificación (ver Fase 2).

---

## 1. Diagnóstico completo de fallas y oportunidades detectadas

| Área | Hallazgo exacto en el repositorio | Impacto |
| :--- | :--- | :---: |
| **Enlaces rotos (404)** | `src/app/servicios/servidumbres-mineras/page.tsx` (líneas 257 y 506) y `src/components/CasosEstudio.tsx` (línea 82) apuntan a `/contacto`, pero **no existe `src/app/contacto/page.tsx`** (el formulario vive en `/#contacto`). | **Crítico (P0)** |
| **Sección vacía en Home** | `src/components/Projects.tsx` se renderiza en `src/app/page.tsx` incluso cuando Sanity devuelve `0` proyectos, dejando un bloque gris vacío (*"Proyectos Recientes"* sin tarjetas). | **Alto (P0)** |
| **Herramientas mezcladas + popup HTTP Basic** | `src/app/herramientas/page.tsx` lista de primeras las herramientas internas `caza` y `cotizador`, causando que clientes públicos tropiecen con el diálogo HTTP Basic Auth (`src/lib/auth/basic.ts`). Además existe ruta duplicada `/geo-risk` y `/herramientas/geo-risk`, ambas con la etiqueta amateur `"MVP"`. | **Alto (P0)** |
| **Restos del antiguo gestor tipo Trello** | Las páginas `/dashboard`, `/login` y `/register` ya no existen en `src/app/`, pero sus restos quedaron en `src/middleware.ts` y `src/lib/supabase/middleware.ts` (ejecutando lógica muerta de auth). | **Medio (P1)** |
| **Desbalance en Servicios** | Solo `Servidumbres Mineras` tiene landing dedicada (`/servicios/servidumbres-mineras`). Los otros 4 servicios (`Geología & Minería`, `Gestión Ambiental`, `Tecnología SIG`, `Ordenamiento Territorial`) solo tienen un resumen corto en `/servicios`. | **Alto (P1)** |
| **Confusión `/blog` vs. `/articulos` + `/studio`** | La `Navbar` muestra **Artículos** y **Blog** por separado. `/blog` usa `force-dynamic`, tiene 3 warnings de `<img>`, dice *"trends"* y muestra *"Estamos publicando nuevos contenidos en Sanity.io"* si está vacío. Además existe carpeta duplicada sin uso `src/sanity/schemas/` (la activa es `src/sanity/schemaTypes/`). | **Alto (P1)** |
| **Navegación, Equipo y Footer** | La `Navbar` pone `Herramientas` antes que `Servicios`; `Team.tsx` tiene íconos genéricos y faltan tildes (*Andrés F. Bermúdez*, *Juan S. Samboní*); `Footer.tsx` no tiene enlaces internos a servicios, herramientas ni guías. | **Medio (P2)** |

---

## 2. Plan de Acción por Fases (Orden exacto de ejecución)

### Fase 1 — Correcciones Críticas Inmediatas (P0)
1. **Crear página dedicada `/contacto` (`src/app/contacto/page.tsx`):**
   * Metadata SEO propia (`canonical: https://www.mapzy.com.co/contacto`, título *"Contacto y Consulta SIG | Mapzy Colombia"*).
   * Renderizar `<ContactoForm />` dentro de un layout limpio (para que todos los enlaces `/contacto` y `/#contacto` funcionen sin 404).
   * Agregar `/contacto` a `src/app/sitemap.ts`.
2. **Evitar sección vacía de `Projects` en el Home (`src/app/page.tsx` / `src/components/Projects.tsx`):**
   * Renderizar `<Projects projects={projects} />` **únicamente** cuando `projects.length > 0`. Cuando Sanity esté vacío, `<CasosEstudio compact />` cubre el portafolio técnico con los 3 casos anonimizados reales sin dejar huecos visuales.
3. **Eliminar duplicidad de `/geo-risk`:**
   * En `src/app/geo-risk/page.tsx`, reemplazar el contenido duplicado por un `permanentRedirect('/herramientas/geo-risk')` de `next/navigation`.
   * En `src/app/herramientas/geo-risk/page.tsx`, cambiar `"GeoRisk Colombia MVP Monitor"` por `"GeoRisk Colombia — Monitor de Riesgo Territorial"`.

---

### Fase 2 — Reorganización Total de `/herramientas`, Limpieza del Gestor Oculto y Acceso sin Fricción (P0–P1)
1. **Ocultar herramientas internas del hub público `/herramientas`:**
   * En `src/app/herramientas/page.tsx`, **remover** las tarjetas `caza` y `cotizador`.
   * Reorganizar las 4 herramientas públicas en **2 bloques claros y profesionales** (quitar el subtítulo informal *"Mapzy Tools & Gadgets"* y reemplazarlo por *"Suite Geoespacial y Herramientas Interactivas"*):
     * **Bloque 1 — Evaluación Territorial y Riesgo:**
       1. `Matriz de Exclusión Geoespacial` (`/herramientas/matriz-exclusion`)
       2. `GeoRisk Colombia` (`/herramientas/geo-risk`)
     * **Bloque 2 — Visualización Cartográfica e Institucional:**
       3. `Estructura del Estado Colombiano` (`/herramientas/estado-colombiano`)
       4. `Mapzy Genesis Studio (Editor de Mapas)` (`/herramientas/editor-mapas`) — verificar si `src/components/editor/*` se usa; si `editor-mapas/page.tsx` solo enlaza a una app externa y `src/components/editor/*` + `src/store/useMapStore.ts` + `src/data/colombia-cities.ts` + `src/data/mapThemes.ts` son código muerto sin referencias, documentarlo o limpiarlo cuidadosamente (verificar con `grep` antes de borrar nada).
2. **Hacer invisibles a Google las rutas internas:**
   * En `src/app/robots.ts`: agregar `'/herramientas/caza'`, `'/herramientas/cotizador'`, `'/api/'` al arreglo `disallow`.
   * Agregar `robots: { index: false, follow: false }` en el `layout.tsx` de `/herramientas/caza` y `/herramientas/cotizador` (como son páginas `'use client'`, crear un `layout.tsx` Server Component mínimo en cada carpeta que exporte `metadata` con `robots: { index: false, follow: false }`).
3. **Quitar el bloqueo molesto de contraseña al entrar a `/herramientas/caza` y `/herramientas/cotizador` SIN dejar un hueco de seguridad:**
   * En `src/middleware.ts` y `src/lib/auth/basic.ts`:
     * Retirar el bloqueo HTTP Basic Auth de `/herramientas/caza`, `/herramientas/cotizador` y `/api/caza` para que Sergio pueda entrar directamente desde sus marcadores sin ventanas emergentes de usuario/clave.
     * **Mantener protección ligera SOLO en `/api/cotizacion/enviar` (envío de correo Resend):** en vez de HTTP Basic en toda la página, aceptar un header `x-mapzy-send-key` (validado contra `process.env.MAPZY_TOOLS_PASSWORD` en el route handler `/api/cotizacion/enviar/route.ts`) que el usuario ingresa **una sola vez** al hacer clic en *"Enviar por correo"* y se guarda en `sessionStorage` — así entrar y generar PDFs no pide clave, pero ningún bot externo puede usar Resend como relay de spam.
     * En `/api/caza/route.ts`, añadir un límite básico por IP en memoria (ej. 20 consultas/minuto) para prevenir abuso en la consulta a SECOP II.
4. **Limpiar restos muertos del antiguo gestor tipo Trello (`/dashboard`, `/login`, `/register`):**
   * En `src/middleware.ts`: eliminar `/dashboard/:path*`, `/login`, `/register` del `matcher` (si `middleware.ts` queda sin rutas activas necesarias, simplificarlo al mínimo o retirarlo limpiamente).
   * Auditar `src/lib/supabase/middleware.ts`, `src/lib/supabase/client.ts` y `src/lib/supabase/server.ts`: si ningún archivo en `src/` los importa tras limpiar el middleware muerto, eliminarlos (mantener `@supabase/supabase-js` intacto porque lo usan `src/lib/noticias/repository.ts`, `suscribir/route.ts` y `baja/route.ts`).

---

### Fase 3 — Empatar los 5 Servicios al 100 % con Landings Dedicadas (P1)
Hoy solo `/servicios/servidumbres-mineras` tiene página completa. Crear arquitectura unificada basada en datos para que **los 5 servicios tengan exactamente el mismo nivel premium, profundidad técnica, SEO y conversión**:

1. **Crear catálogo estructurado `src/data/servicios.ts` + ruta dinámica `src/app/servicios/[slug]/page.tsx`** (con `generateStaticParams` y `generateMetadata`, manteniendo `/servicios/servidumbres-mineras/page.tsx` o unificándolo dentro del mismo sistema para que las 5 URLs tengan el mismo nivel de calidad):
   * **`/servicios/geologia-mineria`** — *Geología, Minería, PTO y Modelado 3D*
     * Enfoque: PTO ante ANM, soporte Estándar ECRR (Resolución 100 de 2020), modelamiento geológico 3D (LeapFrog / Agisoft), cálculo volumétrico de frentes y acopios, geotecnia y estabilidad de taludes.
     * Etapas (5 bloques), entregables tangibles, tabla comparativa (*Topografía tradicional vs. Gemelo Digital + PTO Mapzy*), FAQs con JSON-LD `Service` + `FAQPage` + `BreadcrumbList`, video real (`servicio-geologia.mp4`), enlace a artículos de PTO y ECRR, CTA WhatsApp contextual + `/contacto`.
   * **`/servicios/gestion-ambiental`** — *Gestión Ambiental, EIA (MGEPEA 2026) y Licencia LASolar*
     * Enfoque: Estudios de Impacto Ambiental bajo **Resolución 0940 de 2026 (MGEPEA)**, DAA, Planes de Manejo Ambiental (PMA), **Licencia Ambiental Solar (LASolar — Decreto 1033 de 2025)**, ICA, inventarios GEI y permisos ante ANLA y CAR.
     * Etapas (5 bloques), entregables tangibles, tabla de cumplimiento normativo (ANLA vs. CAR / Transición 18 meses), FAQs + JSON-LD, videos reales (`servicio-ambiental.mp4`, `drone-valle-aluvial.mp4`), enlace a guías de EIA/PMA/LASolar.
   * **`/servicios/tecnologia-sig-fotogrametria`** — *Fotogrametría con Dron, Cartografía CTM12 y Tecnología SIG*
     * Enfoque: Vuelos fotogramétricos, ortomosaicos, DEM/MDT, nubes densas, cartografía oficial **MAGNA-SIRGAS Origen Nacional CTM12 (Res. IGAC 471/2020)**, Geodatabases **GDB ANLA (Res. 2182/2016)** y visores web.
     * **Incluir directamente el componente `<ComparativoOrthoDem />`** (slider interactivo Ortomosaico `1.54 cm/px` vs. DEM `6.46 cm/px`) dentro de esta landing como prueba técnica central!
     * Etapas (5 bloques), entregables tangibles, FAQs + JSON-LD, video real (`servicio-sig.mp4`), enlace a guía de CTM12/GDB.
   * **`/servicios/ordenamiento-territorial`** — *Ordenamiento Territorial (POT/PBOT/EOT) y Gestión del Riesgo*
     * Enfoque: Formulación y revisión de POT/PBOT/EOT, estudios básicos y detallados de amenazas, vulnerabilidad y riesgo (**Ley 1523 de 2012** y Decreto 1077/2015), PMGRD/EMRE, determinantes POMCA y viabilidad territorial (Páramos, RUNAP, Ley 2ª).
     * Etapas (5 bloques), entregables tangibles, FAQs + JSON-LD, videos reales (`servicio-ordenamiento.mp4`, `servicios-bg.mp4`), enlace directo a `/herramientas/matriz-exclusion`, `/herramientas/geo-risk` y artículo `sgr-andino`.
   * **`/servicios/servidumbres-mineras`** — *Servidumbres Mineras y Gestión Predial SIG* (ya publicada; corregir sus 2 links `/contacto` y alinear breadcrumbs/navegación cruzada con las otras 4 landings).
2. **Empatar tarjetas y enlaces:**
   * En `src/components/Services.tsx` (Home) y `src/app/servicios/page.tsx`: las **5 tarjetas y las 5 secciones** deben enlazar con un botón consistente (*"Ver alcance y entregables completos →"*) a su respectiva landing `/servicios/[slug]`.
   * Agregar las 4 nuevas URLs a `src/app/sitemap.ts` (`priority: 0.92`), `public/llms.txt` y mensajes contextuales específicos en `src/components/WhatsAppButton.tsx`.

---

### Fase 4 — Unificación Editorial (`/articulos` + `/blog` + `/studio`) y Limpieza de Sanity (P1)
1. **Simplificar la navegación principal (`src/components/Navbar.tsx`):**
   * Orden orientado a conversión (máx. 5 enlaces + botón CTA):
     `Inicio` · `Servicios` · `Herramientas` · `Guías` (`/articulos`) · `Noticias` (`/noticias`) · `[Consulta SIG]` (`/contacto`)
   * Eliminar el ítem duplicado `Blog` de la barra superior para evitar confusión entre *Artículos* y *Blog*.
2. **Integrar publicaciones de `/studio` (Sanity) dentro del ecosistema editorial sin romper URLs existentes:**
   * Mantener funcionando `/blog` y `/blog/[slug]` para no romper enlaces existentes ni lo que Sergio publique desde `/studio`, pero:
     * En `src/app/blog/page.tsx`: quitar el texto *"trends"* y el aviso *"Estamos publicando nuevos contenidos en Sanity.io"* (si no hay posts en Sanity, mostrar enlace elegante a las Guías Técnicas en `/articulos`), cambiar `force-dynamic` por `revalidate = 300` (ISR para mejor rendimiento), y reemplazar las etiquetas `<img>` por `next/image` (con `cdn.sanity.io` ya permitido o verificar `next.config.mjs`) para eliminar los 3 warnings de ESLint.
     * En `src/app/articulos/page.tsx`: si Sanity tiene posts publicados, mostrarlos automáticamente en una sección secundaria (*"Bitácora y Publicaciones Recientes"*) debajo de las guías técnicas, de modo que **todo lo que Sergio publique en `/studio` aparezca automáticamente visible** bajo la sección principal de `Guías`.
3. **Limpiar esquemas duplicados de Sanity:**
   * Verificar con `grep -rn "sanity/schemas"` que nada importa `src/sanity/schemas/post.ts` ni `src/sanity/schemas/project.ts` (la configuración activa usa `src/sanity/schemaTypes/`). Si no se usan, eliminar `src/sanity/schemas/`.

---

### Fase 5 — Pulido Visual, Trust Engineering, Footer SEO y Verificación Final (P2)
1. **Footer corporativo con enlazado interno (`src/components/Footer.tsx`):**
   * Evolucionar a un footer limpio de 4 columnas en `#1a2a44`:
     1. **Marca & Propuesta:** Logo Mapzy, descripción corta y enlace a Google Maps + LinkedIn (`https://www.linkedin.com/in/srfajardos`).
     2. **Servicios:** enlaces directos a las 5 landings (`/servicios/geologia-mineria`, `/servicios/gestion-ambiental`, `/servicios/tecnologia-sig-fotogrametria`, `/servicios/ordenamiento-territorial`, `/servicios/servidumbres-mineras`).
     3. **Recursos y Herramientas:** `/herramientas`, `/articulos`, `/noticias`, `/servicios#casos-de-estudio`.
     4. **Contacto Directo:** `contacto@mapzy.com.co`, `+57 320 259 9940` (WhatsApp), `Cl. 119 #50-50, Bogotá D.C.`, enlace a `/contacto`.
2. **Pulido de `Team.tsx` (`src/components/Team.tsx`):**
   * Corregir tildes (*Andrés F. Bermúdez*, *Juan S. Samboní*).
   * Reemplazar el ícono repetido `<Users />` por un avatar tipográfico institucional de alto contraste (monograma en `#1a2a44` / `#facc15` con especialidad técnica y, en la tarjeta de Sergio, enlace directo a su LinkedIn).
3. **Auditoría final obligatoria antes de push:**
   * Ejecutar:
     ```bash
     cd /home/zaky/mapzy-web
     npx tsc --noEmit
     npm run lint
     RESEND_API_KEY=re_dummy_build_check npm run build
     ```
   * Confirmar **0 errores de TypeScript, 0 errores y 0 warnings de ESLint**, y generación exitosa de todas las páginas estáticas (incluyendo las 5 landings de servicios y `/contacto`).
   * Hacer commit limpio y `git push origin main`.
   * Verificar en producción (`curl -sI`) `HTTP 200` en:
     * `/contacto`
     * `/servicios/geologia-mineria`
     * `/servicios/gestion-ambiental`
     * `/servicios/tecnologia-sig-fotogrametria`
     * `/servicios/ordenamiento-territorial`
     * `/servicios/servidumbres-mineras`
     * `/herramientas` (confirmando que NO lista `caza` ni `cotizador`)
     * `/geo-risk` (confirmando redirección 308 a `/herramientas/geo-risk`)
     * `/sitemap.xml` (confirmando las nuevas URLs).

---

## 3. Prompt listo para entregar a Gemini Hidrogen

```text
Lee y ejecuta íntegramente el plan técnico en /home/zaky/mapzy-web/docs/PLAN_MAESTRO_REESTRUCTURACION_WEB.md siguiendo las fases en orden (Fase 1 a Fase 5).

Reglas clave:
1. Respeta estrictamente el Design System de Mapzy (#1a2a44, #facc15, #020617, TypeScript sin any, 0 errores y 0 warnings en lint).
2. NO modifiques la integración del formulario GIS con Google Drive ni el pipeline de noticias (Supabase/Resend/Cron).
3. Quita el popup de HTTP Basic Auth al entrar a /herramientas/caza y /herramientas/cotizador, oculta ambas del hub público /herramientas y de robots.ts, y protege únicamente el endpoint de envío de correos /api/cotizacion/enviar con clave por header (x-mapzy-send-key contra MAPZY_TOOLS_PASSWORD) para evitar relay abierto de Resend.
4. Empata los 5 servicios con landings dedicadas del mismo nivel que /servicios/servidumbres-mineras (incluyendo el slider ComparativoOrthoDem dentro de /servicios/tecnologia-sig-fotogrametria).
5. Antes de hacer commit y push a main, ejecuta npx tsc --noEmit, npm run lint y RESEND_API_KEY=re_dummy_build_check npm run build, y verifica HTTP 200 en producción tras el despliegue en Vercel.
```
