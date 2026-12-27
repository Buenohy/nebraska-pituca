import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  HandHeart,
  ShieldCheck,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { ButtonDefault } from '@/components/ButtonDefault';
import { HeroShowcase, StatValue } from '@/components/HomeShowcase';
import { ProductCard } from '@/components/ProductCard';
import { Testimonials } from '@/components/Testimonials';
import { products } from '@/lib/products';
import { retailers } from '@/lib/retailers';
import {
  INSTAGRAM_URL,
  REVENDA_MESSAGE,
  REVENDEDOR_MESSAGE,
  whatsappLink,
} from '@/lib/site';
import { testimonials } from '@/lib/testimonials';
import { ANIMATE_IN_CLASSES, TEXT_LINK_CLASSES } from '@/lib/utils';

/* Copy: docs/copy-deck.md (seção HOME). Não editar texto sem passar pelo deck. */

const DIFERENCIAIS = [
  {
    icon: ShieldCheck,
    title: 'Aprovado pela Anvisa',
    text: 'Nossos produtos seguem as resoluções da Anvisa para artigos de bebê. A gente confere cada exigência para você não precisar decifrar rótulo.',
  },
  {
    icon: Sprout,
    title: 'Livre de BPA',
    text: 'Plástico atóxico, sem bisfenol A, em tudo o que encosta na boca do bebê. Segurança que começa na matéria-prima.',
  },
  {
    icon: HandHeart,
    title: 'Feito para mãozinhas',
    text: 'Argolas, alças e formatos na medida certa para o bebê pegar, largar e tentar de novo. Descobrir o mundo também é treino.',
  },
];

// Fases → âncoras reais de /produtos (ids em lib/products.ts).
const FASES = [
  {
    fase: '0–6 meses',
    title: 'Mamadeiras e chupetas',
    text: 'Da primeira mamada ao primeiro sono.',
    href: '/produtos/#mamadeiras',
    // Céu claro do gradiente da marca; texto marinho (AA 5,1:1).
    className: 'bg-[#5BC5F2] text-[#143F8C]',
    arrowClassName: 'bg-[#143F8C]/10',
    chipClassName: 'bg-white/35 backdrop-blur-[2px]',
  },
  {
    fase: '6–18 meses',
    title: 'Mordedores',
    text: 'Para a chegada dos primeiros dentes.',
    // Amarelo da marca; texto marinho (AA 6,2:1).
    href: '/produtos/#mordedores',
    className: 'bg-[#FFC31F] text-[#143F8C]',
    arrowClassName: 'bg-[#143F8C]/10',
    chipClassName: 'bg-white/35 backdrop-blur-[2px]',
  },
  {
    fase: '18 meses+',
    title: 'Copos e pratos',
    text: 'Para a fase do “eu sozinho”.',
    // Royal em tom AA (5,1:1 com branco), como no tema interativo.
    href: '/produtos/#copos-e-pratos',
    className: 'bg-[#256FC1] text-white',
    arrowClassName: 'bg-white/15',
    // Chip sólido: branco/35 sobre royal media 2,69 com texto branco;
    // sólido + marinho profundo dá 14,8:1 nos dois temas.
    chipClassName: 'bg-white text-[#0B2A52]',
  },
];

const STATS: {
  value: React.ReactNode;
  claim: string;
  source?: string;
}[] = [
  {
    value: <StatValue from={1900} to={1970} />,
    claim:
      'Mais de 50 anos de fabricação própria — meio século aprendendo com as famílias brasileiras o que a rotina com bebê pede de verdade.',
  },
  {
    value: 'ISO 9001',
    claim:
      'Qualidade aqui é método, não slogan: a equipe trabalha segundo os princípios ISO 9001 e 5S, em cada turno e em cada lote.',
    source: 'ISO 9001/5S',
  },
  {
    value: 'Inmetro',
    claim:
      'Segurança não é promessa, é certificado: produtos testados por laboratórios credenciados pelo Inmetro e aprovados pela Anvisa.',
    source: 'Laboratórios credenciados pelo Inmetro',
  },
  {
    value: <StatValue to={2500} grouped suffix=" m²" />,
    claim:
      'Sede própria no Ipiranga, em São Paulo, dedicada a uma coisa só: fabricar o que o seu bebê usa todos os dias.',
  },
];

