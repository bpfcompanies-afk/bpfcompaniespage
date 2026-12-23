// Contenido editable del sitio. Los textos viven aquí para no repetirlos entre páginas.

export type Service = {
  id: string;
  title: string;
  summary: string;
  details: string;
  includes: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "software",
    title: "Fábrica de software",
    summary: "Sistemas a la medida, robustos y escalables.",
    details:
      "Convertimos requisitos complejos en software funcional. Diseñamos la arquitectura, construimos backend y frontend, y lo dejamos listo para crecer con tu operación.",
    includes: ["Plataformas web y dashboards", "APIs y microservicios", "Integraciones con tus sistemas", "Pruebas y documentación"],
    stack: ["React", "Next.js", "Node.js", "Go", "Java", "Python"],
  },
  {
    id: "ideas",
    title: "Constructor de ideas",
    summary: "De un concepto a un MVP que puedes mostrar y vender.",
    details:
      "Para cuando la idea todavía no tiene forma. Definimos el alcance, prototipamos, validamos con usuarios y construimos la primera versión que sale al mercado.",
    includes: ["Talleres de descubrimiento", "Prototipos interactivos", "Hoja de ruta del producto", "MVP en producción"],
    stack: ["Figma", "Next.js", "Firebase", "AWS"],
  },
  {
    id: "movil",
    title: "Desarrollo móvil",
    summary: "Apps nativas e híbridas para iOS y Android.",
    details:
      "Aplicaciones fluidas, con modo offline y notificaciones, publicadas en App Store y Google Play. Nativas o multiplataforma según lo que tu producto necesite.",
    includes: ["Apps iOS y Android", "Diseño UI/UX móvil", "Publicación en tiendas", "Analítica y notificaciones"],
    stack: ["Kotlin", "Swift", "Flutter", "React Native"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    summary: "Infraestructura que escala sola y despliegues sin miedo.",
    details:
      "Diseñamos infraestructura en la nube que se adapta a la demanda y pipelines de CI/CD para que tu equipo publique cambios varias veces al día sin romper producción.",
    includes: ["Migración a la nube", "CI/CD automatizado", "Contenedores y orquestación", "Monitoreo y alertas"],
    stack: ["AWS", "Azure", "Docker", "GitHub Actions"],
  },
  {
    id: "ia",
    title: "Inteligencia artificial",
    summary: "Automatización y modelos que trabajan para tu negocio.",
    details:
      "Integramos IA donde genera valor real: asistentes que entienden el contexto, automatización de procesos y modelos que analizan tus datos para decidir mejor.",
    includes: ["Asistentes y chatbots", "Automatización de procesos", "Business intelligence", "Modelos predictivos"],
    stack: ["Claude", "OpenAI", "Python", "TensorFlow"],
  },
  {
    id: "staff",
    title: "Staff augmentation",
    summary: "Ingenieros senior que se suman a tu equipo.",
    details:
      "Desarrolladores, QA y líderes técnicos que se integran a tus flujos de trabajo y herramientas. Sin procesos de contratación, a la escala que necesites.",
    includes: ["Desarrolladores senior", "QA y automatización", "Tech leads", "Integración con tu equipo"],
    stack: ["Jira", "Slack", "Git", "Scrum"],
  },
];

export const process = [
  {
    title: "Descubrimiento",
    text: "Entendemos tu negocio y el problema real. Si el proyecto es confidencial, firmamos un NDA antes de empezar.",
    outputs: ["NDA", "Brief", "Objetivos"],
  },
  {
    title: "Diseño y arquitectura",
    text: "Definimos alcance, prototipos y la base técnica. Sabes qué se construye, en qué orden y cuánto cuesta.",
    outputs: ["Prototipo", "Arquitectura", "Cronograma"],
  },
  {
    title: "Sprints de 2 semanas",
    text: "Avances funcionales que puedes probar cada dos semanas. Sin cajas negras.",
    outputs: ["Demo quincenal", "Pruebas", "Feedback"],
  },
  {
    title: "Lanzamiento y evolución",
    text: "Despliegue seguro, capacitación y soporte post-lanzamiento incluido.",
    outputs: ["Producción", "Capacitación", "Soporte"],
  },
];

