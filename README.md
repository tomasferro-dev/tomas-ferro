# Portfolio · Tomás Emiliano Ferro

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4. Español e inglés.

## Usar
```powershell
npm install
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm run check` | Tipos, tests y build |
| `npm run build; npm start` | Versión de producción |
| `node scripts/smoke.mjs` | Prueba de humo en Chrome (con el servidor en el puerto 3100) |
| `node scripts/capture.mjs` | Regenera las capturas de los sitios publicados |
| `npm run video -- <archivo> <proyecto>` | Publica un video (`safeticket`, `roomly`, `ronda`, `arenas`) |

## Dónde se edita
- Datos personales, experiencia, stack y `/uses`: `lib/profile.ts`
- Proyectos: `lib/projects.ts`
- CV descargables (sin teléfono): `public/cv/`
- Variables de entorno: ver `.env.example`

Plan completo en [PLAN.md](PLAN.md) y pendientes en [PENDIENTES.md](PENDIENTES.md).
