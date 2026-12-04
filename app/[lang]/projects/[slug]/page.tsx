import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AgentDemo, OversellDemo, QrDemo, WebhookLab } from '@/components/demos';
import { VideoSlot } from '@/components/video-slot';
import { LiveViewer } from '@/components/viewers';
import { caseNotes } from '@/lib/case-notes';
import { isLang, langs } from '@/lib/i18n';
import { profile, siteUrl } from '@/lib/profile';
import { getProject, projects, type Project } from '@/lib/projects';

type Params = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => langs.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLang(lang)) return {};
  return {
    title: p.name,
    description: p.tagline[lang],
    alternates: { canonical: `/${lang}/projects/${slug}`, languages: { es: `/es/projects/${slug}`, en: `/en/projects/${slug}` } },
  };
}

const demos: Record<Project['slug'], React.ReactNode> = {
  safeticket: <><QrDemo /><OversellDemo /></>,
  roomly: <><AgentDemo /><WebhookLab /></>,
  ronda: <QrDemo seconds={15} />,
  arenas: null,
};

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <p className="label">{n} /</p>
      <h2 id={`${id}-title`} className="mb-5 border-b border-line pb-2 text-2xl font-semibold md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLang(lang)) notFound();
  const es = lang === 'es';
  const notes = caseNotes[p.slug];
  const index = projects.indexOf(p);
  const prev = projects[(index + projects.length - 1) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  const hasDemo = Boolean(demos[p.slug]);

  const sections = [
    { id: 'problem', title: es ? 'El problema' : 'The problem' },
    { id: 'architecture', title: es ? 'Arquitectura' : 'Architecture' },
    { id: 'decisions', title: es ? 'Decisiones' : 'Decisions' },
    { id: 'challenges', title: es ? 'Desafíos resueltos' : 'Challenges solved' },
    ...(hasDemo ? [{ id: 'play', title: es ? 'Tocá la idea' : 'Play with the idea' }] : []),
    { id: 'viewer', title: es ? 'Funcionando' : 'Running' },
    { id: 'role', title: es ? 'Mi rol y lo que sigue' : 'My role and what’s next' },
  ];
  const num = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0');
  const title = (id: string) => sections.find((s) => s.id === id)!.title;
  const jsonLd = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.name, description: p.tagline[lang], url: `${siteUrl}/${lang}/projects/${p.slug}`, author: { '@type': 'Person', name: profile.name }, keywords: p.tech.join(', '), dateCreated: p.year };

  return (
    <article className="wrap pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header data-block className="relative">
        <span className="xray">{p.xray}</span>
        <nav aria-label={es ? 'Ruta' : 'Breadcrumb'} className="font-mono text-xs text-muted">
          <Link href={`/${lang}`} className="hover:text-ink">{es ? 'Inicio' : 'Home'}</Link> / <Link href={`/${lang}#projects`} className="hover:text-ink">{es ? 'Proyectos' : 'Projects'}</Link> / <span aria-current="page" className="text-ink">{p.name}</span>
        </nav>
        <p className="label mt-6">{p.status[lang]} · {p.year}</p>
        <h1 className="mt-2 text-5xl font-semibold tracking-tight md:text-7xl">{p.name}<span className="text-accent">.</span></h1>
        <p className="mt-4 max-w-3xl text-xl">{p.tagline[lang]}</p>
        <p className="only-recruiter mt-3 max-w-3xl text-muted">{p.recruiter[lang]}</p>
        <p className="only-client mt-3 max-w-3xl text-muted">{p.client[lang]}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.links.map((l, i) => <a key={l.href} className={`btn ${i === 0 ? 'btn-accent' : ''}`} href={l.href} target="_blank" rel="noopener">{l.label[lang]} ↗</a>)}
          <a className="btn" href="#video">▶ Video</a>
          <a className="btn" href="#viewer">{es ? 'Ver funcionando' : 'See it running'}</a>
        </div>
        <dl className="grid-lines mt-8 grid-cols-2 md:grid-cols-4">
          {p.metrics.map((m) => <div key={m.value + m.label.es} className="cell flex flex-col-reverse justify-end"><dt className="text-xs text-muted">{m.label[lang]}</dt><dd className="font-mono text-3xl text-accent">{m.value}</dd></div>)}
          {p.metrics.length % 2 === 1 && <div className="cell" aria-hidden />}
        </dl>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[200px_1fr]">
        <aside className="no-print hidden lg:block">
          <nav aria-label={es ? 'En esta página' : 'On this page'} className="sticky top-24">
            <p className="label mb-3">{es ? 'En esta página' : 'On this page'}</p>
            <ol className="space-y-2 border-l border-line font-mono text-xs">
              <li><a className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-accent hover:text-ink" href="#video">00 Video</a></li>
              {sections.map((s) => <li key={s.id}><a className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-accent hover:text-ink" href={`#${s.id}`}>{num(s.id)} {s.title}</a></li>)}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <VideoSlot project={p} lang={lang} />

          <Block id="problem" n={num('problem')} title={title('problem')}><p className="max-w-3xl text-lg">{p.problem[lang]}</p></Block>

          <Block id="architecture" n={num('architecture')} title={title('architecture')}>
            <ol className="flex flex-col gap-2 md:flex-row md:items-center">
              {p.flow.map((f, i) => (
                <li key={f.node} className="flex flex-1 flex-col items-stretch gap-2 md:flex-row md:items-center">
                  <div data-block className="relative flex-1 border border-line bg-panel p-3">
                    <p className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</p>
                    <p className="font-mono text-sm font-bold">{f.node}</p>
                    <p className="mt-1 text-xs text-muted">{f.note[lang]}</p>
                  </div>
                  {i < p.flow.length - 1 && <span aria-hidden className="flow-line mx-auto h-5 w-px md:h-px" />}
                </li>
              ))}
            </ol>
            <ul className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          </Block>

          <Block id="decisions" n={num('decisions')} title={title('decisions')}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="label"><tr><th className="border border-line p-3 font-normal">{es ? 'Elegí' : 'I chose'}</th><th className="border border-line p-3 font-normal">{es ? 'En vez de' : 'Instead of'}</th><th className="border border-line p-3 font-normal">{es ? 'Por qué' : 'Why'}</th></tr></thead>
                <tbody>
                  {notes.decisions.map((d) => (
                    <tr key={d.choice.es} className="bg-panel align-top">
                      <th scope="row" className="border border-line p-3 font-semibold">{d.choice[lang]}</th>
                      <td className="border border-line p-3 text-muted line-through decoration-accent/60">{d.instead[lang]}</td>
                      <td className="border border-line p-3">{d.why[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>

          <Block id="challenges" n={num('challenges')} title={title('challenges')}>
            <div className="grid-lines md:grid-cols-2">
              {p.challenges.map((c) => <div key={c.title.es} data-block className="cell"><h3 className="font-semibold">{c.title[lang]}</h3><p className="mt-2 text-sm text-muted">{c.body[lang]}</p></div>)}
            </div>
          </Block>

          {hasDemo && <Block id="play" n={num('play')} title={title('play')}><div className="space-y-6">{demos[p.slug]}</div></Block>}

          <Block id="viewer" n={num('viewer')} title={es ? 'El proyecto funcionando' : 'The project running'}><LiveViewer project={p} /></Block>

          <Block id="role" n={num('role')} title={title('role')}>
            <div className="grid-lines md:grid-cols-2">
              <div className="cell"><p className="label">{es ? 'Mi rol' : 'My role'}</p><p className="mt-2">{notes.role[lang]}</p></div>
              <div className="cell"><p className="label">{es ? 'Lo que sigue' : 'What’s next'}</p><p className="mt-2">{notes.next[lang]}</p></div>
            </div>
          </Block>
        </div>
      </div>

      <nav aria-label={es ? 'Otros casos' : 'Other cases'} className="no-print mt-16 grid grid-cols-2 border-t border-line pt-6">
        <div><p className="label">{es ? 'Anterior' : 'Previous'}</p><Link className="text-xl font-semibold hover:text-accent md:text-2xl" href={`/${lang}/projects/${prev.slug}`}>← {prev.name}</Link></div>
        <div className="text-right"><p className="label">{es ? 'Siguiente' : 'Next'}</p><Link className="text-xl font-semibold hover:text-accent md:text-2xl" href={`/${lang}/projects/${next.slug}`}>{next.name} →</Link></div>
      </nav>
    </article>
  );
}
