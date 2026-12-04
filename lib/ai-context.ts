import type { Lang } from './i18n';
import { education, experience, languagesSpoken, profile, siteUrl, stack } from './profile';
import { projects } from './projects';

export function aiContext(lang: Lang): string {
  const h = lang === 'es'
    ? { about: 'Perfil', stack: 'Stack', projects: 'Proyectos', exp: 'Experiencia', edu: 'Educación', lang: 'Idiomas', ask: 'Contexto para evaluar el encaje con una búsqueda. Compará los requisitos con estos datos e indicá lo que falte.' }
    : { about: 'Profile', stack: 'Stack', projects: 'Projects', exp: 'Experience', edu: 'Education', lang: 'Languages', ask: 'Context to assess fit for a role. Compare the requirements with these facts and point out gaps.' };
  return [
    `# ${profile.name} — ${profile.role[lang]}`,
    h.ask,
    `## ${h.about}`,
    `- ${profile.location} (GMT-3)\n- ${profile.email}\n- ${profile.github}\n- ${profile.linkedin}\n- ${siteUrl}/${lang}`,
    `## ${h.stack}`,
    stack.map((s) => `- ${s.layer[lang]}: ${s.tools.join(', ')}`).join('\n'),
    `## ${h.projects}`,
    projects.map((p) => `### ${p.name} (${p.status[lang]})\n${p.tagline[lang]}\n${p.recruiter[lang]}\n- Tech: ${p.tech.join(', ')}\n${p.metrics.map((m) => `- ${m.value}: ${m.label[lang]}`).join('\n')}`).join('\n\n'),
    `## ${h.exp}`,
    experience.map((e) => `- ${e.role[lang]} · ${e.org} (${e.period[lang]})\n${e.points.map((p) => `  - ${p[lang]}`).join('\n')}`).join('\n'),
    `## ${h.edu}`,
    education.map((e) => `- ${e.title[lang]} · ${e.org} (${e.period})`).join('\n'),
    `## ${h.lang}`,
    languagesSpoken.map((l) => `- ${l[lang]}`).join('\n'),
  ].join('\n\n');
}
