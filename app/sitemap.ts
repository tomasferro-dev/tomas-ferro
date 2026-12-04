import type { MetadataRoute } from 'next';
import { langs } from '@/lib/i18n';
import { siteUrl } from '@/lib/profile';
import { projects } from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/lab', '/uses', '/cv', '/guestbook', ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) => langs.map((lang) => ({ url: `${siteUrl}/${lang}${path}`, alternates: { languages: { es: `${siteUrl}/es${path}`, en: `${siteUrl}/en${path}` } } })));
}
