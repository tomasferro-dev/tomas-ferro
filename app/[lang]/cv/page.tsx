import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrintButton } from '@/components/print-button';
import { caseNotes } from '@/lib/case-notes';
import { isLang } from '@/lib/i18n';
import { education, experience, languagesSpoken, profile, siteUrl, stack } from '@/lib/profile';
import { projects } from '@/lib/projects';

export const metadata: Metadata = { title: 'CV' };

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid-page">
      <h2 className="label mb-3 border-b border-line pb-1 !text-accent">{title}</h2>
      {children}
    </section>
  );
}

export default async function Cv({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  return (
    <div className="wrap max-w-4xl pt-10">
      <div className="no-print mb-6 flex flex-wrap gap-2">
        <PrintButton label={es ? 'Imprimir o guardar PDF' : 'Print or save as PDF'} />
        <a className="btn" href={profile.cv[lang]} download>{es ? 'PDF listo (ATS)' : 'Ready PDF (ATS)'}</a>
      </div>
      <article className="space-y-7 border border-line bg-panel p-6 md:p-10 print:border-0 print:p-0">
        <header>
          <h1 className="text-4xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-xl text-muted">{profile.role[lang]}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
            <span>{profile.location}</span>
            <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="link" href={profile.linkedin}>{profile.linkedin.replace('https://www.', '').replace(/\/$/, '')}</a>
            <a className="link" href={profile.github}>{profile.github.replace('https://', '')}</a>
            <a className="link" href={`${siteUrl}/${lang}`}>{siteUrl.replace(/^https?:\/\//, '')}</a>
          </p>
        </header>
        <Part title={es ? 'Perfil' : 'Summary'}>
          <p>{es ? 'Desarrollador Full-Stack y Técnico Universitario en Programación (UTN) con aplicaciones desplegadas en Next.js, React, TypeScript y PostgreSQL. Integro pagos con Mercado Pago, agentes sobre LLMs y automatizaciones, usando desarrollo asistido por IA con tests y revisión crítica del código.' : 'Full-Stack Developer with a university technical degree in Programming (UTN) and deployed applications built with Next.js, React, TypeScript and PostgreSQL. I integrate Mercado Pago payments, LLM-based agents and automations, using AI-assisted development backed by tests and critical code review.'}</p>
        </Part>
        <Part title="Stack">
          <dl className="space-y-1 text-sm">{stack.map((s) => <div key={s.layer.es}><dt className="inline font-semibold">{s.layer[lang]}: </dt><dd className="inline">{s.tools.join(', ')}</dd></div>)}</dl>
        </Part>
        <Part title={es ? 'Experiencia' : 'Experience'}>
          <div className="space-y-4">{experience.map((e) => (
            <div key={e.org} className="break-inside-avoid">
              <p className="flex flex-wrap justify-between gap-2"><strong>{e.role[lang]} · {e.org}</strong><span className="font-mono text-xs text-muted">{e.period[lang]}</span></p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">{e.points.map((p) => <li key={p.es}>{p[lang]}</li>)}</ul>
            </div>
          ))}</div>
        </Part>
        <Part title={es ? 'Proyectos' : 'Projects'}>
          <div className="space-y-4">{projects.map((p) => (
            <div key={p.slug} className="break-inside-avoid">
              <p className="flex flex-wrap justify-between gap-2"><strong>{p.name} — {p.tagline[lang]}</strong><span className="font-mono text-xs text-muted">{p.year}</span></p>
              <p className="text-xs text-muted">{p.status[lang]} · {p.tech.slice(0, 7).join(', ')}</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                <li>{p.recruiter[lang]}</li>
                <li>{p.metrics.slice(0, 3).map((m) => `${m.value} ${m.label[lang]}`).join(' · ')}</li>
                {p.slug === 'roomly' && <li>{caseNotes.roomly.role[lang]}</li>}
              </ul>
            </div>
          ))}</div>
        </Part>
        <Part title={es ? 'Educación' : 'Education'}>
          <ul className="space-y-1 text-sm">{education.map((e) => <li key={e.org} className="flex flex-wrap justify-between gap-2"><span><strong>{e.title[lang]}</strong> · {e.org}</span><span className="font-mono text-xs text-muted">{e.period}</span></li>)}</ul>
        </Part>
        <Part title={es ? 'Idiomas' : 'Languages'}>
          <p className="text-sm">{languagesSpoken.map((l) => l[lang]).join(' · ')}</p>
        </Part>
      </article>
    </div>
  );
}
