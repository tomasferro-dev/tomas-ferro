import { isLang } from '@/lib/i18n';
import { card, size as cardSize } from '@/lib/og';
import { profile } from '@/lib/profile';

export const size = cardSize;
export const contentType = 'image/png';
export const alt = 'Portfolio de Tomás Ferro';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return card('Portfolio', profile.shortName, profile.role[isLang(lang) ? lang : 'es']);
}
