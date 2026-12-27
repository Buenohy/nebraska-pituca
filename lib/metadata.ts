import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/site';

/** Imagem OG única do site (ver app/layout.tsx para o porquê do JPEG). */
const OG_IMAGE = {
  url: '/og-pituca.jpg',
  width: 1200,
  height: 630,
  alt: 'Logo Pituca — Coisa de criança.®',
};

/**
 * Metadata padrão das páginas internas (openGraph + twitter idênticos
 * nas 4 páginas — este helper é a fonte única do bloco repetido).
 *
 * - `title` curto entra no template `%s | Pituca` do layout; com
 *   `absoluteTitle` o título vai como está (caso do /sobre, que já
 *   traz a marca no texto).
 * - O título social (OG/Twitter) é o completo: `title | Pituca`, ou o
 *   próprio `title` quando absoluto.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  /** Caminho canônico com barra inicial, ex.: '/produtos'. */
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url: path,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
