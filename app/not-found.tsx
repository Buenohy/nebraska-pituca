import type { Metadata } from 'next';
import Link from 'next/link';
import { ButtonDefault } from '@/components/ButtonDefault';

/* Copy: docs/copy-deck.md (seção 404). */

export const metadata: Metadata = {
  title: 'Página não encontrada',
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] w-full flex-1 flex-col items-center justify-center bg-background px-4 pt-36 pb-16 text-center">
      <div className="flex max-w-md flex-col items-center gap-6">
        <h1 className="font-heading text-8xl font-semibold tracking-tight text-pituca-sky/60 select-none sm:text-9xl">
          404
        </h1>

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
      </div>
    </div>
  );
}
