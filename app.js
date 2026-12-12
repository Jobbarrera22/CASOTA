/* ==========================================================================
   CONFIGURACIÓN CENTRAL Y NÚCLEO COMPARTIDO (app.js)
   ==========================================================================
   Este archivo se carga en todas las páginas ANTES del JS propio de cada pestaña:
     - js/login.js        (en index.html)
     - js/segmento.js     (en segmento.html)
     - js/preferencias.js (en preferencias.html)
     - js/inicio.js       (en inicio.html)
     - js/explorar.js     (en explorar.html)
     - js/planes.js       (en planes.html)
     - js/perfil.js       (en perfil.html)

   >>> PARA ADAPTAR A CUALQUIER CASO DEL EB1 SOLO EDITA "CONFIG" AQUÍ ABAJO <<<
   ========================================================================== */

const CONFIG = {
  // CAMBIAR AQUÍ: Nombre y siglas de la plataforma de tu caso
  brand: {
    initials: 'EP',
    name: 'Explora Perú',
    aiName: 'Asistente Explora'
  },

  // CAMBIAR AQUÍ: Nombres de las 4 pestañas de la aplicación
  tabs: {
    inicio: 'Inicio',
    explorar: 'Explorar',
    planes: 'Mis planes',   // ej. 'Mis postulaciones', 'Mis citas', 'Mis pedidos'
    perfil: 'Perfil'
  },

  // CAMBIAR AQUÍ: Palabras clave según el rubro (Empleo: 'Postular'/'Postulación'/'ofertas')
  labels: {
    book: 'Reservar',
    booked: 'Reserva',
    itemsName: 'experiencias',
    currency: 'S/',
    extraLabel: 'servicio adicional'
  },

  // CAMBIAR AQUÍ: Líneas del desglose de costos
  costLabels: {
    transporte: '🚌 Transporte',
    alojamiento: '🏨 Alojamiento',
    alimentacion: '🍽️ Alimentación',
    actividad: '🎟️ Entrada / actividad'
  },

  effort: { 1: '🚶 Esfuerzo bajo', 2: '🥾 Esfuerzo medio', 3: '⛰️ Esfuerzo alto' },

  /* ------------------------------------------------------------------------
     3 SEGMENTOS OBJETIVO (segmento.html) — CAMBIAR AQUÍ según tu caso
     ------------------------------------------------------------------------ */
  segments: [
    {
      id: 'explorador',
      icon: '🧭',
      name: 'Explorador curioso',
      description: 'Quiero descubrir lugares nuevos según mis gustos, aunque no siempre sé qué buscar.',
      tags: ['Recomendaciones IA', 'Inspiración', 'Opiniones reales'],
      image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80',
      heroImage: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80',
      heroTitle: '{nombre}, tu próxima aventura empieza aquí',
      heroText: 'Te sugerimos lugares que aún no conoces según lo que te gusta, con ubicación clara y opiniones verificadas.',
      heroCta: 'Descubrir lugares',
      interests: ['Naturaleza', 'Aventura', 'Cultura', 'Gastronomía', 'Playa', 'Fotografía'],
      presetPrefs: {},
      presetFilters: [],
      features: [
        { icon: '✨', title: 'Descubre por intereses', text: 'La IA te propone lugares nuevos aunque no sepas qué buscar.', href: 'explorar.html' },
        { icon: '📍', title: 'Ubicación y cómo llegar', text: 'Cada lugar muestra dónde está y qué necesitas para visitarlo.', href: 'explorar.html' },
        { icon: '⭐', title: 'Opiniones verificadas', text: 'Proveedores verificados y experiencias de otros viajeros.', href: 'explorar.html' }
      ],
      ai: {
        welcome: '¡Hola {nombre}! 👋 Soy tu asistente. Si no sabes qué buscar, cuéntame qué te gusta y te propongo lugares nuevos.',
        reason: 'Te lo sugiero porque marcaste intereses como {intereses} y tiene muy buena valoración. No uso tu ubicación ni datos personales sin tu permiso.',
        quick: '¿Qué lugar nuevo me recomiendas?'
      }
    },
    {
      id: 'familia',
      icon: '👨‍👩‍👧',
      name: 'Viajo en familia o grupo',
      description: 'Necesito saber antes si las actividades son aptas para niños o para todos, y cuánto costará en total.',
      tags: ['Apto para niños', 'Costo total', 'Condición física'],
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
      heroImage: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=1800&q=80',
      heroTitle: '{nombre}, planifica un viaje en el que todos disfruten',
      heroText: 'Filtra por edad y esfuerzo físico y mira el costo total (transporte, alojamiento, comida y actividades) antes de decidir.',
      heroCta: 'Ver planes para todos',
      interests: ['Naturaleza', 'Cultura', 'Playa', 'Gastronomía', 'Relax', 'Aventura'],
      presetPrefs: {},
      presetFilters: ['kids'],
      features: [
        { icon: '👶', title: 'Apto para niños', text: 'Restricciones de edad y esfuerzo físico visibles desde el inicio.', href: 'explorar.html' },
        { icon: '💰', title: 'Costo total claro', text: 'Desglose de transporte, alojamiento, comida y actividades.', href: 'explorar.html' },
        { icon: '🗓️', title: 'Seguimiento del plan', text: 'Revisa el estado de cada reserva del grupo en un solo lugar.', href: 'planes.html' }
      ],
      ai: {
        welcome: '¡Hola {nombre}! 👋 Te ayudo a encontrar planes donde todo el grupo pueda participar y a calcular el costo total.',
        reason: 'Te lo sugiero porque es apto para niños, requiere poco esfuerzo físico y su costo total está dentro de lo más conveniente.',
        quick: '¿Qué actividad es apta para niños?'
      }
    },
    {
      id: 'asistido',
      icon: '🤝',
      name: 'Prefiero algo simple y guiado',
      description: 'Me cuesta leer pantallas complicadas. Quiero letras grandes, pocos pasos y ayuda cuando la necesite.',
      tags: ['Letra grande', 'Paso a paso', 'Ayuda IA'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
      heroImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80',
      heroTitle: 'Hola {nombre}, vamos paso a paso',
      heroText: 'Activamos letras grandes y un modo simple para ti. Si tienes dudas, el asistente te explica todo con palabras sencillas.',
      heroCta: 'Empezar con calma',
      interests: ['Cultura', 'Gastronomía', 'Relax', 'Naturaleza'],
      presetPrefs: { largeText: true, simple: true },
      presetNotice: 'Activamos <strong>texto grande</strong> y <strong>modo simple</strong> por tu perfil. Puedes apagarlos aquí abajo si no los necesitas.',
      presetFilters: ['easy'],
      features: [
        { icon: '🔠', title: 'Pantallas fáciles de leer', text: 'Letra grande, alto contraste y solo lo esencial.', href: 'perfil.html' },
        { icon: '🧑‍🏫', title: 'Ayuda paso a paso', text: 'El asistente IA te explica cada pantalla con palabras simples.', href: 'explorar.html' },
        { icon: '✅', title: 'Confirmación antes de pagar', text: 'Nada se compra sin que lo revises y confirmes.', href: 'planes.html' }
      ],
      ai: {
        welcome: 'Hola {nombre} 😊. Estoy aquí para ayudarte. Puedes preguntarme lo que quieras, con tus propias palabras.',
        reason: 'Te lo sugiero porque requiere poco esfuerzo físico, es fácil de reservar y tiene muy buenas opiniones.',
        quick: 'Explícame cómo reservar paso a paso'
      }
    }
  ],

  // CAMBIAR AQUÍ: Categorías de explorar.html
  categories: [
    { id: 'todos', label: 'Todos' },
    { id: 'cultura', label: '🏛️ Cultura' },
    { id: 'naturaleza', label: '🌿 Naturaleza' },
    { id: 'aventura', label: '🧗 Aventura' },
    { id: 'gastronomia', label: '🍽️ Gastronomía' },
    { id: 'playa', label: '🏖️ Playa' }
  ],

  // CAMBIAR AQUÍ: Filtros rápidos
  quickFilters: [
    { id: 'kids', label: '👶 Apto para niños' },
    { id: 'easy', label: '🚶 Bajo esfuerzo' },
    { id: 'offline', label: '📶 Ver sin conexión' }
  ],

  /* ------------------------------------------------------------------------
     CATÁLOGO (explorar.html / inicio.html) — CAMBIAR AQUÍ según tu caso
     ------------------------------------------------------------------------ */
  items: [
    {
      id: 1, title: 'Machu Picchu clásico', category: 'cultura', categoryLabel: 'Cultura', region: 'Cusco',
      image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=80',
      alt: 'Ciudadela de Machu Picchu',
      summary: 'Recorrido guiado por la ciudadela inca con tren panorámico incluido.',
      duration: '1 día', hours: 14, effortLevel: 2, rating: 4.9, reviews: 2310,
      flags: { kids: true, easy: false, offline: true },
      interests: ['Cultura', 'Fotografía', 'Naturaleza'],
      location: 'Aguas Calientes · tren desde Ollantaytambo (1 h 30 min)',
      effortText: 'Medio: caminatas y escaleras de piedra',
      kidsText: 'Sí, desde 4 años',
      costs: { transporte: 180, alojamiento: 0, alimentacion: 40, actividad: 230 },
      extra: { label: 'Guía privado', price: 120 },
      requirements: 'DNI o pasaporte original · Boleto con horario de ingreso · No se permiten bastones con punta metálica ni drones.',
      provider: 'Inka Trails SAC · proveedor verificado desde 2019',
      review: 'Todo muy bien explicado, el guía fue paciente con mis hijos. — Lucía, Arequipa'
    },
    {
      id: 2, title: 'Montaña de colores', category: 'aventura', categoryLabel: 'Aventura', region: 'Cusco',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
      alt: 'Montañas andinas',
      summary: 'Caminata de altura hasta uno de los paisajes más fotografiados del país.',
      duration: '1 día', hours: 12, effortLevel: 3, rating: 4.7, reviews: 1420,
      flags: { kids: false, easy: false, offline: true },
      interests: ['Aventura', 'Naturaleza', 'Fotografía'],
      location: 'Vinicunca · 3 h en bus desde Cusco',
      effortText: 'Alto: 5 000 m de altura, caminata de 3 h',
      kidsText: 'No recomendado para menores de 12',
      costs: { transporte: 60, alojamiento: 0, alimentacion: 25, actividad: 35 },
      extra: { label: 'Alquiler de caballo', price: 70 },
      requirements: 'Aclimatarse 2 días en Cusco · Ropa abrigadora · No recomendado con problemas cardíacos.',
      provider: 'Andes Trek EIRL · proveedor verificado',
      review: 'Dura pero vale la pena. Lleven hojas de coca y agua. — Marco, Lima'
    },
    {
      id: 3, title: 'Oasis de Huacachina', category: 'aventura', categoryLabel: 'Aventura', region: 'Ica',
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=80',
      alt: 'Dunas de arena en el desierto',
      summary: 'Tubulares y sandboard entre dunas gigantes, con atardecer en el desierto.',
      duration: 'Medio día', hours: 5, effortLevel: 2, rating: 4.8, reviews: 980,
      flags: { kids: true, easy: false, offline: false },
      interests: ['Aventura', 'Fotografía', 'Relax'],
      location: 'A 5 km de Ica · 4 h en bus desde Lima',
      effortText: 'Medio: requiere equilibrio',
      kidsText: 'Sí, desde 8 años con adulto',
      costs: { transporte: 90, alojamiento: 120, alimentacion: 50, actividad: 60 },
      extra: { label: 'Fotos profesionales', price: 40 },
      requirements: 'Protector solar, lentes y agua · Llegar 30 min antes.',
      provider: 'Dunas Tours · proveedor verificado',
      review: 'Mis hijos de 9 y 11 años lo disfrutaron muchísimo. — Rosa, Trujillo'
    },
    {
      id: 4, title: 'Ruta gastronómica en Barranco', category: 'gastronomia', categoryLabel: 'Gastronomía', region: 'Lima',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
      alt: 'Plato servido en un restaurante',
      summary: 'Prueba ceviche, anticuchos y postres limeños con un guía local.',
      duration: '4 horas', hours: 4, effortLevel: 1, rating: 4.9, reviews: 760,
      flags: { kids: true, easy: true, offline: true },
      interests: ['Gastronomía', 'Cultura', 'Relax'],
      location: 'Barranco, Lima · punto de encuentro en el Puente de los Suspiros',
      effortText: 'Bajo: caminata corta y plana',
      kidsText: 'Sí, para todas las edades',
      costs: { transporte: 20, alojamiento: 0, alimentacion: 110, actividad: 40 },
      extra: { label: 'Maridaje de bebidas', price: 50 },
      requirements: 'Avisar alergias alimentarias al reservar.',
      provider: 'Sabores de Lima · proveedor verificado',
      review: 'Ideal para ir con mis padres, todo cerca y sin apuros. — Daniela, Lima'
    },
    {
      id: 5, title: 'Lago Titicaca e islas flotantes', category: 'cultura', categoryLabel: 'Cultura', region: 'Puno',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
      alt: 'Lago con bote y montañas',
      summary: 'Paseo en bote a las islas de los Uros y almuerzo con familias locales.',
      duration: '1 día', hours: 8, effortLevel: 1, rating: 4.6, reviews: 640,
      flags: { kids: true, easy: true, offline: true },
      interests: ['Cultura', 'Naturaleza', 'Fotografía'],
      location: 'Puerto de Puno · bote de 30 min',
      effortText: 'Bajo: paseo en bote',
      kidsText: 'Sí, para todas las edades',
      costs: { transporte: 70, alojamiento: 90, alimentacion: 35, actividad: 45 },
      extra: { label: 'Noche en casa local', price: 80 },
      requirements: 'Abrigo para el frío · Protección solar por la altura (3 800 m).',
      provider: 'Titicaca Experience · proveedor verificado',
      review: 'Muy tranquilo y bonito. Los guías explican con mucha calma. — Jorge, 68 años'
    },
    {
      id: 6, title: 'Playas de Máncora', category: 'playa', categoryLabel: 'Playa', region: 'Piura',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      alt: 'Playa de arena blanca y mar turquesa',
      summary: 'Sol todo el año, surf para principiantes y avistamiento de tortugas.',
      duration: '3 días', hours: 72, effortLevel: 1, rating: 4.5, reviews: 1120,
      flags: { kids: true, easy: true, offline: false },
      interests: ['Playa', 'Relax', 'Aventura'],
      location: 'Máncora · vuelo a Talara + 1 h en auto',
      effortText: 'Bajo: actividades opcionales',
      kidsText: 'Sí, para todas las edades',
      costs: { transporte: 380, alojamiento: 420, alimentacion: 180, actividad: 60 },
      extra: { label: 'Clase de surf', price: 90 },
      requirements: 'Protector solar · Respetar las banderas de seguridad en el mar.',
      provider: 'Norte Feliz Travel · proveedor verificado',
      review: 'Perfecto para descansar en familia. — Carla, Chiclayo'
    },
    {
      id: 7, title: 'Trekking Cañón del Colca', category: 'naturaleza', categoryLabel: 'Naturaleza', region: 'Arequipa',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1000&q=80',
      alt: 'Excursionistas caminando en la montaña',
      summary: 'Uno de los cañones más profundos del mundo y el vuelo de los cóndores.',
      duration: '2 días', hours: 40, effortLevel: 3, rating: 4.8, reviews: 870,
      flags: { kids: false, easy: false, offline: true },
      interests: ['Naturaleza', 'Aventura', 'Fotografía'],
      location: 'Chivay · 3 h en bus desde Arequipa',
      effortText: 'Alto: bajada y subida de 1 000 m',
      kidsText: 'No recomendado para menores de 14',
      costs: { transporte: 80, alojamiento: 60, alimentacion: 50, actividad: 70 },
      extra: { label: 'Mula para la subida', price: 60 },
      requirements: 'Buena condición física · Zapatillas de trekking · Bastones recomendados.',
      provider: 'Colca Adventures · proveedor verificado',
      review: 'Ver a los cóndores tan cerca fue increíble. — Andrés, Cusco'
    },
    {
      id: 8, title: 'Clase de cocina peruana', category: 'gastronomia', categoryLabel: 'Gastronomía', region: 'Cusco',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
      alt: 'Mesa con platos de comida',
      summary: 'Visita un mercado local y aprende a preparar lomo saltado y causa.',
      duration: '3 horas', hours: 3, effortLevel: 1, rating: 4.9, reviews: 530,
      flags: { kids: true, easy: true, offline: true },
      interests: ['Gastronomía', 'Cultura', 'Relax'],
      location: 'Mercado San Pedro, Cusco · a 10 min de la Plaza de Armas',
      effortText: 'Bajo: actividad sentada',
      kidsText: 'Sí, desde 6 años',
      costs: { transporte: 0, alojamiento: 0, alimentacion: 0, actividad: 95 },
      extra: { label: 'Recetario impreso', price: 25 },
      requirements: 'Avisar alergias o dieta vegetariana al reservar.',
      provider: 'Cusco Cooking · proveedor verificado',
      review: 'Divertido y muy fácil de seguir. — Elena, 71 años'
    }
  ],

  /* ------------------------------------------------------------------------
     AYUDA "?" CONTEXTUAL POR PÁGINA — CAMBIAR AQUÍ
     ------------------------------------------------------------------------ */
  help: {
    login: { title: '¿Cómo ingreso?', steps: [
      'Pulsa <strong>Continuar con Google</strong> para entrar con tu cuenta en un solo clic.',
      'O escribe tu <strong>correo</strong> y una <strong>contraseña de 6 caracteres o más</strong>. Te avisamos si falta algo antes de enviar.',
      '¿No tienes cuenta? Pulsa <strong>Crear cuenta</strong>. ¿Solo quieres mirar? Usa <strong>Explorar como invitado</strong>.'
    ]},
    segmento: { title: '¿Qué perfil elijo?', steps: [
      'Lee las tarjetas y elige la que <strong>más se parece a ti</strong>. No hay respuestas incorrectas.',
      'Según tu perfil, te mostraremos funciones, filtros y recomendaciones distintas.',
      'Puedes <strong>cambiar de perfil cuando quieras</strong> desde la pestaña Perfil.'
    ]},
    preferencias: { title: 'Personalizar', steps: [
      'Marca los <strong>temas que te interesan</strong>. La IA los usará para sugerirte opciones.',
      'Activa <strong>texto grande</strong>, <strong>alto contraste</strong> o <strong>modo simple</strong> si te ayudan a leer mejor.',
      'Todo es opcional: puedes pulsar <strong>Omitir</strong> y cambiarlo después.'
    ]},
    inicio: { title: 'Tu pantalla de inicio', steps: [
      'Arriba ves la <strong>acción más importante</strong> para tu perfil.',
      'La barra de progreso te indica <strong>qué te falta</strong> para completar tu plan.',
      'Más abajo están tus <strong>recomendaciones</strong>. Pulsa "¿Por qué estos?" para saber cómo se eligieron.'
    ]},
    explorar: { title: 'Cómo buscar y comparar', steps: [
      'Escribe en el <strong>buscador</strong> o elige una <strong>categoría</strong>.',
      'Usa los <strong>filtros rápidos</strong> (apto para niños, bajo esfuerzo, sin conexión) y el menú <strong>Ordenar</strong>.',
      'Pulsa <strong>Ver detalles</strong> para ver el costo total, requisitos y opiniones antes de reservar.',
      'Pulsa ♡ para <strong>guardar</strong> y verlo luego, incluso sin internet.'
    ]},
    planes: { title: 'Seguimiento de tus planes', steps: [
      'Cada reserva muestra su <strong>estado</strong>: Pendiente, Confirmada o Cancelada.',
      'La línea de pasos te dice <strong>en qué etapa</strong> está tu reserva.',
      'Si algo cambia, pulsa <strong>Cambió mi plan</strong> y la IA te propone opciones parecidas.'
    ]},
    perfil: { title: 'Tu perfil y controles', steps: [
      'Ajusta la <strong>accesibilidad</strong> según tu situación (luz, visión, conexión).',
      'Decide si la <strong>IA</strong> te recomienda y con qué criterio. También puedes pausarla.',
      'Cambia tu <strong>perfil</strong> o cierra sesión cuando quieras.'
    ]}
  },

  googleAccounts: [
    { name: 'Ana Torres', email: 'ana.torres@gmail.com', color: '#1E88E5' },
    { name: 'Carlos Ruiz', email: 'carlos.ruiz@gmail.com', color: '#43A047' }
  ]
};

/* ==========================================================================
   NÚCLEO COMPARTIDO (window.EB1)
   Persiste el estado en localStorage para que funcione al cambiar entre
   archivos HTML separados tanto en local (file:///) como en GitHub Pages.
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'eb1_multipagina_estado_v2';
  const DEFAULT_STATE = {
    user: null,
    segment: null,
    interests: [],
    prefs: { largeText: false, contrast: false, simple: false, offline: false },
    ai: { enabled: true, criteria: 'equilibrado' },
    confirmActions: true,
    shareLocation: false,
    presetQuickFilters: [],
    saved: [],
    bookings: []
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => (n === 0 ? 'Gratis' : `${CONFIG.labels.currency} ${n.toLocaleString('es-PE')}`);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const base = clone(DEFAULT_STATE);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      return {
        ...base,
        ...saved,
        prefs: { ...base.prefs, ...(saved.prefs || {}) },
        ai: { ...base.ai, ...(saved.ai || {}) }
      };
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* sin storage */ }
  }

  function resetState() {
    state = clone(DEFAULT_STATE);
    save();
  }

  // Si alguien abre directo una pestaña (ej. explorar.html) sin pasar por login,
  // ponemos valores por defecto para que se vea completa y sin errores.
  function ensureSession(needSegment) {
    let changed = false;
    if (!state.user) {
      state.user = { name: 'Viajero Invitado', email: '', method: 'guest' };
      changed = true;
    }
    if (needSegment && !state.segment) {
      state.segment = CONFIG.segments[0].id;
      changed = true;
    }
    if (changed) save();
  }

  const firstName = () => (state.user && state.user.name ? state.user.name.split(' ')[0] : 'Viajero');
  const initials = () => (state.user && state.user.name ? state.user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase() : CONFIG.brand.initials);
  const currentSegment = () => CONFIG.segments.find((s) => s.id === state.segment) || CONFIG.segments[0];
  const getItem = (id) => CONFIG.items.find((i) => i.id === Number(id));
  const itemTotal = (it) => Object.values(it.costs).reduce((a, b) => a + b, 0);
  const fill = (txt) => String(txt || '')
    .replace(/\{nombre\}/g, esc(firstName()))
    .replace(/\{intereses\}/g, state.interests.length ? state.interests.slice(0, 3).join(', ') : 'tus preferencias');

  function score(it) {
    let s = it.rating * 10;
    s += it.interests.filter((i) => state.interests.includes(i)).length * 12;
    if (state.segment === 'familia') { if (it.flags.kids) s += 20; if (it.effortLevel === 1) s += 8; }
    if (state.segment === 'asistido') { if (it.effortLevel === 1) s += 22; }
    if (state.segment === 'explorador') { if (it.effortLevel >= 2) s += 6; }
    if (state.ai.criteria === 'ahorro') s -= itemTotal(it) / 20;
    if (state.ai.criteria === 'rapidez') s -= it.hours / 2;
    return s;
  }

  const ranked = () => [...CONFIG.items].sort((a, b) => score(b) - score(a));

  // Evita íconos rotos si falla una imagen de internet
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') e.target.classList.add('img-broken');
  }, true);

  /* ---------- Preferencias de Accesibilidad (Diseño Inclusivo) ---------- */
  function applyPrefs() {
    const root = document.documentElement;
    root.classList.toggle('large-text', !!state.prefs.largeText);
    root.classList.toggle('high-contrast', !!state.prefs.contrast);
    root.classList.toggle('simple-mode', !!state.prefs.simple);
    $$('.status-pill').forEach((p) => {
      p.classList.toggle('offline', !!state.prefs.offline);
      const t = $('.status-text', p);
      if (t) t.textContent = state.prefs.offline ? 'Sin conexión · datos guardados' : 'En línea';
    });
    $$('[data-pref]').forEach((el) => { el.checked = !!state.prefs[el.dataset.pref]; });
  }

  /* ---------- Toast (Nielsen: Visibilidad del estado) ---------- */
  let toastTimer = null;
  function toast(msg) {
    let t = $('#toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- Modales comunes (Ayuda "?", Confirmación, Detalle) ---------- */
  let lastFocus = null;
  let pendingConfirm = null;
  let activeDetailId = null;
  let activeExtra = false;
  let onStateChangeCallback = null;

  function ensureSharedModals() {
    if ($('#helpModal')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="modal" id="helpModal" role="dialog" aria-modal="true" aria-labelledby="helpTitle">
        <div class="modal-dialog" tabindex="-1">
          <div class="modal-head"><h3 id="helpTitle">Ayuda</h3><button type="button" class="close-btn" data-eb1="close-modal" aria-label="Cerrar">×</button></div>
          <div class="modal-body" id="helpBody"></div>
          <div class="modal-foot">
            <button type="button" class="btn btn-outline" id="helpAskAiBtn" data-eb1="help-ai">🤖 Preguntar a la IA</button>
            <button type="button" class="btn btn-primary" data-eb1="close-modal">Entendido</button>
          </div>
        </div>
      </div>

      <div class="modal" id="detailModal" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
        <div class="modal-dialog wide" tabindex="-1">
          <div class="modal-head"><h3 id="detailTitle">Detalle</h3><button type="button" class="close-btn" data-eb1="close-modal" aria-label="Cerrar">×</button></div>
          <div class="modal-body" id="detailBody"></div>
          <div class="modal-foot">
            <button type="button" class="btn btn-outline" data-eb1="detail-save" id="detailSaveBtn">♡ Guardar</button>
            <button type="button" class="btn btn-primary" data-eb1="book" id="detailBookBtn">${esc(CONFIG.labels.book)} →</button>
          </div>
        </div>
      </div>

      <div class="modal" id="confirmModal" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle">
        <div class="modal-dialog narrow" tabindex="-1">
          <div class="modal-head"><h3 id="confirmTitle">¿Confirmas?</h3><button type="button" class="close-btn" data-eb1="close-modal" aria-label="Cancelar">×</button></div>
          <div class="modal-body" id="confirmBody"></div>
          <div class="modal-foot">
            <button type="button" class="btn btn-outline" data-eb1="close-modal">Cancelar</button>
            <button type="button" class="btn btn-primary" data-eb1="confirm-yes" id="confirmYes">Sí, confirmar</button>
          </div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;
    document.body.appendChild(wrap);
  }

  function openModal(id) {
    ensureSharedModals();
    if (!$('.modal.open')) lastFocus = document.activeElement;
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    const dlg = $('.modal-dialog', m);
    if (dlg) dlg.focus();
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('open');
    if (!$('.modal.open') && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openHelp(pageKey) {
    ensureSharedModals();
    const key = pageKey || document.body.dataset.page || 'inicio';
    const h = CONFIG.help[key] || CONFIG.help.inicio;
    $('#helpTitle').textContent = '? ' + h.title;
    $('#helpBody').innerHTML = `<ol class="help-list">${h.steps.map((s, i) =>
      `<li><span class="help-num">${i + 1}</span><span>${s}</span></li>`).join('')}</ol>`;
    const askBtn = $('#helpAskAiBtn');
    if (askBtn) askBtn.hidden = (document.body.dataset.page === 'login');
    openModal('helpModal');
  }

  function askConfirm({ title, html, yes, danger }, onYes, respectToggle) {
    ensureSharedModals();
    if (respectToggle && !state.confirmActions && !danger) { onYes(); return; }
    $('#confirmTitle').textContent = title;
    $('#confirmBody').innerHTML = html;
    const btn = $('#confirmYes');
    btn.textContent = yes || 'Sí, confirmar';
    btn.className = danger ? 'btn btn-danger' : 'btn btn-primary';
    pendingConfirm = onYes;
    openModal('confirmModal');
  }

  /* ---------- Tarjeta reutilizable y Detalle con Divulgación Progresiva ---------- */
  function placeCard(it) {
    const saved = state.saved.includes(it.id);
    return `
    <article class="place-card">
      <div class="media place-media">
        <img src="${it.image}" alt="${esc(it.alt)}" loading="lazy">
        <div class="place-badges">
          <span class="pill pill-light">★ ${it.rating}</span>
          ${it.flags.offline ? '<span class="pill pill-dark">📶 Sin conexión</span>' : ''}
        </div>
        <button type="button" class="save-btn" data-eb1="save" data-id="${it.id}" aria-pressed="${saved}"
          aria-label="${saved ? 'Quitar de guardados' : 'Guardar'}: ${esc(it.title)}">${saved ? '♥' : '♡'}</button>
      </div>
      <div class="place-body">
        <span class="place-cat">${esc(it.categoryLabel)} · ${esc(it.region)}</span>
        <h3>${esc(it.title)}</h3>
        <p class="place-summary">${esc(it.summary)}</p>
        <ul class="meta-row">
          <li>⏱ ${esc(it.duration)}</li>
          <li>${CONFIG.effort[it.effortLevel]}</li>
          <li>${it.flags.kids ? '👶 Apto niños' : '🧑 Solo adultos'}</li>
        </ul>
        <div class="place-foot">
          <div class="price"><small>Total estimado</small><strong>${money(itemTotal(it))}</strong></div>
          <button type="button" class="btn btn-primary btn-sm" data-eb1="detail" data-id="${it.id}">Ver detalles</button>
        </div>
      </div>
    </article>`;
  }

  function openDetail(id) {
    ensureSharedModals();
    const it = getItem(id);
    if (!it) return;
    activeDetailId = it.id;
    activeExtra = false;
    $('#detailTitle').textContent = it.title;
    $('#detailBody').innerHTML = `
      <div class="media detail-media"><img src="${it.image}" alt="${esc(it.alt)}"></div>
      <div class="row-between">
        <span class="place-cat">${esc(it.categoryLabel)} · ${esc(it.region)}</span>
        <span class="pill pill-soft">★ ${it.rating} · ${it.reviews.toLocaleString('es-PE')} opiniones</span>
      </div>
      <p class="detail-summary">${esc(it.summary)}</p>
      <div class="info-grid">
        <div class="info-item"><small>📍 Ubicación y cómo llegar</small><strong>${esc(it.location)}</strong></div>
        <div class="info-item"><small>⏱ Duración</small><strong>${esc(it.duration)}</strong></div>
        <div class="info-item"><small>💪 Condición física</small><strong>${esc(it.effortText)}</strong></div>
        <div class="info-item"><small>👶 Niños</small><strong>${esc(it.kidsText)}</strong></div>
      </div>
      <h4 class="detail-subtitle">Desglose del costo total</h4>
      <table class="cost-table">
        ${Object.entries(it.costs).map(([k, v]) => `<tr><td>${CONFIG.costLabels[k]}</td><td>${money(v)}</td></tr>`).join('')}
        <tr id="extraRow" hidden><td>➕ ${esc(it.extra.label)}</td><td>${money(it.extra.price)}</td></tr>
        <tr class="total"><td>Total</td><td id="detailTotal">${money(itemTotal(it))}</td></tr>
      </table>
      <label class="toggle-card">
        <span><strong>Agregar ${esc(it.extra.label)} (opcional)</strong><small>+ ${money(it.extra.price)} · Solo se agrega si lo activas.</small></span>
        <input type="checkbox" class="switch" id="extraToggle">
      </label>
      <details class="more"><summary>Requisitos y recomendaciones</summary><div class="more-content">${esc(it.requirements)}</div></details>
      <details class="more"><summary>Proveedor y opiniones verificadas</summary>
        <div class="more-content"><p>✔️ ${esc(it.provider)}</p><blockquote>“${esc(it.review)}”</blockquote></div></details>`;
    updateDetailButtons();
    openModal('detailModal');
  }

  function updateDetailButtons() {
    if (!$('#detailSaveBtn')) return;
    const saved = state.saved.includes(activeDetailId);
    $('#detailSaveBtn').textContent = saved ? '♥ Guardado' : '♡ Guardar';
    $('#detailBookBtn').textContent = `${CONFIG.labels.book} →`;
  }

  function toggleSave(id) {
    const it = getItem(id);
    if (!it) return;
    const i = state.saved.indexOf(it.id);
    if (i >= 0) state.saved.splice(i, 1); else state.saved.push(it.id);
    save();
    toast(i >= 0 ? `Quitado de guardados: ${it.title}` : `♥ Guardado (disponible sin conexión): ${it.title}`);
    updateDetailButtons();
    if (typeof onStateChangeCallback === 'function') onStateChangeCallback();
  }

  function bookCurrent() {
    const it = getItem(activeDetailId);
    if (!it) return;
    const total = itemTotal(it) + (activeExtra ? it.extra.price : 0);
    const extraTxt = activeExtra ? `Incluye <strong>${esc(it.extra.label)}</strong>.` : `<strong>Sin</strong> ${CONFIG.labels.extraLabel}.`;
    askConfirm({
      title: `Confirmar ${CONFIG.labels.booked.toLowerCase()}`,
      html: `<p>Vas a ${CONFIG.labels.book.toLowerCase()} <strong>${esc(it.title)}</strong>.</p>
             <p style="margin-top:10px">${extraTxt}</p>
             <p style="margin-top:10px;font-size:1.2rem">Total: <strong>${money(total)}</strong></p>
             <p class="muted small" style="margin-top:10px">Podrás seguir su estado o cancelarla en "${esc(CONFIG.tabs.planes)}".</p>`,
      yes: `Sí, ${CONFIG.labels.book.toLowerCase()}`
    }, () => {
      const booking = {
        id: Date.now(),
        itemId: it.id,
        extra: activeExtra,
        total,
        status: 'pendiente',
        createdAt: Date.now(),
        date: new Date().toLocaleDateString('es-PE')
      };
      state.bookings.unshift(booking);
      save();
      closeModal('detailModal');
      toast(`${CONFIG.labels.booked} enviada. Revisando disponibilidad...`);
      if (typeof onStateChangeCallback === 'function') onStateChangeCallback();

      setTimeout(() => {
        const b = state.bookings.find((x) => x.id === booking.id);
        if (!b || b.status !== 'pendiente') return;
        b.status = 'confirmada';
        save();
        toast(`✅ ${CONFIG.labels.booked} confirmada: ${it.title}`);
        if (typeof onStateChangeCallback === 'function') onStateChangeCallback();
      }, 3500);
    }, true);
  }

  // Si una reserva quedó "pendiente" hace más de 4s al cambiar de pestaña, pasa a confirmada
  function promotePendingBookings() {
    let updated = false;
    state.bookings.forEach((b) => {
      if (b.status === 'pendiente' && b.createdAt && Date.now() - b.createdAt > 4000) {
        b.status = 'confirmada';
        updated = true;
      }
    });
    if (updated) save();
  }

  /* ---------- Header + Barra móvil de las 4 pestañas de la App ---------- */
  function mountAppShell(activeTab) {
    ensureSession(true);
    promotePendingBookings();
    document.body.dataset.hasBottomNav = 'true';

    const navItems = [
      { key: 'inicio', href: 'inicio.html', label: CONFIG.tabs.inicio, icon: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>' },
      { key: 'explorar', href: 'explorar.html', label: CONFIG.tabs.explorar, icon: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>' },
      { key: 'planes', href: 'planes.html', label: CONFIG.tabs.planes, icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' },
      { key: 'perfil', href: 'perfil.html', label: CONFIG.tabs.perfil, icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' }
    ];

    const headerSlot = $('#appHeaderSlot');
    if (headerSlot) {
      headerSlot.innerHTML = `
        <header class="app-header">
          <div class="app-header-inner">
            <a href="inicio.html" class="brand">
              <span class="brand-logo">${esc(CONFIG.brand.initials)}</span>
              <span class="brand-name">${esc(CONFIG.brand.name)}</span>
            </a>
            <nav class="app-nav" aria-label="Secciones principales">
              ${navItems.map((n) => `
                <a href="${n.href}" class="nav-link ${n.key === activeTab ? 'active' : ''}" ${n.key === activeTab ? 'aria-current="page"' : ''}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n.icon}</svg>
                  ${esc(n.label)}
                </a>`).join('')}
            </nav>
            <div class="header-right">
              <span class="status-pill" aria-live="polite"><span class="status-dot"></span><span class="status-text">En línea</span></span>
              <button type="button" class="help-btn" data-eb1="help" data-help="${activeTab}" aria-label="Ayuda de esta sección" title="Ayuda">?</button>
              <a href="perfil.html" class="avatar" aria-label="Ir a mi perfil">${esc(initials())}</a>
            </div>
          </div>
        </header>`;
    }

    const bottomSlot = $('#appBottomNavSlot');
    if (bottomSlot) {
      bottomSlot.innerHTML = `
        <nav class="bottom-nav" aria-label="Secciones principales móvil">
          ${navItems.map((n) => `
            <a href="${n.href}" class="nav-link ${n.key === activeTab ? 'active' : ''}" ${n.key === activeTab ? 'aria-current="page"' : ''}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n.icon}</svg>
              ${esc(n.key === 'planes' ? 'Planes' : n.label)}
            </a>`).join('')}
        </nav>`;
    }

    const bc = $('#breadcrumb');
    if (bc) {
      const seg = currentSegment();
      bc.innerHTML = `${esc(seg.name)} &rsaquo; <strong>${esc(CONFIG.tabs[activeTab] || activeTab)}</strong>`;
    }

    applyPrefs();
    mountAiWidget(activeTab);
  }

  /* ---------- Bot Asistente IA Flotante (Human-AI Interaction) ---------- */
  let lastSuggestion = null;

  function mountAiWidget(pageKey) {
    if ($('#aiPanel')) return;
    ensureSharedModals();
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <button type="button" class="ai-fab" id="aiFabBtn" data-eb1="toggle-ai" aria-controls="aiPanel" aria-expanded="false">
        <span class="ai-fab-icon" aria-hidden="true">🤖</span>
        <span class="ai-fab-label">Asistente IA</span>
      </button>

      <aside class="ai-panel" id="aiPanel" aria-label="Asistente de inteligencia artificial">
        <div class="ai-head">
          <span class="ai-avatar" aria-hidden="true">🤖</span>
          <div>
            <strong>${esc(CONFIG.brand.aiName)}</strong>
            <small id="aiContext">Te ayudo en cada paso</small>
          </div>
          <button type="button" class="close-btn" data-eb1="toggle-ai" aria-label="Cerrar asistente">×</button>
        </div>
        <div class="ai-control">
          <span id="aiStatus">🟢 IA activa · tú apruebas cada sugerencia</span>
          <button type="button" class="btn btn-outline btn-sm" data-eb1="ai-pause" id="aiPauseBtn" style="min-height: 30px; padding: 0 12px;">Pausar</button>
        </div>
        <div class="ai-messages" id="aiMessages" aria-live="polite"></div>
        <div class="ai-quick" id="aiQuick"></div>
        <form class="ai-form" id="aiForm">
          <label for="aiInput" class="sr-only">Escribe tu pregunta</label>
          <input type="text" id="aiInput" class="input" placeholder="Escribe tu pregunta..." autocomplete="off">
          <button type="submit" class="btn btn-primary btn-sm">Enviar</button>
        </form>
      </aside>
    `;
    document.body.appendChild(wrap);

    $('#aiForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#aiInput');
      handleAi(input.value);
      input.value = '';
    });

    resetAi(pageKey);
  }

  function aiQuickPrompts(pageKey) {
    if (pageKey === 'segmento') return ['Viajo con niños', 'Quiero algo simple', 'Quiero descubrir lugares'];
    if (pageKey === 'preferencias') return ['¿Para qué sirven los intereses?', 'Me cuesta leer la pantalla'];
    return ['¿Qué me recomiendas?', '¿Por qué esa?', 'Algo barato', 'Apto para niños', 'Mi plan cambió'];
  }

  function resetAi(pageKey) {
    if (!$('#aiMessages')) return;
    const key = pageKey || document.body.dataset.page || 'inicio';
    $('#aiMessages').innerHTML = '';
    let welcome = '';
    if (key === 'segmento') {
      welcome = '¡Hola! 👋 ¿No sabes qué perfil elegir? Cuéntame cómo viajas (solo, con niños, o si prefieres algo sencillo) y te digo cuál te conviene.';
    } else if (key === 'preferencias') {
      welcome = 'Elige tus intereses para que pueda recomendarte mejor. Si te cuesta leer, activa "Texto más grande". Todo es opcional.';
    } else {
      welcome = fill(currentSegment().ai.welcome);
    }
    addMsg('bot', welcome);
    $('#aiContext').textContent = CONFIG.tabs[key] ? `Te ayudo en: ${CONFIG.tabs[key]}` : 'Te ayudo en cada paso';
    $('#aiQuick').innerHTML = aiQuickPrompts(key).map((q) =>
      `<button type="button" class="chip" data-eb1="ai-quick" data-value="${esc(q)}">${esc(q)}</button>`).join('');
    syncAiStatus();
  }

  function addMsg(who, html, actions) {
    const box = $('#aiMessages');
    if (!box) return null;
    const div = document.createElement('div');
    div.className = `msg ${who}`;
    div.innerHTML = html;
    if (actions && actions.length) {
      const row = document.createElement('div');
      row.className = 'msg-actions';
      actions.forEach((a) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `btn ${a.primary ? 'btn-primary' : 'btn-outline'}`;
        b.textContent = a.label;
        b.addEventListener('click', () => {
          row.innerHTML = `<span class="msg-note">${a.primary ? '✓ Aplicado por ti' : '✕ Descartado por ti'}</span>`;
          a.fn();
        });
        row.appendChild(b);
      });
      div.appendChild(row);
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }

  function explainWhy() {
    const seg = currentSegment();
    addMsg('bot', `<strong>¿Por qué te lo sugiero?</strong> ${fill(seg.ai.reason)} Criterio actual: <strong>${state.ai.criteria}</strong> (puedes cambiarlo en Perfil).`);
  }

  function suggestItem(it, intro) {
    lastSuggestion = it;
    addMsg('bot', `${intro} <strong>${esc(it.title)}</strong> (${esc(it.region)}) · Total ${money(itemTotal(it))} · ★ ${it.rating}.<span class="msg-note">Sugerencia basada en tu perfil. Tú decides.</span>`, [
      { label: 'Ver detalles', primary: true, fn: () => openDetail(it.id) },
      { label: '¿Por qué?', fn: () => explainWhy() },
      { label: 'No, gracias', fn: () => toast('Entendido, descartamos esa sugerencia.') }
    ]);
  }

  function aiReply(text) {
    const key = document.body.dataset.page || 'inicio';
    const t = text.toLowerCase();
    const list = ranked();

    if (key === 'segmento') {
      let id = null;
      if (/niñ|hij|famil|grupo/.test(t)) id = 'familia';
      else if (/simple|fácil|facil|leer|mayor|ayuda/.test(t)) id = 'asistido';
      else if (/descubr|nuevo|explor|aventur/.test(t)) id = 'explorador';
      const seg = CONFIG.segments.find((s) => s.id === id);
      if (seg) {
        addMsg('bot', `Creo que te conviene <strong>${esc(seg.name)}</strong>: ${esc(seg.description)}`, [
          {
            label: 'Elegir este perfil',
            primary: true,
            fn: () => {
              document.dispatchEvent(new CustomEvent('eb1:pick-segment', { detail: seg.id }));
            }
          },
          { label: 'Prefiero elegir yo', fn: () => {} }
        ]);
      } else {
        addMsg('bot', 'Cuéntame un poco más: ¿viajas con niños, quieres descubrir lugares nuevos o prefieres algo simple y guiado?');
      }
      return;
    }

    if (key === 'preferencias') {
      if (/leer|ver|letra|vista/.test(t)) {
        addMsg('bot', 'Puedo activar <strong>texto grande</strong> y <strong>alto contraste</strong> por ti.', [
          {
            label: 'Activar',
            primary: true,
            fn: () => {
              state.prefs.largeText = true;
              state.prefs.contrast = true;
              save();
              applyPrefs();
            }
          },
          { label: 'No, gracias', fn: () => {} }
        ]);
      } else {
        addMsg('bot', 'Los intereses me ayudan a ordenar las recomendaciones para ti. No se comparten con nadie y puedes cambiarlos cuando quieras.');
      }
      return;
    }

    if (/por qu|motivo|razón|razon/.test(t)) return explainWhy();
    if (/cambi|alternativ|imprevist|cancel|lluv/.test(t)) {
      const base = lastSuggestion || (state.bookings[0] && getItem(state.bookings[0].itemId)) || list[0];
      const alts = CONFIG.items.filter((i) => i.id !== base.id && (i.category === base.category || i.region === base.region)).slice(0, 2);
      const options = alts.length ? alts : list.filter((i) => i.id !== base.id).slice(0, 2);
      addMsg('bot', `Si tu plan en <strong>${esc(base.title)}</strong> cambió, estas son alternativas parecidas:<br>${options.map((o) => `• ${esc(o.title)} (${esc(o.region)}) · ${money(itemTotal(o))}`).join('<br>')}`,
        options.map((o, i) => ({ label: `Ver ${o.title}`, primary: i === 0, fn: () => openDetail(o.id) })));
      return;
    }
    if (/barat|económ|econom|precio|presupuesto|cost|gast/.test(t)) {
      const cheap = [...CONFIG.items].sort((a, b) => itemTotal(a) - itemTotal(b))[0];
      return suggestItem(cheap, 'La opción con menor costo total es');
    }
    if (/niñ|hij|famil/.test(t)) {
      const kid = list.find((i) => i.flags.kids && i.effortLevel === 1) || list.find((i) => i.flags.kids);
      return suggestItem(kid, 'Una actividad ideal para ir con niños es');
    }
    if (/simple|sencill|explica|paso|cómo|como/.test(t)) {
      addMsg('bot', `Claro, paso a paso:<br>1️⃣ Ve a <strong>${esc(CONFIG.tabs.explorar)}</strong>.<br>2️⃣ Pulsa <strong>Ver detalles</strong> en lo que te guste.<br>3️⃣ Revisa el <strong>costo total</strong>.<br>4️⃣ Pulsa <strong>${esc(CONFIG.labels.book)}</strong> y confirma. Nada se cobra sin tu confirmación.`, [
        { label: `Ir a ${CONFIG.tabs.explorar}`, primary: true, fn: () => { location.href = 'explorar.html'; } }
      ]);
      return;
    }
    const best = list.find((i) => !state.saved.includes(i.id)) || list[0];
    suggestItem(best, 'Te recomiendo');
  }

  function handleAi(text) {
    if (!text || !text.trim()) return;
    addMsg('user', esc(text));
    if (!state.ai.enabled) {
      addMsg('bot', 'La IA está <strong>en pausa</strong> porque así lo decidiste. Puedes reanudarla cuando quieras.', [
        { label: 'Reanudar IA', primary: true, fn: () => setAiEnabled(true) }
      ]);
      return;
    }
    const typing = addMsg('bot', '<span class="typing"><span></span><span></span><span></span></span>');
    setTimeout(() => { if (typing) typing.remove(); aiReply(text); }, 550);
  }

  function setAiEnabled(on) {
    state.ai.enabled = !!on;
    save();
    syncAiStatus();
    if ($('#aiToggle')) $('#aiToggle').checked = state.ai.enabled;
    toast(state.ai.enabled ? '🤖 Asistente IA activado' : '⏸ Asistente IA en pausa');
  }

  function syncAiStatus() {
    if (!$('#aiStatus')) return;
    $('#aiStatus').textContent = state.ai.enabled ? '🟢 IA activa · tú apruebas cada sugerencia' : '⏸ IA en pausa · modo manual';
    $('#aiPauseBtn').textContent = state.ai.enabled ? 'Pausar' : 'Reanudar';
  }

  function openAi(prompt, baseItemId) {
    mountAiWidget(document.body.dataset.page);
    if (baseItemId) lastSuggestion = getItem(baseItemId);
    $('#aiPanel').classList.add('open');
    $('#aiFabBtn').setAttribute('aria-expanded', 'true');
    if (prompt) handleAi(prompt); else $('#aiInput').focus();
  }

  function closeAi() {
    if (!$('#aiPanel')) return;
    $('#aiPanel').classList.remove('open');
    $('#aiFabBtn').setAttribute('aria-expanded', 'false');
  }

  /* ---------- Delegación de eventos globales (data-eb1 / data-pref) ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-eb1]');
    if (!el) return;
    const action = el.dataset.eb1;
    if (action === 'help') openHelp(el.dataset.help);
    if (action === 'help-ai') { closeModal('helpModal'); openAi('Explícame cómo usar esta pantalla paso a paso'); }
    if (action === 'close-modal') { const m = el.closest('.modal'); if (m) closeModal(m.id); }
    if (action === 'confirm-yes') {
      const fn = pendingConfirm;
      pendingConfirm = null;
      closeModal('confirmModal');
      if (fn) fn();
    }
    if (action === 'save') toggleSave(Number(el.dataset.id));
    if (action === 'detail') openDetail(Number(el.dataset.id));
    if (action === 'detail-save') toggleSave(activeDetailId);
    if (action === 'book') bookCurrent();
    if (action === 'toggle-ai') { $('#aiPanel') && $('#aiPanel').classList.contains('open') ? closeAi() : openAi(); }
    if (action === 'open-ai') openAi(el.dataset.prompt, el.dataset.id ? Number(el.dataset.id) : null);
    if (action === 'ai-quick') handleAi(el.dataset.value);
    if (action === 'ai-pause') setAiEnabled(!state.ai.enabled);
    if (action === 'ai-why') openAi('¿Por qué me recomiendas estos?');
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.pref) {
      state.prefs[t.dataset.pref] = t.checked;
      save();
      applyPrefs();
      const names = { largeText: 'Texto grande', contrast: 'Alto contraste', simple: 'Modo simple', offline: 'Modo sin conexión' };
      toast(`${names[t.dataset.pref]} ${t.checked ? 'activado' : 'desactivado'}`);
      if (typeof onStateChangeCallback === 'function') onStateChangeCallback();
    }
    if (t.id === 'extraToggle') {
      const it = getItem(activeDetailId);
      activeExtra = t.checked;
      $('#extraRow').hidden = !activeExtra;
      $('#detailTotal').textContent = money(itemTotal(it) + (activeExtra ? it.extra.price : 0));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = $$('.modal.open').pop();
    if (open) closeModal(open.id); else closeAi();
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target.id);
  });

  applyPrefs();

  window.EB1 = {
    CONFIG,
    get state() { return state; },
    $, $$, esc, money,
    save, resetState, ensureSession, applyPrefs,
    firstName, initials, currentSegment, getItem, itemTotal, fill, score, ranked,
    toast, openModal, closeModal, openHelp, askConfirm,
    placeCard, openDetail, toggleSave,
    mountAppShell, mountAiWidget, openAi, closeAi, setAiEnabled,
    onStateChange(fn) { onStateChangeCallback = fn; }
  };
})();
