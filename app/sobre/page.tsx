import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Eye, HeartHandshake, Target } from 'lucide-react';
import { ButtonDefault } from '@/components/ButtonDefault';

const PAGE_TITLE = 'Sobre a Pituca — fábrica brasileira desde 1970';
const PAGE_DESCRIPTION =
  'Desde 1970 no Ipiranga, em São Paulo, a Pituca — marca da Nebraska — fabrica mamadeiras e chupetas com segurança de indústria e carinho de família.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Pituca',
    url: '/sobre',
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

/**
 * Linha do tempo da história (3 marcos do copy deck, seção 3.2).
 * Pills com cor fixa (hex) para manter AA nos dois temas:
 * céu + #0B2A52 = 5,7:1 · amarelo + #0B2A52 = 8,9:1 · marinho s/ branco = 9,9:1.
 */
const MARCOS = [
  {
    label: '1970',
    pillClass: 'bg-[#35AEEB] text-[#0B2A52]',
    content: (
      <>
        A Pituca nasceu em 1970, no Ipiranga, em São Paulo, pelas mãos da
        Nebraska — e com uma missão simples: facilitar o dia a dia de quem
        cuida de um bebê. Começamos pelas mamadeiras e chupetas, e nunca mais
        paramos.
      </>
    ),
  },
  {
    label: '2.500 m²',
    pillClass: 'bg-[#FFC31F] text-[#0B2A52]',
    content: (
      <>
        Mais de 50 anos depois, seguimos no mesmo bairro, agora em uma sede
        própria de 2.500 m² dedicada por inteiro a fabricar o que o bebê
        precisa. A equipe trabalha segundo os princípios ISO 9001 e 5S —
        porque constância, para nós, vale mais do que pressa.
      </>
    ),
  },
  {
    label: 'Hoje',
    pillClass: 'border-2 border-pituca-red bg-white text-pituca-navy',
    content: (
      <>
        Essa disciplina aparece onde importa: cada item é livre de BPA, segue
        as resoluções da Anvisa e é testado por laboratórios credenciados pelo
        Inmetro. Cuidar bem é — e sempre foi — Coisa de criança.
        <sup>®</sup>
      </>
    ),
  },
];

const VALORES = [
  'Segurança primeiro: nenhum produto sai da fábrica sem cumprir Anvisa e Inmetro.',
  'Simplicidade de verdade: produto bom resolve a rotina, não complica.',
  'Gente cuidando de gente: atendimento humano e troca sem burocracia.',
  'Orgulho de fabricar aqui: técnica, emprego e meio século de Ipiranga.',
];

const CRENCAS = [
  {
    icon: Target,
    title: 'Missão',
    content: (
      <p className="text-pituca-tertiary dark:text-muted-foreground">
        Facilitar a rotina de quem cuida de um bebê: produtos seguros, simples
        de usar e feitos para durar o quanto a fase durar.
      </p>
    ),
  },
  {
    icon: Eye,
    title: 'Visão',
    content: (
      <p className="text-pituca-tertiary dark:text-muted-foreground">
        Ser a marca que vem à cabeça — e ao coração — quando uma família
        brasileira escolhe o que vai na boca do bebê.
      </p>
    ),
  },
  {
    icon: HeartHandshake,
    title: 'Valores',
    content: (
      <ul className="flex flex-col gap-2.5">
        {VALORES.map((valor) => (
          <li
            key={valor}
            className="flex items-start gap-2.5 text-pituca-tertiary dark:text-muted-foreground"
          >
            <Check
              aria-hidden
              className="mt-1 size-4 shrink-0 text-pituca-secundary"
            />
            {valor}
          </li>
        ))}
      </ul>
    ),
  },
];

