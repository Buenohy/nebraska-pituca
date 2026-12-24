import type { Metadata } from 'next';

import { ProductCard } from '@/components/ProductCard';
import {
  categorias,
  categoriaId,
  getProductsByCategoria,
  whatsappLink,
} from '@/lib/products';

export const metadata: Metadata = {
  title: 'Produtos',
  description:
    'Conheça o catálogo Pituca: mamadeiras, chupetas, mordedores, copos, pratos e acessórios para o dia a dia do bebê. Qualidade Nebraska desde 1970, direto do Ipiranga, São Paulo.',
};

export default function ProdutosPage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero */}
      <section className="w-full max-w-7xl px-6 pt-28 sm:px-12 sm:pt-32 lg:px-16">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-[#5BC5F2] to-[#149CDF] px-8 py-14 text-center sm:px-14 sm:py-20">
          {/* Bolhas decorativas */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 -top-12 size-44 rounded-full bg-pituca-white/15" />
            <div className="absolute right-10 top-8 size-16 rounded-full bg-pituca-white/20" />
            <div className="absolute -bottom-16 left-1/4 size-40 rounded-full bg-pituca-white/10" />
            <div className="absolute -right-12 bottom-6 size-32 rounded-full bg-pituca-white/15" />
          </div>

          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-widest text-pituca-quaternary/80">
              Coisa de criança.®
            </p>
            <h1 className="mt-3 text-4xl font-bold text-pituca-quaternary sm:text-5xl">
              Nossos produtos
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-pituca-quaternary/90">
              Mamadeiras, chupetas, mordedores e companhia: tudo o que
              acompanha o bebê em cada descoberta, com a qualidade que a
              Pituca constrói desde 1970.
            </p>

            <nav
              aria-label="Categorias de produtos"
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {categorias.map((categoria) => (
                <a
                  key={categoria}
                  href={`#${categoriaId(categoria)}`}
                  className="rounded-full bg-pituca-white px-5 py-2.5 text-sm font-bold text-pituca-quaternary shadow-sm transition-colors duration-300 hover:bg-pituca-background-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-white"
                >
                  {categoria}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Seções por categoria */}
      <div className="flex w-full max-w-7xl flex-col gap-16 px-6 py-8 pt-14 sm:px-12 lg:px-16">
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
              <div className="mb-6 flex items-baseline gap-4">
                <h2
                  id={`${id}-titulo`}
                  className="text-3xl font-bold text-pituca-primary"
                >
                  {categoria}
                </h2>
                <span
                  aria-hidden="true"
                  className="h-1 flex-1 rounded-full bg-linear-to-r from-[#5BC5F2]/40 to-transparent"
                />
              </div>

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
          <h2 className="text-2xl font-bold text-pituca-primary sm:text-3xl">
            Não encontrou o que procurava?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pituca-tertiary">
            Nossa equipe atende lojistas e famílias pelo canal oficial da
            Nebraska. É só chamar que a gente ajuda a escolher.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a Pituca pelo WhatsApp (abre em nova aba)"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-pituca-secundary px-7 py-3.5 font-bold text-pituca-quaternary transition-[filter] duration-300 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary"
          >
            Falar pelo WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}
