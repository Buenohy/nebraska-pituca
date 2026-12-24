import Image from 'next/image';
import Link from 'next/link';
import { HandHeart, ShieldCheck, Sparkles, Sprout } from 'lucide-react';
import { ButtonDefault } from '@/components/ButtonDefault';
import HomeCarousel, { Reveal, StatValue } from '@/components/HomeCarousel';

const DIFERENCIAIS = [
  {
    icon: ShieldCheck,
    title: 'Certificação ANVISA',
    text: 'Segurança total e conformidade com as normas de saúde.',
  },
  {
    icon: Sprout,
    title: 'Livre de BPA',
    text: 'Plásticos atóxicos pensados na saúde do seu bebê.',
  },
  {
    icon: HandHeart,
    title: 'Ergonomia e conforto',
    text: 'Design desenhado para as mãozinhas pequenas.',
  },
];

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center overflow-x-clip font-sans">
      {/* Hero com gradiente de céu e bolhas decorativas */}
      <section className="relative w-full overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#5BC5F2]/30 via-[#5BC5F2]/10 to-transparent dark:from-[#149CDF]/20 dark:via-[#149CDF]/5"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 size-72 rounded-full bg-[#5BC5F2]/25 blur-3xl" />
          <div className="absolute top-32 -right-20 size-64 rounded-full bg-[#149CDF]/20 blur-3xl" />
          <div className="absolute bottom-10 left-1/3 size-24 rounded-full bg-[#FFC31F]/20 blur-2xl" />
          <div className="absolute top-24 right-[12%] size-4 rounded-full bg-[#35AEEB]/40" />
          <div className="absolute top-48 left-[6%] size-3 rounded-full bg-[#FFC31F]/50" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pt-28 pb-16 sm:px-12 sm:pt-32 sm:pb-20 lg:grid-cols-2 lg:px-16">
          <Reveal className="flex flex-col items-start gap-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-pituca-primary/15 bg-pituca-white/70 px-4 py-1.5 text-sm font-medium text-pituca-quaternary backdrop-blur-sm dark:border-border dark:bg-card/70 dark:text-foreground/80">
              <Sparkles aria-hidden className="size-4 text-pituca-secundary" />
              Desde 1970 ao lado das famílias brasileiras
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-pituca-primary sm:text-6xl xl:text-7xl dark:text-foreground">
              Coisa de{' '}
              <span className="bg-gradient-to-r from-[#2E7FD8] to-[#149CDF] bg-clip-text text-transparent">
                criança.
              </span>
              <sup className="align-super text-[0.35em]">®</sup>
            </h1>
            <p className="max-w-xl text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
              Mamadeiras e chupetas que unem a segurança e a tradição que você
              já confia ao design inovador que o seu bebê merece.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/produtos">
                <ButtonDefault text="Ver produtos" size="lg" variant="default" />
              </Link>
              <Link href="/contato">
                <ButtonDefault
                  text="Fale conosco"
                  size="lg"
                  variant="secondary"
                />
              </Link>
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-pituca-tertiary dark:text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden
                  className="size-4 text-pituca-secundary"
                />
                Aprovado pela ANVISA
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
                Testado pelo Inmetro
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="relative w-full">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 -right-4 size-24 rounded-full bg-[#FFC31F]/30 blur-xl"
            />
            <HomeCarousel className="mx-auto w-full max-w-xl lg:max-w-none" />
          </Reveal>
        </div>
      </section>

      <div className="flex w-full max-w-7xl flex-col items-center gap-20 px-6 py-16 sm:px-12 lg:px-16">
        {/* Introdução */}
        <Reveal className="flex max-w-3xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold text-pituca-primary sm:text-4xl dark:text-foreground">
            Porque cada detalhe importa quando o assunto é o seu bebê. Tradição
            em cuidar com amor.
          </h2>
          <p className="text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
            Há mais de 50 anos, a Pituca faz parte da família brasileira.
            Unimos a segurança e tradição que você já confia com o design
            inovador que seu bebê merece. Descubra nossa nova coleção,
            desenvolvida com o carinho de quem entende de maternidade desde
            1970.
          </p>
        </Reveal>

        {/* Por que escolher a Pituca */}
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row">
          <Reveal className="flex w-full justify-center lg:w-1/2">
            <Image
              src="/sobre-01.jpg"
              alt="Bebê recém-nascido sorrindo de olhos fechados"
              width={800}
              height={600}
              sizes="(max-width: 1023px) 92vw, 448px"
              className="h-auto w-full max-w-md rounded-4xl object-cover shadow-xl shadow-pituca-primary/15"
            />
          </Reveal>
          <div className="flex w-full flex-col gap-6 lg:w-1/2">
            <Reveal>
              <h2 className="text-3xl font-bold text-pituca-primary sm:text-4xl dark:text-foreground">
                Por que escolher a Pituca?
              </h2>
            </Reveal>
            {DIFERENCIAIS.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.1 * (index + 1)}
                className="flex items-start gap-4"
              >
                <span className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-pituca-background-white p-2.5 dark:bg-card">
                  <item.icon
                    aria-hidden
                    className="size-7 text-pituca-secundary"
                  />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-pituca-primary dark:text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-pituca-tertiary dark:text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Estatísticas */}
        <Reveal className="w-full">
          <div className="w-full rounded-4xl border border-pituca-primary/10 bg-pituca-white px-8 py-10 shadow-lg shadow-pituca-primary/10 dark:border-border dark:bg-card">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-3">
                <h3 className="text-3xl font-bold text-pituca-primary dark:text-foreground">
                  <StatValue from={1900} to={1970} />
                </h3>
                <p className="text-start text-sm text-pituca-tertiary sm:text-base dark:text-muted-foreground">
                  Desde 1970, a Pituca se dedica a facilitar as tarefas
                  cotidianas das mães. Anos de tradição, amor e experiência.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-3xl font-bold text-pituca-primary dark:text-foreground">
                  ISO 9001
                </h3>
                <p className="text-start text-sm text-pituca-tertiary sm:text-base dark:text-muted-foreground">
                  Excelência garantida. Nossa equipe é intensamente treinada
                  segundo os princípios de qualidade 5S e ISO 9001.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-3xl font-bold text-pituca-primary dark:text-foreground">
                  Inmetro
                </h3>
                <p className="text-start text-sm text-pituca-tertiary sm:text-base dark:text-muted-foreground">
                  Segurança em primeiro lugar. Produtos aprovados pela ANVISA e
                  testados por laboratórios credenciados pelo Inmetro.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-3xl font-bold text-pituca-primary dark:text-foreground">
                  <StatValue to={2500} grouped suffix=" m²" />
                </h3>
                <p className="text-start text-sm text-pituca-tertiary sm:text-base dark:text-muted-foreground">
                  Sede própria com infraestrutura dedicada exclusivamente a
                  fabricar com carinho tudo que o seu bebê precisa.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Chamada final */}
        <Reveal className="w-full">
          <div className="relative w-full overflow-hidden rounded-4xl border border-pituca-primary/10 bg-gradient-to-br from-pituca-background-white via-pituca-white to-[#5BC5F2]/25 px-8 py-14 text-center shadow-lg shadow-pituca-primary/10 dark:border-border dark:from-card dark:via-card dark:to-[#149CDF]/15">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute -top-10 -right-10 size-40 rounded-full bg-[#5BC5F2]/20 blur-2xl" />
              <div className="absolute -bottom-12 -left-10 size-44 rounded-full bg-[#FFC31F]/15 blur-2xl" />
            </div>
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="text-3xl font-bold text-pituca-primary sm:text-4xl dark:text-foreground">
                Cuidando do seu bebê em cada detalhe
              </h2>
              <p className="max-w-2xl text-lg text-pituca-tertiary sm:text-xl dark:text-muted-foreground">
                Conheça nossa linha completa de produtos ou fale com a nossa
                equipe.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/produtos">
                  <ButtonDefault
                    text="Ver produtos"
                    size="lg"
                    variant="default"
                  />
                </Link>
                <Link href="/contato">
                  <ButtonDefault
                    text="Fale conosco"
                    size="lg"
                    variant="secondary"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
