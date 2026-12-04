export const langs = ['es', 'en'] as const;
export type Lang = (typeof langs)[number];
export type T = Record<Lang, string>;

export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);
export const tr = (es: string, en: string): T => ({ es, en });

export function pickLang(header: string | null): Lang {
  const first = header?.split(',')[0]?.trim().toLowerCase() ?? '';
  return first.startsWith('en') ? 'en' : 'es';
}

/** Misma ruta, otro idioma. */
export function switchLang(pathname: string, to: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join('/').replace(/\/$/, '') || `/${to}`;
}
