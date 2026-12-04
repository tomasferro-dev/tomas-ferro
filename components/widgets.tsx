'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { aiContext } from '@/lib/ai-context';
import { profile } from '@/lib/profile';
import { byTech, filterTags, liveTargets, type Project } from '@/lib/projects';
import { useShell } from './shell';

export function CopyEmail({ className = 'btn' }: { className?: string }) {
  const { lang, copy } = useShell();
  return <button className={className} onClick={() => copy(profile.email, lang === 'es' ? 'Email copiado' : 'Email copied')}>{lang === 'es' ? 'Copiar email' : 'Copy email'}</button>;
}

export function PaletteButton() {
  const { lang, openPalette } = useShell();
  return <button className="btn" onClick={openPalette}>{lang === 'es' ? 'Explorar con' : 'Explore with'} Ctrl/⌘ K</button>;
}

export function AiContextButton() {
  const { lang, copy } = useShell();
  return <button className="btn" onClick={() => copy(aiContext(lang), lang === 'es' ? 'Contexto copiado: pegalo en tu asistente' : 'Context copied: paste it into your assistant')}>{lang === 'es' ? 'Copiar contexto para IA' : 'Copy context for AI'}</button>;
}

export function Clock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('es-AR', { timeZone: profile.timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="font-mono text-3xl tabular-nums">{time}</span>;
}

type Status = { name: string; ok: boolean; ms: number };

export function LiveStatus() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [data, setData] = useState<{ checkedAt: string; targets: Status[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    fetch('/api/status')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setData(d); setFailed(false); })
      .catch(() => setFailed(true));
  }, []);
  useEffect(() => {
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, [load]);

  return (
    <div>
      <p className="label">{es ? 'Estado en vivo' : 'Live status'}</p>
      <ul className="mt-3 space-y-2 font-mono text-xs" aria-live="polite">
        {liveTargets.map((target) => {
          const s = data?.targets.find((t) => t.name === target.name);
          return (
            <li key={target.name} className="flex items-center gap-2">
              <span className={`size-2 shrink-0 rounded-full ${!s ? 'pulse bg-muted' : s.ok ? 'bg-ok' : 'bg-bad'}`} />
              <a href={target.url} target="_blank" rel="noopener" className="truncate hover:text-accent">{target.name}</a>
              <span className="ml-auto text-muted">{!s ? (failed ? '—' : '…') : s.ok ? `${s.ms} ms` : es ? 'sin respuesta' : 'down'}</span>
            </li>
          );
        })}
      </ul>
      {data && <p className="mt-3 font-mono text-[10px] text-muted">{es ? 'Medido desde el servidor' : 'Measured from the server'} · {new Date(data.checkedAt).toLocaleTimeString(es ? 'es-AR' : 'en-US')}</p>}
    </div>
  );
}

export function ProjectGrid() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [tag, setTag] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: Event) => setTag((e as CustomEvent<string>).detail);
    window.addEventListener('filter', on);
    return () => window.removeEventListener('filter', on);
  }, []);
  const list = byTech(tag);
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={es ? 'Filtrar por tecnología' : 'Filter by technology'}>
        <button className="btn !py-1" aria-pressed={!tag} onClick={() => setTag(null)}>{es ? 'Todos' : 'All'}</button>
        {filterTags.map((t) => <button key={t} className="btn !py-1" aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>{t}</button>)}
      </div>
      <div className="grid-lines md:grid-cols-2">
        {list.map((p, i) => <ProjectCard key={p.slug} project={p} wide={list.length % 2 === 1 && i === list.length - 1} />)}
      </div>
    </>
  );
}

function ProjectCard({ project: p, wide }: { project: Project; wide: boolean }) {
  const { lang } = useShell();
  const shot = p.shots.find((s) => !s.mobile) ?? p.shots[0];
  return (
    <article data-block className={`cell group flex flex-col gap-3 ${wide ? 'md:col-span-2' : ''}`}>
      <span className="xray">{p.xray}</span>
      {shot && (
        <Link href={`/${lang}/projects/${p.slug}`} tabIndex={-1} aria-hidden className="block overflow-hidden border border-line">
          <Image src={shot.src} alt="" width={1280} height={800} sizes="(min-width: 768px) 600px, 100vw" className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
        </Link>
      )}
      <p className="label">{p.status[lang]}</p>
      <h3 className="text-2xl font-semibold"><Link href={`/${lang}/projects/${p.slug}`} className="hover:text-accent">{p.name} →</Link></h3>
      <p>{p.tagline[lang]}</p>
      <p className="only-recruiter text-sm text-muted">{p.recruiter[lang]}</p>
      <p className="only-client text-sm text-muted">{p.client[lang]}</p>
      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-line pt-3">
        {p.metrics.slice(0, 2).map((m) => <div key={m.value + m.label.es}><dt className="font-mono text-xl text-accent">{m.value}</dt><dd className="text-xs text-muted">{m.label[lang]}</dd></div>)}
      </dl>
      <ul className="only-recruiter flex flex-wrap gap-1.5">{p.tech.slice(0, 6).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
    </article>
  );
}
