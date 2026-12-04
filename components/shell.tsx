'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { switchLang, type Lang } from '@/lib/i18n';
import { setPref, togglePref, usePref } from '@/lib/prefs';
import { siteUrl } from '@/lib/profile';

// La paleta y la terminal se descargan solo cuando alguien las abre.
const Palette = dynamic(() => import('./palette'), { ssr: false });
const Terminal = dynamic(() => import('./terminal'), { ssr: false });
const preload = () => { void import('./palette'); };

type Api = { lang: Lang; copy: (text: string, message?: string) => void; toast: (message: string) => void; openPalette: () => void; openTerminal: () => void };
const Context = createContext<Api | null>(null);
export const useShell = () => useContext(Context)!;

function beep() {
  const audio = new AudioContext();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = 660;
  gain.gain.setValueAtTime(0.04, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.07);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.08);
  osc.onended = () => void audio.close();
}

export function ModeSwitch({ className = '' }: { className?: string }) {
  const { lang } = useShell();
  const mode = usePref('mode');
  const es = lang === 'es';
  return (
    <div role="group" aria-label={es ? 'Ver como' : 'View as'} className={`flex ${className}`}>
      <button className="btn !py-1.5" aria-pressed={mode === 'recruiter'} onClick={() => setPref('mode', 'recruiter')}>{es ? 'Reclutador' : 'Recruiter'}</button>
      <button className="btn !py-1.5 -ml-px" aria-pressed={mode === 'client'} onClick={() => setPref('mode', 'client')}>{es ? 'Cliente' : 'Client'}</button>
    </div>
  );
}

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const es = lang === 'es';
  const [message, setMessage] = useState('');
  const [palette, setPalette] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [panel, setPanel] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const xray = usePref('xray');
  const sound = usePref('sound');
  const theme = usePref('theme');

  const toast = useCallback((text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 2600);
  }, []);
  const copy = useCallback((text: string, done?: string) => {
    navigator.clipboard.writeText(text).then(
      () => toast(done ?? (es ? 'Copiado' : 'Copied')),
      () => toast(es ? `No se pudo copiar: ${text.slice(0, 60)}` : `Could not copy: ${text.slice(0, 60)}`),
    );
  }, [es, toast]);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => setPanel(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest('input, textarea, select');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
      else if (e.key === '`' && !typing) { e.preventDefault(); setTerminal((v) => !v); }
      else if (e.key === 'Escape') { setTerminal(false); setPanel(false); }
    };
    const onClick = (e: MouseEvent) => {
      if (document.documentElement.dataset.sound === 'on' && (e.target as HTMLElement).closest('button, a')) beep();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('click', onClick); };
  }, []);

  useEffect(() => {
    console.log('%c\n ████████╗███████╗\n ╚══██╔══╝██╔════╝\n    ██║   █████╗\n    ██║   ██╔══╝\n    ██║   ██║\n    ╚═╝   ╚═╝\n', 'color:#ff6a2b');
    console.log(`${es ? 'Hola, dev. Probá' : 'Hi, dev. Try'}: curl ${siteUrl}/api/profile  ·  ${es ? 'o tocá la tecla `' : 'or press the ` key'}`);
  }, [es]);

  const go = (href: string) => {
    setPalette(false);
    if (href.startsWith('/cv') || href.startsWith('http')) window.open(href, '_blank', 'noopener');
    else router.push(href);
  };
  const changeLang = (to: Lang) => router.push(switchLang(pathname, to), { scroll: false });

  const nav = [
    { href: `/${lang}#projects`, label: es ? 'Proyectos' : 'Projects' },
    { href: `/${lang}/lab`, label: 'Lab' },
    { href: `/${lang}#experience`, label: es ? 'Experiencia' : 'Experience' },
    { href: `/${lang}/cv`, label: 'CV' },
    { href: `/${lang}/uses`, label: 'Uses' },
    { href: `/${lang}/guestbook`, label: es ? 'Firmas' : 'Guestbook' },
  ];
  const current = (href: string) => !href.includes('#') && pathname === href;

  return (
    <Context.Provider value={{ lang, copy, toast, openPalette: () => setPalette(true), openTerminal: () => setTerminal(true) }}>
      <a href="#main" className="btn btn-accent sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[70]">{es ? 'Saltar al contenido' : 'Skip to content'}</a>
      <header className="no-print sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
        <div className="wrap flex h-14 items-center gap-3">
          <Link href={`/${lang}`} className="font-mono text-sm font-bold" aria-label={es ? 'Inicio' : 'Home'}>TF<span className="text-accent">_</span></Link>
          <nav aria-label={es ? 'Principal' : 'Main'} className="ml-3 hidden gap-4 font-mono text-xs md:flex">
            {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined} className="text-muted hover:text-ink aria-[current=page]:text-accent">{n.label}</Link>)}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <ModeSwitch className="hidden lg:flex" />
            <button className="btn !px-2.5 !py-1.5" onClick={() => setPalette(true)} onMouseEnter={preload} onFocus={preload} aria-label={es ? '⌘K: abrir paleta de comandos' : '⌘K: open command palette'}>⌘K</button>
            <button className="btn !px-2.5 !py-1.5" onClick={() => changeLang(es ? 'en' : 'es')} aria-label={es ? 'EN: Switch to English' : 'ES: Cambiar a español'}>{es ? 'EN' : 'ES'}</button>
            <button className="btn !px-2.5 !py-1.5" onClick={() => togglePref('theme')} aria-label={es ? 'Cambiar tema' : 'Toggle theme'}>{theme === 'dark' ? '☀' : '☾'}</button>
            <button className="btn !px-2.5 !py-1.5" aria-expanded={panel} aria-controls="settings" onClick={() => setPanel(!panel)} aria-label={es ? 'Más opciones' : 'More options'}>{panel ? '✕' : '≡'}</button>
          </div>
        </div>
        {panel && (
          <div id="settings" className="border-t border-line">
            <div className="wrap flex flex-wrap items-center gap-2 py-3">
              <nav aria-label={es ? 'Secciones' : 'Sections'} className="flex w-full flex-wrap gap-4 pb-2 font-mono text-sm md:hidden">{nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setPanel(false)}>{n.label}</Link>)}</nav>
              <ModeSwitch className="lg:hidden" />
              <button className="btn !py-1.5" aria-pressed={xray === 'on'} onClick={() => togglePref('xray')}>{es ? 'Modo arquitectura' : 'Architecture mode'}: {xray === 'on' ? 'ON' : 'OFF'}</button>
              <button className="btn !py-1.5" onClick={() => { setPanel(false); setTerminal(true); }}>&gt;_ Terminal <kbd className="text-muted">`</kbd></button>
              <button className="btn !py-1.5" aria-pressed={sound === 'on'} onClick={() => togglePref('sound')}>{es ? 'Sonido' : 'Sound'}: {sound === 'on' ? 'ON' : 'OFF'}</button>
            </div>
          </div>
        )}
        <div className="progress" aria-hidden />
      </header>

      <main id="main">{children}</main>

      {palette && <Palette lang={lang} nav={nav} close={() => setPalette(false)} go={go} copy={copy} changeLang={changeLang} openTerminal={() => setTerminal(true)} />}
      {terminal && <Terminal lang={lang} close={() => setTerminal(false)} go={go} copy={copy} changeLang={changeLang} />}
      <div role="status" aria-live="polite" className="no-print pointer-events-none fixed bottom-4 left-1/2 z-[70] -translate-x-1/2">
        {message && <p className="rise border border-accent bg-panel px-4 py-2 font-mono text-xs">{message}</p>}
      </div>
    </Context.Provider>
  );
}
