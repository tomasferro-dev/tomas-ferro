# Lo que necesita de vos

Todo lo demás ya está hecho en local. Ordenado por prioridad.

## 1. Antes de publicar
- [ ] **SafeTicket:** despublicar los eventos de prueba y pasar a credenciales de prueba. El portfolio lo enlaza.
- [ ] **Ronda:** confirmar que querés mostrarlo. Lo sumé porque está en tu compu y figura en tu lista de ideas; revisá que la descripción sea correcta.
- [ ] **Arenas:** confirmar que el dueño está de acuerdo con mostrar los sitios.
- [ ] **Textos en tu voz:** leer "Sobre mí", "Stack y criterio", "Cómo trabajo" y las secciones "Decisiones" y "Mi rol" de cada caso (`lib/case-notes.ts`). Las redacté con datos verificados, pero el tono es tuyo.
- [x] **Roomly, lo que sigue:** muestra la meta del 90 % de comprensión, sin el 79,3 % medido. Cuando una evaluación llegue al 90 %, se puede mostrar como logro.

## 2. Video de Roomly
El espacio ya está en `/es/projects/roomly`.
- [ ] Confirmar si es `Desktop\roomly\video\video-roomly.mp4` (149,6 MB; no lo subí).
- [ ] Elegir: **(a)** autorizarme a descargar ffmpeg (paquete `ffmpeg-static`, desde GitHub) para comprimirlo, o **(b)** subirlo vos a YouTube como "no listado" y pasarme el link.

Los videos de SafeTicket, Ronda y Arenas son opcionales: mismo mecanismo.

## 3. Publicar
- [x] Publicado el 04/12/2026 en **https://tomas-ferro.vercel.app** (proyecto `tomas-ferro` en Vercel, subido con `vercel deploy --prod`). Para actualizarlo: correr ese comando en esta carpeta.
- [ ] Opcional: subir el código a GitHub y conectarlo a Vercel para que cada push publique solo.
- [ ] Opcional: dominio propio. Si se agrega, configurar `NEXT_PUBLIC_SITE_URL` con la URL nueva.
- [ ] Agregar la URL del portfolio al CV y regenerarlo.

## 4. Muro de firmas (se activa solo)
- [ ] Crear la base en Neon y una OAuth App en GitHub (Google es opcional).
- [ ] Cargar en Vercel, vos mismo, `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` y `GUESTBOOK_ADMIN_EMAIL`.

## 5. Opcional
- [ ] Número de WhatsApp para el modo cliente (`NEXT_PUBLIC_WHATSAPP`). Hoy no se publica ningún teléfono.
- [ ] Tu hardware (equipo, monitor, periféricos) para `/uses`.
- [ ] Métricas reales de Arenas (Search Console, consultas por WhatsApp).
