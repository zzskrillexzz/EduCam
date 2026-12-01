# EduCam · Prototipo de plataforma educativa digital

Prototipo funcional del sitio web del **semillero de investigación EduCam**, orientado a
fortalecer el aprendizaje de las **Ciencias Naturales** mediante recursos interactivos,
experiencias virtuales y actividades colaborativas.

> Esta versión es una demostración **sin base de datos ni autenticación**. Los aportes del foro,
> la bitácora de laboratorio y el progreso de los juegos viven únicamente en la sesión del
> navegador. Las imágenes son marcadores de posición.
>
> 📄 Para retomar el proyecto sin perder decisiones, requisitos ni pendientes, consulta
> [`CONTEXTO.md`](./CONTEXTO.md).

## Tecnologías

- **React 18** + **Vite** (JavaScript / JSX)
- **React Router** para la navegación entre módulos
- **HTML y CSS puro** (sistema de diseño propio, sin frameworks de UI)
- Sin backend, sin base de datos, sin servicios externos obligatorios
- Tipografías **Fraunces** y **Nunito** incluidas localmente (licencia SIL Open Font License)

## Cómo ejecutarlo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # compila la versión de producción en dist/
npm run preview  # sirve la versión compilada
```

Requiere Node.js 18 o superior.

## Módulos implementados

| Módulo | Ruta | Funcionalidades del prototipo |
| --- | --- | --- |
| Inicio | `/` | Hero con mini laboratorio de pH, presentación, enfoque, estadísticas, preguntas frecuentes y llamados a la acción |
| Tutoriales | `/tutoriales` | Filtro por categoría, fichas con duración y nivel, ventana con capítulos y marcado de "visto" |
| Materiales de apoyo | `/materiales` | Búsqueda por texto, filtro por tipo, descarga de resúmenes en `.txt` generados en el navegador |
| Laboratorios virtuales | `/laboratorios` | Tres simulaciones interactivas (pH, fotosíntesis y circuito eléctrico) + bitácora de observaciones |
| Fotos grupales | `/galeria` | Galería tipo mosaico, visor con teclado, favoritos y ficha de cada recuerdo |
| Espacio de debate | `/debate` | Hilos por categoría, respuestas, "me gusta", creación de temas y normas de participación |
| Juegos pedagógicos | `/juegos` | Reto de 6 preguntas con retroalimentación y puntaje + juego de memoria de 6 pares |

## Paleta inspirada en la naturaleza

Los colores se definen como variables CSS en `src/styles/base.css`:

| Token | Color | Uso |
| --- | --- | --- |
| `--forest` `#1B4332` | Bosque profundo | Textos, cabeceras, botones principales |
| `--leaf` `#40916C` | Hoja | Acentos, enlaces, estados activos |
| `--sage` `#74C69D` | Salvia | Detalles, degradados suaves |
| `--mist` `#D8F3DC` | Niebla verde | Fondos de apoyo y etiquetas |
| `--sand` `#F4EFE2` | Arena | Superficies cálidas |
| `--cream` `#FCFAF3` | Crema | Fondo general |
| `--bark` `#8A5A3B` | Corteza | Módulo de materiales |
| `--sun` `#E9B949` | Sol | Avisos y recompensas |
| `--water` `#5B9BA6` | Agua | Módulo de laboratorios |

## Estructura del proyecto

```
src/
├── App.jsx                # Rutas y estructura general
├── main.jsx               # Punto de entrada
├── styles.css             # Importa el sistema visual
├── components/
│   ├── Header.jsx         # Navegación fija y menú móvil
│   ├── Footer.jsx
│   ├── Icons.jsx          # Iconografía SVG propia
│   ├── Modal.jsx          # Diálogo accesible (Esc, foco, scroll)
│   └── PageHero.jsx       # Cabecera reutilizable de módulos
├── data/
│   └── content.js         # Contenido de demostración centralizado
├── pages/                 # Una página por módulo
└── styles/                # Tokens, componentes y estilos por área
```

Todo el contenido de muestra (tutoriales, materiales, fotos, hilos y preguntas) está en
`src/data/content.js`, de modo que se puede reemplazar sin tocar la interfaz.

## Decisiones de diseño y accesibilidad

- Interfaz **sencilla e intuitiva**: seis módulos visibles desde el inicio y navegación fija.
- Diseño **responsive** probado en 1440 px y 390 px sin desbordamiento horizontal.
- Contraste alto, foco visible, etiquetas ARIA, `aria-expanded` en acordeones y pestañas,
  cierre de modales con `Esc`, enlace para saltar al contenido y respeto por
  `prefers-reduced-motion`.
- Microinteracciones con CSS (flotación, burbujas, corriente del circuito) sin librerías.
- Los laboratorios educativos incluyen un **reto** y una explicación científica breve.

## Qué falta para la versión final

1. Conectar una base de datos y autenticación (por ejemplo, Supabase o Firebase) para foro,
   perfiles y bitácoras.
2. Alojar los videos de los tutoriales y los PDF originales de los materiales.
3. Cargar las fotografías reales del semillero con autorización de imagen.
4. Moderación del foro y notificaciones.
5. Panel administrativo para que los docentes publiquen recursos.
6. Pruebas automatizadas de accesibilidad y de navegadores.

---

Prototipo académico desarrollado para el semillero **EduCam** · Ciencias Naturales · Colombia.
