# CONTEXTO DEL PROYECTO · EduCam

> Documento de traspaso para conservar el contexto del prototipo entre sesiones, personas o
> agentes de IA. Última actualización: **14 de noviembre de 2026**.

---

## 1. Resumen

**EduCam** es una plataforma educativa digital creada por el semillero de investigación para
fortalecer el aprendizaje de las **Ciencias Naturales** mediante recursos interactivos,
experiencias virtuales y actividades colaborativas.

El proyecto se encuentra en fase de **prototipo funcional**: toda la interfaz y las
interacciones están implementadas, pero **no existe base de datos, autenticación ni backend**.
Los datos de demostración están centralizados en `src/data/content.js`.

- **Ubicación:** `D:\openxd\abril`
- **Estado:** prototipo navegable, compilable y probado en escritorio y móvil.
- **Última verificación:** `npm run build` correcto; 7 rutas sin desbordamiento horizontal a
  1440 px y 390 px; sin errores de consola.

---

## 2. Requisitos originales del cliente

La plataforma debía contar con una interfaz **sencilla e intuitiva** y estos módulos:

1. **Tutoriales:** videos explicativos sobre el funcionamiento de la página y contenidos
   científicos interactivos.
2. **Materiales de apoyo:** guías, documentos y recursos descargables organizados por temáticas.
3. **Laboratorios virtuales:** simulaciones y experimentos seguros para explorar fenómenos
   científicos.
4. **Fotos grupales:** galería de imágenes de las experiencias y actividades del semillero.
5. **Espacio de debate:** foro para compartir ideas, opiniones y conocimientos científicos.
6. **Juegos pedagógicos online:** actividades lúdicas para reforzar conocimientos.

Requisitos técnicos solicitados:

- **React + HTML** (se añadió Vite como herramienta de desarrollo).
- **Sin base de datos** por ahora.
- **Paleta de colores inspirada en la naturaleza.**
- Enfoque final: aprendizaje colaborativo donde la ciencia se explora, se experimenta y se
  construye colectivamente, promoviendo el pensamiento científico y el uso educativo de la
  tecnología.

---

## 3. Decisiones técnicas

| Decisión | Motivo |
|---|---|
| React 18 + Vite + JavaScript (JSX) | Desarrollo rápido, recarga en caliente y build estático sencillo |
| React Router 6 | Navegación real por rutas (`/tutoriales`, `/laboratorios`, etc.) |
| CSS propio con variables | Control total del sistema visual, sin frameworks de UI |
| Contenido en `src/data/content.js` | Reemplazar datos sin tocar componentes |
| Estado solo en memoria (`useState`) | Cumple el requisito de no usar base de datos |
| Descargas con `Blob` + `URL.createObjectURL` | Botones de materiales funcionales sin servidor |
| Tipografías locales (WOFF2) | El sitio funciona sin conexión y sin Google Fonts |
| Iconos SVG propios (`Icons.jsx`) | Evita dependencias y mantiene coherencia visual |
| Sin assets de imagen | Se usan gradientes y emojis como marcadores de posición explícitos |

**No se usó:** Tailwind, Bootstrap, Redux, Firebase, Supabase, axios, backend, empaquetadores
alternativos ni librerías de animación.

---

## 4. Sistema visual

### Paleta (definida en `src/styles/base.css`)

| Token | Hex | Uso |
|---|---|---|
| `--forest-900` | `#0F2A21` | Fondo del footer |
| `--forest` | `#1B4332` | Textos principales, boletines, botón primario |
| `--moss` | `#2D6A4F` | Variantes y hovers |
| `--leaf` | `#40916C` | Acentos, enlaces, estados activos |
| `--sage` | `#74C69D` | Degradados y detalles |
| `--mist` | `#D8F3DC` | Fondos suaves, etiquetas |
| `--sage-50` | `#F0F8F2` | Fondo de secciones alternas |
| `--sand` | `#F4EFE2` | Superficie cálida |
| `--cream` | `#FCFAF3` | Fondo general |
| `--bark` | `#8A5A3B` | Identidad del módulo Materiales |
| `--sun` | `#E9B949` | Avisos, recompensas, retos |
| `--water` | `#5B9BA6` | Identidad del módulo Laboratorios |
| `--ink` | `#16241E` | Texto de cuerpo |
| `--muted` | `#5C6F64` | Texto secundario |

