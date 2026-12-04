'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { togglePref } from '@/lib/prefs';
import { run } from '@/lib/terminal';

type Props = { lang: Lang; close: () => void; go: (href: string) => void; copy: (text: string) => void; changeLang: (to: Lang) => void };

export default function Terminal({ lang, close, go, copy, changeLang }: Props) {
  const es = lang === 'es';
  const [lines, setLines] = useState<string[]>([es ? 'Escribí help para ver los comandos. Tab completa, ↑ repite.' : 'Type help to list commands. Tab completes, ↑ recalls.']);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [lines]);

  const commands = ['help', 'whoami', 'stack', 'projects', 'open', 'contact', 'cv', 'lang', 'theme', 'clear', 'exit'];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const reply = run(value, lang);
    if (value.trim()) history.current.push(value);
    cursor.current = history.current.length;
    setLines((prev) => (reply.action?.type === 'clear' ? [] : [...prev, `$ ${value}`, ...reply.lines]));
    setValue('');
    const a = reply.action;
    if (a?.type === 'open') { go(a.href); close(); }
    if (a?.type === 'copy') copy(a.text);
    if (a?.type === 'lang') changeLang(a.to);
    if (a?.type === 'theme') togglePref('theme');
    if (a?.type === 'close') close();
  };

  return (
    <div role="dialog" aria-label="Terminal" className="no-print fixed inset-x-2 bottom-2 z-50 mx-auto max-w-3xl border border-line bg-black font-mono text-xs text-[#d7ffd9] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/15 px-3 py-1.5">
        <span>visitor@tomasferro: ~</span>
        <button onClick={close} aria-label={es ? 'Cerrar terminal' : 'Close terminal'} className="cursor-pointer px-2">✕</button>
      </div>
      <div className="h-56 overflow-auto whitespace-pre-wrap px-3 py-2">
        {lines.map((line, i) => <div key={i}>{line}</div>)}
        <div ref={end} />
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/15 px-3 py-2">
        <span aria-hidden>$</span>
        <input
          autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-label={es ? 'Comando' : 'Command'}
          spellCheck={false} autoComplete="off" className="w-full bg-transparent outline-none"
          onKeyDown={(e) => {
            if (e.key === 'Tab') {
              e.preventDefault();
              const match = commands.filter((c) => c.startsWith(value.trim()));
              if (match.length === 1) setValue(`${match[0]} `);
              else if (match.length > 1) setLines((prev) => [...prev, match.join('  ')]);
              return;
            }
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            cursor.current = Math.min(history.current.length, Math.max(0, cursor.current + (e.key === 'ArrowUp' ? -1 : 1)));
            setValue(history.current[cursor.current] ?? '');
          }}
        />
      </form>
    </div>
  );
}
