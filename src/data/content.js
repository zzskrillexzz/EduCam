export const modulos = [
  {
    id: 'tutoriales',
    to: '/tutoriales',
    icon: 'play',
    title: 'Tutoriales',
    kicker: 'Aprende paso a paso',
    description:
      'Videos explicativos sobre el funcionamiento de la plataforma y contenidos científicos interactivos.',
    color: 'leaf',
  },
  {
    id: 'materiales',
    to: '/materiales',
    icon: 'book',
    title: 'Materiales de apoyo',
    kicker: 'Recursos descargables',
    description:
      'Guías, documentos y recursos organizados por temáticas para acompañar cada experiencia de aprendizaje.',
    color: 'bark',
  },
  {
    id: 'laboratorios',
    to: '/laboratorios',
    icon: 'flask',
    title: 'Laboratorios virtuales',
    kicker: 'Experimenta sin riesgos',
    description:
      'Simulaciones que permiten explorar fenómenos científicos de manera segura, cuantas veces sea necesario.',
    color: 'water',
  },
  {
    id: 'galeria',
    to: '/galeria',
    icon: 'camera',
    title: 'Fotos grupales',
    kicker: 'Memoria del semillero',
    description:
      'Galería de imágenes que evidencia las experiencias, salidas y actividades del semillero EduCam.',
    color: 'sun',
  },
  {
    id: 'debate',
    to: '/debate',
    icon: 'chat',
    title: 'Espacio de debate',
    kicker: 'Pensemos juntos',
    description:
      'Foro para compartir ideas, opiniones y conocimientos científicos con otros estudiantes y docentes.',
    color: 'moss',
  },
  {
    id: 'juegos',
    to: '/juegos',
    icon: 'game',
    title: 'Juegos pedagógicos',
    kicker: 'Aprender jugando',
    description:
      'Actividades lúdicas que refuerzan los conocimientos científicos de manera divertida y colaborativa.',
    color: 'sage',
  },
]

export const estadisticas = [
  { value: '6', label: 'módulos interactivos' },
  { value: '14', label: 'recursos de apoyo' },
  { value: '8', label: 'experiencias del semillero' },
  { value: '100%', label: 'aprendizaje colaborativo' },
]

export const pilares = [
  {
    icon: 'sparkles',
    title: 'Explorar',
    text: 'Partimos de preguntas auténticas sobre el mundo natural para despertar la curiosidad y el asombro.',
  },
  {
    icon: 'flask',
    title: 'Experimentar',
    text: 'Probamos, medimos y equivocarnos forma parte del proceso: los laboratorios virtuales hacen posible practicar sin riesgos.',
  },
  {
    icon: 'users',
    title: 'Construir colectivamente',
    text: 'Compartimos hallazgos en el foro y en los encuentros del semillero, porque la ciencia también se hace en comunidad.',
  },
]

export const tutoriales = [
  {
    id: 'como-navegar',
    title: 'Cómo navegar por EduCam',
    category: 'Plataforma',
    duration: '4:20',
    level: 'Básico',
    emoji: '🧭',
    tone: 'tone-1',
    description:
      'Recorrido por los seis módulos de la plataforma: qué encontrarás en cada uno y cómo aprovechar mejor los recursos.',
    chapters: [
      'Conoce la página de inicio y el menú principal',
      'Cómo usar los filtros de materiales',
      'Ingresa a un laboratorio virtual',
      'Participa en el espacio de debate',
    ],
  },
  {
    id: 'ciclo-agua',
    title: 'El ciclo del agua en 5 minutos',
    category: 'Ciencias Naturales',
    duration: '5:12',
    level: 'Básico',
    emoji: '💧',
    tone: 'tone-2',
    description:
      'Evaporación, condensación y precipitación explicadas con ejemplos cotidianos del clima colombiano.',
    chapters: [
      'El agua en la atmósfera',
      'Evaporación y transpiración',
      'Formación de nubes',
      'Precipitación y escorrentía',
    ],
  },
  {
    id: 'celula',
    title: 'La célula: la unidad de la vida',
    category: 'Biología',
    duration: '7:45',
    level: 'Intermedio',
    emoji: '🧫',
    tone: 'tone-3',
    description:
      'Recorre las partes de la célula vegetal y animal con una animación comparativa y ejemplos del entorno.',
    chapters: [
      'Qué es una célula',
      'Membrana y citoplasma',
      'Organelos con función',
      'Diferencias entre célula animal y vegetal',
    ],
  },
  {
    id: 'mezclas',
    title: 'Mezclas y disoluciones en casa',
    category: 'Química',
    duration: '6:30',
    level: 'Intermedio',
    emoji: '🧪',
    tone: 'tone-4',
    description:
      'Prepara mezclas homogéneas y heterogéneas con materiales de cocina y aprende a clasificarlas.',
    chapters: [
      'Sustancia pura y mezcla',
      'Mezclas homogéneas',
      'Mezclas heterogéneas',
      'Reto: clasifica tu desayuno',
    ],
  },
  {
    id: 'energia',
    title: 'Energía: formas y transformaciones',
    category: 'Física',
    duration: '8:05',
    level: 'Intermedio',
    emoji: '⚡',
    tone: 'tone-5',
    description:
      'De la energía del sol al movimiento: identificamos cómo se transforma la energía en situaciones reales.',
    chapters: [
      'Qué es la energía',
      'Energía cinética y potencial',
      'Transformaciones en cadena',
      'Construye tu propio circuito',
    ],
  },
  {
    id: 'huerta',
    title: 'Huerta escolar: del semillero a la cosecha',
    category: 'Ecología',
    duration: '9:10',
    level: 'Básico',
    emoji: '🌱',
    tone: 'tone-6',
    description:
      'Guía audiovisual para montar una huerta en el colegio, con criterios de luz, sustrato y riego.',
    chapters: [
      'Elegir el lugar',
      'Preparar el sustrato',
      'Siembra y riego',
      'Registro de crecimiento',
    ],
  },
]

