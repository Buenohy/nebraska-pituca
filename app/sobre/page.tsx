import type { Metadata } from 'next';
import Image from 'next/image';
import { Check, Eye, HeartHandshake, Target } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sobre',
  description:
    'Conheça a história da Pituca: desde 1970 cuidando dos bebês das famílias brasileiras, com segurança, qualidade e carinho. Uma marca Nebraska, do Ipiranga, São Paulo.',
};

const VALORES = [
  'Segurança e qualidade impecáveis',
  'Inovação com foco no bebê',
  'Compromisso com a saúde e o bem-estar',
  'Atendimento humanizado e eficiente',
];

const CRENCAS = [
  {
    icon: Target,
    title: 'Missão',
    content: (
      <p className="text-pituca-tertiary dark:text-muted-foreground">
        Proporcionar produtos seguros e inovadores que promovam o bem-estar e
        o desenvolvimento saudável dos bebês, apoiando as famílias em cada
        etapa.
      </p>
    ),
  },
  {
    icon: Eye,
    title: 'Visão',
    content: (
      <p className="text-pituca-tertiary dark:text-muted-foreground">
        Ser a marca líder e mais confiável no mercado de mamadeiras e
        chupetas, reconhecida pela qualidade, inovação e compromisso com a
        saúde infantil.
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
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#5BC5F2]/25 via-[#5BC5F2]/5 to-transparent dark:from-[#149CDF]/15 dark:via-transparent"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-20 -right-24 size-64 rounded-full bg-[#5BC5F2]/20 blur-3xl" />
          <div className="absolute top-40 -left-16 size-40 rounded-full bg-[#FFC31F]/15 blur-2xl" />
        </div>
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 pt-28 pb-12 text-center sm:px-12 sm:pt-32">
          <p className="rounded-full border border-pituca-primary/15 bg-pituca-white/70 px-4 py-1.5 text-sm font-medium text-pituca-quaternary backdrop-blur-sm dark:border-border dark:bg-card/70 dark:text-foreground/80">
            Coisa de criança.<sup>®</sup> desde 1970
          </p>
          <h1 className="text-4xl font-bold text-pituca-primary sm:text-5xl dark:text-foreground">
            A Empresa
          </h1>
          <p className="text-lg text-pituca-tertiary dark:text-muted-foreground">
            A infância é feita de primeiras descobertas e momentos únicos. A
            Pituca nasceu do desejo de estar presente no dia a dia da sua
            família, oferecendo produtos essenciais que unem segurança,
            conforto e inovação. Para nós, cada detalhe importa, pois sabemos
            que por trás de cada escolha existe o cuidado e o amor
            incomparável de quem ama.
          </p>
        </div>
      </section>

      <div className="flex w-full max-w-7xl flex-col items-center gap-20 px-6 py-12 sm:px-12 lg:px-16">
        {/* História */}
        <section className="grid w-full items-center gap-12 lg:grid-cols-2">
          <Image
            src="/sobre-01.jpg"
            alt="Bebê recém-nascido sorrindo de olhos fechados"
            width={1200}
            height={900}
            sizes="(max-width: 1023px) 92vw, 560px"
            className="h-auto w-full rounded-4xl object-cover shadow-xl shadow-pituca-primary/15"
          />
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl font-bold text-pituca-primary sm:text-4xl dark:text-foreground">
              Uma história que começa em 1970
            </h2>
            <p className="text-pituca-tertiary dark:text-muted-foreground">
              A história da Pituca começa em 1970, no bairro do Ipiranga, em
              São Paulo. Desde então, a marca da Nebraska se dedica a
              facilitar as tarefas cotidianas das mães — e há mais de 50 anos
              faz parte da família brasileira.
            </p>
            <p className="text-pituca-tertiary dark:text-muted-foreground">
              Em uma sede própria de 2.500 m², com infraestrutura dedicada
              exclusivamente a fabricar tudo o que o bebê precisa, unimos a
              segurança e a tradição que você já confia ao design inovador que
              o seu bebê merece. Nossa equipe é intensamente treinada segundo
              os princípios de qualidade 5S e ISO 9001.
            </p>
            <p className="text-pituca-tertiary dark:text-muted-foreground">
              Cada mamadeira e chupeta é livre de BPA, aprovada pela ANVISA e
              testada por laboratórios credenciados pelo Inmetro. Porque, para
              nós, cuidar bem é — e sempre foi — Coisa de criança.
              <sup>®</sup>
            </p>
          </div>
        </section>

        {/* Missão / Visão / Valores */}
        <section className="flex w-full flex-col items-center gap-10">
          <h2 className="text-center text-3xl font-bold text-pituca-primary sm:text-4xl dark:text-foreground">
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
                <h3 className="text-2xl font-bold text-pituca-primary dark:text-foreground">
                  {item.title}
                </h3>
                {item.content}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