// Os 3 produtos com selo "Mais vendido" do catálogo (lib/products.ts).
const MAIS_VENDIDOS = products.filter((p) => p.badge === 'mais-vendido');

// Fotos de produto existentes em public/produtos/ (strip do Instagram).
const INSTAGRAM_FOTOS = [
  {
    src: '/produtos/chupeta-recem-nascido-rosa-360.jpg',
    alt: 'Chupeta Pituca rosa para recém-nascido',
  },
  {
    src: '/produtos/mordedor-london-chaves.jpg',
    alt: 'Mordedor Pituca em formato de molho de chaves',
  },
  {
    src: '/produtos/mamadeira-acint-london-rosa-240ml.jpg',
    alt: 'Mamadeira Pituca Acint London rosa de 240 ml',
  },
  {
    src: '/produtos/mordedor-elefante-azul.jpg',
    alt: 'Mordedor Pituca de elefante azul com argola',
  },
  {
    src: '/produtos/alfinete-seguranca-3-unidades.jpg',
    alt: 'Alfinetes de segurança Pituca com cabeça de ursinho',
  },
];

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center overflow-x-clip font-sans">
      {/* ===== (a) HERO produto-herói ===== */}
      <section className="relative w-full overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-b from-[#5BC5F2]/40 via-[#5BC5F2]/10 to-transparent dark:from-[#149CDF]/25 dark:via-[#149CDF]/5"
        />
        {/* Bolhas decorativas (mantidas) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 size-72 rounded-full bg-[#5BC5F2]/30 blur-3xl" />
          <div className="absolute top-32 -right-20 size-64 rounded-full bg-[#149CDF]/25 blur-3xl" />
          <div className="absolute bottom-10 left-1/3 size-24 rounded-full bg-[#FFC31F]/25 blur-2xl" />
          <div className="absolute top-28 right-[12%] size-4 rounded-full bg-[#35AEEB]/40" />
          <div className="absolute top-52 left-[6%] size-3 rounded-full bg-[#FFC31F]/50" />
          <div className="absolute right-[28%] bottom-16 size-2.5 rounded-full bg-[#E23B22]/40" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-36 pb-16 sm:px-12 sm:pt-40 sm:pb-20 lg:grid-cols-2 lg:px-16">
          {/* A home inteira anima com ANIMATE_IN_CLASSES (CSS puro): pinta
              antes da hidratação. Não reintroduzir animação de JS aqui —
              motion fica restrito a HeroShowcase/StatValue/ProductCard. */}
          <div className={`flex flex-col items-start gap-6 ${ANIMATE_IN_CLASSES}`}>
            <p className="inline-flex items-center gap-2 rounded-full border border-pituca-primary/15 bg-pituca-white/70 px-4 py-1.5 text-sm font-medium text-pituca-quaternary backdrop-blur-sm dark:border-border dark:bg-card/70 dark:text-foreground/80">
              <Sparkles aria-hidden className="size-4 text-pituca-secundary" />
              Desde 1970 no colo das famílias brasileiras
            </p>
            <h1 className="text-5xl text-pituca-primary sm:text-6xl xl:text-7xl dark:text-foreground">
              Coisa de{' '}
              {/* Stop claro do gradiente escurecido SÓ no claro (#0E8CD0 =
                  3,4:1 sobre #EAF6FE; #149CDF media 2,79). No escuro o par
                  original já passa (3,5–4,7). Texto 72px → limiar 3:1. */}
              <span className="bg-linear-to-r from-[#2E7FD8] to-[#0E8CD0] bg-clip-text text-transparent dark:to-[#149CDF]">
                criança.
              </span>
              <sup className="align-super text-[0.35em]">®</sup>
            </h1>
            <p className="max-w-xl text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
              Mamadeiras, chupetas e acessórios para a fase em que tudo é
              primeira vez — fabricados com o rigor de quem faz isso desde
              1970.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonDefault
                text="Ver produtos"
                variant="default"
                className="h-12 rounded-xl px-6 text-base"
                render={<Link href="/produtos" />}
              />
              <ButtonDefault
                text="Falar com a gente"
                variant="secondary"
                className="h-12 rounded-xl px-6 text-base"
                render={<Link href="/contato" />}
              />
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-pituca-tertiary dark:text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden
                  className="size-4 text-pituca-secundary"
                />
                Aprovado pela Anvisa
              </li>
              <li className="flex items-center gap-1.5">
                <Sprout aria-hidden className="size-4 text-pituca-secundary" />
                Livre de BPA
              </li>
              <li className="flex items-center gap-1.5">
                <HandHeart
                  aria-hidden
                  className="size-4 text-pituca-secundary"
                />
                Certificado pelo Inmetro
              </li>
            </ul>
          </div>

          <div
            className={`relative w-full ${ANIMATE_IN_CLASSES}`}
            style={{ animationDelay: '150ms' }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 -right-4 size-24 rounded-full bg-[#FFC31F]/30 blur-xl"
            />
            <HeroShowcase
              src="/produtos/mamadeira-acint-london-azul-240ml.jpg"
              alt="Mamadeira Pituca Acint London azul de 240 ml, com bico e válvula de silicone"
            />
          </div>
        </div>
      </section>

      <div className="flex w-full max-w-7xl flex-col items-center gap-20 px-6 py-16 sm:px-12 sm:gap-24 lg:px-16">
        {/* ===== (b) Para cada fase ===== */}
        <section className="w-full" aria-labelledby="fases-titulo">
          <div className={ANIMATE_IN_CLASSES}>
            <h2
              id="fases-titulo"
              className="mb-8 text-center text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              Para cada fase
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 lg:gap-6">
            {FASES.map((item, index) => (
              <div
                key={item.href}
                className={ANIMATE_IN_CLASSES}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link
                  href={item.href}
                  className={`group flex h-full flex-col gap-10 rounded-4xl p-7 shadow-lg shadow-pituca-primary/10 transition-transform outline-none hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${item.className}`}
                >
                  <span
                    className={`inline-flex w-fit rounded-full px-3 py-1 text-sm font-semibold ${item.chipClassName}`}
                  >
                    {item.fase}
                  </span>
                  <span className="mt-auto flex flex-col gap-1.5">
                    <span className="font-heading text-2xl font-semibold">
                      {item.title}
                    </span>
                    <span className="flex items-end justify-between gap-3 text-sm font-medium">
                      {item.text}
                      <span
                        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 motion-reduce:transition-none ${item.arrowClassName}`}
                      >
                        <ArrowRight aria-hidden className="size-4" />
                      </span>
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Mais vendidos ===== */}
        <section className="w-full" aria-labelledby="mais-vendidos-titulo">
          <div
            className={`mb-8 flex flex-col items-center gap-2 text-center ${ANIMATE_IN_CLASSES}`}
          >
            <h2
              id="mais-vendidos-titulo"
              className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              Os mais pedidos pelas famílias
            </h2>
            <p className="max-w-2xl text-pituca-tertiary dark:text-muted-foreground">
              Os três campeões do catálogo — peça direto pelo WhatsApp.
            </p>
          </div>
          <ul
            role="list"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {MAIS_VENDIDOS.map((product, index) => (
              <li key={product.slug} className="h-full">
                <ProductCard product={product} index={index} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/produtos" className={TEXT_LINK_CLASSES}>
              Ver o catálogo completo →
            </Link>
          </p>
        </section>

        {/* ===== Introdução ===== */}
        <div
          className={`flex max-w-3xl flex-col items-center gap-6 text-center ${ANIMATE_IN_CLASSES}`}
        >
          <h2 className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground">
            Coisa de criança — e coisa muito séria.
          </h2>
          <p className="text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
            Há mais de 50 anos a Pituca, marca brasileira, fabrica o que entra
            na rotina do bebê:
            a mamadeira da madrugada, a chupeta do soninho, o copo das
            primeiras tentativas. Cada detalhe nasce na nossa fábrica, no
            Ipiranga, com o cuidado de quem sabe que confiança não se pede —
            se constrói, mamada por mamada.
          </p>
        </div>

        {/* ===== (c) Diferenciais ===== */}
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row">
          <div className={`flex w-full justify-center lg:w-1/2 ${ANIMATE_IN_CLASSES}`}>
            <Image
              src="/sobre-01.jpg"
              alt="Bebê recém-nascido sorrindo de olhos fechados"
              width={1200}
              height={900}
              sizes="(max-width: 1023px) 92vw, 448px"
              className="h-auto w-full max-w-md rounded-4xl object-cover shadow-xl shadow-pituca-primary/15"
            />
          </div>
          <div className="flex w-full flex-col gap-6 lg:w-1/2">
            <div className={ANIMATE_IN_CLASSES}>
              <h2 className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground">
                Por que escolher a Pituca?
              </h2>
            </div>
            {DIFERENCIAIS.map((item, index) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${ANIMATE_IN_CLASSES}`}
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <span className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-pituca-background-white p-2.5 dark:bg-card">
                  <item.icon
                    aria-hidden
                    className="size-7 text-pituca-secundary"
                  />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-lg font-medium text-pituca-primary dark:text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-pituca-tertiary dark:text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== (d) Estatísticas ===== */}
        <div className={`w-full ${ANIMATE_IN_CLASSES}`}>
          <div className="w-full rounded-4xl border border-pituca-primary/10 bg-pituca-white px-8 py-10 shadow-lg shadow-pituca-primary/10 dark:border-border dark:bg-card">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((stat, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <h3 className="font-heading text-4xl font-semibold tracking-tight text-pituca-primary dark:text-foreground">
                    {stat.value}
                  </h3>
                  <p className="text-start text-sm text-pituca-tertiary sm:text-base dark:text-muted-foreground">
                    {stat.claim}
                  </p>
                  {stat.source && (
                    <small className="mt-auto text-xs font-medium tracking-wide text-pituca-tertiary uppercase dark:text-muted-foreground">
                      {stat.source}
                    </small>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== (e) Depoimentos + selos =====
            Gate de publicação: sem depoimentos reais (lib/testimonials.ts
            vazio) a seção vira só a banda de selos, com heading neutro. */}
        <section className="w-full" aria-labelledby="depoimentos-titulo">
          <div className={ANIMATE_IN_CLASSES}>
            <h2
              id="depoimentos-titulo"
              className="mb-8 text-center text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              {testimonials.length > 0
                ? 'Amado pelas famílias'
                : 'Segurança comprovada'}
            </h2>
          </div>
          <div className={ANIMATE_IN_CLASSES} style={{ animationDelay: '100ms' }}>
            <Testimonials />
          </div>
        </section>

        {/* ===== (e2) Onde encontrar =====
            Copy derivada do FAQ (onde-comprar/revenda) — copy-deck 2.7.
            GATE como o de depoimentos: lib/retailers.ts vazio = nenhum
            logo de terceiro; quando o dono confirmar varejistas e
            direitos, a banda de logos entra sozinha. */}
        <section
          id="onde-encontrar"
          aria-labelledby="onde-encontrar-titulo"
          className="w-full scroll-mt-28"
        >
          <div
            className={`flex flex-col items-center gap-5 text-center ${ANIMATE_IN_CLASSES}`}
          >
            <h2
              id="onde-encontrar-titulo"
              className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              Onde encontrar a Pituca
            </h2>
            <p className="max-w-2xl text-lg text-pituca-tertiary dark:text-muted-foreground">
              Nossos produtos estão em lojas de artigos infantis, farmácias e
              atacadistas de todo o Brasil. Não achou um ponto de venda perto
              de você? Chame a gente no WhatsApp que indicamos o revendedor
              mais próximo.
            </p>
            <a
              href={whatsappLink(REVENDEDOR_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Encontrar um revendedor pelo WhatsApp (abre em nova aba)"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pituca-secundary px-7 py-3.5 font-bold text-pituca-navy transition-colors duration-300 outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--secondary-foreground)_8%)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <FaWhatsapp aria-hidden className="size-4" />
              Encontrar um revendedor
            </a>
            {retailers.length > 0 && (
              <ul
                role="list"
                aria-label="Varejistas que vendem Pituca"
                className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-6"
              >
                {retailers.map((retailer) => (
                  <li key={retailer.logo}>
                    <Image
                      src={retailer.logo}
                      alt={retailer.name}
                      width={120}
                      height={48}
                      className="h-10 w-auto object-contain sm:h-12"
                    />
                  </li>
                ))}
              </ul>
            )}
            <p className="text-sm text-pituca-tertiary dark:text-muted-foreground">
              Tem uma loja?{' '}
              <a
                href={whatsappLink(REVENDA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK_CLASSES}
              >
                Chame o nosso time comercial e revenda Pituca →
              </a>
            </p>
          </div>
        </section>

        {/* ===== (f) Strip Instagram ===== */}
        <section className="w-full" aria-labelledby="instagram-titulo">
          <div
            className={`mb-8 flex flex-col items-center gap-2 text-center ${ANIMATE_IN_CLASSES}`}
          >
            <h2
              id="instagram-titulo"
              className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              Siga @pitucababy
            </h2>
            <p className="inline-flex items-center gap-2 text-pituca-tertiary dark:text-muted-foreground">
              <FaInstagram aria-hidden className="size-4 text-pituca-red" />
              As novidades da Pituca, direto no seu feed.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 sm:gap-4">
            {INSTAGRAM_FOTOS.map((foto, index) => (
              <div
                key={foto.src}
                className={ANIMATE_IN_CLASSES}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${foto.alt} — abrir o Instagram da Pituca (nova aba)`}
                  className="group relative block aspect-square overflow-hidden rounded-3xl shadow-md shadow-pituca-primary/10 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Image
                    src={foto.src}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 46vw, (max-width: 767px) 30vw, 224px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute inset-0 flex items-center justify-center gap-2 bg-pituca-navy/60 font-semibold text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                    <FaInstagram aria-hidden className="size-5" />
                    <span className="text-sm">@pitucababy</span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ===== (g) Chamada final ===== */}
        <div className={`w-full ${ANIMATE_IN_CLASSES}`}>
          <div className="relative w-full overflow-hidden rounded-4xl border border-pituca-primary/10 bg-linear-to-br from-pituca-background-white via-pituca-white to-[#5BC5F2]/25 px-8 py-14 text-center shadow-lg shadow-pituca-primary/10 dark:border-border dark:from-card dark:via-card dark:to-[#149CDF]/15">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -top-10 -right-10 size-40 rounded-full bg-[#5BC5F2]/20 blur-2xl" />
              <div className="absolute -bottom-12 -left-10 size-44 rounded-full bg-[#FFC31F]/15 blur-2xl" />
            </div>
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="max-w-3xl text-3xl text-pituca-primary sm:text-4xl dark:text-foreground">
                Do primeiro dia em casa ao primeiro copo sem ajuda
              </h2>
              <p className="max-w-2xl text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
                A linha Pituca acompanha cada fase do bebê. Veja o catálogo
                completo ou chame a gente — ajudamos você a escolher.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <ButtonDefault
                  text="Ver produtos"
                  variant="default"
                  className="h-12 rounded-xl px-6 text-base"
                  render={<Link href="/produtos" />}
                />
                <ButtonDefault
                  text="Falar com a gente"
                  variant="secondary"
                  className="h-12 rounded-xl px-6 text-base"
                  render={<Link href="/contato" />}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
