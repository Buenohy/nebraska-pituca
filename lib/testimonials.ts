/**
 * Depoimentos exibidos na Home (seção "Amado pelas famílias").
 *
 * TODO: substituir por depoimentos reais autorizados — estes são
 * exemplos genéricos criados para o layout e NÃO devem ir ao ar
 * como se fossem clientes reais sem autorização do dono.
 */

export type Testimonial = {
  /** Texto do depoimento (1 a 2 frases curtas). */
  quote: string;
  /** Primeiro nome de quem assina. */
  name: string;
  /** Cidade/UF. */
  city: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'A mamadeira das 3 da manhã aqui de casa é Pituca: leve, fácil de lavar e a tampa não vaza na bolsa.',
    name: 'Mariana',
    city: 'São Paulo/SP',
  },
  {
    quote:
      'Minha mãe usava Pituca comigo — hoje eu uso com a minha filha. Confiança que passa de geração.',
    name: 'Camila',
    city: 'Guarulhos/SP',
  },
  {
    quote:
      'O mordedor de chaves salvou a fase dos primeiros dentes. Macio, leve e ela segura sozinha.',
    name: 'Juliana',
    city: 'Santo André/SP',
  },
];
