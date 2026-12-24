import type { MetadataRoute } from 'next';

// Necessário para o export estático (output: 'export'): força a
// pré-renderização deste Route Handler especial em /robots.txt.
export const dynamic = 'force-static';

const BASE_URL = 'https://pituca.com.br'; // TODO: confirmar domínio

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
