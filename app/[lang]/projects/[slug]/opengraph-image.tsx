import { isLang } from '@/lib/i18n';
import { card, size as cardSize } from '@/lib/og';
import { profile } from '@/lib/profile';
import { getProject } from '@/lib/projects';

export const size = cardSize;
export const contentType = 'image/png';
export const alt = 'Caso de estudio';

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const l = isLang(lang) ? lang : 'es';
  const p = getProject(slug);
  return card(profile.shortName, p?.name ?? 'Portfolio', p?.tagline[l] ?? '');
}
