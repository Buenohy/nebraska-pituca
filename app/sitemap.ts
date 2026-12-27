import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Necessário para o export estático (output: 'export'): força a
// pré-renderização deste Route Handler especial em /sitemap.xml.
export const dynamic = 'force-static';

// Data fixa de release: estável entre builds (new Date() mudaria o
// sitemap a cada build sem o conteúdo ter mudado).
// Atualize ao publicar uma mudança real de conteúdo.
const LAST_MODIFIED = new Date('2026-12-27');

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
};

// URLs com barra final para casar com trailingSlash: true.
const ROUTES: Route[] = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/produtos/', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/sobre/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/faq/', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contato/', priority: 0.6, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