export const materiales = [
  {
    id: 'guia-celula',
    title: 'Guía de laboratorio: observando células',
    type: 'Guía',
    theme: 'Biología',
    pages: 8,
    size: '1,2 MB',
    emoji: '🔬',
    description:
      'Procedimiento completo para preparar una muestra de cebolla y observar células al microscopio.',
  },
  {
    id: 'taller-ciclo-agua',
    title: 'Taller: el ciclo del agua en mi colegio',
    type: 'Taller',
    theme: 'Ciencias Naturales',
    pages: 6,
    size: '860 KB',
    emoji: '🌧️',
    description:
      'Actividades para identificar evaporación, condensación y precipitación en el entorno escolar.',
  },
  {
    id: 'infografia-ecosistemas',
    title: 'Infografía: ecosistemas de Colombia',
    type: 'Infografía',
    theme: 'Ecología',
    pages: 2,
    size: '3,4 MB',
    emoji: '🌳',
    description:
      'Mapa visual de páramos, selvas, sabanas y humedales con sus especies representativas.',
  },
  {
    id: 'guia-mezclas',
    title: 'Guía práctica: mezclas y disoluciones',
    type: 'Guía',
    theme: 'Química',
    pages: 10,
    size: '1,6 MB',
    emoji: '⚗️',
    description:
      'Experimentos con materiales caseros para diferenciar mezclas homogéneas y heterogéneas.',
  },
  {
    id: 'taller-energia',
    title: 'Taller: construye un circuito simple',
    type: 'Taller',
    theme: 'Física',
    pages: 5,
    size: '740 KB',
    emoji: '🔋',
    description:
      'Instrucciones paso a paso para armar un circuito en serie con materiales reciclados.',
  },
  {
    id: 'articulo-polifenoles',
    title: 'Artículo: polifenoles en frutas locales',
    type: 'Artículo',
    theme: 'Bioquímica',
    pages: 12,
    size: '2,1 MB',
    emoji: '🍇',
    description:
      'Lectura del semillero sobre antioxidantes presentes en frutas de la región y sus métodos de medición.',
  },
  {
    id: 'infografia-sistema-solar',
    title: 'Infografía: nuestro sistema solar',
    type: 'Infografía',
    theme: 'Astronomía',
    pages: 1,
    size: '2,8 MB',
    emoji: '🪐',
    description:
      'Distancias, tamaños y curiosidades de los planetas, lista para imprimir en formato grande.',
  },
  {
    id: 'protocolo-huerta',
    title: 'Protocolo: huerta escolar sostenible',
    type: 'Guía',
    theme: 'Ecología',
    pages: 14,
    size: '1,9 MB',
    emoji: '🌻',
    description:
      'Plan de siembra, calendario de riego y bitácora de observaciones para todo el año escolar.',
  },
]

