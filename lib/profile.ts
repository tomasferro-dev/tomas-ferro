import { tr } from './i18n';

const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')).replace(/\/$/, '');
export const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, '') || '';

export const profile = {
  name: 'Tomás Emiliano Ferro',
  shortName: 'Tomás Ferro',
  email: 'tomasferro.dev@gmail.com',
  github: 'https://github.com/tomasferro-dev',
  linkedin: 'https://www.linkedin.com/in/tomas-ferro-5a8641333/',
  location: 'Mendoza, Argentina',
  timeZone: 'America/Argentina/Mendoza',
  available: true,
  cv: { es: '/cv/CV_Tomas_Ferro_ES.pdf', en: '/cv/CV_Tomas_Ferro_EN.pdf' },
  role: tr('Full-Stack Developer enfocado en IA', 'AI-focused Full-Stack Developer'),
};

export const experience = [
  {
    role: tr('Tutor universitario · Programación I a IV', 'University tutor · Programming I–IV'),
    org: 'UTN',
    period: tr('Mar. 2025 – Actualidad', 'Mar 2025 – Present'),
    teaching: true,
    points: [
      tr('Acompaño 2 comisiones de 30 a 40 estudiantes cada una en programación, lógica y estructuras de datos.', 'I support 2 class groups of 30–40 students each in programming, logic and data structures.'),
      tr('Reviso proyectos completos con asistencia de IA y revisión humana antes de devolver.', 'I review complete projects with AI assistance and human review before returning them.'),
      tr('Personalicé con skills y MCPs propios una herramienta de automatización creada por otros tutores.', 'I customized an automation tool built by fellow tutors with my own skills and MCP integrations.'),
      tr('Creo material técnico y de evaluación, y envío comunicaciones masivas sin perder la personalización.', 'I write technical and assessment material and send bulk messages that stay personal.'),
    ],
  },
  {
    role: tr('Desarrollador frontend freelance', 'Freelance frontend developer'),
    org: 'Arenas',
    period: tr('2026', '2026'),
    teaching: false,
    points: [
      tr('Dos sitios corporativos en producción para dos empresas del mismo propietario.', 'Two live corporate websites for two companies with the same owner.'),
      tr('Diseño, desarrollo frontend, SEO e integración con WhatsApp y Google Maps.', 'Design, frontend development, SEO, and WhatsApp and Google Maps integration.'),
    ],
  },
];

export const education = [
  { title: tr('Técnico Universitario en Programación', 'University Technician in Programming'), org: 'Universidad Tecnológica Nacional (UTN)', period: '2024 – 2026' },
  { title: tr('Desarrollo Web Full Stack', 'Full Stack Web Development'), org: 'Henry', period: '2023' },
  { title: tr('Lic. en Administración de Empresas (incompleta, 15 materias)', 'Business Administration studies (incomplete, 15 courses)'), org: 'UNCuyo', period: '2015 – 2021' },
];

export const languagesSpoken = [
  tr('Español: nativo', 'Spanish: native'),
  tr('Inglés: B2 · Trinity College y nivelación UNCuyo', 'English: B2 · Trinity College and UNCuyo placement'),
  tr('Francés: A1', 'French: A1'),
];

export const stack = [
  { layer: tr('Frontend y PWA', 'Frontend & PWA'), tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    why: tr('Next.js cuando importan el SEO y el servidor; Vite cuando alcanza una SPA o un sitio estático.', 'Next.js when SEO and server logic matter; Vite when an SPA or static site is enough.') },
  { layer: tr('Backend y datos', 'Backend & data'), tools: ['Node.js', 'PostgreSQL', 'Drizzle', 'Prisma', 'FastAPI', 'Python'],
    why: tr('PostgreSQL por la integridad relacional: transacciones y bloqueos resuelven problemas que el código solo no puede.', 'PostgreSQL for relational integrity: transactions and locks solve problems application code alone cannot.') },
  { layer: tr('Pagos e integraciones', 'Payments & integrations'), tools: ['Mercado Pago', 'Webhooks', 'WhatsApp Cloud API', 'Resend'],
    why: tr('El cuerpo de una notificación no alcanza: verifico la firma y consulto el estado real a la API.', 'A notification body is not enough: I verify the signature and query the real state from the API.') },
  { layer: tr('Auth, testing y DevOps', 'Auth, testing & DevOps'), tools: ['Better Auth', 'Auth.js', 'Vitest', 'Playwright', 'GitHub Actions', 'Docker', 'Vercel', 'Sentry'],
    why: tr('Tests donde duele equivocarse (pagos, stock, accesos) y despliegues repetibles.', 'Tests where mistakes hurt (payments, stock, access) and repeatable deployments.') },
  { layer: tr('IA y automatización', 'AI & automation'), tools: ['Claude Code', 'Cursor', 'Gemini API', 'Tool calling', 'MCP', 'n8n'],
    why: tr('La IA acelera; la arquitectura, las pruebas y la revisión siguen siendo mi responsabilidad.', 'AI speeds me up; architecture, testing and review remain my responsibility.') },
];

export const uses = [
  { group: tr('Flujo con IA', 'AI workflow'), items: [
    { name: 'Claude Code', note: tr('Desarrollo asistido desde la terminal, con skills y MCPs propios.', 'Terminal-based assisted development, with my own skills and MCPs.') },
    { name: 'Claude · Cursor', note: tr('Diseño, refactor, depuración y documentación.', 'Design, refactoring, debugging and documentation.') },
    { name: 'Playwright MCP', note: tr('Automatización de tareas sobre interfaces web.', 'Automating tasks on web interfaces.') },
  ] },
  { group: tr('Desarrollo', 'Development'), items: [
    { name: 'Git · GitHub', note: tr('Control de versiones y CI.', 'Version control and CI.') },
    { name: 'Docker Compose', note: tr('Bases de datos y servicios en local.', 'Local databases and services.') },
    { name: 'Postman · ngrok', note: tr('Pruebas de APIs y de webhooks.', 'API and webhook testing.') },
    { name: 'Vercel · Neon', note: tr('Despliegue y Postgres serverless.', 'Deployment and serverless Postgres.') },
  ] },
  { group: tr('Producto', 'Product'), items: [
    { name: 'Figma', note: tr('Diseño de interfaces.', 'Interface design.') },
    { name: 'Notion', note: tr('Documentación y organización.', 'Documentation and planning.') },
  ] },
];