### Tipografías

- **Fraunces** (serif variable, 400–700) para títulos: `--font-display`.
- **Nunito** (sans variable, 400–800) para cuerpo: `--font-body`.
- Archivos locales: `src/assets/fonts/fraunces-latin.woff2` y `nunito-latin.woff2`.
- Licencia SIL Open Font License.

### Estilos por archivo

| Archivo | Contenido |
|---|---|
| `src/styles.css` | Importa todos los parciales |
| `src/styles/base.css` | Tokens, reset, tipografía, botones, header, footer, responsive base |
| `src/styles/home.css` | Hero, estadísticas, módulos, enfoque, nosotros, FAQ, CTA |
| `src/styles/pages.css` | Cabeceras de página, modales, tutoriales, materiales |
| `src/styles/community.css` | Galería, lightbox, debate y tarjetas laterales |
| `src/styles/labs.css` | Simulaciones de pH, fotosíntesis y circuito, bitácora |
| `src/styles/games.css` | Quiz, memoria, beneficios y CTA |

---

## 5. Estructura de archivos

```
D:\openxd\abril
├── index.html                  # Documento base, metadatos y favicon SVG
├── package.json                # Scripts y dependencias
├── vite.config.js              # Configuración de Vite (puerto 5173)
├── README.md                   # Guía de uso y documentación principal
├── CONTEXTO.md                 # Este documento de traspaso
├── .gitignore
├── dist/                       # Build de producción (generado)
└── src/
    ├── main.jsx                # Entrada + BrowserRouter
    ├── App.jsx                 # Rutas, ScrollToTop y página 404
    ├── styles.css              # Punto de entrada de estilos
    ├── assets/fonts/           # Fraunces y Nunito (WOFF2)
    ├── components/
    │   ├── Header.jsx          # Navegación fija, menú móvil, estado activo
    │   ├── Footer.jsx          # Enlaces, contacto y nota de prototipo
    │   ├── Icons.jsx           # ~30 iconos SVG propios
    │   ├── Modal.jsx           # Portal, Esc, bloqueo de scroll, foco atrapado/restaurado
    │   └── PageHero.jsx        # Cabecera reutilizable con tonos por módulo
    ├── data/
    │   └── content.js          # TODO el contenido de demostración
    ├── pages/
    │   ├── Inicio.jsx          # Landing y mini laboratorio de pH
    │   ├── Tutoriales.jsx      # Filtros, tarjetas y modal con capítulos
    │   ├── Materiales.jsx      # Búsqueda, filtros y descarga de resúmenes
    │   ├── Laboratorios.jsx    # 3 simulaciones + bitácora
    │   ├── Galeria.jsx         # Mosaico, lightbox y favoritos
    │   ├── Debate.jsx          # Hilos, respuestas, likes y nuevo tema
    │   └── Juegos.jsx          # Quiz de 6 preguntas + memoria de 6 pares
    └── styles/                 # Parciales CSS descritos arriba
```

---

## 6. Rutas y funcionalidad implementada

### `/` · Inicio
- Hero con titular, llamados a la acción y **mini laboratorio de pH** funcional (limón, agua,
  bicarbonato).
- Estadísticas: 6 módulos, 14 recursos, 8 experiencias, 100 % colaborativo.
- Tarjetas de los 6 módulos con enlaces.
- Sección “Nuestro enfoque” (explorar, experimentar, construir colectivamente).
- Sección del semillero, acordeón de preguntas frecuentes y CTA final.

### `/tutoriales`
- 6 tutoriales de demostración con categoría, nivel, duración y 4 capítulos.
- Filtro por categoría (Todos, Plataforma, Ciencias Naturales, Biología, Química, Física,
  Ecología).
- Modal con espacio reservado para el video, capítulos y botón **Marcar como visto**
  (estado en memoria).
- Sección “Un tutorial, tres momentos”.

