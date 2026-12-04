import { tr, type T } from './i18n';
import type { Project } from './projects';

export type Notes = {
  role: T;
  decisions: { choice: T; instead: T; why: T }[];
  next: T;
};

export const caseNotes: Record<Project['slug'], Notes> = {
  safeticket: {
    role: tr(
      'Todo el proyecto: producto, arquitectura, backend, frontend, pruebas y despliegue. Lo desarrollé con asistencia de IA, revisando y probando cada decisión.',
      'The whole project: product, architecture, backend, frontend, testing and deployment. Built with AI assistance, reviewing and testing every decision.',
    ),
    decisions: [
      { choice: tr('Monolito modular en Next.js', 'Modular Next.js monolith'), instead: tr('Frontend y API separados', 'Separate frontend and API'),
        why: tr('Un solo despliegue y tipos compartidos; los módulos de dominio mantienen los límites claros.', 'One deployment and shared types; domain modules keep boundaries clear.') },
      { choice: tr('Bloqueos en PostgreSQL', 'PostgreSQL locks'), instead: tr('Contador en memoria o cola', 'In-memory counter or queue'),
        why: tr('Con varias instancias serverless, la base es la única fuente de verdad del cupo.', 'With several serverless instances, the database is the only source of truth for seats.') },
      { choice: tr('Consultar el pago a la API', 'Query the payment API'), instead: tr('Confiar en la notificación', 'Trust the notification'),
        why: tr('La notificación solo avisa que algo cambió; estado y monto se verifican en Mercado Pago.', 'The notification only says something changed; status and amount are checked with Mercado Pago.') },
      { choice: tr('Validación web en /scan', 'Web validation at /scan'), instead: tr('App nativa para la puerta', 'Native door app'),
        why: tr('Sirve cualquier celular con navegador, y acepta carga manual si la cámara falla.', 'Any phone with a browser works, with manual entry if the camera fails.') },
    ],
    next: tr(
      'Publicar una versión demo con eventos ficticios y pagos de prueba, y volver a medir Lighthouse en producción.',
      'Publish a demo build with fictional events and test payments, and re-run Lighthouse in production.',
    ),
  },
  roomly: {
    role: tr(
      'Tesis en equipo de dos. Mi compañero hizo la primera versión (Mercado Pago, precios en el panel y despliegue en Render). Yo hice la migración a Next.js serverless, el agente con Gemini y tool calling, las firmas de webhooks, la reconciliación de pagos, las reglas del hotel, la privacidad y la evaluación.',
      'Two-person thesis. My teammate built the first version (Mercado Pago, dashboard pricing and a Render deployment). I did the serverless Next.js migration, the Gemini tool-calling agent, webhook signatures, payment reconciliation, hotel rules, privacy and the evaluation.',
    ),
    decisions: [
      { choice: tr('Bucle de tool calling propio', 'Custom tool-calling loop'), instead: tr('Orquestar con n8n', 'Orchestrating with n8n'),
        why: tr('Las herramientas llaman directo a los servicios de reservas, sin HTTP intermedio, y todo queda tipado y versionado.', 'Tools call booking services directly, with no HTTP hop, and everything is typed and versioned.') },
      { choice: tr('PostgreSQL para deduplicar y vencer', 'PostgreSQL for dedupe and expiry'), instead: tr('Redis y colas BullMQ', 'Redis and BullMQ queues'),
        why: tr('En serverless no hay un proceso vivo que sostenga una cola; un índice único y un barrido por fecha sí sobreviven.', 'Serverless has no long-lived process to hold a queue; a unique index and a date sweep survive.') },
      { choice: tr('Sondeo cada 10 s con huella', '10 s polling with a fingerprint'), instead: tr('SSE con Redis', 'SSE with Redis'),
        why: tr('Vercel corta las conexiones largas; el panel recarga solo si la huella cambió y no consulta en segundo plano.', 'Vercel cuts long connections; the dashboard reloads only when the fingerprint changes and pauses in the background.') },
    ],
    next: tr(
      'Llevar la comprensión del agente al 90 %, la meta que fijé antes de medir: completar el corpus de evaluación de 150 mensajes y mejorar los casos ambiguos.',
      'Bring the agent’s comprehension to 90%, the target I set before measuring: finish the 150-message evaluation corpus and improve ambiguous cases.',
    ),
  },
  ronda: {
    role: tr(
      'Proyecto personal: producto, API, tiempo real, PWA y pruebas de punta a punta. Corre en local con pagos simulados.',
      'Personal project: product, API, real time, PWA and end-to-end tests. Runs locally with simulated payments.',
    ),
    decisions: [
      { choice: tr('SQLite y el TypeScript nativo de Node 24', 'SQLite and Node 24 native TypeScript'), instead: tr('Postgres y un paso de compilación', 'Postgres and a build step'),
        why: tr('Un boliche por instalación: arranca con un comando y sin servicios externos.', 'One venue per install: it starts with one command and no external services.') },
      { choice: tr('Emoji con color en la carta', 'Colored emoji on the menu'), instead: tr('Fotos de producto', 'Product photos'),
        why: tr('Se leen bien en la oscuridad y no pesan con mala señal.', 'They read well in the dark and weigh nothing on a bad connection.') },
      { choice: tr('Declaración de mayoría de edad', 'Age self-declaration'), instead: tr('Verificación con DNI', 'ID verification'),
        why: tr('La edad ya se controla en la puerta; pedir DNI suma fricción sin sumar control.', 'Age is already checked at the door; asking for ID adds friction without adding control.') },
    ],
    next: tr(
      'Probar cámara y notificaciones push en celulares reales, y conectar Mercado Pago con credenciales de prueba.',
      'Test the camera and push notifications on real phones, and connect Mercado Pago with test credentials.',
    ),
  },
  arenas: {
    role: tr(
      'Trabajo freelance pago: diseño, desarrollo frontend, SEO e integraciones. Los dos sitios siguen en uso.',
      'Paid freelance work: design, frontend development, SEO and integrations. Both sites are still in use.',
    ),
    decisions: [
      { choice: tr('HTML estático por ruta', 'Static HTML per route'), instead: tr('SPA sin pre-renderizar', 'Client-only SPA'),
        why: tr('Google recibe cada página completa, con su título y su descripción.', 'Google gets every page complete, with its own title and description.') },
      { choice: tr('WhatsApp y Google Maps', 'WhatsApp and Google Maps'), instead: tr('Formulario de contacto', 'Contact form'),
        why: tr('Un toque abre la conversación o la ruta desde el celular, sin pasos intermedios.', 'One tap opens the chat or the route on a phone, with no extra steps.') },
    ],
    next: tr('Sumar Search Console para medir búsquedas y consultas.', 'Add Search Console to measure searches and enquiries.'),
  },
};

