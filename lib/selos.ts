/**
 * Selos de confiança da Pituca (badges próprios — NÃO são os logotipos
 * oficiais dos órgãos; validação jurídica pendente com o dono).
 * Fonte única: Footer e Testimonials importam DAQUI.
 */

export type Selo = {
  src: string;
  alt: string;
};

export const SELOS: Selo[] = [
  { src: '/selos/anvisa-aprovado.svg', alt: 'Selo: aprovado pela Anvisa' },
  {
    src: '/selos/inmetro-testado.svg',
    alt: 'Selo: testado por laboratórios credenciados pelo Inmetro',
  },
  { src: '/selos/bpa-free.svg', alt: 'Selo: livre de BPA' },
];