### `/materiales`
- 8 recursos de demostración (guías, talleres, infografías, artículo).
- Búsqueda por título, tema, descripción o tipo.
- Filtro por tipo y estado vacío con limpieza de filtros.
- **Descarga real** de un resumen `.txt` generado con `Blob` (nombre `educam-<id>.txt`).
- Aviso explícito de que en la versión final serán PDF.

### `/laboratorios`
- Selector de 3 laboratorios y botón **Reiniciar** (remonta la simulación).
- **Mezclas y pH:** slider 0–14, color del líquido interpolado, tira indicadora, clasificación
  ácido/neutro/básico y atajos a 5 sustancias.
- **Fotosíntesis:** sliders de luz y agua; crecimiento calculado con
  `luz * 0.55 + agua * 0.45`; estado textual, burbujas y fórmula química.
- **Circuito eléctrico:** interruptor (role `switch`), 1–3 pilas, dos bombillas SVG con brillo
  proporcional, animación de corriente y lectura de intensidad.
- **Bitácora** de observaciones en memoria con hora local.

### `/galeria`
- 8 recuerdos con gradientes y emojis; mosaico con piezas anchas y altas.
- Visor modal, navegación con flechas del teclado, botón de favorita.
- Nota visible de que las imágenes son marcadores de posición.

### `/debate`
- 4 hilos iniciales con categorías, autores, roles, fechas, likes y respuestas.
- Filtro por categoría, acordeón de respuestas, “me gusta” y respuesta funcional.
- Modal **Nuevo tema** con validación; el tema se añade al inicio de la lista.
- Barra lateral con normas, categorías y buena pregunta.
- Aviso de que todo se guarda solo en la sesión.

### `/juegos`
- **Reto científico:** 6 preguntas, barra de progreso, 20 puntos por acierto, retroalimentación
  con explicación, resultado con anillo de porcentaje y reinicio.
- **Parejas de la naturaleza:** 12 cartas, 6 pares, contador de movimientos, detección de pares y
  mensaje de victoria con reinicio.
- Beneficios y CTA para proponer juegos en el foro.

### Rutas no encontradas
- Página 404 amable con enlace al inicio.

---

## 7. Estado de los datos

- No hay `localStorage`, cookies, API ni base de datos.
- El estado vive en `useState` y **se pierde al recargar** (comportamiento intencional y avisado
  en la interfaz).
- Todo el contenido inicial se edita en `src/data/content.js`:

| Export | Contenido |
|---|---|
| `modulos` | Tarjetas de los 6 módulos de inicio |
| `estadisticas` | Cifras de la landing |
| `pilares` | Enfoque explorar / experimentar / construir |
| `tutoriales` | 6 tutoriales con capítulos |
| `materiales` | 8 recursos descargables |
| `laboratorios` | Metadatos de las 3 simulaciones |
| `fotos` | 8 recuerdos de la galería |
| `hilos` | Conversaciones iniciales del foro |
| `preguntas` | Quiz de ciencias (6) |
| `parejas` | Emojis del juego de memoria |
| `preguntasFrecuentes` | FAQ de la landing |

Los identificadores de las simulaciones (`ph`, `fotosintesis`, `circuito`) están vinculados al
objeto `simuladores` dentro de `src/pages/Laboratorios.jsx`; si se agrega una nueva simulación hay
que registrar su componente allí y añadir su metadato en `laboratorios`.

---

## 8. Cómo ejecutar y compilar

```bash
cd D:\openxd\abril
npm install        # solo la primera vez
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4173
```

- Requiere Node.js 18 o superior (probado con Node 24 y npm 11).
- Dependencias principales: `react`, `react-dom`, `react-router-dom`; desarrollo: `vite`,
  `@vitejs/plugin-react`.
- `dist/` y `node_modules/` están ignorados en `.gitignore`.

---

## 9. Verificación ya realizada

- Build de producción sin errores ni advertencias de Vite.
- Pruebas funcionales con Chromium (Playwright) sobre la app en desarrollo:
  - mini laboratorio del inicio,
  - filtro y modal de tutoriales + “visto”,
  - búsqueda y descarga de materiales,
  - fotosíntesis, circuito, reinicio y bitácora,
  - respuesta y creación de temas en el foro,
  - quiz completo (6/6) y juego de memoria,
  - menú móvil.
