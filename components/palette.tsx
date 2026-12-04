'use client';

import { Command } from 'cmdk';
import { aiContext } from '@/lib/ai-context';
import type { Lang } from '@/lib/i18n';
import { togglePref } from '@/lib/prefs';
import { profile } from '@/lib/profile';
import { filterTags, projects } from '@/lib/projects';

type Props = {
  lang: Lang;
  nav: { href: string; label: string }[];
  close: () => void;
  go: (href: string) => void;
  copy: (text: string, message?: string) => void;
  changeLang: (to: Lang) => void;
  openTerminal: () => void;
};

export default function Palette({ lang, nav, close, go, copy, changeLang, openTerminal }: Props) {
  const es = lang === 'es';
  const act = (fn: () => void) => () => { close(); fn(); };
  return (
    <Command.Dialog open onOpenChange={(open) => !open && close()} label={es ? 'Paleta de comandos' : 'Command palette'}>
      <Command.Input placeholder={es ? 'Buscar una acción, proyecto o tecnología…' : 'Search an action, project or technology…'} />
      <Command.List>
        <Command.Empty>{es ? 'Sin resultados.' : 'No results.'}</Command.Empty>
        <Command.Group heading={es ? 'Ir a' : 'Go to'}>
          <Command.Item onSelect={() => go(`/${lang}`)}>{es ? 'Inicio' : 'Home'}</Command.Item>
          {nav.map((n) => <Command.Item key={n.href} onSelect={() => go(n.href)}>{n.label}</Command.Item>)}
          {projects.map((p) => <Command.Item key={p.slug} keywords={p.tech} onSelect={() => go(`/${lang}/projects/${p.slug}`)}>{p.name} — {p.tagline[lang]}</Command.Item>)}
        </Command.Group>
        <Command.Group heading={es ? 'Filtrar por tecnología' : 'Filter by technology'}>
          {filterTags.map((tag) => (
            <Command.Item key={tag} onSelect={act(() => { go(`/${lang}#projects`); setTimeout(() => window.dispatchEvent(new CustomEvent('filter', { detail: tag })), 150); })}>{tag}</Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={es ? 'Acciones' : 'Actions'}>
          <Command.Item keywords={['email', 'mail', 'contacto']} onSelect={act(() => copy(profile.email, es ? 'Email copiado' : 'Email copied'))}>{es ? 'Copiar email' : 'Copy email'}</Command.Item>
          <Command.Item keywords={['curriculum', 'resume', 'pdf']} onSelect={() => go(profile.cv[lang])}>{es ? 'Descargar CV (PDF)' : 'Download résumé (PDF)'}</Command.Item>
          <Command.Item keywords={['curriculum', 'resume', 'print']} onSelect={() => go(`/${lang}/cv`)}>{es ? 'Ver CV en la web' : 'View résumé page'}</Command.Item>
          <Command.Item onSelect={act(() => copy(aiContext(lang), es ? 'Contexto copiado' : 'Context copied'))}>{es ? 'Copiar contexto para IA' : 'Copy context for AI'}</Command.Item>
          <Command.Item keywords={['language', 'idioma']} onSelect={act(() => changeLang(es ? 'en' : 'es'))}>{es ? 'Switch to English' : 'Cambiar a español'}</Command.Item>
          <Command.Item keywords={['theme', 'tema']} onSelect={act(() => togglePref('theme'))}>{es ? 'Cambiar tema' : 'Toggle theme'}</Command.Item>
          <Command.Item keywords={['recruiter', 'cliente', 'client']} onSelect={act(() => togglePref('mode'))}>{es ? 'Alternar reclutador / cliente' : 'Toggle recruiter / client'}</Command.Item>
          <Command.Item keywords={['xray', 'arquitectura']} onSelect={act(() => togglePref('xray'))}>{es ? 'Modo arquitectura' : 'Architecture mode'}</Command.Item>
          <Command.Item onSelect={act(openTerminal)}>Terminal</Command.Item>
          <Command.Item onSelect={() => go(profile.github)}>GitHub</Command.Item>
          <Command.Item onSelect={() => go(profile.linkedin)}>LinkedIn</Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
