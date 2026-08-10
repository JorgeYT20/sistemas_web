const SYSTEMS = [
  {
    id: 'pos-inventario',
    nombre: 'Sistema POS + Inventario',
    categoria: 'Ventas / Retail',
    tagline: 'Ventas y stock bajo control, en tiempo real',
    descripcion: 'Una solución integral para comercios que centraliza caja, inventario y reportes. Reduce errores manuales, alerta sobre productos con bajo stock y permite tomar decisiones con datos actualizados.',
    tecnologias: ['PHP', 'MySQL', 'Bootstrap'],
    funcionamiento: [
      'Registro de ventas y emisión de comprobantes',
      'Actualización automática de stock por movimiento',
      'Reportes por producto, vendedor y período'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786331809/Captura_de_pantalla_2026-08-09_221634_momaxx.png',
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786331675/Captura_de_pantalla_2026-08-09_221246_vd3you.png'
    ]
  },
  {
    id: 'farmacia',
    nombre: 'Gestión de Farmacia',
    categoria: 'Salud / Retail',
    tagline: 'Medicamentos, lotes y vencimientos sin sorpresas',
    descripcion: 'Plataforma para farmacias y boticas que agiliza la atención y organiza medicamentos por lote y fecha de vencimiento. Facilita compras, ventas y control de caja desde una interfaz clara.',
    tecnologias: ['PHP', 'MySQL', 'JavaScript'],
    funcionamiento: [
      'Búsqueda rápida por nombre, código o principio activo',
      'Alertas de vencimiento y stock mínimo',
      'Control de proveedores, compras y cierres de caja'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/food/spices.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/food/pot-mussels.jpg'
    ]
  },
  {
    id: 'restaurante',
    nombre: 'Sistema para Restaurante',
    categoria: 'Gastronomía',
    tagline: 'Del pedido a cocina, sin perder el ritmo',
    descripcion: 'Gestión ágil de mesas, pedidos y comandas para restaurantes. Conecta salón, caja y cocina para reducir tiempos de espera y mantener la operación organizada incluso en horas punta.',
    tecnologias: ['Laravel', 'MySQL', 'Tailwind'],
    funcionamiento: [
      'Mapa de mesas y toma de pedidos',
      'Comandas instantáneas para cocina',
      'Cierre de caja y reporte de platos más vendidos'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/food/dessert.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/food/fish-vegetables.jpg'
    ]
  },
  {
    id: 'hotel',
    nombre: 'Sistema de Hotel',
    categoria: 'Hospitalidad',
    tagline: 'Reservas, habitaciones y huéspedes en un solo lugar',
    descripcion: 'Sistema para alojamientos que visualiza disponibilidad, reservas y consumos. Evita cruces de fechas, simplifica el check-in y entrega una visión diaria de la ocupación.',
    tecnologias: ['PHP', 'MySQL', 'Bootstrap'],
    funcionamiento: [
      'Calendario visual de reservas',
      'Check-in, check-out y registro de huéspedes',
      'Control de consumos, pagos y ocupación'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/beach-boat.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/architecture-signs.jpg'
    ]
  },
  {
    id: 'barberia',
    nombre: 'Agenda para Barbería',
    categoria: 'Servicios',
    tagline: 'Citas ordenadas, clientes que siempre regresan',
    descripcion: 'Agenda digital para barberías y salones que organiza profesionales, servicios y horarios. Los clientes reservan fácilmente y el negocio reduce ausencias y tiempos muertos.',
    tecnologias: ['JavaScript', 'PHP', 'MySQL'],
    funcionamiento: [
      'Reserva por servicio, barbero y horario',
      'Historial de visitas y preferencias del cliente',
      'Panel diario de citas e ingresos'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/people/bicycle.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/people/smiling-man.jpg'
    ]
  },
  {
    id: 'mercado-peru',
    nombre: 'E-commerce Mercado Perú',
    categoria: 'E-commerce',
    tagline: 'Marketplace preparado para vender a gran escala',
    descripcion: 'Plataforma multi-categoría inspirada en los grandes marketplaces, con buscador, carrito y gestión de pedidos. Diseñada para conectar una oferta amplia con una experiencia de compra simple.',
    tecnologias: ['PHP', 'MySQL', 'JavaScript'],
    funcionamiento: [
      'Catálogo con categorías, filtros y búsqueda',
      'Carrito, checkout y seguimiento de pedidos',
      'Panel para productos, clientes y promociones'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/leather-bag-gray.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/shoes.png'
    ]
  },
  {
    id: 'catalogo-polos',
    nombre: 'Catálogo Digital de Polos',
    categoria: 'E-commerce',
    tagline: 'Una vitrina visual que vende por WhatsApp',
    descripcion: 'Catálogo móvil para marcas textiles con carga optimizada desde Cloudinary. El cliente explora modelos y variantes, arma su consulta y la envía directamente por WhatsApp.',
    tecnologias: ['HTML', 'Tailwind', 'Cloudinary'],
    funcionamiento: [
      'Galería rápida de diseños y colores',
      'Detalle de tallas y disponibilidad',
      'Pedido prellenado directo a WhatsApp'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/car-interior-design.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/analog-classic.jpg'
    ]
  },
  {
    id: 'invitaciones',
    nombre: 'Invitaciones Digitales',
    categoria: 'Experiencias web',
    tagline: 'Cada celebración empieza con una experiencia',
    descripcion: 'Micrositios personalizados para bodas, quinceaños y eventos. Reúnen la información importante en una experiencia elegante, rápida y fácil de compartir.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    funcionamiento: [
      'Cuenta regresiva, ubicación y agenda del evento',
      'Galería, música y diseño personalizado',
      'Confirmación de asistencia por WhatsApp'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/nature-mountains.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/girl-urban-view.jpg'
    ]
  },
  {
    id: 'gaming-store',
    nombre: 'Tienda Gaming & Periféricos',
    categoria: 'E-commerce',
    tagline: 'Hardware de alto rendimiento, compra sin fricción',
    descripcion: 'Tienda especializada en componentes y periféricos con fichas técnicas claras, filtros y armado de cotizaciones. Una experiencia visual pensada para público gamer.',
    tecnologias: ['PHP', 'MySQL', 'Tailwind'],
    funcionamiento: [
      'Filtros por marca, precio y especificaciones',
      'Comparación de productos y carrito',
      'Gestión de stock, pedidos y ofertas'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/analog-classic.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/accessories-bag.jpg'
    ]
  },
  {
    id: 'agente-financiero',
    nombre: 'Agente Financiero',
    categoria: 'Fintech',
    tagline: 'Operaciones ágiles, caja siempre cuadrada',
    descripcion: 'Sistema de control para agentes corresponsales que registra retiros, depósitos y pagos de servicios. Consolida comisiones y movimientos para simplificar el arqueo diario.',
    tecnologias: ['PHP', 'MySQL', 'JavaScript'],
    funcionamiento: [
      'Registro de operaciones por tipo y entidad',
      'Control de efectivo, saldo virtual y comisiones',
      'Arqueo de caja e historial auditable'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/leather-bag-gray.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/shoes.png'
    ]
  },
  {
    id: 'power-bi',
    nombre: 'Dashboard BI — Biovac',
    categoria: 'Analítica',
    tagline: 'Decisiones rápidas sobre datos que sí se entienden',
    descripcion: 'Panel ejecutivo que transforma información operativa en indicadores visuales. Permite detectar tendencias, comparar períodos y dar seguimiento a objetivos sin revisar hojas interminables.',
    tecnologias: ['Power BI', 'DAX', 'Excel'],
    funcionamiento: [
      'Consolidación y limpieza de fuentes de datos',
      'Indicadores, tendencias y segmentación dinámica',
      'Actualización periódica para seguimiento gerencial'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/architecture-signs.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/nature-mountains.jpg'
    ]
  },
  {
    id: 'streaming-sheets',
    nombre: 'Control de Streaming',
    categoria: 'Automatización',
    tagline: 'Suscripciones y renovaciones sin trabajo repetitivo',
    descripcion: 'Automatización en Google Sheets para negocios de cuentas digitales. Ordena clientes, vencimientos, pagos y disponibilidad, reduciendo el seguimiento manual.',
    tecnologias: ['Google Sheets', 'Apps Script', 'Gmail'],
    funcionamiento: [
      'Registro central de clientes y perfiles',
      'Alertas automáticas antes del vencimiento',
      'Resumen de ingresos, costos y renovaciones'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/cloudinary-group.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/bike.jpg'
    ]
  },
  {
    id: 'pedidos-textil',
    nombre: 'Seguimiento de Pedidos Textil',
    categoria: 'Automatización',
    tagline: 'Cada pedido visible, de producción a entrega',
    descripcion: 'Flujo automatizado para talleres textiles que centraliza pedidos y etapas de producción. Da visibilidad al equipo y reduce consultas internas y fechas incumplidas.',
    tecnologias: ['Google Sheets', 'Apps Script', 'Looker Studio'],
    funcionamiento: [
      'Estados de corte, estampado, confección y entrega',
      'Alertas por retrasos y fechas comprometidas',
      'Tablero de carga de trabajo y cumplimiento'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/ecommerce/car-interior-design.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/people/jazz.jpg'
    ]
  },
  {
    id: 'clinica-citas',
    nombre: 'Gestión de Citas Médicas',
    categoria: 'Salud / Servicios',
    tagline: 'Una agenda clínica clara para atender mejor',
    descripcion: 'Sistema de citas para consultorios y centros médicos que organiza horarios, pacientes y atenciones. Reduce cruces de agenda y facilita el seguimiento de cada visita.',
    tecnologias: ['Laravel', 'MySQL', 'Tailwind'],
    funcionamiento: [
      'Agenda por especialista y consultorio',
      'Ficha básica e historial de citas del paciente',
      'Recordatorios y reportes de atención'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/people/smiling-man.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/people/bicycle.jpg'
    ]
  },
  {
    id: 'crm-ventas',
    nombre: 'CRM de Ventas',
    categoria: 'Gestión comercial',
    tagline: 'Más seguimiento, menos oportunidades perdidas',
    descripcion: 'CRM ligero para pequeñas empresas que organiza prospectos, conversaciones y tareas. Ayuda al equipo comercial a saber qué hacer a continuación y medir sus resultados.',
    tecnologias: ['PHP', 'MySQL', 'Chart.js'],
    funcionamiento: [
      'Embudo visual de oportunidades',
      'Seguimiento de contactos, notas y próximas tareas',
      'Métricas de conversión por asesor y período'
    ],
    imagenes: [
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/cloudinary-group.jpg',
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_1200,h_800,q_auto,f_auto/v1692721308/samples/landscapes/architecture-signs.jpg'
    ]
  }
].map(system => ({
  ...system,
  cta_whatsapp: `https://wa.me/51999999999?text=${encodeURIComponent(`Hola, me interesa ${system.nombre}`)}`
}));