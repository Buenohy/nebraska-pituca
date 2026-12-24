import { Button } from '@/components/ui/button';
import React from 'react';

interface ButtonDefaultProps extends React.ComponentProps<typeof Button> {
  /** Rótulo do botão. Se omitido, usa `children`. */
  text?: string;
  children?: React.ReactNode;
}

/**
 * Botão padrão da marca. Variantes principais:
 * - `default`: royal (fundo azul, texto branco)
 * - `secondary`: amarelo (texto marinho)
 * Para renderizar como link, use o padrão do @base-ui:
 * `<ButtonDefault text="..." render={<Link href="/..." />} />`
 */
export function ButtonDefault({
  text,
  children,
  variant = 'default',
  ...props
}: ButtonDefaultProps) {
  return (
    <Button variant={variant} {...props}>
      {text || children}
    </Button>
  );
}