- Revisión visual a 1440 px y 390 px de las 7 rutas.
- Comprobación de ancho de página: sin scroll horizontal en ninguna ruta móvil.
- Consola del navegador sin errores.
- Modales con foco inicial en el diálogo, trampa de tabulación, cierre con Esc y restauración
  del foco.

---

## 10. Limitaciones conocidas (intencionales en el prototipo)

1. **Videos:** no hay archivos de video; el modal muestra un espacio reservado y lo explica.
2. **Fotografías:** son gradientes con emojis; falta cargar imágenes reales autorizadas.
3. **Materiales:** las descargas son resúmenes `.txt`, no los PDF definitivos.
4. **Foro:** no persiste, no hay usuarios, moderación ni notificaciones.
5. **Juegos:** el progreso no se guarda entre sesiones.
6. **Laboratorios:** son simulaciones didácticas simplificadas, no modelos científicos exactos.
7. **Sin panel administrativo** para publicar recursos.
8. **Accesibilidad:** se implementaron buenas prácticas básicas, pero no se ha ejecutado una
   auditoría formal (axe/WAVE) ni pruebas con lectores de pantalla.
9. **SEO:** metadatos básicos; no hay `sitemap`, datos estructurados ni pre-renderizado.
10. **Enrutamiento estático:** al desplegar en un hosting estático se necesita fallback SPA hacia
    `index.html`.

---

## 11. Próximos pasos sugeridos

1. **Base de datos y autenticación** (Supabase o Firebase) para foro, perfiles, bitácoras y
   progreso de juegos.
2. **Almacenamiento de archivos**: PDFs reales, videos (YouTube no listado, Vimeo o Mux) y fotos
   del semillero con consentimiento de imagen.
3. **Panel docente/admin** para publicar tutoriales, materiales y preguntas de juegos.
4. **Moderación del foro**: roles, reportes, aprobación de temas y notificaciones.
5. **Persistencia local opcional** (`localStorage`) como paso intermedio antes del backend.
6. **Analítica educativa**: progreso por estudiante, resultados de quiz y bitácoras exportables.
7. **Accesibilidad y rendimiento**: auditoría axe, pruebas con teclado/lector de pantalla,
   imágenes optimizadas y `loading="lazy"`.
8. **SEO y despliegue**: fallback SPA, `sitemap`, metadatos por ruta y despliegue en Netlify,
   Vercel o GitHub Pages.

---

## 12. Convenciones para seguir trabajando

- **Idioma:** toda la interfaz, los datos y los comentarios están en **español**.
- **Estilo:** componentes funcionales, sin clases, hooks estándar y nombres descriptivos en
  español para datos/UI.
- **CSS:** usar los tokens existentes; no introducir colores fuera de la paleta sin justificar.
  Mantener la separación por parciales y los breakpoints en 1080, 1024, 900, 820, 720, 680, 640 y
  560 px según el archivo.
- **Contenido:** editar `src/data/content.js`, no incrustar textos largos en los componentes.
- **Iconos:** agregar nuevos en `src/components/Icons.jsx` reutilizando el componente `Svg`.
- **Modales:** usar `components/Modal.jsx` para heredar accesibilidad y bloqueo de scroll.
- **Nuevas páginas:** registrarlas en `App.jsx`, añadir enlace en `Header.jsx` y `Footer.jsx`, y
  reutilizar `PageHero`.
- **Sin dependencias nuevas** salvo necesidad justificada; el prototipo es deliberadamente
  ligero y funciona sin conexión.

---

## 13. Prompt corto para retomar con un agente de IA

> Estoy continuando el prototipo **EduCam** en `D:\openxd\abril` (React 18 + Vite, sin base de
> datos). Lee `CONTEXTO.md` y `README.md` antes de cambiar nada. La interfaz está completa y
> probada; el contenido de demostración vive en `src/data/content.js` y los estilos en
> `src/styles/`. Mantén la paleta natural, el español y la accesibilidad existente. No agregues
> backend ni dependencias sin pedírmelo. Cuando termines, ejecuta `npm run build` y verifica las
> rutas en escritorio y móvil.

---

*Documento de contexto del prototipo EduCam · Semillero de investigación · Ciencias Naturales ·
Colombia.*
