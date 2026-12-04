import type { Metadata, Viewport } from 'next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Shell } from '@/components/shell';
import { isLang, langs } from '@/lib/i18n';
import { profile, siteUrl } from '@/lib/profile';
import '../globals.css';

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: '#0b0c0e' };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = `${profile.name} · ${profile.role[lang]}`;
  const description = lang === 'es'
    ? 'Portfolio de casos de ingeniería: pagos, agentes de IA, QR dinámicos y sitios en producción, con demos en vivo.'
    : 'Engineering case studies: payments, AI agents, rotating QR codes and live websites, with working demos.';
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s · ${profile.shortName}` },
    description,
    alternates: { canonical: `/${lang}`, languages: { es: '/es', en: '/en' } },
    openGraph: { title, description, type: 'website', locale: lang === 'es' ? 'es_AR' : 'en_US', siteName: profile.shortName },
    twitter: { card: 'summary_large_image' },
  };
}

// Aplica preferencias antes del primer pintado; ?mode=client sirve para compartir el enlace.
const boot = `try{var d=document.documentElement,q=new URLSearchParams(location.search);['theme','mode','xray','sound'].forEach(function(k){var v=q.get(k)||localStorage.getItem('pref:'+k);if(v&&/^(dark|light|recruiter|client|on|off)$/.test(v))d.dataset[k]=v});if(!d.dataset.theme)d.dataset.theme=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){}`;

export default async function Layout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  return (
    <html lang={lang} className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <Shell lang={lang}>{children}</Shell>
        <footer className="no-print mt-24 border-t border-line">
          <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-8 font-mono text-xs text-muted">
            <span>© 2026 {profile.name} · {profile.location}</span>
            <a className="link ml-auto" href={profile.github} target="_blank" rel="noopener me">GitHub</a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noopener me">LinkedIn</a>
            <a className="link" href={`mailto:${profile.email}`}>Email</a>
            <Link className="link" href={`/${lang}/guestbook`}>{es ? 'Dejá tu firma' : 'Sign the guestbook'}</Link>
            <a className="link" href="/api/profile">/api/profile</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