export const laboratorios = [
  {
    id: 'ph',
    name: 'Mezclas y pH',
    icon: 'flask',
    tagline: 'Química',
    description:
      'Agrega gotas de sustancia a un vaso y observa cómo cambia el pH y el color del indicador.',
  },
  {
    id: 'fotosintesis',
    name: 'Fotosíntesis',
    icon: 'leaf',
    tagline: 'Biología',
    description:
      'Ajusta la luz y el agua disponibles para descubrir cuándo una planta crece mejor.',
  },
  {
    id: 'circuito',
    name: 'Circuito eléctrico',
    icon: 'bulb',
    tagline: 'Física',
    description:
      'Arma un circuito con baterías y bombillas, y observa qué ocurre al abrir o cerrar el interruptor.',
  },
]

export const fotos = [
  {
    id: 1,
    emoji: '🧑‍🔬',
    title: 'Primer encuentro del semillero',
    place: 'Laboratorio escolar',
    date: 'Marzo 2024',
    tone: 'ph-1',
    alt: 'Estudiantes reunidos alrededor de una mesa de laboratorio',
    span: 'wide',
  },
  {
    id: 2,
    emoji: '🌿',
    title: 'Salida de campo: humedal',
    place: 'Humedal La Conejera',
    date: 'Abril 2024',
    tone: 'ph-2',
    alt: 'Grupo de estudiantes observando plantas en un humedal',
    span: '',
  },
  {
    id: 3,
    emoji: '🔬',
    title: 'Observando células',
    place: 'Laboratorio escolar',
    date: 'Mayo 2024',
    tone: 'ph-3',
    alt: 'Estudiante mirando por un microscopio',
    span: '',
  },
  {
    id: 4,
    emoji: '🌱',
    title: 'Siembra de la huerta',
    place: 'Patio del colegio',
    date: 'Agosto 2024',
    tone: 'ph-4',
    alt: 'Estudiantes sembrando plántulas en una huerta escolar',
    span: 'tall',
  },
  {
    id: 5,
    emoji: '💧',
    title: 'Feria del agua',
    place: 'Biblioteca',
    date: 'Septiembre 2024',
    tone: 'ph-5',
    alt: 'Maqueta del ciclo del agua elaborada por estudiantes',
    span: '',
  },
  {
    id: 6,
    emoji: '🪐',
    title: 'Noche de astronomía',
    place: 'Azotea del colegio',
    date: 'Octubre 2024',
    tone: 'ph-6',
    alt: 'Estudiantes observando el cielo nocturno con un telescopio',
    span: '',
  },
  {
    id: 7,
    emoji: '🏅',
    title: 'Feria de la ciencia',
    place: 'Auditorio municipal',
    date: 'Noviembre 2024',
    tone: 'ph-7',
    alt: 'Equipo del semillero presentando su proyecto en una feria de ciencia',
    span: 'wide',
  },
  {
    id: 8,
    emoji: '🤝',
    title: 'Cierre de año del semillero',
    place: 'Aula múltiple',
    date: 'Diciembre 2024',
    tone: 'ph-8',
    alt: 'Foto grupal del semillero al finalizar el año',
    span: '',
  },
]

export const hilos = [
  {
    id: 'h1',
    title: '¿Cómo afecta el cambio climático a los páramos?',
    category: 'Ecología',
    author: 'Valentina Rojas',
    role: 'Grado 10.º',
    date: '12 nov 2026',
    body: 'En la salida de campo vimos que algunos frailejones tenían hojas más pequeñas. ¿Será una respuesta al aumento de temperatura? ¿Qué otras señales podemos observar?',
    likes: 14,
    replies: [
      {
        author: 'Prof. Camilo Ortiz',
        role: 'Docente acompañante',
        date: '12 nov 2026',
        text: 'Muy buena observación. El tamaño de las hojas puede relacionarse con la disponibilidad de agua, no solo con la temperatura. Podríamos registrar humedad y altura de la planta durante un mes.',
      },
      {
        author: 'Samuel Gómez',
        role: 'Grado 11.º',
        date: '13 nov 2026',
        text: 'En el laboratorio virtual de fotosíntesis se ve algo parecido: con menos agua la planta crece menos. Podemos comparar nuestros datos con esa simulación.',
      },
    ],
  },
  {
    id: 'h2',
    title: 'Ideas para el video del ciclo del agua',
    category: 'Proyectos',
    author: 'Isabella Mora',
    role: 'Grado 9.º',
    date: '10 nov 2026',
    body: 'Estamos planeando el video de la sección de tutoriales. ¿Qué experimentos sencillos podemos grabar para explicar la condensación sin usar vidrio?',
    likes: 9,
    replies: [
      {
        author: 'Laura Peña',
        role: 'Grado 10.º',
        date: '11 nov 2026',
        text: 'Podemos usar una botella plástica y agua tibia con hielo encima. El vapor se condensa rápido y se ve muy bien en cámara.',
      },
    ],
  },
  {
    id: 'h3',
    title: 'Duda sobre las unidades del pH',
    category: 'Química',
    author: 'Mateo Salazar',
    role: 'Grado 8.º',
    date: '8 nov 2026',
    body: 'Si el pH 7 es neutro, ¿por qué el jugo de limón con pH 2 es más ácido que el café con pH 5? La escala no es lineal, pero no entiendo bien por qué.',
    likes: 21,
    replies: [
      {
        author: 'Daniela Cruz',
        role: 'Grado 11.º',
        date: '9 nov 2026',
        text: 'La escala es logarítmica: cada unidad representa diez veces más concentración de iones H⁺. Por eso el limón tiene mil veces más acidez que el café. En el laboratorio de pH puedes verlo con los colores del indicador.',
      },
    ],
  },
  {
    id: 'h4',
    title: 'Propuesta: club de lectura científica',
    category: 'Semillero',
    author: 'Andrés Cárdenas',
    role: 'Grado 10.º',
    date: '5 nov 2026',
    body: 'Quizá podríamos leer un artículo corto cada quince días y discutirlo aquí antes del encuentro presencial. ¿Qué lecturas recomiendan para empezar?',
    likes: 17,
    replies: [],
  },
]