export default function SobrePage() {
  return (
    <div className="flex w-full flex-col items-center overflow-x-clip">
      {/* Cabeçalho */}
      <section className="relative w-full overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-b from-[#5BC5F2]/25 via-[#5BC5F2]/5 to-transparent dark:from-[#149CDF]/15 dark:via-transparent"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-20 -right-24 size-64 rounded-full bg-[#5BC5F2]/20 blur-3xl" />
          <div className="absolute top-40 -left-16 size-40 rounded-full bg-[#FFC31F]/15 blur-2xl" />
        </div>
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 pt-28 pb-12 text-center sm:px-12 sm:pt-32 motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <p className="rounded-full border border-pituca-primary/15 bg-pituca-white/70 px-4 py-1.5 text-sm font-medium text-pituca-quaternary backdrop-blur-sm dark:border-border dark:bg-card/70 dark:text-foreground/80">
            Coisa de criança.<sup>®</sup> desde 1970
          </p>
          <h1 className="font-heading text-4xl text-pituca-primary sm:text-5xl dark:text-foreground">
            Quem faz a Pituca
          </h1>
          <p className="text-lg text-pituca-tertiary dark:text-muted-foreground">
            A infância é feita de primeiras vezes — a primeira mamada, o
            primeiro dente, o primeiro copo sem ajuda. A Pituca existe para
            estar por perto nesses momentos, com produtos que unem a segurança
            de uma indústria e o carinho de uma família. São mais de 50 anos
            de convivência com a rotina de quem cuida.
          </p>
        </div>
      </section>

      <div className="flex w-full max-w-7xl flex-col items-center gap-20 px-6 pt-12 pb-24 sm:px-12 lg:px-16">
        {/* História: mini-linha do tempo */}
        <section
          aria-labelledby="historia-titulo"
          className="grid w-full items-center gap-12 lg:grid-cols-2"
        >
          <Image
            src="/sobre-01.jpg"
            alt="Bebê recém-nascido sorrindo de olhos fechados"
            width={1200}
            height={900}
            sizes="(max-width: 1023px) 92vw, 560px"
            className="h-auto w-full rounded-4xl object-cover shadow-xl shadow-pituca-primary/15"
          />
          <div className="flex flex-col gap-8">
            <h2
              id="historia-titulo"
              className="font-heading text-3xl text-pituca-primary sm:text-4xl dark:text-foreground"
            >
              Desde 1970, no mesmo bairro, no mesmo ofício
            </h2>
            <ol className="flex flex-col">
              {MARCOS.map((marco, index) => (
                <li
                  key={marco.label}
                  className="relative flex gap-5 motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 sm:gap-6"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-bold shadow-sm ${marco.pillClass}`}
                    >
                      {marco.label}
                    </span>
                    {index < MARCOS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="my-2 w-0.5 flex-1 rounded-full bg-pituca-primary/20"
                      />
                    )}
                  </div>
                  <p
                    className={`text-pituca-tertiary dark:text-muted-foreground ${
                      index < MARCOS.length - 1 ? 'pb-8' : ''
                    }`}
                  >
                    {marco.content}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Missão / Visão / Valores */}
        <section className="flex w-full flex-col items-center gap-10">
          <h2 className="text-center font-heading text-3xl text-pituca-primary sm:text-4xl dark:text-foreground">
            No que acreditamos
          </h2>
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {CRENCAS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-5 rounded-4xl border border-pituca-primary/10 bg-pituca-white p-8 shadow-lg shadow-pituca-primary/10 dark:border-border dark:bg-card"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-pituca-background-white dark:bg-background">
                  <item.icon
                    aria-hidden
                    className="size-6 text-pituca-secundary"
                  />
                </span>
                <h3 className="font-heading text-2xl text-pituca-primary dark:text-foreground">
                  {item.title}
                </h3>
                {item.content}
              </div>
            ))}
          </div>
        </section>

        {/* Fecho: par de CTAs da home */}
        <section
          aria-label="Próximo passo"
          className="flex w-full flex-col items-center gap-6 text-center"
        >
          <p className="max-w-2xl text-lg text-pituca-tertiary dark:text-muted-foreground">
            Conheça de perto o que a gente fabrica — ou chame a gente para
            conversar.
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
        </section>
      </div>
    </div>
  );
}
