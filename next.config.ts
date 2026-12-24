import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Export estático (gera ./out no `next build`) para servir via nginx.
  output: 'export',
  // /produtos -> /produtos/ e /produtos/index.html (nginx-friendly).
  trailingSlash: true,
  // Sem servidor de otimização de imagem no export estático.
  images: {
    unoptimized: true,
  },
  // OBS: cacheComponents/partialPrefetching foram removidos: são incompatíveis
  // com output: 'export' (next 16.4.6 lança "PPR cannot be enabled in export
  // mode" no build). Rotas dinâmicas precisam de generateStaticParams().
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