export const workProcess = [
  { title: tr('Entender el problema', 'Understand the problem'), body: tr('Quién lo usa, qué tiene que pasar y qué no puede fallar, antes de escribir código.', 'Who uses it, what must happen and what cannot fail, before writing code.'),
    proof: tr('Roomly: reglas del hotel y titularidad por teléfono', 'Roomly: hotel rules and phone ownership') },
  { title: tr('Modelar datos y flujos', 'Model data and flows'), body: tr('La integridad vive en la base: transacciones, índices únicos y bloqueos.', 'Integrity lives in the database: transactions, unique indexes and locks.'),
    proof: tr('SafeTicket: 15 compradores, 3 lugares, 3 ventas', 'SafeTicket: 15 buyers, 3 seats, 3 sales') },
  { title: tr('Construir con pruebas', 'Build with tests'), body: tr('Tests donde equivocarse cuesta caro: pagos, stock y accesos.', 'Tests where mistakes are expensive: payments, stock and access.'),
    proof: tr('918 tests en SafeTicket; 6 escenarios E2E en Ronda', '918 tests in SafeTicket; 6 E2E scenarios in Ronda') },
  { title: tr('Medir y documentar', 'Measure and document'), body: tr('Métricas reales, decisiones escritas y resultados honestos, aunque no lleguen a la meta.', 'Real metrics, written decisions and honest results, even when they miss the target.'),
    proof: tr('Roomly: mediana de 4,3 s y SUS 78,8', 'Roomly: 4.3 s median and SUS 78.8') },
];
