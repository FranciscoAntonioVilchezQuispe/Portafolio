import imagesManifest from './images-manifest.json'

export interface ProjectModule {
  name: string
  description: string
  thirdParty?: boolean
  image?: string
}

export interface ProjectModuleGroup {
  area: string
  modules: ProjectModule[]
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  features?: string[]
  image: string
  images?: string[]
  techs: string[]
  category: ('android' | 'backend' | 'frontend' | 'erp' | 'devops' | 'dotnet' | 'cloud')[]
  status: 'Completado' | 'En desarrollo' | 'Mantenimiento'
  github?: string
  demo?: string
  featured: boolean
  modules?: ProjectModuleGroup[]
}

const manifest = imagesManifest as Record<string, string[]>

export const projects: Project[] = [
  {
    id: 'facturador-electronico-sunat',
    title: 'Facturador Electrónico Web SUNAT',
    description:
      'Facturador web que emite facturas, boletas y notas en XML UBL 2.1 firmado, las envía a SUNAT y entrega PDF con QR, correo y registro de ventas. Probado en el entorno Beta de SUNAT.',
    longDescription:
      'Sistema web para emitir comprobantes electrónicos según la normativa peruana, construido con .NET 8 por capas, React y PostgreSQL. Cada comprobante recibe su correlativo dentro de una transacción, se genera en XML UBL 2.1, se firma con el certificado digital y se envía a SUNAT en segundo plano, con reintentos cuando el servicio no responde. Incluye notas de crédito y débito, comunicación de baja, resumen diario de boletas, registro de ventas y de compras, y control de acceso por roles. El envío se verificó en el entorno Beta de SUNAT con datos ficticios.',
    features: [
      'Facturas, boletas, notas de crédito y débito, comunicación de baja y resumen diario.',
      'XML UBL 2.1 firmado con certificado digital, envío a SUNAT con reintentos y lectura del CDR.',
      'Operaciones gratuitas, exportación, ICBPER y detracción, en soles y dólares, al contado o al crédito.',
      'PDF en A4 y ticket de 80 mm con código QR, y envío por correo al cliente.',
      'Registro de ventas exportable a Excel y CSV, registro de compras e importaciones y acceso por roles.'
    ],
    image: manifest['facturador-electronico-sunat']?.[0] ?? '',
    images: manifest['facturador-electronico-sunat'] || [],
    techs: ['C#', '.NET 8.0', 'React', 'TypeScript', 'PostgreSQL', 'EF Core', 'Hangfire', 'UBL 2.1', 'QuestPDF', 'Tailwind CSS', 'Docker', 'Playwright'],
    category: ['dotnet', 'backend', 'frontend'],
    status: 'Completado',
    featured: true,
  },
  {
    id: 'sistema-comercial',
    title: 'Sistema Comercial ERP & POS',
    description:
      'Sistema de gestión comercial integral y modular diseñado para administrar ventas (POS), compras, inventario, facturación, catálogos y configuración multi-sucursal bajo una arquitectura de microservicios.',
    longDescription:
      'Un robusto sistema de gestión comercial integral y modular diseñado para optimizar las operaciones de medianas y grandes empresas en el mercado peruano. Construido bajo una arquitectura de microservicios, el sistema administra eficientemente el ciclo de ventas completo mediante un Punto de Venta (POS) optimizado para transacciones rápidas, gestión avanzada de inventarios distribuidos en múltiples almacenes, compras y catálogos de productos centralizados. El backend aprovecha el alto rendimiento de .NET 8, aislando las lecturas y escrituras de base de datos a través de CQRS para maximizar la escalabilidad, y la interfaz utiliza React y Zustand para una gestión de estado altamente responsiva y reactiva.',
    features: [
      'Facturación electrónica compatible con SUNAT UBL 2.1 (firma digital, generación de XML y envío a OSE/PSE).',
      'Punto de Venta (POS) responsivo diseñado para operaciones rápidas e ininterrumpidas.',
      'Arquitectura desacoplada en microservicios dockerizados para escalabilidad y fácil mantenimiento.',
      'Control de inventario multi-sucursal con asignación inteligente de stocks y alertas de reposición.',
      'Optimización de base de datos utilizando Entity Framework Core para escritura y consultas ultrarápidas con Dapper.'
    ],
    image: manifest['sistema-comercial']?.[0] ?? '',
    images: manifest['sistema-comercial'] || [],
    techs: ['C#', '.NET 8.0', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Zustand', 'TanStack Query', 'Tailwind CSS', 'EF Core', 'Dapper'],
    category: ['dotnet', 'backend', 'frontend'],
    status: 'Completado',
    featured: true,
  },
  {
    id: 'localizacion-odoo-erp',
    title: 'Ecosistema de Localización ERP (Odoo)',
    description:
      'Odoo 19 adaptado a la normativa peruana: facturación electrónica, SIRE, detracciones, PLE, planillas y costeo de importaciones en 21 módulos, con envío de comprobantes por WhatsApp.',
    longDescription:
      'Suite de módulos altamente especializados diseñados para adaptar el ERP Odoo 19 a las exigencias fiscales y operativas del mercado peruano, además de automatizar la comunicación masiva con clientes. El sistema automatiza tareas clave como la consulta en tiempo real de padrones masivos de RUC y DNI directamente de la SUNAT e integra de forma nativa la mensajería de WhatsApp mediante la API de UltraMsg. Esto permite disparar avisos de cobranza automatizados, enviar facturas en formato PDF al instante tras su validación, y unificar las conversaciones de los clientes directamente dentro del chat nativo (Discuss) de Odoo, mejorando el flujo de soporte y ventas.',
    features: [
      'Consulta híbrida de datos tributarios RUC/DNI combinando bases de datos locales (padrón masivo) y APIs externas.',
      'Visualizador integrado en el systray para monitorear el tipo de cambio SUNAT en tiempo real.',
      'Envío automatizado de comprobantes de pago PDF por WhatsApp directamente desde el flujo de facturación.',
      'Integración bidireccional de WhatsApp en el módulo de chat interno (Discuss) de Odoo.',
      'Arquitectura modular estructurada con Odoo 19 y Python, garantizando un rendimiento óptimo y estabilidad.'
    ],
    image: manifest['localizacion-odoo-erp']?.[0] ?? '',
    images: manifest['localizacion-odoo-erp'] || [],
    techs: ['Python', 'Odoo 19', 'PostgreSQL', 'XML', 'Docker', 'WhatsApp API', 'UltraMsg'],
    category: ['erp', 'backend'],
    status: 'Completado',
    featured: true,
    modules: [
      {
        area: 'Facturación electrónica',
        modules: [
          { name: 'Factura y boleta electrónica', description: 'Emisión de comprobantes electrónicos con envío a la SUNAT a través de Nubefact (PSE/OSE).', thirdParty: true, image: '/screenshots/localizacion-odoo-erp/modulos/facturas.png' },
          { name: 'Catálogos SUNAT', description: 'Tablas oficiales de la SUNAT para la facturación electrónica.', thirdParty: true },
          { name: 'Guías de remisión electrónicas', description: 'Guías de remisión remitente generadas desde los despachos de inventario y enviadas por Nubefact.', image: '/screenshots/localizacion-odoo-erp/modulos/guias.png' },
          { name: 'Guía de remisión transportista', description: 'Emisión de guías del transportista con sus datos de vehículo y conductor.' },
        ],
      },
      {
        area: 'Tributación SUNAT',
        modules: [
          { name: 'SIRE', description: 'Consulta, comparación y conciliación de los comprobantes del SIRE con lo registrado en el ERP.', image: '/screenshots/localizacion-odoo-erp/modulos/sire-comparacion.png' },
          { name: 'Detracciones', description: 'Códigos de detracción, provisiones y pagos masivos.', image: '/screenshots/localizacion-odoo-erp/modulos/detracciones.png' },
          { name: 'Retenciones recibidas', description: 'Registro de los comprobantes de retención de IGV emitidos por clientes agentes de retención.' },
          { name: 'PLE', description: 'Generación de los libros electrónicos del Programa de Libros Electrónicos.', image: '/screenshots/localizacion-odoo-erp/modulos/ple.png' },
          { name: 'Tipo de cambio SUNAT', description: 'Tipo de cambio diario obtenido de la SUNAT y visible en la barra superior del sistema.', image: '/screenshots/localizacion-odoo-erp/2.png' },
          { name: 'Consulta RUC y DNI', description: 'Autocompleta los datos del cliente o proveedor consultando la SUNAT.' },
        ],
      },
      {
        area: 'Contabilidad',
        modules: [
          { name: 'Asiento destino automático', description: 'Genera los asientos de destino de gastos según el plan contable peruano.' },
          { name: 'Kit contable', description: 'Reportes financieros, activos y conciliaciones para Odoo Community.', thirdParty: true },
          { name: 'Presupuestos', description: 'Control de presupuestos por cuenta y periodo.', thirdParty: true },
        ],
      },
      {
        area: 'Importaciones e inventario',
        modules: [
          { name: 'Costeo de importaciones', description: 'Prorratea fletes, seguros y gastos de importación en el costo real de cada producto.', image: '/screenshots/localizacion-odoo-erp/5.png' },
          { name: 'Marcas de producto', description: 'Define marcas y las asocia a los productos.', image: '/screenshots/localizacion-odoo-erp/modulos/marcas.png' },
        ],
      },
      {
        area: 'RR.HH. y planillas',
        modules: [
          { name: 'Planilla', description: 'Planilla de remuneraciones peruana con renta de 5ta categoría, integrada con asistencias.', image: '/screenshots/localizacion-odoo-erp/modulos/renta-5ta.png' },
          { name: 'PLAME', description: 'Generación de la Planilla Mensual de Pagos para la SUNAT.', image: '/screenshots/localizacion-odoo-erp/modulos/plame.png' },
          { name: 'Asistencia biométrica', description: 'Control de asistencia con relojes ZKTeco, en conexión directa o envío a la nube.', image: '/screenshots/localizacion-odoo-erp/modulos/biometrico.png' },
        ],
      },
      {
        area: 'Ventas y documentos',
        modules: [
          { name: 'Cartera de clientes por vendedor', description: 'Cada vendedor ve solo los clientes que tiene asignados.' },
          { name: 'Plantillas de impresión', description: 'Diseños propios para cotizaciones, facturas y notas.', image: '/screenshots/localizacion-odoo-erp/modulos/plantillas.png' },
          { name: 'Personalizaciones de localización', description: 'Ajustes generales de Odoo para el mercado peruano.' },
        ],
      },
    ],
  },
  {
    id: 'apps-odoo-store',
    title: 'Apps Comerciales para Odoo 19',
    description:
      'Módulos propios publicados en Odoo Apps Store: planilla peruana, SIRE, importación de comprobantes XML, detracciones y conector con Shopify, entre otros.',
    longDescription:
      'Línea de productos propios para Odoo 19 Community, pensados para instalarse en cualquier empresa sin desarrollo a medida y publicados en Odoo Apps Store. Cubren la planilla de remuneraciones peruana con sus puentes de asistencia y contabilidad, la comparación de los registros del SIRE con la contabilidad, la carga de comprobantes de proveedores desde XML y PDF, el control de detracciones y la integración de pedidos, productos y stock con Shopify. Planilla, SIRE, importación de XML y Shopify cuentan con pruebas automatizadas y actualizaciones con migración de datos entre versiones.',
    features: [
      'Productos publicados en Odoo Apps Store, con versionado y migraciones entre versiones.',
      'Planilla peruana con boletas, CTS, liquidaciones, turnos nocturnos y asientos contables.',
      'Comparación de la propuesta SIRE de ventas y compras contra la contabilidad, con diferencias y brechas.',
      'Importación por lotes de comprobantes XML y PDF con detección de duplicados.',
      'Sincronización de pedidos, productos y stock entre Shopify y Odoo.'
    ],
    image: manifest['apps-odoo-store']?.[0] ?? '',
    images: manifest['apps-odoo-store'] || [],
    techs: ['Python', 'Odoo 19', 'PostgreSQL', 'XML', 'Docker', 'Shopify API'],
    category: ['erp', 'backend'],
    status: 'Completado',
    featured: true,
    modules: [
      {
        area: 'Planilla y asistencia',
        modules: [
          { name: 'Planilla Perú', description: 'Periodos, boletas, beneficios sociales y archivos de exportación.', image: '/screenshots/apps-odoo-store/7.png' },
          { name: 'Planilla - Asistencia', description: 'Convierte las marcaciones en días, horas extra y tardanzas de la planilla.', image: '/screenshots/apps-odoo-store/modulos/planilla-asistencia.png' },
          { name: 'Planilla - Contabilidad', description: 'Asientos cuadrados por periodo, con cuentas configurables por concepto.', image: '/screenshots/apps-odoo-store/modulos/planilla-contabilidad.png' },
          { name: 'Importación de marcaciones de reloj', description: 'Carga archivos de relojes biométricos y empareja entradas y salidas.', image: '/screenshots/apps-odoo-store/modulos/reloj.png' },
        ],
      },
      {
        area: 'Tributación y compras',
        modules: [
          { name: 'SIRE', description: 'Descarga la propuesta de ventas y compras y la compara con Odoo.', image: '/screenshots/apps-odoo-store/2.png' },
          { name: 'Importación de comprobantes XML y PDF', description: 'Crea las facturas de proveedor a partir de sus archivos.', image: '/screenshots/apps-odoo-store/3.png' },
          { name: 'Detracciones', description: 'Control de detracciones en compras y ventas, con depósitos masivos.', image: '/screenshots/apps-odoo-store/5.png' },
          { name: 'Tipo de cambio automático', description: 'Actualiza el tipo de cambio diario desde un proveedor configurable.', image: '/screenshots/apps-odoo-store/modulos/tipo-cambio.png' },
        ],
      },
      {
        area: 'Ventas y manufactura',
        modules: [
          { name: 'Conector Shopify', description: 'Pedidos, productos y stock sincronizados con la tienda en línea.', image: '/screenshots/apps-odoo-store/4.png' },
          { name: 'Costo y margen de listas de materiales', description: 'Calcula costo, margen y precio sugerido de cada producto fabricado.', image: '/screenshots/apps-odoo-store/6.png' },
        ],
      },
    ],
  },
  {
    id: 'inspeccion-flota',
    title: 'Inspección de Flota (Odoo + Android)',
    description:
      'App Android para que los choferes revisen su vehículo antes de salir, con fotos y trabajo sin conexión, conectada a un módulo propio de Odoo 19 mediante una API REST.',
    longDescription:
      'Sistema para registrar y controlar las inspecciones vehiculares previas a la operación diaria. El chofer recorre en la app una revisión guiada de siete pasos, adjunta fotos de las fallas y recibe un aviso cuando hay una incidencia crítica. Si no hay red, la revisión queda guardada en el teléfono y se envía sola al recuperar la conexión. En Odoo 19 Community, un módulo propio expone una API REST documentada con OpenAPI en la que los choferes entran como usuarios portal: no consumen licencias internas y solo acceden a los vehículos que tienen asignados.',
    features: [
      'Revisión guiada por pasos (llantas, combustible, luces y más) con fotos y observaciones.',
      'Funciona sin conexión y envía las revisiones pendientes al recuperar la red.',
      'API REST propia documentada con OpenAPI, con tokens de sesión y control de vehículo asignado.',
      'Choferes como usuarios portal, sin licencias de usuario interno.',
      'Pruebas automatizadas en el módulo de Odoo y en la app Android.'
    ],
    image: manifest['inspeccion-flota']?.[0] ?? '',
    images: manifest['inspeccion-flota'] || [],
    techs: ['Android', 'Kotlin', 'Jetpack Compose', 'Hilt', 'Room', 'Retrofit', 'WorkManager', 'Python', 'Odoo 19', 'REST API'],
    category: ['android', 'erp', 'backend'],
    status: 'En desarrollo',
    featured: true,
  },
  {
    id: 'control-explosivos',
    title: 'Control de Explosivos para Minería',
    description:
      'App Android sin conexión que reemplaza el formulario en papel de despacho de explosivos, con base de datos cifrada, firma digital y sincronización con un módulo de Odoo 16.',
    longDescription:
      'Aplicación Android nativa para registrar la entrega de explosivos y accesorios en una operación minera, donde la red no siempre está disponible. El personal autorizado registra el despacho paso a paso (ubicación, tipo de voladura, materiales y detonadores), los responsables firman con certificado digital y trazo manuscrito, y el registro se guarda cifrado en el dispositivo hasta sincronizarse con el ERP. En Odoo 16, un módulo propio recibe los despachos, impide modificar los ya sincronizados y exige un motivo para anularlos.',
    features: [
      'Registro completo sin conexión, con base de datos local cifrada con SQLCipher.',
      'Firma digital con certificados (PKI) protegidos con Android KeyStore, más trazo manuscrito.',
      'Sincronización con un módulo propio de Odoo 16 sin duplicar registros.',
      'Registros inmutables una vez sincronizados y anulación con motivo obligatorio.',
      'Documento PDF del despacho para compartir o imprimir.'
    ],
    image: manifest['control-explosivos']?.[0] ?? '',
    images: manifest['control-explosivos'] || [],
    techs: ['Android', 'Kotlin', 'Jetpack Compose', 'Room', 'SQLCipher', 'Bouncy Castle', 'WorkManager', 'Hilt', 'Python', 'Odoo 16'],
    category: ['android', 'erp'],
    status: 'En desarrollo',
    featured: true,
  },
  {
    id: 'factuapp-android',
    title: 'FactuApp (Movilidad Corporativa)',
    description:
      'Aplicación móvil Android nativa para fuerza de ventas y gestión en campo, integrada directamente con Odoo vía JSON-RPC. Permite la emisión de comprobantes y escaneo rápido con IA.',
    longDescription:
      'Aplicación móvil Android nativa diseñada para potenciar la fuerza de ventas en campo y agilizar la toma de requerimientos. FactuApp se conecta de forma directa al servidor central de Odoo consumiendo servicios remotos vía JSON-RPC con persistencia de sesiones de usuario segura. La aplicación permite buscar y crear contactos, verificar listas de precios en tiempo real, emitir comprobantes de venta oficiales en el punto de entrega y procesar de forma automatizada códigos de barra gracias a un motor de reconocimiento visual embebido con inteligencia artificial utilizando Google ML Kit.',
    features: [
      'Comunicación en tiempo real con Odoo mediante llamadas seguras JSON-RPC.',
      'Modo offline con sincronización en segundo plano de datos de clientes y productos.',
      'Escáner inteligente de códigos de barra integrado en el celular usando Google ML Kit (ML Scanner).',
      'Diseño visual moderno adaptado al 100% a la guía de diseño Material 3 mediante Jetpack Compose.',
      'Inyección de dependencias modularizada con Dagger Hilt y asincronía optimizada con Kotlin Coroutines.'
    ],
    image: manifest['factuapp-android']?.[0] ?? '',
    images: manifest['factuapp-android'] || [],
    techs: ['Android', 'Kotlin', 'Material 3', 'Retrofit', 'Google ML Kit', 'JSON-RPC', 'Coroutines', 'Hilt'],
    category: ['android'],
    status: 'Completado',
    featured: true,
  },
  {
    id: 'asistente-productividad-aurix',
    title: 'Asistente Inteligente de Productividad',
    description:
      'Plataforma web y servicio backend que centraliza la productividad profesional unificando integraciones en la nube (Google y Microsoft) y procesamiento de audios con Inteligencia Artificial.',
    longDescription:
      'Una avanzada plataforma web y de servicio backend diseñada para automatizar el flujo de trabajo diario de un profesional. El asistente unifica de manera transparente cuentas de Microsoft Graph (Outlook, Calendar, OneDrive) y Google APIs (Gmail, Calendar, Drive), permitiendo transcribir reuniones y notas de audio extensas con OpenAI Whisper, resumir minutas estructuradas con GPT-4o, gestionar un chat inteligente contextual con acceso a tus archivos en la nube y disparar alertas o notificaciones automatizadas a través de WhatsApp mediante Twilio SDK. El backend está construido bajo un enfoque asíncrono y distribuido utilizando FastAPI, Celery y Redis sobre bases de datos relacionales PostgreSQL.',
    features: [
      'Transcripción de audios de larga duración con segmentación automatizada y OpenAI Whisper.',
      'Integración unificada con flujos de autenticación OAuth 2.0 para Microsoft Graph y Google APIs.',
      'Chat inteligente con contexto local, acceso directo a tus correos y archivos adjuntos de nubes.',
      'Envío automatizado de resúmenes de reuniones y alertas directamente a WhatsApp vía Twilio.',
      'Arquitectura de tareas en segundo plano optimizada con Celery, Redis y consultas asíncronas con SQLAlchemy.'
    ],
    image: manifest['asistente-productividad-aurix']?.[0] ?? '',
    images: manifest['asistente-productividad-aurix'] || [],
    techs: ['FastAPI', 'Python', 'React', 'Tailwind CSS', 'OpenAI API', 'Microsoft Graph', 'Google APIs', 'PostgreSQL', 'Celery', 'Redis', 'WebSockets'],
    category: ['backend', 'frontend', 'cloud'],
    status: 'En desarrollo',
    featured: true,
  },
  {
    id: 'telemedicina',
    title: 'Plataforma de Telemedicina',
    description:
      'Sistema integral de telemedicina con backend en FastAPI (Python), frontend responsivo en React y módulo de IA para soporte de diagnóstico. Todo containerizado en Docker.',
    longDescription:
      'Solución tecnológica de telesalud que conecta de manera directa a médicos y pacientes a través de videoconsultas, gestión de citas virtuales y expedientes clínicos digitales. El backend aprovecha la asincronía de FastAPI en Python para soportar múltiples conexiones concurrentes sin pérdida de rendimiento, mientras que el frontend construido en React proporciona una experiencia responsiva y amigable. El sistema incorpora de forma experimental modelos de aprendizaje automático para ofrecer un soporte preliminar de diagnóstico al personal médico basándose en análisis de síntomas tabulados.',
    features: [
      'Videoconsultas fluidas en tiempo real con canales de comunicación seguros y encriptados.',
      'Módulo de Inteligencia Artificial para asistencia preliminar de diagnóstico médico.',
      'Diseño responsivo de cliente web adaptado a pantallas de móviles y tablets con React.',
      'Infraestructura containerizada con Docker Compose que facilita despliegues homogéneos.',
      'Base de datos segura PostgreSQL estructurando historiales médicos de forma confidencial.'
    ],
    image: manifest['telemedicina']?.[0] ?? '',
    images: manifest['telemedicina'] || [],
    techs: ['Python', 'FastAPI', 'React', 'Docker', 'PostgreSQL'],
    category: ['backend', 'frontend'],
    status: 'En desarrollo',
    featured: false,
  },
  {
    id: 'distribucion-carnica-milagros',
    title: 'Sistema de Gestión de Despachos & Cobranzas',
    description:
      'Sistema web local (Python + Streamlit + SQLite) para control logístico y comercial de distribución cárnica y avícola: despachos por sector y cliente, control de duplicados, liquidación de cobranzas con reportes PDF/Excel y auditoría integral.',
    longDescription:
      'Sistema integral de gestión comercial y logística diseñado específicamente para la distribución mayorista de productos cárnicos y avícolas en el mercado peruano. Desarrollado con una arquitectura local de alta confiabilidad en Python, Streamlit y SQLite (modo WAL), el sistema gestiona de extremo a extremo el ciclo de despacho nocturno por sector y cliente, calculando equivalencias de piezas de res y cerdo. Cuenta con un motor de prevención de duplicados, valorización de listas de precios históricas escalonadas por fecha de vigencia, control riguroso de antigüedad de deuda en soles (0-7, 8-15, 16-30 y >30 días) y liquidaciones periódicas automatizadas con exportación de documentos oficiales en PDF (FPDF2) y hojas de cobranza en Excel (OpenPyXL). Además, incorpora un pipeline de importación inteligente desde planillas Excel legacy, un servidor de sincronización LAN para la app de choferes y un sistema de respaldos automáticos con protección de contingencia.',
    features: [
      'Control logístico de despachos nocturnos por sector y cliente con cálculo de piezas y equivalencias de res.',
      'Motor de liquidación y cobranzas periódicas con generación automática de documentos PDF y planillas Excel.',
      'Seguimiento de saldos en soles, control de anticipos, excedentes a favor y análisis de antigüedad de deuda.',
      'Sistema de importación y conciliación de archivos Excel históricos con resolución asistida de discrepancias.',
      'Arquitectura resiliente con SQLite WAL, auditoría transaccional de cambios y respaldos automáticos en caliente.'
    ],
    image: manifest['distribucion-carnica-milagros']?.[0] ?? '',
    images: manifest['distribucion-carnica-milagros'] || [],
    techs: ['Python', 'Streamlit', 'SQLite', 'Pandas', 'FPDF2', 'OpenPyXL', 'Ruff', 'Pytest'],
    category: ['backend', 'frontend', 'erp'],
    status: 'Completado',
    featured: true,
  },
  {
    id: 'carga-milagros-movil',
    title: 'Carga Milagros (App Móvil para Choferes)',
    description:
      'Aplicación móvil Android offline-first para choferes y despachadores de campo: registro de cargas nocturnas sin conexión, exportación de reportes a PDF/imagen y sincronización bidireccional Wi-Fi con el servidor local.',
    longDescription:
      'Aplicación móvil Android nativa diseñada para choferes y personal de despacho en rutas de distribución logística nocturna. Construida bajo una arquitectura limpia (Clean Architecture) con Jetpack Compose y Material 3, la aplicación opera bajo un paradigma offline-first estricto, permitiendo registrar lotes de carga, piezas y clientes en zonas sin cobertura celular ni acceso a internet. Incorpora lógica de jornada laboral nocturna que cruza la medianoche, generación de reportes visuales instantáneos exportables a PDF o imagen bitmap para compartir por WhatsApp, y un protocolo de sincronización bidireccional en red de área local (LAN / Wi-Fi) mediante HTTP/JSON contra el sistema central en laptop mediante emparejamiento rápido por código QR, garantizando cero pérdida de datos en campo.',
    features: [
      'Arquitectura Offline-First con persistencia local en SQLite para operaciones continuas sin conectividad.',
      'Interfaz moderna y reactiva construida al 100% con Jetpack Compose y Material 3.',
      'Sincronización bidireccional automática sobre red local Wi-Fi vía HTTP/JSON con el sistema central.',
      'Generación y exportación de reportes de carga en formato PDF y bitmap para compartir en campo.',
      'Módulo de emparejamiento instantáneo con la estación base mediante escaneo y lectura de código QR.'
    ],
    image: manifest['carga-milagros-movil']?.[0] ?? '',
    images: manifest['carga-milagros-movil'] || [],
    techs: ['Android', 'Kotlin', 'Jetpack Compose', 'Material 3', 'SQLite', 'Coroutines', 'HTTP Client', 'JUnit'],
    category: ['android'],
    status: 'Completado',
    featured: true,
  },
]