export const preguntas = [
  {
    id: 1,
    question: '¿Cuál es la unidad básica de la vida?',
    options: ['El tejido', 'La célula', 'El órgano', 'La molécula'],
    correct: 1,
    explanation:
      'La célula es la unidad estructural y funcional de todos los seres vivos.',
  },
  {
    id: 2,
    question: '¿Qué gas liberan las plantas durante la fotosíntesis?',
    options: ['Dióxido de carbono', 'Nitrógeno', 'Oxígeno', 'Metano'],
    correct: 2,
    explanation:
      'Las plantas absorben CO₂ y liberan oxígeno como resultado de la fotosíntesis.',
  },
  {
    id: 3,
    question: 'Un pH menor que 7 indica que una sustancia es…',
    options: ['Ácida', 'Neutra', 'Básica', 'Radioactiva'],
    correct: 0,
    explanation:
      'En la escala de pH, los valores menores a 7 son ácidos; 7 es neutro y mayor a 7 es básico.',
  },
  {
    id: 4,
    question: '¿Qué cambio de estado ocurre cuando el vapor de agua se convierte en gotas?',
    options: ['Evaporación', 'Condensación', 'Fusión', 'Sublimación'],
    correct: 1,
    explanation:
      'La condensación es el paso de gas a líquido, y es clave en la formación de nubes y rocío.',
  },
  {
    id: 5,
    question: 'En un circuito en serie, si se funde una bombilla…',
    options: [
      'Las demás siguen encendidas',
      'Se apaga todo el circuito',
      'Aumenta el brillo de las demás',
      'Se duplica la corriente',
    ],
    correct: 1,
    explanation:
      'En serie hay un solo camino para la corriente: si se interrumpe en un punto, todo el circuito se apaga.',
  },
  {
    id: 6,
    question: 'Los frailejones son plantas típicas de…',
    options: ['Los manglares', 'Los páramos', 'Las sabanas', 'Los desiertos'],
    correct: 1,
    explanation:
      'Los frailejones habitan los páramos andinos y son fundamentales para la regulación del agua.',
  },
]

export const parejas = ['🌱', '🦋', '💧', '☀️', '🔬', '🌳']

export const preguntasFrecuentes = [
  {
    q: '¿Necesito crear una cuenta para usar EduCam?',
    a: 'En este prototipo no hay registro ni base de datos: puedes recorrer todos los módulos libremente. Los aportes del foro se conservan solo mientras la página permanece abierta.',
  },
  {
    q: '¿Los laboratorios virtuales reemplazan el laboratorio real?',
    a: 'No. Son un espacio de práctica previa y segura: permiten formular hipótesis y equivocarse sin riesgos antes de manipular materiales en el laboratorio escolar.',
  },
  {
    q: '¿Puedo descargar los materiales para trabajar sin internet?',
    a: 'Sí. Cada recurso de la sección Materiales de apoyo puede descargarse. En esta versión de demostración los archivos son resúmenes de texto generados por la plataforma.',
  },
  {
    q: '¿Quiénes pueden participar en el espacio de debate?',
    a: 'Estudiantes y docentes del semillero. El objetivo es argumentar con evidencia y respetar las ideas de los demás; la moderación la realiza el equipo del semillero.',
  },
]
