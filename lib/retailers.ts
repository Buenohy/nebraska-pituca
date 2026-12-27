/**
 * Varejistas com logo autorizado — ponto de plugue (ver docs/mandato.md)
 * ----------------------------------------------------------------------
 * GATE de publicação, como em lib/testimonials.ts: com a lista vazia, a
 * seção "Onde encontrar" da Home mostra só texto + CTAs, sem logo de
 * terceiro. Quando o dono confirmar os varejistas E os direitos de uso
 * das logos, adicione cada um aqui (arquivo da logo em public/varejo/)
 * — a banda de logos volta sozinha, sem mexer na página.
 */
export type Retailer = {
  /** Nome da loja/rede — vira o `alt` da logo. */
  name: string;
  /** Caminho servido de public/, ex.: '/varejo/nome-da-loja.svg'. */
  logo: string;
};

// TODO: preencher quando o dono confirmar varejistas + direitos das logos.
export const retailers: Retailer[] = [];