// Proyectos bajo NDA: solo industria y tipo de solución. Las palabras entre [] se muestran censuradas.
export const redactedProjects = [
  { industry: "Fintech", text: "Plataforma de [conciliación] para operaciones [de pago]" },
  { industry: "Salud", text: "Sistema de [gestión clínica] para una red de [sedes]" },
  { industry: "Retail", text: "Integración de [inventario] entre [canales] de venta" },
  { industry: "IoT", text: "Monitoreo en tiempo real de [sensores] en [planta]" },
  { industry: "Robótica", text: "Software de control para [celdas] de [automatización]" },
  { industry: "Fintech", text: "App móvil de [billetera] para [usuarios] finales" },
  { industry: "Salud", text: "Agenda y [telemedicina] para [pacientes] crónicos" },
  { industry: "Retail", text: "Panel de [ventas] en tiempo real para [tiendas]" },
  { industry: "IoT", text: "Trazabilidad de [flota] con [geolocalización]" },
  { industry: "Robótica", text: "Visión artificial para [inspección] de [calidad]" },
];

export const gemaModules = [
  { name: "Activos fijos", text: "Control de maquinaria y equipos con código QR, mantenimientos y depreciación automática." },
  { name: "Consumibles", text: "Inventario rotativo y EPPs con alertas de stock bajo y kits de entrega." },
  { name: "Compras", text: "Requisiciones con flujos de aprobación, comparación de cotizaciones y órdenes de compra." },
  { name: "Caja menor", text: "Billeteras digitales por sede con saldo en tiempo real y soportes adjuntos." },
  { name: "IoT & sensores", text: "Monitoreo 24/7 de temperatura, vibración y estado, con reglas de alerta." },
  { name: "Gestión médica", text: "Historias clínicas cifradas, medicamentos por lote y exámenes periódicos." },
  { name: "Formularios", text: "Formularios dinámicos sin código que generan documentos Word y exportan a Excel." },
  { name: "Roles y seguridad", text: "Permisos por rol (RBAC), autenticación en dos pasos y auditoría de cada movimiento." },
];

export const gemaPlans = [
  { name: "A la carta", text: "Eliges tus módulos uno por uno." },
  { name: "Arma tu medida", text: "Tres módulos a un precio fijo." },
  { name: "Operación total", text: "Todos los módulos incluidos." },
];

export const principles = [
  {
    title: "Confidencialidad",
    text: "Tus ideas y tu código no aparecen en nuestro portafolio. Firmamos NDA y lo cumplimos.",
  },
  {
    title: "Transparencia",
    text: "Sabes qué hacemos, en qué orden y cuánto cuesta. Sin letra pequeña.",
  },
  {
    title: "Hecho a la medida",
    text: "No adaptamos tu negocio a una plantilla. Construimos sobre cómo trabajas de verdad.",
  },
  {
    title: "Calidad que se mide",
    text: "Pruebas, revisiones de código y monitoreo. Entregamos software del que respondemos.",
  },
];

export const faqs = [
  {
    q: "¿Cuánto tiempo toma un proyecto?",
    a: "Depende del alcance. Un sitio corporativo toma de 2 a 4 semanas; una aplicación a la medida, de 2 a 3 meses. Te damos un cronograma claro después del descubrimiento.",
  },
  {
    q: "¿Necesito tener el diseño listo?",
    a: "No. Diseñamos la experiencia desde cero si lo necesitas, o trabajamos sobre lo que ya tengas.",
  },
  {
    q: "¿Firman acuerdos de confidencialidad?",
    a: "Sí. Firmamos NDA antes de entrar en detalles. Por eso no mostramos los nombres de nuestros clientes.",
  },
  {
    q: "¿Cómo funciona el pago?",
    a: "Trabajamos con un esquema 50/50: el 50% al iniciar y el 50% contra entrega final.",
  },
  {
    q: "¿Ofrecen soporte después del lanzamiento?",
    a: "Sí. El soporte post-lanzamiento está incluido y tenemos planes mensuales de mantenimiento.",
  },
  {
    q: "¿Cuándo me conviene GEMA y cuándo un desarrollo a la medida?",
    a: "Si tu necesidad es de gestión (inventarios, compras, activos, caja menor…) GEMA es más rápido y económico. Si el software es tu ventaja competitiva y debe ser 100% tuyo, va a la medida.",
  },
];
