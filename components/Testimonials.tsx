import Image from 'next/image';
import { testimonials } from '@/lib/testimonials';

const SELOS = [
  { src: '/selos/anvisa-aprovado.svg', alt: 'Selo: aprovado pela Anvisa' },
  {
    src: '/selos/inmetro-testado.svg',
    alt: 'Selo: testado por laboratórios credenciados pelo Inmetro',
  },
  { src: '/selos/bpa-free.svg', alt: 'Selo: livre de BPA' },
];

/** 5 estrelas cheias (decorativas; o valor vai em texto sr-only). */
function FiveStars() {
  return (
    <p className="flex items-center gap-0.5">
      <span className="sr-only">5 de 5 estrelas</span>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4 fill-pituca-secundary"
        >
          <path d="M12 2l2.9 6.2 6.6.8-4.9 4.6 1.3 6.5L12 16.9 6.1 20.1l1.3-6.5L2.5 9l6.6-.8z" />
        </svg>
      ))}
    </p>
  );
}

/**
 * Seção "Amado pelas famílias": depoimentos + selos de confiança.
 * Os selos em /public/selos/ são badges próprios da Pituca (não são
 * os logotipos oficiais dos órgãos).
 */
export function Testimonials() {
  return (
    <div className="grid w-full items-start gap-10 lg:grid-cols-[1.75fr_1fr] lg:gap-14">
      {/* TODO: substituir por depoimentos reais autorizados */}
      <ul role="list" className="grid gap-5 sm:grid-cols-3 lg:gap-6">
        {testimonials.map((t) => (
          <li
            key={t.name}
            className="relative flex h-full flex-col gap-4 rounded-3xl border border-pituca-primary/10 bg-pituca-white p-6 shadow-lg shadow-pituca-primary/10 dark:border-border dark:bg-card"
          >
            <span
              aria-hidden
              className="font-heading absolute -top-1 right-5 text-6xl leading-none font-semibold text-pituca-sky/30 select-none"
            >
              &ldquo;
            </span>
            <FiveStars />
            <blockquote className="flex-1 text-pituca-quaternary dark:text-foreground/90">
              {t.quote}
            </blockquote>
            <footer className="text-sm font-semibold text-pituca-primary dark:text-foreground">
              {t.name}{' '}
              <span className="font-normal text-pituca-tertiary dark:text-muted-foreground">
                · {t.city}
              </span>
            </footer>
          </li>
        ))}
      </ul>

      <aside
        aria-label="Selos de confiança"
        className="flex flex-col items-center gap-5 rounded-3xl bg-pituca-background-white p-6 sm:flex-row sm:justify-center lg:flex-col dark:bg-card/60"
      >
        <ul role="list" className="flex items-center justify-center gap-4 sm:gap-5">
          {SELOS.map((selo) => (
            <li key={selo.src}>
              <Image
                src={selo.src}
                alt={selo.alt}
                width={120}
                height={120}
                className="size-20 drop-shadow-sm sm:size-24"
              />
            </li>
          ))}
        </ul>
        <p className="max-w-56 text-center text-sm text-pituca-tertiary dark:text-muted-foreground">
          Produtos aprovados pela Anvisa, testados por laboratórios credenciados
          pelo Inmetro e livres de BPA.
        </p>
      </aside>
    </div>
  );
}
