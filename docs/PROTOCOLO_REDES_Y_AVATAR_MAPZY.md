# Protocolo de Redes Sociales, LinkedIn y Avatar Educativo — Mapzy S.A.S.

Guía práctica de lanzamiento desde cero para conectar **LinkedIn, Instagram, Facebook y YouTube** con `https://www.mapzy.com.co`, generar tráfico orgánico cualificado y producir piezas educativas con avatar y tus vuelos de dron / modelos 3D.

---

## 1. Arquitectura de canales (por orden de retorno B2B en Colombia)

| Red | Prioridad | Rol en el embudo | Qué publicar |
| :--- | :---: | :--- | :--- |
| **LinkedIn** *(Perfil personal de Sergio + Página de empresa Mapzy)* | 🥇 **#1 B2B** | Decisores de minería, energía solar, ingeniería, consultoría y gerentes ambientales | 1 carrusel PDF técnico + 1 post de opinión/radar semanal (enlazando a `www.mapzy.com.co/articulos/...`) |
| **Instagram** (`@mapzy.colombia` o `@mapzy.co`) | 🥈 **#2 Descubrimiento** | Visibilidad visual de vuelos de dron, modelos 3D y píldoras educativas | 2 Reels verticales (`9:16`) por semana + 1 carrusel (`4:5`) reciclado de LinkedIn |
| **YouTube** (`@MapzyColombia`) | 🥉 **#3 SEO / IA** | Los videos de YouTube salen directo en Google y ChatGPT | Los mismos 2 Reels subidos como **YouTube Shorts** + 1 video largo/mes (3–5 min) |
| **Facebook** (Página Mapzy vinculada a Meta Business Suite) | 4️⃣ **Espejo automático** | Alcance regional en municipios mineros y alcaldías (POT/EOT) | Publicación espejo automática desde Instagram vía Meta Business Suite (0 trabajo extra) |

---

## 2. Paso a paso para crear y unificar las 4 cuentas (checklist de 30 minutos)

1. **Handle y nombre coherente:** intenta reservar el mismo usuario en IG, YT y FB (ej. `@mapzycolombia` o `@mapzy.sas`) y el nombre **Mapzy — Cartografía, Minería y Sostenibilidad**.
2. **Bio estándar (lista para pegar en IG / FB / YT):**
   > 🛰️ Geociencias, Fotogrametría con Dron y Modelado 3D en Colombia
   > 🌿 EIA (Res. 0940/2026) · PMA · LASolar · PTO · ECRR · Servidumbres
   > 📍 Bogotá D.C. | Cobertura Nacional
   > 👇 Guías gratis y cotizador GIS:
   > https://www.mapzy.com.co
3. **LinkedIn — Revivir tu perfil personal + crear Página de Empresa Mapzy:**
   * En LinkedIn B2B, los perfiles personales tienen **5x más alcance** que las páginas de empresa. La estrategia es: crear la página de empresa **Mapzy S.A.S.** (para que aparezca el logo en tu experiencia laboral y enlace a `https://www.mapzy.com.co`), pero publicar los análisis y carruseles desde tu **perfil personal** etiquetando a Mapzy.
   * **Titular (Headline) sugerido para Sergio en LinkedIn:**
     `Fundador de Mapzy | Geociencias, Fotogrametría con Dron, Modelado 3D y Consultoría Ambiental (EIA, PTO, ECRR, LASolar, SIG CTM12) en Colombia`
   * **Sección "Acerca de" sugerida (con tu estilo pragmático):**
     > El deterioro ambiental casi nunca nace de desarrollar un proyecto productivo; casi siempre nace de diseñarlo y gestionarlo a ciegas.
     >
     > Soy Ingeniero y Especialista en Gestión Ambiental (UPTC), fundador de Mapzy S.A.S. en Bogotá. Ayudo a titulares mineros, desarrolladores de parques solares, firmas de infraestructura y municipios en Colombia a blindar técnica, cartográfica y ambientalmente sus proyectos ante ANM, ANLA, CAR y UPME.
     >
     > Qué resolvemos en Mapzy:
     > • Estudios de Impacto Ambiental (EIA bajo Resolución 0940 de 2026), PMA e ICA.
     > • Licenciamiento y viabilidad territorial para proyectos solares (LASolar – Decreto 1033 de 2025).
     > • Planes de Trabajos y Obras (PTO), soporte ECRR (Res. 100 de 2020) y servidumbres.
     > • Vuelos fotogramétricos con dron, modelos 3D (Agisoft Metashape / LeapFrog), cartografía oficial CTM12 y GDB ANLA.
     >
     > 🌐 Portafolio, guías técnicas y herramientas gratuitas: https://www.mapzy.com.co
     > 📲 WhatsApp directo: +57 320 259 9940
4. **Conectar todo en `mapzy-web`:** apenas tengas las 4 URLs reales, actualizamos `ContactoForm.tsx`, `Footer.tsx`, `sameAs` en `layout.tsx` y `public/llms.txt`.

---

## 3. Flujo de producción con Avatar Educativo + tus vuelos de dron / 3D

### Diseño visual ganador (`1080×1920`, 45–60 segundos)
* **Mitad superior (65–70%):** tu video real de dron 4K o modelo 3D de Agisoft girando (da credibilidad técnica real que ninguna cuenta con IA genérica tiene).
* **Esquina/tercio inferior (30%):** tu avatar hablando (con fondo transparente o marco circular `#facc15`) + subtítulos dinámicos en fuente sans bold blanca con palabras clave en `#facc15`.
* **Herramientas recomendadas:**
  * **Opción A (tu avatar realista):** **HeyGen** (grabas 2 minutos una vez en buena luz) + voz natural clonada en **ElevenLabs** (o grabas tu audio directo en el celular en 45 s para $0 de costo en voz).
  * **Opción B (cero suscripción inicial):** tu propia voz grabada en 45 s + tus clips verticales de dron/3D + subtítulos automáticos en **CapCut** (gratis).

