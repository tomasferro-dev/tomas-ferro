import type { Lang } from './i18n';
import { profile, stack } from './profile';
import { projects } from './projects';

export type Action = { type: 'open'; href: string } | { type: 'copy'; text: string } | { type: 'lang'; to: Lang } | { type: 'theme' } | { type: 'clear' } | { type: 'close' };
export type Reply = { lines: string[]; action?: Action };

export function run(input: string, lang: Lang): Reply {
  const [name = '', ...args] = input.trim().split(/\s+/);
  const es = lang === 'es';
  switch (name.toLowerCase()) {
    case '':
      return { lines: [] };
    case 'help':
      return { lines: ['whoami · stack --list · projects [--prod]', 'open <slug> · contact [--copy] · cv [--download]', 'lang es|en · theme · clear · exit'] };
    case 'whoami':
      return { lines: [`${profile.name} — ${profile.role[lang]}`, `${profile.location} (GMT-3)`] };
    case 'stack':
      return { lines: stack.map((s) => `${s.layer[lang]}: ${s.tools.join(', ')}`) };
    case 'projects': {
      const list = args.includes('--prod') ? projects.filter((p) => p.live.length) : projects;
      return { lines: list.map((p) => `${p.slug.padEnd(11)} ${p.tagline[lang]}`) };
    }
    case 'open': {
      const project = projects.find((p) => p.slug === args[0]);
      return project
        ? { lines: [`→ ${project.name}`], action: { type: 'open', href: `/${lang}/projects/${project.slug}` } }
        : { lines: [`${es ? 'Uso' : 'Usage'}: open ${projects.map((p) => p.slug).join('|')}`] };
    }
    case 'contact':
      return args.includes('--copy')
        ? { lines: [es ? 'Email copiado.' : 'Email copied.'], action: { type: 'copy', text: profile.email } }
        : { lines: [profile.email, profile.linkedin, profile.github] };
    case 'cv':
      return args.includes('--download')
        ? { lines: [es ? 'Abriendo el CV…' : 'Opening résumé…'], action: { type: 'open', href: profile.cv[lang] } }
        : { lines: ['cv --download'] };
    case 'lang':
      return args[0] === 'es' || args[0] === 'en' ? { lines: [args[0]], action: { type: 'lang', to: args[0] } } : { lines: ['lang es|en'] };
    case 'theme':
      return { lines: ['ok'], action: { type: 'theme' } };
    case 'clear':
      return { lines: [], action: { type: 'clear' } };
    case 'exit':
      return { lines: [], action: { type: 'close' } };
    case 'sudo':
      return { lines: [es ? 'Buen intento. Mejor probá: contact --copy' : 'Nice try. How about: contact --copy'] };
    default:
      return { lines: [`${es ? 'Comando desconocido' : 'Unknown command'}: ${name}. → help`] };
  }
}
