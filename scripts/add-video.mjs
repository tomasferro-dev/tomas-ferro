// Publica el video de un proyecto:  npm run video -- "C:\ruta\video.mp4" roomly
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, statSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const slugs = ['safeticket', 'roomly', 'ronda', 'arenas'];
const [source, slug] = process.argv.slice(2);
if (!source || !slugs.includes(slug) || !existsSync(source)) {
  console.error(`Uso: npm run video -- <archivo.mp4> <${slugs.join('|')}>`);
  process.exit(1);
}
const dir = fileURLToPath(new URL('../public/videos/', import.meta.url));
mkdirSync(dir, { recursive: true });
const target = `${dir}${slug}.mp4`;
const LIMIT = 95 * 1024 * 1024; // GitHub rechaza archivos de 100 MB o más

let ffmpeg = 'ffmpeg';
try { ffmpeg = (await import('ffmpeg-static')).default; } catch {}
const available = spawnSync(ffmpeg, ['-version']).status === 0;

if (available) {
  const done = spawnSync(ffmpeg, ['-y', '-i', source, '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', target], { stdio: 'inherit' });
  if (done.status !== 0) process.exit(1);
  spawnSync(ffmpeg, ['-y', '-ss', '2', '-i', target, '-frames:v', '1', `${dir}${slug}.jpg`]);
} else if (statSync(source).size <= LIMIT) {
  copyFileSync(source, target);
} else {
  console.error('El video supera 95 MB y no hay ffmpeg para comprimirlo.\nOpciones: instalar ffmpeg (npm i -D ffmpeg-static) o subirlo a YouTube como "no listado" y poner youtubeId en lib/projects.ts.');
  process.exit(1);
}
const size = statSync(target).size;
if (size > LIMIT) {
  unlinkSync(target);
  console.error('Aun comprimido supera 95 MB. Usá YouTube (youtubeId en lib/projects.ts).');
  process.exit(1);
}
console.log(`Listo: public/videos/${slug}.mp4 (${(size / 1048576).toFixed(1)} MB). Volvé a hacer build o push.`);