### Comando `ffmpeg` local para sacar clips verticales (`1080×1920`) desde tus videos de `public/videos/`
```bash
ffmpeg -i public/videos/hero-territorio.mp4 \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" \
  -c:v libx264 -crf 22 -pix_fmt yuv420p -an reel_fondo_territorio.mp4
```

---

## 4. Primeros 4 guiones listos para producir (45–55 s c/u)

### Reel / Short #1 — Nueva metodología de EIA 2026 (Resolución 0940)
* **Visual de fondo:** `servicios-bg.mp4` (carretera andina + taludes) → `hero-territorio.mp4`.
* **Gancho (0–3 s):** *"¿Estás formulando un Estudio de Impacto Ambiental en Colombia con la metodología de 2018? Cuidado, porque eso ya cambió."*
* **Desarrollo (3–40 s):** *"Con la Resolución 0940 de julio de 2026, el Ministerio de Ambiente derogó la Resolución 1402 de 2018 y puso en marcha la nueva MGEPEA. Ahora todo EIA ante la ANLA o una CAR exige tres cosas que antes muchos dejaban por fuera: cuantificación obligatoria de Gases de Efecto Invernadero, enfoque transversal de debida diligencia en derechos humanos y delimitación del área de influencia por unidades de análisis reales con cartografía SIG estricta. Solo si tu estudio empezó antes de julio de 2026 puedes acogerte al régimen de transición de 18 meses."*
* **Cierre / CTA (40–50 s):** *"Te dejé la tabla comparativa completa 2018 vs. 2026 gratis en www.mapzy.com.co — entra desde el enlace del perfil."*

### Reel / Short #2 — Parques Solares en Colombia (Licencia LASolar)
* **Visual de fondo:** `drone-valle-aluvial.mp4` → `drone-cenital-rio.mp4`.
* **Gancho (0–3 s):** *"Un buen nivel de radiación solar no sirve de nada si compras un predio que no pasa el filtro ambiental."*
* **Desarrollo (3–40 s):** *"En Colombia, el Decreto 1033 de 2025 creó la Licencia Ambiental Solar —LASolar— para proyectos entre 10 y 100 megavatios ante la ANLA, reduciendo tiempos hasta en un 70%. Pero tiene letra menuda: el predio debe estar en áreas transformadas según CORINE Land Cover, respetar distancias a otros parques y no chocar con áreas protegidas como un DRMI. Un vuelo con dron y un cruce SIG antes de firmar opción de compra te ahorran meses y millones."*
* **Cierre / CTA (40–50 s):** *"Lee la hoja de ruta completa por megavatios en www.mapzy.com.co/articulos."*

### Reel / Short #3 — Modelos 3D con Dron para PTO Minero
* **Visual de fondo:** `servicio-geologia.mp4` (modelo 3D cantera San Rafael) → `servicio-sig.mp4` (modelo 3D Belén con cámaras azules).
* **Gancho (0–3 s):** *"Así se ve una cantera medida con dron y modelada en 3D frente a la topografía tradicional de escritorio."*
* **Desarrollo (3–40 s):** *"Cuando presentas un Plan de Trabajos y Obras ante la ANM o haces la reconciliación anual de reservas bajo la Resolución 100 de 2020, un error de metros en un talud o en un botadero se convierte en requerimientos técnicos. Con un vuelo fotogramétrico amarrado a puntos GNSS en CTM12 obtenemos mallas 3D, volúmenes exactos de frentes y acopios, y la misma base cartográfica para tu EIA y tu PMA."*
* **Cierre / CTA (40–50 s):** *"Si necesitas levantar un modelo 3D o actualizar tu PTO, escríbenos directo en www.mapzy.com.co."*

### Reel / Short #4 — Servidumbres Mineras y Energéticas (La regla de los 20 días)
* **Visual de fondo:** `servicio-ambiental.mp4` (cañón y viaducto) → `servicio-ordenamiento.mp4`.
* **Gancho (0–3 s):** *"Tener título minero o punto de conexión UPME no significa que puedas entrar mañana al predio."*
* **Desarrollo (3–40 s):** *"En Colombia, aunque la minería y la energía sean de utilidad pública, la superficie tiene dueños y poseedores. Desde la Ley 1955 de 2019, las servidumbres mineras siguen el procedimiento de la Ley 1274 de 2009: aviso formal con plano exacto de linderos, avalúo técnico justo y una etapa obligatoria de negociación directa de 20 días calendario antes de ir ante un juez. Negociar sobre topografía real en CTM12 evita bloqueos y demandas."*
* **Cierre / CTA (40–50 s):** *"Te dejé la guía legal y predial completa en www.mapzy.com.co."*

---

## 5. Rutina semanal sostenible (máximo 2 horas/semana)
* **Lunes (15 min):** lees tu propio correo automático del **Radar Semanal Mapzy** y eliges 1 noticia caliente para comentar en un post corto de LinkedIn (enlazando a `www.mapzy.com.co/noticias`).
* **Miércoles (1 h):** grabas/generas 2 Reels de 50 s con los guiones anteriores y los programas para jueves y sábado en **Meta Business Suite (IG + FB)** y **YouTube Studio (Shorts)**.
* **Viernes (30 min):** conviertes la tabla comparativa de 1 artículo en un **carrusel PDF de 6 láminas** (`#1a2a44` / `#facc15`) y lo publicas en LinkedIn + Instagram + Google Maps Post.
