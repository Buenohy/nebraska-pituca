/**
 * Depoimentos exibidos na Home (seção "Amado pelas famílias").
 *
 * GATE DE PUBLICAÇÃO: o array começa VAZIO de propósito — depoimento
 * fictício não vai ao ar. Com o array vazio a Home esconde os cards e
 * o heading "Amado pelas famílias" e mostra só a faixa de selos.
 *
 * TODO(dono): plugar os 3 depoimentos REAIS autorizados aqui (troca em
 * um lugar só — a seção da Home volta sozinha). Formato de cada item:
 *
 *   {
 *     // 1 a 2 frases curtas, na voz de quem usa:
 *     quote:
 *       'A mamadeira das 3 da manhã aqui de casa é Pituca: leve e a tampa não vaza na bolsa.',
 *     // Primeiro nome de quem assina (com autorização por escrito):
 *     name: 'Fulana',
 *     // Cidade/UF:
 *     city: 'São Paulo/SP',
 *   },
 */

export type Testimonial = {
  /** Texto do depoimento (1 a 2 frases curtas). */
  quote: string;
  /** Primeiro nome de quem assina. */
  name: string;
  /** Cidade/UF. */
  city: string;
};

export const testimonials: Testimonial[] = [];
