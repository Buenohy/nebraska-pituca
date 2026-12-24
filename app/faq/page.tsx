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

export const metadata: Metadata = {
  title: 'Perguntas frequentes',
  description:
    'Tire suas dúvidas sobre mamadeiras e chupetas Pituca: esterilização, troca de bicos, BPA, certificação Inmetro, higienização, onde comprar, revenda e garantia.',
};

const WHATSAPP_URL = 'https://wa.me/551145069199';

type FaqItem = {
  value: string;
  question: string;
  answer: string;
  cta?: { label: string; href: string };
};

const FAQ_ITEMS: FaqItem[] = [
  {
    value: 'esterilizacao',
    question: 'Preciso esterilizar a mamadeira e a chupeta antes do primeiro uso?',
    answer:
      'Sim. Antes do primeiro uso, ferva as peças por cerca de 5 minutos (ou use um esterilizador) e deixe secar naturalmente sobre um pano limpo. Siga sempre as instruções de preparo que acompanham a embalagem do produto.',
  },
  {
    value: 'troca-bico',
    question: 'Quando devo trocar o bico da mamadeira ou a chupeta?',
    answer:
      'Inspecione antes de cada uso, puxando o bico em todas as direções. Troque imediatamente se notar furos, rachaduras, mudança de cor ou material pegajoso. Como orientação geral, recomenda-se substituir bicos e chupetas a cada 2 meses de uso, mesmo sem sinais visíveis de desgaste.',
  },
  {
    value: 'bpa-free',
    question: 'O que significa "livre de BPA" (BPA free)?',
    answer:
      'BPA (bisfenol A) é uma substância química que já foi usada na fabricação de plásticos. No Brasil, a Anvisa proíbe o BPA em mamadeiras e artigos de alimentação infantil, e os produtos Pituca atendem integralmente a essa exigência: são livres de BPA.',
  },
  {
    value: 'certificacoes',
    question: 'Os produtos Pituca têm certificação do Inmetro?',
    answer:
      'Sim. Chupetas, mamadeiras e bicos são produtos de certificação compulsória no Brasil: os itens Pituca são certificados conforme os regulamentos do Inmetro e seguem as resoluções da Anvisa para artigos de puericultura. Procure o selo de identificação na embalagem.',
  },
  {
    value: 'higienizacao',
    question: 'Como higienizar mamadeiras e chupetas no dia a dia?',
    answer:
      'Lave as peças com água corrente, detergente neutro e uma escova própria logo após o uso, enxaguando bem. Esterilize com a frequência orientada pelo pediatra do seu bebê e guarde tudo seco, em recipiente limpo e tampado.',
  },
  {
    value: 'onde-comprar',
    question: 'Onde posso comprar os produtos Pituca?',
    answer:
      'Você encontra a linha Pituca em lojas de artigos infantis, farmácias e atacadistas em todo o Brasil. Se não encontrar um ponto de venda perto de você, fale com a gente pelo WhatsApp que indicamos o revendedor mais próximo.',
  },
  {
    value: 'revenda',
    question: 'Sou lojista. Como faço para revender os produtos Pituca?',
    answer:
      'Trabalhamos com venda no atacado para lojistas e distribuidores de todo o Brasil desde 1970. Chame o nosso time comercial no WhatsApp para conhecer o catálogo, os preços e as condições para revenda.',
    cta: { label: 'Falar com o comercial no WhatsApp', href: WHATSAPP_URL },
  },
  {
    value: 'troca-defeito',
    question: 'Comprei um produto com defeito. Como funciona a troca?',
    answer:
      'Guarde a nota fiscal e entre em contato com a loja onde comprou ou diretamente com o nosso atendimento. Produtos com defeito de fabricação são trocados conforme o Código de Defesa do Consumidor, sem burocracia.',
  },
  {
    value: 'sac',
    question: 'Como falo com o SAC da Pituca?',
    answer:
      'Nosso atendimento funciona de segunda a sexta, das 8h às 17h, pelo telefone (11) 4506-9199, pelo WhatsApp ou pelo e-mail contato@pituca.com.br. Respondemos o quanto antes, sempre em horário comercial.',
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
          <h1 className="text-4xl font-bold text-pituca-primary sm:text-5xl">
            Perguntas frequentes
          </h1>
          <p className="max-w-2xl text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
            Reunimos as dúvidas mais comuns de quem escolhe mamadeiras e
            chupetas Pituca. Não achou a sua? Fale com a gente no final da
            página.
          </p>
        </header>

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
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-pituca-secundary px-5 py-2.5 text-sm font-bold text-pituca-quaternary transition-colors hover:bg-pituca-secundary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary"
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
            <h2 id="faq-cta" className="text-3xl font-bold text-pituca-primary">
              Ainda tem dúvidas?
            </h2>
            <p className="text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
              Fale direto com a nossa equipe — sem robôs e sem formulários.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <ContactCard
              highlight
              title="WhatsApp"
              value="(11) 4506-9199"
              description="Resposta rápida em horário comercial."
              icon={<FaWhatsapp className="size-6" />}
              href={WHATSAPP_URL}
              external
            />
            <ContactCard
              title="E-mail"
              value="contato@pituca.com.br"
              description="Para dúvidas detalhadas, trocas e parcerias."
              icon={<Mail className="size-6" />}
              href="mailto:contato@pituca.com.br"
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
