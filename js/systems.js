const SYSTEMS = [
  {
    id: 'sistema-citas-medicas',
    linea: 'Sistema',
    nombre: 'Sistema Citas Médicas',
    categoria: 'Salud',
    tagline: 'Agenda médica online, ordenada y siempre disponible',
    descripcion: 'Plataforma en la nube para consultorios y centros médicos que centraliza agendas, profesionales y pacientes. Reduce cruces de horario, facilita la reserva y ofrece visibilidad sobre la atención diaria desde cualquier dispositivo.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Reserva y reprogramación por médico, especialidad y sede',
      'Gestión de pacientes, horarios y estados de atención',
      'Indicadores de citas, ausencias y productividad médica'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211230_wexkcq.png'
    ]
  },
  {
    id: 'sistema-academia',
    linea: 'Sistema',
    nombre: 'Sistema Academia',
    categoria: 'Educación',
    tagline: 'Matrículas, cursos y pagos en una sola plataforma',
    descripcion: 'Solución para academias e institutos que organiza alumnos, docentes, grupos y mensualidades. Permite controlar la operación académica y financiera sin depender de archivos dispersos ni procesos manuales.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Matrícula de alumnos y asignación a cursos y horarios',
      'Control de asistencia, evaluaciones y avance académico',
      'Seguimiento de cuotas, pagos pendientes e ingresos'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211422_okzhbe.png'
    ]
  },
  {
    id: 'sistema-botica',
    linea: 'Sistema',
    nombre: 'Sistema Botica',
    categoria: 'Salud',
    tagline: 'Stock farmacéutico y ventas con trazabilidad total',
    descripcion: 'Sistema web para boticas que controla medicamentos, lotes, vencimientos y movimientos de caja. Agiliza la venta diaria y ayuda a mantener un inventario confiable con alertas oportunas.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Venta rápida con búsqueda por código, nombre o principio activo',
      'Control de lotes, vencimientos y niveles mínimos de stock',
      'Reportes de compras, ventas, utilidades y caja'
    ],
    imagenes: ['https://res.cloudinary.com/dds7iswlk/image/upload/v1786514152/209848bf-b85a-49a5-8a7c-fbe1533d7428.png'
    ]
  },
  {
    id: 'sistema-clinica',
    linea: 'Sistema',
    nombre: 'Sistema Clínica',
    categoria: 'Salud',
    tagline: 'Gestión clínica conectada desde admisión hasta caja',
    descripcion: 'Plataforma integral para clínicas y policlínicos que conecta pacientes, consultas, servicios y cobros. Centraliza la operación diaria y facilita el seguimiento administrativo de cada atención.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Admisión, agenda y ficha administrativa del paciente',
      'Registro de consultas, servicios y órdenes de atención',
      'Facturación, caja e indicadores operativos por especialidad'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211435_lv8uui.png'
    ]
  },
  {
    id: 'sistema-colegio',
    linea: 'Sistema',
    nombre: 'Sistema Colegio',
    categoria: 'Educación',
    tagline: 'La gestión escolar completa, clara y centralizada',
    descripcion: 'Sistema para instituciones educativas que administra alumnos, aulas, docentes y pensiones. Unifica información académica y administrativa para ofrecer seguimiento oportuno a dirección y familias.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Matrículas, secciones, cursos y asignación docente',
      'Control de asistencia, calificaciones y reportes académicos',
      'Gestión de pensiones, pagos y morosidad'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211449_ch90zb.png'
    ]
  },
  {
    id: 'sistema-ferreteria',
    linea: 'Sistema',
    nombre: 'Sistema Ferretería',
    categoria: 'Ventas',
    tagline: 'Miles de productos, ventas rápidas y stock preciso',
    descripcion: 'Solución comercial para ferreterías que ordena productos, marcas, unidades y proveedores. Optimiza la atención en mostrador y mantiene existencias y márgenes actualizados en tiempo real.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Cotizaciones y ventas con búsqueda rápida de productos',
      'Inventario por unidad, categoría, marca y ubicación',
      'Compras, proveedores y análisis de rentabilidad'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594607/ferreteria.png'
    ]
  },
  {
    id: 'sistema-gimnasio',
    linea: 'Sistema',
    nombre: 'Sistema Gimnasio',
    categoria: 'Servicios',
    tagline: 'Membresías activas y un gimnasio bajo control',
    descripcion: 'Plataforma para gimnasios y centros deportivos que administra socios, planes, accesos y pagos. Facilita la renovación de membresías y permite conocer la actividad real del negocio.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Registro de socios, planes y vigencia de membresías',
      'Control de accesos, asistencia y vencimientos',
      'Seguimiento de pagos, renovaciones e indicadores de retención'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211500_rmlovq.png'
    ]
  },
  {
    id: 'sistema-hospedaje',
    linea: 'Sistema',
    nombre: 'Sistema Hospedaje',
    categoria: 'Hotelería',
    tagline: 'Reservas y ocupación visibles en todo momento',
    descripcion: 'Sistema en la nube para hoteles, hostales y alojamientos que centraliza habitaciones, huéspedes y reservas. Reduce conflictos de disponibilidad y simplifica la recepción y el cierre diario.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Calendario de disponibilidad y gestión de reservas',
      'Check-in, check-out, huéspedes y consumos adicionales',
      'Reportes de ocupación, ingresos y estado de habitaciones'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211523_ys4yvd.png'
    ]
  },
  {
    id: 'sistema-minimarket',
    linea: 'Sistema',
    nombre: 'Sistema Minimarket',
    categoria: 'Ventas',
    tagline: 'Cobro ágil y reposición inteligente para tu tienda',
    descripcion: 'Sistema pensado para minimarkets y bodegas con ventas de alta rotación. Integra caja, inventario y compras para reducir quiebres de stock y conocer el rendimiento diario del local.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Venta rápida mediante código de barras y múltiples pagos',
      'Stock automático con alertas y sugerencias de reposición',
      'Cierres de caja, compras y productos más vendidos'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211649_l2ojqw.png'
    ]
  },
  {
    id: 'sistema-odontologia',
    linea: 'Sistema',
    nombre: 'Sistema Odontología',
    categoria: 'Salud',
    tagline: 'Agenda y tratamientos odontológicos bien organizados',
    descripcion: 'Solución especializada para consultorios odontológicos que administra pacientes, citas y planes de tratamiento. Facilita el seguimiento clínico y financiero de cada caso desde una sola plataforma.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Agenda por odontólogo, sillón y tipo de atención',
      'Odontograma, tratamientos y evolución del paciente',
      'Presupuestos, cuotas, pagos y saldos pendientes'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211649_l2ojqw.png'
    ]
  },
  {
    id: 'sistema-prestamos-cobranza',
    linea: 'Sistema',
    nombre: 'Sistema Préstamos y Cobranza',
    categoria: 'Finanzas',
    tagline: 'Créditos, cuotas y cobranzas con seguimiento preciso',
    descripcion: 'Plataforma para negocios de préstamos que organiza clientes, cronogramas y pagos. Automatiza el cálculo de cuotas y ofrece una vista clara de cartera, vencimientos y recuperación.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Registro y aprobación de préstamos con cronograma automático',
      'Control de cuotas, mora, pagos parciales y refinanciaciones',
      'Panel de cartera, vencimientos y desempeño de cobranza'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211649_l2ojqw.png'
    ]
  },
  {
    id: 'sistema-restaurante',
    linea: 'Sistema',
    nombre: 'Sistema Restaurante',
    categoria: 'Gastronomía',
    tagline: 'Salón, cocina y caja conectados desde la nube',
    descripcion: 'Sistema web para restaurantes que coordina mesas, pedidos, comandas y pagos en tiempo real. Su arquitectura multiusuario permite operar con fluidez y consultar resultados desde cualquier lugar.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Toma de pedidos por mesa y envío inmediato a cocina',
      'Control de comandas, estados, divisiones de cuenta y pagos',
      'Panel de ventas, productos destacados y rendimiento por turno'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211435_lv8uui.png'
    ]
  },
  {
    id: 'sistema-taller-automotriz',
    linea: 'Sistema',
    nombre: 'Sistema Taller Automotriz',
    categoria: 'Automotriz',
    tagline: 'Cada vehículo y orden de trabajo bajo seguimiento',
    descripcion: 'Sistema para talleres mecánicos que registra vehículos, diagnósticos, repuestos y servicios. Mantiene informado al equipo y mejora el control de tiempos, costos e historial de mantenimiento.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Recepción del vehículo y creación de órdenes de trabajo',
      'Control de diagnóstico, servicios, repuestos y responsables',
      'Historial por vehículo, presupuestos y rentabilidad del taller'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211435_lv8uui.png'
    ]
  },
  {
    id: 'sistema-taller-textil',
    linea: 'Sistema',
    nombre: 'Sistema Taller Textil',
    categoria: 'Producción',
    tagline: 'Producción textil visible desde el pedido hasta la entrega',
    descripcion: 'Plataforma para talleres y confeccionistas que organiza pedidos, materiales y etapas productivas. Permite anticipar retrasos, distribuir la carga de trabajo y controlar costos por orden.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Órdenes con prendas, tallas, colores y fechas comprometidas',
      'Seguimiento de corte, estampado, confección y acabado',
      'Consumo de materiales, costos y cumplimiento de entregas'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594606/Captura_de_pantalla_2026-08-12_211435_lv8uui.png'
    ]
  },
  {
    id: 'sistema-tienda-moda',
    linea: 'Sistema',
    nombre: 'Sistema Tienda Moda',
    categoria: 'Ventas',
    tagline: 'Tallas, colores y colecciones siempre bajo control',
    descripcion: 'Sistema comercial para boutiques y tiendas de moda que maneja variantes, temporadas y ventas. Ayuda a conocer existencias por talla y color, acelerar la atención y medir el desempeño de cada colección.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Catálogo con variantes de talla, color, marca y colección',
      'Ventas, cambios, apartados y fidelización de clientes',
      'Inventario por variante y análisis de rotación y margen'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786594607/botica.png'
    ]
  },
  {
    id: 'sistema-ventas-inventarios',
    linea: 'Sistema',
    nombre: 'Sistema Ventas e Inventarios',
    categoria: 'Ventas',
    tagline: 'Control comercial flexible para negocios que crecen',
    descripcion: 'Plataforma adaptable a diferentes comercios que integra productos, compras, ventas y caja. Entrega información confiable para controlar existencias, márgenes y resultados en tiempo real.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Ventas, cotizaciones y comprobantes desde una interfaz ágil',
      'Kardex, transferencias y alertas de inventario',
      'Reportes de utilidad, caja, compras y desempeño comercial'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786331675/Captura_de_pantalla_2026-08-09_221246_vd3you.png'
    ]
  },
  {
    id: 'sistema-veterinario',
    linea: 'Sistema',
    nombre: 'Sistema Veterinario',
    categoria: 'Mascotas',
    tagline: 'Mascotas, consultas y tratamientos en un solo historial',
    descripcion: 'Sistema para veterinarias que centraliza propietarios, mascotas, citas y servicios clínicos. Facilita el seguimiento de vacunas y tratamientos mientras mantiene organizada la operación comercial.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Ficha de mascota, propietario e historial de atenciones',
      'Agenda, vacunas, desparasitaciones y recordatorios',
      'Servicios, productos, pagos e indicadores de la veterinaria'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786331675/Captura_de_pantalla_2026-08-09_221246_vd3you.png'
    ]
  },
  {
    id: 'sistema-agente-financiero',
    linea: 'Sistema',
    nombre: 'Sistema Agente Financiero',
    categoria: 'Finanzas',
    tagline: 'Operaciones financieras rápidas y caja siempre cuadrada',
    descripcion: 'Plataforma para agentes corresponsales que centraliza depósitos, retiros, transferencias y pagos de servicios. Organiza cada movimiento, facilita el arqueo diario y permite conocer las comisiones generadas en tiempo real.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Chart.js'
    ],
    funcionamiento: [
      'Registro de operaciones por entidad, servicio y responsable',
      'Control de efectivo, saldo virtual, comisiones y cierres de caja',
      'Historial auditable y reportes diarios de movimientos'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786595715/d8674cfc-9ce6-4389-a584-845a9173d280.png'
    ]
  },
  {
    id: 'tienda-online',
    linea: 'E-commerce',
    nombre: 'Tienda Online',
    categoria: 'E-commerce',
    tagline: 'Tu catálogo abierto para vender a cualquier hora',
    descripcion: 'Tienda virtual diseñada para presentar productos, recibir pedidos y convertir visitas de redes sociales en ventas. Ofrece una experiencia rápida en celular, ideal para dirigir al público desde TikTok y cerrar compras sin fricción.',
    tecnologias: [
      'Laravel 11',
      'PHP 8.2',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js'
    ],
    funcionamiento: [
      'Catálogo responsive con categorías, búsqueda y ficha de producto',
      'Carrito de compras y proceso de pedido optimizado para móviles',
      'Gestión de productos, stock, clientes y estado de pedidos'
    ],
    imagenes: [
      'https://res.cloudinary.com/dds7iswlk/image/upload/v1786595873/tienda_online_kfrtmi.jpg'
    ]
  }
].map(system => ({
  ...system,
  cta_whatsapp: `https://wa.me/51998226380?text=${encodeURIComponent(`Hola, me interesa ${system.nombre}`)}`
}));
