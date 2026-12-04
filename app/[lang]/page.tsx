import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QrDemo } from '@/components/demos';
import { Heading, Marquee } from '@/components/ui';
import { AiContextButton, Clock, CopyEmail, LiveStatus, PaletteButton, ProjectGrid } from '@/components/widgets';
import { workProcess } from '@/lib/case-notes';
import { isLang } from '@/lib/i18n';
import { education, experience, languagesSpoken, profile, siteUrl, stack, whatsapp } from '@/lib/profile';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role[lang], url: `${siteUrl}/${lang}`, email: `mailto:${profile.email}`, sameAs: [profile.github, profile.linkedin], address: { '@type': 'PostalAddress', addressLocality: 'Mendoza', addressCountry: 'AR' }, knowsAbout: stack.flatMap((s) => s.tools) };
  const impact = [
    { value: '4', label: es ? 'sitios en producción, medidos en vivo arriba' : 'live sites, measured above in real time' },
    { value: '918', label: es ? 'tests en SafeTicket, más 82 E2E' : 'tests in SafeTicket, plus 82 E2E' },
    { value: '4,3 s', label: es ? 'mediana de respuesta del agente de Roomly' : 'Roomly agent median response' },
    { value: '60–80', label: es ? 'estudiantes que acompaño en la UTN' : 'students I mentor at UTN' },
  ];

  return (
    <div className="space-y-24 pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="wrap">
        <section aria-labelledby="hero" className="grid-lines md:grid-cols-4">
          <div data-block className="cell overflow-hidden md:col-span-3 md:row-span-2 md:p-10">
            <div className="grid-bg" aria-hidden />
            <span className="xray">RSC · static · i18n routes</span>
            <div className="relative">
              {profile.available && (
                <p className="mb-6 inline-flex items-center gap-2 border border-line bg-panel px-3 py-1 font-mono text-xs">
                  <span className="pulse size-2 rounded-full bg-ok" />{es ? 'Disponible para roles Full-Stack y freelance' : 'Available for Full-Stack roles and freelance'}
                </p>
              )}
              <h1 id="hero" className="text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
                {profile.name}
                <span className="mt-3 block text-2xl font-medium text-muted md:text-3xl">{profile.role[lang]}<span className="text-accent">.</span></span>
              </h1>
              <p className="only-recruiter mt-6 max-w-2xl text-lg">{es ? 'Construyo aplicaciones web con Next.js, TypeScript y PostgreSQL: pagos, agentes de IA y control de acceso, con tests donde equivocarse cuesta caro.' : 'I build web apps with Next.js, TypeScript and PostgreSQL: payments, AI agents and access control, with tests where mistakes are expensive.'}</p>
              <p className="only-client mt-6 max-w-2xl text-lg">{es ? 'Hago sitios y sistemas que venden y atienden: cobro con Mercado Pago, contacto por WhatsApp y automatizaciones con IA.' : 'I build websites and systems that sell and serve: Mercado Pago payments, WhatsApp contact and AI automations.'}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                <Link className="btn btn-accent" href={`/${lang}#projects`}>{es ? 'Ver proyectos' : 'See projects'} ↓</Link>
                <PaletteButton />
                <CopyEmail />
                <a className="btn only-recruiter" href={profile.cv[lang]} download>{es ? 'Descargar CV' : 'Download résumé'}</a>
                <span className="only-recruiter"><AiContextButton /></span>
                {whatsapp && <a className="btn only-client" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp</a>}
              </div>
            </div>
          </div>
          <div data-block className="cell"><span className="xray">Intl.DateTimeFormat</span><p className="label">Mendoza · GMT-3</p><div className="mt-2"><Clock /></div></div>
          <div data-block className="cell"><span className="xray">/api/status · cache 60 s</span><LiveStatus /></div>
          <div data-block className="cell md:col-span-2"><p className="label">{es ? 'Formación' : 'Degree'}</p><p className="mt-2 text-lg font-medium">{education[0]!.title[lang]}</p><p className="text-sm text-muted">{education[0]!.org} · {education[0]!.period}</p></div>
          <div data-block className="cell"><p className="label">{es ? 'Docencia' : 'Teaching'}</p><p className="mt-2 font-mono text-3xl text-accent">I–IV</p><p className="text-sm text-muted">{es ? 'Tutor de Programación en la UTN' : 'Programming tutor at UTN'}</p></div>
          <Link href={`/${lang}/lab`} data-block className="cell group hover:text-accent"><p className="label">Lab / R&D</p><p className="mt-2 text-lg font-medium">{es ? 'Experimentos que se pueden tocar' : 'Experiments you can touch'} <span className="inline-block transition group-hover:translate-x-1">→</span></p></Link>
        </section>
      </div>

      <div className="-mt-16">
        <Marquee label={es ? 'Tecnologías' : 'Technologies'} items={stack.flatMap((s) => s.tools)} />
      </div>

      <div className="wrap space-y-24">
        <section aria-label={es ? 'Impacto' : 'Impact'}>
          <dl className="grid-lines grid-cols-2 md:grid-cols-4">
            {impact.map((m) => <div key={m.value} className="cell flex flex-col-reverse justify-end gap-1"><dt className="text-sm text-muted">{m.label}</dt><dd className="font-mono text-4xl text-accent md:text-5xl">{m.value}</dd></div>)}
          </dl>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <Heading id="projects-title" n="01" title={es ? 'Casos de ingeniería' : 'Engineering case studies'}>{es ? 'Cada uno con su problema, arquitectura, decisiones y datos verificables.' : 'Each with its problem, architecture, decisions and verifiable numbers.'}</Heading>
          <ProjectGrid />
        </section>

        <section id="demo" aria-labelledby="demo-title">
          <Heading id="demo-title" n="02" title={es ? 'Probalo sin salir de acá' : 'Try it right here'}>{es ? 'La idea detrás de las entradas de SafeTicket y los retiros de Ronda. Escaneá dos veces, o sacale una captura.' : 'The idea behind SafeTicket tickets and Ronda pickups. Scan twice, or take a screenshot.'}</Heading>
          <QrDemo />
        </section>

        <section id="process" aria-labelledby="process-title">
          <Heading id="process-title" n="03" title={es ? 'Cómo trabajo' : 'How I work'}>{es ? 'Cuatro pasos, cada uno con evidencia en un proyecto.' : 'Four steps, each backed by a project.'}</Heading>
          <ol className="grid-lines md:grid-cols-4">
            {workProcess.map((p, i) => (
              <li key={p.title.es} className="cell flex flex-col gap-2">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="text-lg font-semibold">{p.title[lang]}</h3>
                <p className="text-sm text-muted">{p.body[lang]}</p>
                <p className="mt-auto border-t border-line pt-2 font-mono text-[11px]">↳ {p.proof[lang]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="experience" aria-labelledby="experience-title">
          <Heading id="experience-title" n="04" title={es ? 'Experiencia y docencia' : 'Experience and teaching'}>{es ? 'Enseñar obliga a explicar lo complejo con claridad y a revisar código ajeno con criterio.' : 'Teaching forces you to explain hard things clearly and review other people’s code with judgment.'}</Heading>
          <div className="grid-lines md:grid-cols-5">
            {experience.map((e) => (
              <article key={e.org} data-block className={`cell ${e.teaching ? 'md:col-span-3' : 'md:col-span-2'}`}>
                <p className="label">{e.org} · {e.period[lang]}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.role[lang]}</h3>
                <ul className="mt-3 space-y-2 text-sm">{e.points.map((p) => <li key={p.es} className="border-l-2 border-accent pl-3">{p[lang]}</li>)}</ul>
                {!e.teaching && <Link className="link mt-4 inline-block font-mono text-xs" href={`/${lang}/projects/arenas`}>{es ? 'Ver el caso →' : 'See the case →'}</Link>}
              </article>
            ))}
          </div>
        </section>

        <section id="stack" aria-labelledby="stack-title">
          <Heading id="stack-title" n="05" title={es ? 'Stack y criterio' : 'Stack and judgment'}>{es ? 'Sin barras de porcentaje: qué uso y por qué.' : 'No percentage bars: what I use and why.'}</Heading>
          <div className="grid-lines">
            {stack.map((s) => (
              <div key={s.layer.es} data-block className="cell grid gap-3 md:grid-cols-[220px_1fr]">
                <h3 className="font-mono text-sm font-bold">{s.layer[lang]}</h3>
                <div><ul className="flex flex-wrap gap-1.5">{s.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul><p className="mt-2 text-sm text-muted">{s.why[lang]}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title">
          <Heading id="about-title" n="06" title={es ? 'Sobre mí' : 'About me'} />
          <div className="grid-lines md:grid-cols-3">
            <div className="cell md:col-span-2">
              <p className="text-lg">{es ? 'Soy desarrollador full-stack en Mendoza. Vengo de estudiar Administración de Empresas, así que miro el producto y el negocio además del código. Trabajo con IA todos los días, y respondo por lo que entrego.' : 'I am a full-stack developer based in Mendoza. I previously studied Business Administration, so I look at product and business as well as code. I work with AI daily, and I own what I ship.'}</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <Link className="link" href={`/${lang}/uses`}>{es ? 'Mi entorno → /uses' : 'My setup → /uses'}</Link>
                <Link className="link" href={`/${lang}/cv`}>{es ? 'CV completo → /cv' : 'Full résumé → /cv'}</Link>
              </p>
            </div>
            <div className="cell">
              <p className="label">{es ? 'Educación' : 'Education'}</p>
              <ul className="mt-2 space-y-2 text-sm">{education.map((e) => <li key={e.org}>{e.title[lang]}<span className="block text-muted">{e.org} · {e.period}</span></li>)}</ul>
              <p className="label mt-5">{es ? 'Idiomas' : 'Languages'}</p>
              <ul className="mt-2 text-sm">{languagesSpoken.map((l) => <li key={l.es}>{l[lang]}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border border-accent bg-panel p-8 text-center md:p-14">
          <div className="grid-bg" aria-hidden />
          <div className="relative">
            <h2 id="contact-title" className="text-3xl font-semibold md:text-5xl"><span className="only-recruiter">{es ? '¿Buscás un perfil así?' : 'Looking for this profile?'}</span><span className="only-client">{es ? '¿Tenés un problema para resolver?' : 'Got a problem to solve?'}</span></h2>
            <p className="mt-3 text-muted">{es ? 'Remoto, híbrido o presencial en Mendoza.' : 'Remote, hybrid or on-site in Mendoza.'}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <a className="btn btn-accent" href={`mailto:${profile.email}`}>{es ? 'Escribime' : 'Email me'}</a>
              <CopyEmail />
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn" href={profile.cv[lang]} download>CV (PDF)</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
