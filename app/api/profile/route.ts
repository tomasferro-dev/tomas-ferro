import type { NextRequest } from 'next/server';
import { aiContext } from '@/lib/ai-context';
import { isLang } from '@/lib/i18n';
import { education, languagesSpoken, profile, siteUrl, stack } from '@/lib/profile';
import { projects } from '@/lib/projects';

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  const raw = query.get('lang');
  const lang = isLang(raw) ? raw : 'es';
  const headers = { 'Access-Control-Allow-Origin': '*' };
  if (query.get('format') === 'md') return new Response(aiContext(lang), { headers: { ...headers, 'Content-Type': 'text/markdown; charset=utf-8' } });
  return Response.json({
    name: profile.name,
    role: profile.role[lang],
    location: profile.location,
    timeZone: profile.timeZone,
    available: profile.available,
    contact: { email: profile.email, github: profile.github, linkedin: profile.linkedin },
    resume: `${siteUrl}${profile.cv[lang]}`,
    stack: stack.map((s) => ({ layer: s.layer[lang], tools: s.tools })),
    projects: projects.map((p) => ({ name: p.name, status: p.status[lang], summary: p.tagline[lang], tech: p.tech, url: `${siteUrl}/${lang}/projects/${p.slug}`, live: p.live.map((l) => l.url) })),
    education: education.map((e) => ({ title: e.title[lang], institution: e.org, period: e.period })),
    languages: languagesSpoken.map((l) => l[lang]),
  }, { headers });
}
