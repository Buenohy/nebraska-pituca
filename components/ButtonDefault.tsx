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
 *
 * Como LINK, use SEMPRE o padrão do @base-ui — o elemento final é um
 * único <a> estilizado de botão (HTML válido):
 *   <ButtonDefault text="..." render={<Link href="/..." />} />
 * NUNCA <Link><ButtonDefault /></Link> (gera <a><button> inválido).
 * Quando `render` está presente, `nativeButton` assume `false`
 * automaticamente (o elemento deixa de ser um <button> nativo).
 */
export function ButtonDefault({
  text,
  children,
  variant = 'default',
  render,
  nativeButton,
  ...props
}: ButtonDefaultProps) {
  return (
    <Button
      variant={variant}
      render={render}
      nativeButton={nativeButton ?? (render ? false : true)}
      {...props}
    >
      {text || children}
    </Button>
  );
}
