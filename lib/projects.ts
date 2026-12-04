import { tr, type T } from './i18n';

export type Project = {
  slug: 'safeticket' | 'roomly' | 'ronda' | 'arenas';
  name: string;
  year: string;
  status: T;
  tagline: T;
  recruiter: T;
  client: T;
  problem: T;
  tech: string[];
  flow: { node: string; note: T }[];
  challenges: { title: T; body: T }[];
  metrics: { value: string; label: T }[];
  links: { label: T; href: string }[];
  live: { name: string; url: string; embed: boolean }[];
  shots: { src: string; alt: T; mobile?: boolean }[];
  /** El video se detecta solo en public/videos/<slug>.mp4. Alternativa: id de YouTube. */
  youtubeId?: string;
  xray: string;
};

const visit = tr('Visitar sitio', 'Visit site');

export const projects: Project[] = [
  {
    slug: 'safeticket', name: 'SafeTicket', year: '2026',
    status: tr('Online · proyecto personal con asistencia de IA', 'Online · personal project, AI-assisted'),
    tagline: tr('Venta de entradas con QR dinámico, pagos y control de acceso.', 'Ticketing with rotating QR codes, payments and door control.'),
    recruiter: tr('Monolito modular en Next.js 16 con transacciones en PostgreSQL, 2FA y 918 tests.', 'Modular Next.js 16 monolith with PostgreSQL transactions, 2FA and 918 tests.'),
    client: tr('Vendés entradas online, cobrás con Mercado Pago y en la puerta una captura de pantalla no sirve.', 'Sell tickets online, get paid through Mercado Pago, and screenshots do not get anyone in.'),
    problem: tr('Una entrada que es una imagen fija se copia y se revende. Y cuando muchos compran a la vez, es fácil vender más de lo que hay.', 'A ticket that is a static image gets copied and resold. And when many people buy at once, it is easy to sell more than you have.'),
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle', 'Better Auth', 'Mercado Pago', 'Vercel', 'Vitest', 'Playwright', 'Sentry'],
    flow: [
      { node: 'Web', note: tr('Next.js App Router y Server Actions', 'Next.js App Router and Server Actions') },
      { node: 'Checkout', note: tr('Reserva de stock por 10 minutos', '10-minute stock hold') },
      { node: 'Mercado Pago', note: tr('Webhook firmado y consulta a la API', 'Signed webhook plus API lookup') },
      { node: 'PostgreSQL', note: tr('Orden, pago y entradas en una transacción', 'Order, payment and tickets in one transaction') },
      { node: '/scan', note: tr('Validación en puerta desde el navegador', 'Browser-based door validation') },
    ],
    challenges: [
      { title: tr('Que no se venda de más', 'No overselling'), body: tr('Bloqueo consultivo por tipo de entrada y SELECT … FOR UPDATE, tomados siempre en el mismo orden. En la prueba de concurrencia, 15 compradores contra un cupo de 3 terminan en 3 compras.', 'Advisory lock per ticket type plus SELECT … FOR UPDATE, always taken in the same order. In the concurrency test, 15 buyers against 3 seats end in exactly 3 purchases.') },
      { title: tr('Que una captura no sirva', 'Screenshots are useless'), body: tr('El QR se firma con HMAC-SHA256 sobre ventanas de 60 segundos y se marca usado con una actualización atómica: si dos personas lo escanean a la vez, entra una.', 'The QR is signed with HMAC-SHA256 over 60-second windows and marked used with an atomic update: if two people scan it at once, one gets in.') },
      { title: tr('Un bug que solo aparecía con toda la suite', 'A bug that only showed up in the full suite'), body: tr('La prueba de concurrencia pasaba sola y fallaba junto al resto. Al instrumentar el checkout apareció la causa: la limpieza de otro test borraba las reservas en paralelo.', 'The concurrency test passed alone and failed with the rest. Instrumenting checkout revealed the cause: another test’s cleanup was deleting reservations in parallel.') },
      { title: tr('Cuentas y roles', 'Accounts and roles'), body: tr('Contraseñas con Argon2id, Google, verificación en dos pasos y roles por evento: organizador, co-organizador, validador y RRPP.', 'Argon2id passwords, Google sign-in, two-factor auth and per-event roles: organizer, co-organizer, validator and promoter.') },
    ],
    metrics: [
      { value: '918', label: tr('tests de Vitest (03/12/2026)', 'Vitest tests (Dec 3, 2026)') },
      { value: '82', label: tr('pruebas E2E que pasan', 'passing E2E tests') },
      { value: '15 → 3', label: tr('compradores y cupo: cero sobreventa', 'buyers and seats: zero oversell') },
      { value: '60 s', label: tr('ventana del QR firmado', 'signed QR window') },
    ],
    links: [{ label: visit, href: 'https://safeticket.com.ar/' }],
    live: [{ name: 'safeticket.com.ar', url: 'https://safeticket.com.ar/', embed: false }],
    shots: [
      { src: '/shots/safeticket-ayuda.jpg', alt: tr('Centro de ayuda de SafeTicket', 'SafeTicket help center') },
      { src: '/shots/safeticket-registro.jpg', alt: tr('Registro con requisitos de contraseña', 'Sign-up with password requirements') },
    ],
    xray: 'RSC + Server Actions · advisory locks · HMAC QR · idempotent webhooks',
  },
  {
    slug: 'roomly', name: 'Roomly', year: '2026',
    status: tr('Demo pública · tesis en equipo de dos', 'Public demo · two-person thesis'),
    tagline: tr('Un agente de IA que atiende las reservas de un hotel por WhatsApp.', 'An AI agent that handles hotel bookings over WhatsApp.'),
    recruiter: tr('Bucle de tool calling propio en TypeScript, webhooks firmados y serverless sobre Vercel y Neon.', 'Custom TypeScript tool-calling loop, signed webhooks, serverless on Vercel and Neon.'),
    client: tr('El huésped escribe como le habla a una persona; el agente consulta, reserva y cobra la seña.', 'Guests write as they would to a person; the agent checks availability, books and collects the deposit.'),
    problem: tr('En un hotel chico, responder consultas y tomar reservas depende de que alguien esté mirando el teléfono.', 'In a small hotel, answering and booking depends on someone watching the phone.'),
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Auth.js', 'Gemini API', 'Tool calling', 'WhatsApp Cloud API', 'Mercado Pago', 'Vercel'],
    flow: [
      { node: 'WhatsApp', note: tr('Webhook con firma X-Hub-Signature-256', 'Webhook with X-Hub-Signature-256') },
      { node: 'Agent loop', note: tr('Gemini elige entre 6 herramientas', 'Gemini picks among 6 tools') },
      { node: 'Booking services', note: tr('Reglas del hotel y titularidad', 'Hotel rules and ownership checks') },
      { node: 'PostgreSQL', note: tr('Neon, deduplicación por índice único', 'Neon, dedupe by unique index') },
      { node: 'Mercado Pago', note: tr('Webhook más reconciliación', 'Webhook plus reconciliation') },
    ],
    challenges: [
      { title: tr('De n8n y Redis a serverless', 'From n8n and Redis to serverless'), body: tr('Una cola en memoria se pierde en serverless. Las colas y Redis se reemplazaron por barrido por fecha, índice único y sondeo desde el panel.', 'In-memory queues vanish in serverless. Queues and Redis were replaced by date-based sweeps, a unique index and dashboard polling.') },
      { title: tr('Pagos aunque falle el aviso', 'Payments even if the notice fails'), body: tr('Si la notificación no llega, un barrido consulta el pago a la API y confirma igual. Antes de cancelar por vencimiento, vuelve a consultar.', 'If the notification never arrives, a sweep queries the payment and confirms anyway. It checks again before expiring a booking.') },
      { title: tr('Modelo con respaldo', 'Fallback model'), body: tr('Ante errores 503 o 429 del modelo principal, el agente cambia a un segundo modelo sin cortar la conversación.', 'On 503 or 429 errors from the primary model, the agent switches to a second model mid-conversation.') },
      { title: tr('Privacidad', 'Privacy'), body: tr('El teléfono se seudonimiza en las trazas y solo el titular puede consultar, modificar o cancelar su reserva.', 'Phone numbers are pseudonymized in traces and only the owner can view, change or cancel a booking.') },
    ],
    metrics: [
      { value: '4,3 s', label: tr('mediana de respuesta (102 corridas)', 'median response (102 runs)') },
      { value: '78,8', label: tr('SUS del panel, 4 participantes', 'dashboard SUS, 4 participants') },
      { value: '6', label: tr('herramientas del agente', 'agent tools') },
      { value: '90', label: tr('comprobaciones propias del agente', 'custom agent checks') },
    ],
    links: [
      { label: tr('Probar el agente', 'Try the agent'), href: 'https://roomly.com.ar/demo' },
      { label: tr('Código en GitHub', 'Source on GitHub'), href: 'https://github.com/tomasferro-dev/roomly-n8n' },
    ],
    live: [{ name: 'roomly.com.ar/demo', url: 'https://roomly.com.ar/demo', embed: true }],
    shots: [{ src: '/shots/roomly-demo.jpg', alt: tr('Demo pública del agente de Roomly', 'Roomly public agent demo') }],
    xray: 'Tool-calling loop · signed webhooks · Postgres instead of Redis',
  },
  {
    slug: 'ronda', name: 'Ronda', year: '2026',
    status: tr('Prototipo funcional en local · pagos simulados', 'Working local prototype · simulated payments'),
    tagline: tr('Pedís el trago desde el celu, te avisa cuando está y lo retirás con un QR vivo.', 'Order drinks from your phone, get notified, pick up with a live QR.'),
    recruiter: tr('PWA en React con API en Express, tiempo real con Socket.IO y canje atómico de pedidos.', 'React PWA with an Express API, real time over Socket.IO and atomic order redemption.'),
    client: tr('Menos fila en la barra: se pide y se paga desde el celular, y el dueño ve la noche en vivo.', 'Shorter bar lines: guests order and pay on their phones, owners watch the night live.'),
    problem: tr('En un boliche, la fila de la barra hace perder ventas y es difícil saber qué está pasando en el momento.', 'In a club, bar lines lose sales and it is hard to know what is happening right now.'),
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'PWA', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'Web Push', 'Zod'],
    flow: [
      { node: 'PWA', note: tr('Carta en vivo, sin instalar nada', 'Live menu, nothing to install') },
      { node: 'API Express', note: tr('El servidor recalcula los precios', 'Server recomputes prices') },
      { node: 'Pagos', note: tr('Adaptador simulado (Mercado Pago preparado)', 'Mock adapter (Mercado Pago ready)') },
      { node: 'Socket.IO', note: tr('Barra, pantalla y panel al instante', 'Bar, display and dashboard instantly') },
      { node: 'Scanner', note: tr('Canje único y auditado', 'Single, audited redemption') },
    ],
    challenges: [
      { title: tr('QR que funciona sin señal', 'A QR that works offline'), body: tr('El código se genera en el teléfono y cambia cada 15 segundos, con tolerancia de ±30 segundos al validar.', 'The code is generated on the phone and changes every 15 seconds, with ±30 s tolerance on validation.') },
      { title: tr('Nadie retira dos veces', 'No double pickup'), body: tr('El canje es una sola actualización condicionada al estado. El segundo intento muestra quién ya lo entregó.', 'Redemption is a single state-conditional update. A second attempt shows who already served it.') },
      { title: tr('Pensado para la barra', 'Built for the bar'), body: tr('Vista en lote para preparar en tanda, semáforo de demora y carril rápido para pedidos sin preparación.', 'Batch view, delay traffic lights and a fast lane for no-prep orders.') },
      { title: tr('El servidor manda', 'Server is the authority'), body: tr('Precios, stock y estado del pago se resuelven en el servidor; hay límites de intentos y registro de auditoría.', 'Prices, stock and payment state are resolved server-side, with rate limits and an audit log.') },
    ],
    metrics: [
      { value: '6/6', label: tr('escenarios de punta a punta en verde', 'end-to-end scenarios passing') },
      { value: '15 s', label: tr('rotación del QR', 'QR rotation') },
      { value: '4', label: tr('vistas: cliente, barra, pantalla y admin', 'views: guest, bar, display, admin') },
    ],
    links: [], live: [],
    shots: [
      { src: '/shots/ronda-carta.jpg', alt: tr('Carta del cliente con happy hour', 'Guest menu with happy hour'), mobile: true },
      { src: '/shots/ronda-barra.jpg', alt: tr('Cola de pedidos en la barra', 'Bar order queue') },
      { src: '/shots/ronda-pantalla.jpg', alt: tr('Pantalla de llamados', 'Pickup display') },
      { src: '/shots/ronda-admin.jpg', alt: tr('Panel en vivo con datos simulados', 'Live dashboard with simulated data') },
    ],
    xray: 'PWA · Socket.IO rooms · offline HMAC QR · atomic redemption',
  },
  {
    slug: 'arenas', name: 'Arenas', year: '2026',
    status: tr('En producción · cliente real', 'Live · paying client'),
    tagline: tr('Dos sitios corporativos para perforaciones y electrobombas.', 'Two corporate websites for well drilling and electric pumps.'),
    recruiter: tr('React, Vite y Tailwind; el sitio de electrobombas genera HTML estático por ruta para SEO.', 'React, Vite and Tailwind; the pumps site pre-renders static HTML per route for SEO.'),
    client: tr('Que te encuentren en Google, vean tus servicios y te escriban por WhatsApp en un toque.', 'Get found on Google, show your services and receive WhatsApp messages in one tap.'),
    problem: tr('Dos empresas del mismo dueño necesitaban mostrar servicios distintos y recibir consultas directas.', 'Two companies with one owner needed to present different services and receive direct enquiries.'),
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'SSG', 'SEO', 'Google Maps', 'Vercel'],
    flow: [
      { node: 'Google', note: tr('SEO por página', 'Per-page SEO') },
      { node: 'Static HTML', note: tr('Una página generada por ruta', 'One generated page per route') },
      { node: 'React', note: tr('Servicios y galería', 'Services and gallery') },
      { node: 'WhatsApp · Maps', note: tr('Contacto y ubicación', 'Contact and location') },
    ],
    challenges: [
      { title: tr('Dos marcas, un dueño', 'Two brands, one owner'), body: tr('Cada empresa tiene su sitio, su identidad y su recorrido hacia la consulta.', 'Each company has its own site, identity and path to enquiry.') },
      { title: tr('Que se indexe', 'Getting indexed'), body: tr('Pre-renderizado de rutas y auditoría del HTML generado para controlar títulos y metadatos.', 'Route pre-rendering and audits of the generated HTML to control titles and metadata.') },
    ],
    metrics: [
      { value: '2', label: tr('sitios en producción', 'live websites') },
      { value: '12', label: tr('servicios en el catálogo de electrobombas', 'services in the pumps catalogue') },
    ],
    links: [
      { label: tr('Perforaciones', 'Drilling'), href: 'https://www.arenasperforaciones.com.ar/' },
      { label: tr('Electrobombas', 'Pumps'), href: 'https://www.arenaselectrobombas.com.ar/' },
    ],
    live: [
      { name: 'arenasperforaciones.com.ar', url: 'https://www.arenasperforaciones.com.ar/', embed: true },
      { name: 'arenaselectrobombas.com.ar', url: 'https://www.arenaselectrobombas.com.ar/', embed: true },
    ],
    shots: [
      { src: '/shots/arenas-perforaciones.jpg', alt: tr('Sitio de Arenas Perforaciones', 'Arenas drilling website') },
      { src: '/shots/arenas-electrobombas.jpg', alt: tr('Sitio de Arenas Electrobombas', 'Arenas pumps website') },
      { src: '/shots/arenas-electrobombas-movil.jpg', alt: tr('Electrobombas en el celular', 'Pumps site on mobile'), mobile: true },
    ],
    xray: 'SPA + SSG · React Router · WhatsApp deep links',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const liveTargets = projects.flatMap((p) => p.live);
export const filterTags = ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Mercado Pago', 'Gemini API', 'PWA', 'SEO'];
export const byTech = (tech: string | null) => (tech ? projects.filter((p) => p.tech.includes(tech)) : projects);
