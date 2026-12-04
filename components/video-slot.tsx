import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import type { Lang } from '@/lib/i18n';
import type { Project } from '@/lib/projects';

const has = (file: string) => existsSync(join(process.cwd(), 'public', 'videos', file));

/** Muestra el video del proyecto. Para agregarlo: `npm run video -- <archivo> <slug>`. */
export function VideoSlot({ project: p, lang }: { project: Project; lang: Lang }) {
  const es = lang === 'es';
  const title = es ? `${p.name} explicado en video` : `${p.name} video walkthrough`;
  const poster = has(`${p.slug}.jpg`) ? `/videos/${p.slug}.jpg` : p.shots.find((s) => !s.mobile)?.src;
  return (
    <section id="video" aria-label={title} className="scroll-mt-20 border border-line bg-panel p-3">
      <p className="label mb-2">▶ {title}</p>
      {has(`${p.slug}.mp4`) ? (
        <video controls preload="none" playsInline poster={poster} className="aspect-video w-full bg-black">
          <source src={`/videos/${p.slug}.mp4`} type="video/mp4" />
          {has(`${p.slug}.vtt`) && <track kind="captions" src={`/videos/${p.slug}.vtt`} srcLang="es" label="Español" default />}
        </video>
      ) : p.youtubeId ? (
        <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}`} title={title} allow="fullscreen; picture-in-picture" loading="lazy" />
      ) : (
        <div className="relative grid aspect-[21/9] place-items-center overflow-hidden border border-dashed border-line bg-bg">
          {poster && <Image src={poster} alt="" fill sizes="(min-width: 1200px) 1170px, 100vw" className="object-cover object-top opacity-25 blur-[2px]" />}
          <div className="relative p-4 text-center">
            <span aria-hidden className="mx-auto grid size-14 place-items-center border border-accent bg-bg text-xl text-accent">▶</span>
            <p className="mt-3 text-sm">{es ? 'Video en preparación' : 'Video coming soon'}</p>
            <a href="#viewer" className="link mt-1 inline-block font-mono text-xs">{es ? 'Mientras tanto, miralo funcionando ↓' : 'Meanwhile, see it running ↓'}</a>
          </div>
        </div>
      )}
    </section>
  );
}
