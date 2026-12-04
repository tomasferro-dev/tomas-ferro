'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Project } from '@/lib/projects';
import { useShell } from './shell';

export function LiveViewer({ project: p }: { project: Project }) {
  const { lang } = useShell();
  const es = lang === 'es';
  const embeddable = p.live.filter((l) => l.embed);
  const [site, setSite] = useState(0);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [loaded, setLoaded] = useState(false);
  const [shot, setShot] = useState(0);
  const current = embeddable[site];
  const image = p.shots[shot];

  return (
    <div className="space-y-6">
      {current ? (
        <div className="border border-line bg-panel">
          <div className="flex flex-wrap items-center gap-2 border-b border-line p-2">
            {embeddable.map((l, i) => <button key={l.url} className="btn !py-1" aria-pressed={i === site} onClick={() => setSite(i)}>{l.name}</button>)}
            <span className="ml-auto" />
            <button className="btn !py-1" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>{es ? 'Escritorio' : 'Desktop'}</button>
            <button className="btn !py-1" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>{es ? 'Celular' : 'Mobile'}</button>
            <a className="btn !py-1" href={current.url} target="_blank" rel="noopener">↗</a>
          </div>
          <div className="flex justify-center bg-bg p-2">
            <div className={`relative h-[640px] w-full border border-line transition-[max-width] duration-300 ${device === 'mobile' ? 'max-w-[390px]' : 'max-w-full'}`}>
              {loaded ? (
                <iframe key={current.url} src={current.url} title={`${p.name} — ${current.name}`} loading="lazy" className="size-full bg-white" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
              ) : (
                <div className="grid size-full place-items-center p-6 text-center">
                  <div>
                    <p className="label">{es ? 'Visor en tiempo real' : 'Real-time viewer'}</p>
                    <p className="mt-2 max-w-sm text-sm text-muted">{es ? 'Carga el sitio publicado, tal como está ahora.' : 'Loads the published site, exactly as it is right now.'}</p>
                    <button className="btn btn-accent mt-4" onClick={() => setLoaded(true)}>{es ? 'Cargar sitio en vivo' : 'Load live site'}</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <p className="border border-line bg-panel p-4 text-sm text-muted">
          {p.live.length
            ? es ? 'Este sitio bloquea ser embebido por seguridad (X-Frame-Options: DENY). Abajo hay capturas reales.' : 'This site refuses to be embedded for security (X-Frame-Options: DENY). Real screenshots below.'
            : es ? 'Este proyecto corre en local. Abajo hay capturas reales de la aplicación funcionando con datos simulados.' : 'This project runs locally. Below are real screenshots of the app running with simulated data.'}
        </p>
      )}
      {image && (
        <figure className="border border-line bg-panel p-3">
          <div className="mb-3 flex flex-wrap gap-2">{p.shots.map((s, i) => <button key={s.src} className="btn !py-1" aria-pressed={i === shot} onClick={() => setShot(i)}>{s.alt[lang]}</button>)}</div>
          <Image src={image.src} alt={image.alt[lang]} width={image.mobile ? 780 : 1280} height={image.mobile ? 1560 : 800} sizes={image.mobile ? '320px' : '(min-width: 1200px) 1170px, 100vw'} className={`mx-auto h-auto border border-line ${image.mobile ? 'w-full max-w-[320px]' : 'w-full'}`} />
          <figcaption className="mt-2 text-center font-mono text-xs text-muted">{image.alt[lang]}</figcaption>
        </figure>
      )}
    </div>
  );
}
