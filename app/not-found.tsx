import type { Metadata } from 'next';
import Link from 'next/link';
import { ButtonDefault } from '@/components/ButtonDefault';
import { TEXT_LINK_CLASSES } from '@/lib/utils';

/* Copy: docs/copy-deck.md (seção 404). */

export const metadata: Metadata = {
  title: 'Página não encontrada',
  description:
    'Esta página não existe ou mudou de lugar. Volte para o início ou veja o catálogo da Pituca.',
  // Página de erro não tem URL canônica própria (remove o './' herdado).
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] w-full flex-1 flex-col items-center justify-center overflow-hidden bg-background px-4 pt-36 pb-16 text-center">
      {/* Bolhas decorativas: céu + o acento quente da marca. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 -right-20 size-72 rounded-full bg-pituca-sky/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 size-64 rounded-full bg-pituca-secundary/20 blur-3xl" />
      </div>

      <div className="relative flex max-w-md flex-col items-center gap-6">
        {/* text-primary: 4,6:1 no claro e 5,1:1 no escuro (texto gigante,
            limiar 3:1) — o antigo pituca-sky/60 media 1,64 no claro. */}
        <h1 className="font-heading text-8xl font-semibold tracking-tight text-primary select-none sm:text-9xl">
          404
        </h1>

        {/* Traço amarelo decorativo, eco do CTA da marca. */}
        <span aria-hidden className="h-2 w-16 rounded-full bg-pituca-secundary" />

        <h2 className="text-3xl text-pituca-primary sm:text-4xl dark:text-foreground">
          Essa página engatinhou para longe
        </h2>

        <p className="text-pituca-tertiary dark:text-muted-foreground">
          O endereço que você procurou não existe ou mudou de lugar. Mas calma:
          o caminho de volta está logo aqui embaixo.
        </p>

        <div className="pt-2">
          <ButtonDefault
            text="Voltar para o início"
            variant="default"
            className="h-12 rounded-xl px-6 text-base"
            render={<Link href="/" />}
          />
        </div>

        <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/produtos" className={TEXT_LINK_CLASSES}>
            Ver produtos
          </Link>
          <Link href="/contato" className={TEXT_LINK_CLASSES}>
            Falar com a gente
          </Link>
        </p>
      </div>
    </div>
  );
}
