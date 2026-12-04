import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/i18n';
import { uses } from '@/lib/profile';

export const metadata: Metadata = { title: 'Uses' };

export default async function Uses({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  return (
    <div className="wrap space-y-10 pt-10">
      <header className="border-b border-line pb-4">
        <p className="label">/uses</p>
        <h1 className="text-4xl font-semibold md:text-6xl">{es ? 'Con qué trabajo' : 'What I work with'}</h1>
        <p className="mt-3 max-w-2xl text-muted">{es ? 'Herramientas y flujo diario, en Windows, desde Mendoza (GMT-3).' : 'Daily tools and workflow, on Windows, from Mendoza (GMT-3).'}</p>
      </header>
      {uses.map((g) => (
        <section key={g.group.es}>
          <h2 className="label mb-3">{g.group[lang]}</h2>
          <dl className="grid-lines md:grid-cols-2">
            {g.items.map((i) => <div key={i.name} className="cell"><dt className="font-mono font-bold">{i.name}</dt><dd className="mt-1 text-sm text-muted">{i.note[lang]}</dd></div>)}
            {g.items.length % 2 === 1 && <div className="cell hidden md:block" aria-hidden />}
          </dl>
        </section>
      ))}
    </div>
  );
}
