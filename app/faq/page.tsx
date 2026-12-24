import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ContactCard from '@/components/ContactCard';
import { IDADE_CHIPS, type Idade } from '@/lib/products';
import { EMAIL, WHATSAPP_URL } from '@/lib/site';

const PAGE_TITLE = 'Perguntas frequentes | Pituca';
const PAGE_DESCRIPTION =
  'Esterilização, troca de bicos, BPA, selo do Inmetro, onde comprar e revenda: as respostas da Pituca para as dúvidas mais comuns de mães, pais e lojistas.';

export const metadata: Metadata = {
  title: 'Perguntas frequentes',
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Pituca',
    url: '/faq',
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

type FaqItem = {
  value: string;
  question: string;
  answer: string;
  cta?: { label: string; href: string };
};

const FAQ_ITEMS: FaqItem[] = [
  {
    value: 'esterilizacao',
    question: 'Preciso ferver a mamadeira e a chupeta antes do primeiro uso?',
    answer:
      'Precisa, sim. Ferva as peças por cerca de 5 minutos (ou use um esterilizador) e deixe secar naturalmente sobre um pano limpo. Depois, é só seguir as instruções de preparo que vêm na embalagem.',
  },
  {
    value: 'troca-bico',
    question: 'De quanto em quanto tempo preciso trocar o bico e a chupeta?',
    answer:
      'Faça um teste rápido antes de cada uso: puxe o bico em todas as direções. Apareceu furo, rachadura, mudança de cor ou o material ficou pegajoso? Troque na hora. E mesmo sem nenhum sinal, o ideal é substituir bicos e chupetas a cada 2 meses de uso.',
  },
  {
    value: 'bpa-free',
    question: 'O que quer dizer "livre de BPA"?',
    answer:
      'BPA (bisfenol A) é uma substância química que já foi comum na fabricação de plásticos. No Brasil, a Anvisa proíbe o BPA em mamadeiras e artigos de alimentação infantil — e os produtos Pituca atendem integralmente a essa exigência. Pode usar sem preocupação.',
  },
  {
    value: 'certificacoes',
    question: 'Os produtos Pituca têm o selo do Inmetro?',
    answer:
      'Têm. No Brasil, chupetas, mamadeiras e bicos passam por certificação obrigatória — e os produtos Pituca são certificados conforme os regulamentos do Inmetro, além de seguir as resoluções da Anvisa para artigos de bebê. O selo de identificação está na embalagem: procure por ele.',
  },
  {
    value: 'higienizacao',
    question: 'Como lavar mamadeiras e chupetas no dia a dia?',
    answer:
      'Logo após o uso, lave as peças com água corrente, detergente neutro e uma escova só delas, enxaguando bem. Esterilize na frequência que o pediatra do seu bebê orientar e guarde tudo seco, em um recipiente limpo e tampado.',
  },
  {
    value: 'onde-comprar',
    question: 'Onde encontro os produtos Pituca para comprar?',
    answer:
      'Em lojas de artigos infantis, farmácias e atacadistas de todo o Brasil. Não achou um ponto de venda perto de você? Chame a gente no WhatsApp que indicamos o revendedor mais próximo.',
  },
  {
    value: 'revenda',
    question: 'Tenho uma loja. Como faço para revender Pituca?',
    answer:
      'Vendemos no atacado para lojistas e distribuidores de todo o Brasil — é assim desde 1970. Chame o nosso time comercial no WhatsApp para conhecer o catálogo, os preços e as condições de revenda.',
    cta: { label: 'Falar com o comercial no WhatsApp', href: WHATSAPP_URL },
  },
  {
    value: 'troca-defeito',
    question: 'O produto veio com defeito. Como funciona a troca?',
    answer:
      'Guarde a nota fiscal e fale com a loja onde comprou, ou direto com o nosso atendimento. Defeito de fabricação a gente troca conforme o Código de Defesa do Consumidor — sem burocracia.',
  },
  {
    value: 'sac',
    question: 'Como falo com o atendimento da Pituca?',
    answer:
      'De segunda a sexta, das 8h às 17h: pelo WhatsApp e telefone (11) 4506-9199 ou pelo e-mail contato@pituca.com.br. Mandou mensagem fora do horário? Respondemos no próximo dia útil.',
  },
];

/**
 * Guia educativo por faixa etária. Conteúdo derivado das respostas do FAQ
 * (ferver ~5 min, inspeção, troca a cada 2 meses) + orientações genéricas
 * NÃO-médicas; a decisão final é sempre do pediatra.
 * Chips na mesma convenção de cor do catálogo: IDADE_CHIPS (lib/products.ts).
 */
const GUIA_IDADES: {
  idade: Idade;
  bico: string;
  chupeta: string;
  troca: string;
}[] = [
  {
    idade: '0-6m',
    bico: 'Fluxo lento, no ritmo das primeiras mamadas.',
    chupeta:
      'Tamanho recém-nascido, com escudo ventilado que deixa a pele respirar.',
    troca:
      'Ferva por cerca de 5 minutos antes do primeiro uso e confira o bico antes de cada mamada.',
  },
  {
    idade: '6-18m',
    bico: 'Fluxo maior, acompanhando o bebê que cresceu e mama com mais força.',
    chupeta: 'Tamanho 2: acompanha a nova fase sem mudar o que já funcionava.',
    troca:
      'Substitua bicos e chupetas a cada 2 meses de uso, mesmo sem sinais de desgaste.',
  },
  {
    idade: '18m+',
    bico: 'Fase de transição: o copo com bico ajuda a deixar a mamadeira aos poucos.',
    chupeta:
      'Muitas famílias começam a reduzir o uso — converse com o pediatra sobre o melhor momento.',
    troca:
      'Inspecione sempre: furo, rachadura, mudança de cor ou material pegajoso pedem troca na hora.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden bg-gradient-to-b from-pituca-background-white via-transparent to-transparent dark:from-pituca-quaternary/15">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Bolhas decorativas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -right-24 size-72 rounded-full bg-pituca-primary/10 blur-3xl" />
        <div className="absolute top-96 -left-28 size-80 rounded-full bg-pituca-secundary/15 blur-3xl" />
        <div className="absolute bottom-24 right-1/4 size-64 rounded-full bg-pituca-primary/5 blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-7xl flex-col gap-12 px-6 py-8 pb-24 sm:px-12 lg:px-16">
        <header className="mt-20 flex flex-col items-center gap-4 text-center motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <h1 className="font-heading text-4xl font-bold text-pituca-primary sm:text-5xl">
            Perguntas frequentes
          </h1>
          <p className="max-w-2xl text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
            As dúvidas mais comuns de quem cuida de um bebê com a Pituca por
            perto — respondidas sem rodeios. Não achou a sua? Fale com a gente
            no fim da página.
          </p>
        </header>

        {/* Guia educativo por idade */}
        <section
          aria-labelledby="guia-idades"
          className="mx-auto flex w-full max-w-5xl flex-col gap-6"
        >
          <div className="flex flex-col gap-2 text-center">
            <h2
              id="guia-idades"
              className="font-heading text-2xl font-bold text-pituca-primary sm:text-3xl"
            >
              Guia rápido: bicos e chupetas por idade
            </h2>
            <p className="mx-auto max-w-2xl text-pituca-tertiary dark:text-pituca-background-white/75">
              Um ponto de partida para escolher o item da fase certa. Cada
              bebê tem o próprio ritmo — na dúvida, fale com o pediatra.
            </p>
          </div>

          <ul role="list" className="grid gap-6 md:grid-cols-3">
            {GUIA_IDADES.map((faixa, index) => (
              <li
                key={faixa.idade}
                className="flex flex-col gap-4 rounded-4xl border border-pituca-primary/10 bg-pituca-white p-6 shadow-lg shadow-pituca-primary/10 motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 sm:p-7 dark:border-pituca-primary/25 dark:bg-pituca-quaternary/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3>
                  <span
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-bold shadow-sm ${IDADE_CHIPS[faixa.idade].className}`}
                  >
                    {IDADE_CHIPS[faixa.idade].label}
                  </span>
                </h3>
                <dl className="flex flex-col gap-3">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-pituca-primary">
                      Fluxo do bico
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-pituca-tertiary dark:text-pituca-background-white/75">
                      {faixa.bico}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-pituca-primary">
                      Chupeta
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-pituca-tertiary dark:text-pituca-background-white/75">
                      {faixa.chupeta}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-pituca-primary">
                      Dica de troca
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-pituca-tertiary dark:text-pituca-background-white/75">
                      {faixa.troca}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="duvidas-comuns" className="mx-auto w-full max-w-3xl">
          <h2 id="duvidas-comuns" className="sr-only">
            Dúvidas mais comuns
          </h2>
          <Accordion hiddenUntilFound>
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={item.value}
                value={item.value}
                className="motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                  {item.cta && (
                    <a
                      href={item.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-pituca-secundary px-5 py-2.5 text-sm font-bold text-pituca-navy transition-colors hover:bg-pituca-secundary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary"
                    >
                      <FaWhatsapp aria-hidden="true" className="size-4" />
                      {item.cta.label}
                    </a>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section
          aria-labelledby="faq-cta"
          className="mx-auto flex w-full max-w-3xl flex-col gap-6"
        >
          <div className="flex flex-col gap-2 text-center">
            <h2
              id="faq-cta"
              className="font-heading text-3xl font-bold text-pituca-primary"
            >
              Ainda tem dúvidas?
            </h2>
            <p className="text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
              Fale direto com quem entende do assunto — sem robô e sem
              formulário.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <ContactCard
              highlight
              title="WhatsApp"
              value="(11) 4506-9199"
              description="A resposta mais rápida, em horário comercial."
              icon={<FaWhatsapp className="size-6" />}
              href={WHATSAPP_URL}
              external
            />
            <ContactCard
              title="E-mail"
              value={EMAIL}
              description="Para conversas mais longas: trocas, dúvidas detalhadas e parcerias."
              icon={<Mail className="size-6" />}
              href={`mailto:${EMAIL}`}
              delay={0.1}
            />
          </div>

          <p className="text-center">
            <Link
              href="/contato"
              className="font-semibold text-pituca-primary underline-offset-4 transition-colors hover:text-pituca-quaternary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary dark:hover:text-pituca-background-white"
            >
              Ver todos os canais de atendimento →
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
