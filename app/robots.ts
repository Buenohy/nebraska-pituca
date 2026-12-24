import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Necessário para o export estático (output: 'export'): força a
// pré-renderização deste Route Handler especial em /robots.txt.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
