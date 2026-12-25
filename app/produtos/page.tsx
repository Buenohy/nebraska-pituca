import type { Metadata } from 'next';
import Link from 'next/link';

import { ProductCard } from '@/components/ProductCard';
import {
  categorias,
  categoriaId,
  categoriaIntros,
  getProductsByCategoria,
  whatsappProductLink,
} from '@/lib/products';

const PAGE_TITLE = 'Produtos: mamadeiras, chupetas e mordedores | Pituca';
const PAGE_DESCRIPTION =
  'Catálogo Pituca: mamadeiras, chupetas, bicos de mamadeira, mordedores, copos e pratos para cada fase do bebê. Fabricação desde 1970 — peça pelo WhatsApp.';

export const metadata: Metadata = {
  title: 'Produtos: mamadeiras, chupetas e mordedores',
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Pituca',
    url: '/produtos',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: '/og-pituca.jpg',
        width: 1200,
        height: 630,
        alt: 'Logo Pituca — Coisa de criança.®',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-pituca.jpg'],
  },
};

export default function ProdutosPage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero */}
      <section className="w-full max-w-7xl px-6 pt-28 sm:px-12 sm:pt-32 lg:px-16">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-[#5BC5F2] to-[#149CDF] px-8 py-14 text-center sm:px-14 sm:py-20">
          {/* Bolhas decorativas (branco fixo: o gradiente céu é igual nos 2 temas) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 -top-12 size-44 rounded-full bg-white/15" />
            <div className="absolute right-10 top-8 size-16 rounded-full bg-white/20" />
            <div className="absolute -bottom-16 left-1/4 size-40 rounded-full bg-white/10" />
            <div className="absolute -right-12 bottom-6 size-32 rounded-full bg-white/15" />
          </div>

          {/* Texto em marinho profundo FIXO: o fundo céu não muda no tema
              escuro e #0B2A52 mantém AA (≥4,7:1) em todo o gradiente. */}
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0B2A52]">
              Coisa de criança.®
            </p>
            <h1 className="mt-3 font-heading text-4xl text-[#0B2A52] sm:text-5xl">
              O que a gente fabrica
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#0B2A52]">
              Da primeira mamada ao primeiro prato: mamadeiras, chupetas,
              mordedores e acessórios feitos pela Pituca desde 1970 — todos
              livres de BPA.
            </p>

            <nav
              aria-label="Categorias de produtos"
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {categorias.map((categoria) => (
                <a
                  key={categoria}
                  href={`#${categoriaId(categoria)}`}
                  className="rounded-full bg-pituca-white px-5 py-3 text-sm font-bold text-pituca-quaternary shadow-sm transition-colors duration-300 outline-none hover:bg-pituca-background-white focus-visible:ring-2 focus-visible:ring-[#0B2A52] focus-visible:ring-offset-2"
                >
                  {categoria}
                </a>
              ))}
            </nav>

            {/* Ponte catálogo → guia de idades do FAQ */}
            <p className="mt-6">
              <Link
                href="/faq/#guia-idades"
                className="rounded-md text-sm font-medium text-[#0B2A52] underline underline-offset-4 transition-opacity outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#0B2A52] focus-visible:ring-offset-2"
              >
                Qual tamanho para a idade do bebê? Veja o guia rápido →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Seções por categoria */}
      <div className="flex w-full max-w-7xl flex-col gap-16 px-6 pt-14 pb-24 sm:px-12 lg:px-16">
        {categorias.map((categoria) => {
          const items = getProductsByCategoria(categoria);
          if (items.length === 0) return null;

          const id = categoriaId(categoria);
          return (
            <section
              key={categoria}
              id={id}
              aria-labelledby={`${id}-titulo`}
              className="scroll-mt-28"
            >
              <header className="mb-6">
                <div className="flex items-baseline gap-4">
                  <h2
                    id={`${id}-titulo`}
                    className="font-heading text-3xl text-pituca-primary sm:text-4xl"
                  >
                    {categoria}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="h-1 flex-1 rounded-full bg-linear-to-r from-[#5BC5F2]/40 to-transparent"
                  />
                </div>
                <p className="mt-2 max-w-3xl text-pituca-tertiary">
                  {categoriaIntros[categoria]}
                </p>
              </header>

              <ul
                role="list"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {items.map((product, index) => (
                  <li key={product.slug} className="h-full">
                    <ProductCard product={product} index={index} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {/* Fecho: atendimento */}
        <section
          aria-label="Atendimento pelo WhatsApp"
          className="rounded-4xl bg-pituca-background-white px-8 py-12 text-center sm:px-14"
        >
          <h2 className="font-heading text-2xl text-pituca-primary sm:text-3xl">
            Não encontrou o que procurava?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pituca-tertiary">
            Nosso catálogo completo vai além do site. Chame a gente no
            WhatsApp: atendemos famílias e lojistas, e ajudamos a encontrar o
            item certo para a fase do seu bebê.
          </p>
          <a
            href={whatsappProductLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar a Pituca no WhatsApp (abre em nova aba)"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-pituca-secundary px-7 py-3.5 font-bold text-pituca-navy transition-colors duration-300 outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--secondary-foreground)_8%)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Chamar no WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
