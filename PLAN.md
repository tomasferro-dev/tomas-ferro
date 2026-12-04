# Plan del portfolio

## Concepto
**Ingeniería suiza + bento funcional + casos de estudio.** Grillas visibles de 1 px, Geist Sans y Geist Mono (locales), alto contraste y un solo acento naranja. Cada tarjeta hace algo. El protagonista es el problema resuelto y cómo está construido.

## Mapa del sitio (ES y EN, misma ruta)
| Ruta | Contenido |
|---|---|
| `/{es,en}` | Hero bento, proyectos con filtro, demo en vivo, experiencia y docencia, stack con criterio, sobre mí, contacto |
| `/{lang}/projects/safeticket` | Caso: problema, arquitectura, desafíos, métricas, QR rotativo, concurrencia, visor, video |
| `/{lang}/projects/roomly` | Caso: agente de WhatsApp, simulador con traza de herramientas, demo real embebida, video |
| `/{lang}/projects/ronda` | Caso: pedidos en boliche, QR de 15 s, capturas por rol, video |
| `/{lang}/projects/arenas` | Caso freelance: dos sitios en vivo embebidos, video |
| `/{lang}/lab` | Experimentos: red y optimistic UI, idempotencia de webhooks, concurrencia, QR firmado |
| `/{lang}/uses` | Entorno, flujo con IA y herramientas |
| `/{lang}/guestbook` | Muro de firmas con login (GitHub/Google), moderación y rate limit |
| `/api/health`, `/api/profile`, `/api/status` | JSON público: salud, perfil (`?format=md`) y estado en vivo de los proyectos |

## Interactividad
- Paleta `Ctrl/Cmd + K`: navegar, filtrar por tecnología, copiar email, bajar CV, idioma, tema, modos.
- Modo Reclutador / Cliente (también por URL `?mode=client`).
- Modo Arquitectura (X-Ray).
- Terminal: `help`, `whoami`, `stack`, `projects`, `open`, `contact`, `cv`, `lang`, `theme`.
- QR rotativo con HMAC real y escaneo simulado (válido, vencido, usado, otra función, adulterado).
- Simulador de sobreventa, playground de red e idempotencia de webhooks.
- Sonidos opcionales (apagados), transiciones y respeto por `prefers-reduced-motion`.
- Botón "Copiar contexto para IA", easter egg en consola.

## Visores en tiempo real
- Estado y latencia de cada proyecto publicado (`/api/status`, cache de 60 s).
- Roomly y Arenas embebidos en vivo, en tamaño escritorio o celular.
- SafeTicket prohíbe ser embebido (`X-Frame-Options: DENY`): capturas y enlace.
- Ronda corre solo en local: capturas reales de cliente, barra, pantalla y panel.

## Calidad
Next.js App Router, TypeScript estricto, Tailwind 4, tests con Vitest, CI en GitHub Actions, SEO (metadata, sitemap, robots, JSON-LD, Open Graph generado), navegación por teclado y cabeceras de seguridad.

## Reglas de contenido
Solo datos verificados. Las simulaciones dicen que son simulaciones. Sin teléfono publicado. Nada de métricas inventadas.

## Ideas que no entraron
- **Escritorio con ventanas arrastrables:** compite con la legibilidad y con el concepto elegido.
- **Mini mapa de gestión:** no hay datos reales que mostrar.

## Versión 2 (03/12/2026)
| Cambio | Resultado |
|---|---|
| Header de una fila con panel "Más opciones" y barra de progreso de lectura en CSS | ~45 px más de pantalla útil |
| Paleta y terminal cargadas recién al abrirlas | Celular: rendimiento 81 → 91, bloqueo 490 → 142 ms |
| Tema según el sistema (claro u oscuro) | Respeta la preferencia del visitante |
| Inicio: grilla de fondo, cinta de tecnologías, números de impacto y "Cómo trabajo" | Cada paso con evidencia de un proyecto |
| Casos: índice lateral, decisiones con alternativas, mi rol, lo que sigue, anterior/siguiente, JSON-LD | Roomly aclara qué hice yo en la tesis |
| Video vacío con captura de fondo y enlace a la demo | Ya no queda un bloque negro |
| `/cv` en HTML, imprimible en los dos idiomas | Lighthouse 96–100 |
| Terminal con autocompletado (Tab) | |

## Lo que depende de vos
Está en [PENDIENTES.md](PENDIENTES.md).
