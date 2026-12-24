import type { MetadataRoute } from 'next';

// Necessário para o export estático (output: 'export'): força a
// pré-renderização deste Route Handler especial em /sitemap.xml.
export const dynamic = 'force-static';

const BASE_URL = 'https://pituca.com.br'; // TODO: confirmar domínio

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
  const lastModified = new Date();

  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
