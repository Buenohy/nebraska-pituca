/**
 * Catálogo de produtos Pituca
 * ---------------------------
 * Este arquivo é a única fonte de dados da página /produtos.
 *
 * Para ADICIONAR um produto, copie um bloco `{ ... },` dentro de `products`
 * e ajuste os campos:
 *  - slug:      identificador único, só letras minúsculas, números e hífens
 *               (vira o nome do arquivo da foto e pode virar URL)
 *  - nome:      nome comercial exibido no card
 *  - categoria: uma das opções de `categorias` (copie exatamente igual)
 *  - descricao: 1 a 2 frases curtas (texto oficial: docs/copy-deck.md, seção 4.3)
 *  - img:       caminho da foto dentro de /public (ex.: /produtos/minha-foto.jpg)
 *  - img2:      opcional; 2ª foto REAL do mesmo produto (outro ângulo) — o card
 *               faz crossfade no hover. Só preencha se o arquivo existir.
 *  - idade:     opcional; faixa etária indicada ('0-6m' | '6-18m' | '18m+') —
 *               vira o chip colorido do card. Omita quando não fizer sentido
 *               (ex.: itens para a mãe, como o protetor de seios).
 *  - badge:     opcional; 'mais-vendido' (selo amarelo) ou 'novo' (selo com
 *               borda vermelha). Use com parcimônia: 2 a 3 cards no máximo.
 *
 * As fotos ficam em public/produtos/ — a origem de cada uma está em
 * docs/FONTES-fotos-produtos.md (validar direitos antes de publicar).
 */

import { whatsappLink as siteWhatsappLink } from '@/lib/site';

export const categorias = [
  'Mamadeiras',
  'Chupetas',
  'Mordedores',
  'Copos e Pratos',
  'Acessórios',
] as const;

export type Categoria = (typeof categorias)[number];

/** Faixas etárias exibidas nos chips do card e no guia do FAQ. */
export type Idade = '0-6m' | '6-18m' | '18m+';

export type ProductBadge = 'novo' | 'mais-vendido';

export type Product = {
  slug: string;
  nome: string;
  categoria: Categoria;
  descricao: string;
  img: string;
  /** 2ª foto real para o crossfade do hover — só quando o arquivo existe. */
  img2?: string;
  /** Faixa etária indicada — chip colorido no canto do card. */
  idade?: Idade;
  /** Selo do card: "Mais vendido" (amarelo) ou "Novo" (borda vermelha). */
  badge?: ProductBadge;
};

/**
 * Convenção de cor por faixa etária (chips do card de produto e do guia do
 * FAQ). Hex fixo de propósito: os chips flutuam sobre fundos claros fixos,
 * iguais nos 2 temas. Pares conferidos ≥ AA: céu/amarelo + #0B2A52
 * (5,7 / 8,9), royal #256FC1 + branco (5,1 — o royal puro #2E7FD8 reprova).
 */
export const IDADE_CHIPS: Record<Idade, { label: string; className: string }> =
  {
    '0-6m': { label: '0–6 meses', className: 'bg-[#35AEEB] text-[#0B2A52]' },
    '6-18m': { label: '6–18 meses', className: 'bg-[#FFC31F] text-[#0B2A52]' },
    '18m+': { label: '18+ meses', className: 'bg-[#256FC1] text-white' },
  };

export const products: Product[] = [
  // ——— Mamadeiras ———
  {
    slug: 'mamadeira-acint-london-azul-240ml',
    nome: 'Mamadeira Acint London Azul 240 ml',
    categoria: 'Mamadeiras',
    descricao:
      'Bico e válvula de silicone que ajudam a reduzir as cólicas, nos 240 ml certos para as mamadas do dia a dia. Tampa contra vazamentos para viver na bolsa, corpo leve e livre de BPA.',
    img: '/produtos/mamadeira-acint-london-azul-240ml.jpg',
    idade: '0-6m',
    badge: 'mais-vendido',
  },
  {
    slug: 'mamadeira-acint-london-rosa-240ml',
    nome: 'Mamadeira Acint London Rosa 240 ml',
    categoria: 'Mamadeiras',
    descricao:
      'A mesma Acint London que ajuda a reduzir as cólicas, agora em rosa translúcido que deixa ver a medida. Livre de BPA, com tampa contra vazamentos — pronta para casa e para a rua.',
    img: '/produtos/mamadeira-acint-london-rosa-240ml.jpg',
    idade: '0-6m',
  },

  // ——— Chupetas ———
  {
    slug: 'chupeta-recem-nascido-azul-360',
    nome: 'Chupeta Recém-Nascido Azul',
    categoria: 'Chupetas',
    descricao:
      'Feita para os primeiros meses: bico de silicone macio e escudo anatômico com furos que deixam a pele respirar. A argola facilita pegar e devolver — inclusive no escuro, de madrugada.',
    img: '/produtos/chupeta-recem-nascido-azul-360.jpg',
    idade: '0-6m',
  },
  {
    slug: 'chupeta-recem-nascido-rosa-360',
    nome: 'Chupeta Recém-Nascido Rosa',
    categoria: 'Chupetas',
    descricao:
      'A companheira dos primeiros sonos, no tamanho certo para recém-nascidos. Silicone macio, leve e livre de BPA, com escudo ventilado que respeita a pele delicada.',
    img: '/produtos/chupeta-recem-nascido-rosa-360.jpg',
    idade: '0-6m',
    badge: 'mais-vendido',
  },
  {
    slug: 'chupeta-tamanho-2',
    nome: 'Chupeta Tamanho 2',
    categoria: 'Chupetas',
    descricao:
      'Para o bebê que cresceu e pede um bico maior: o tamanho 2 acompanha a nova fase sem mudar o que já funcionava. Escudo ventilado, silicone macio e a mesma segurança certificada.',
    img: '/produtos/chupeta-tamanho-2.svg',
    idade: '6-18m',
  },

  // ——— Mordedores ———
  {
    slug: 'mordedor-london-chaves',
    nome: 'Mordedor Chaves (London)',
    categoria: 'Mordedores',
    descricao:
      'Um molho de chaves que o bebê pode chamar de seu: cada chave tem uma textura diferente para massagear a gengiva na chegada dos primeiros dentes. Material atóxico e livre de BPA.',
    img: '/produtos/mordedor-london-chaves.jpg',
    idade: '6-18m',
    badge: 'mais-vendido',
  },
  {
    slug: 'mordedor-figuras-rosa',
    nome: 'Mordedor Figuras Rosa',
    categoria: 'Mordedores',
    descricao:
      'Formas divertidas e superfície texturizada para o bebê morder, apertar e explorar. Material atóxico, indicado a partir dos 2 meses.',
    img: '/produtos/mordedor-figuras-rosa.jpg',
    idade: '6-18m',
  },
  {
    slug: 'mordedor-urso-azul',
    nome: 'Mordedor Urso Azul',
    categoria: 'Mordedores',
    descricao:
      'O ursinho que alivia a fase da dentição: macio nos pontos certos e leve o bastante para o bebê segurar sozinho. Atóxico e livre de BPA.',
    img: '/produtos/mordedor-urso-azul.png',
    idade: '6-18m',
  },
  {
    slug: 'mordedor-elefante-azul',
    nome: 'Mordedor Elefante Azul',
    categoria: 'Mordedores',
    descricao:
      'Elefante com argola para morder, apertar e girar — texturas que massageiam a gengiva enquanto divertem. Atóxico, indicado a partir dos 2 meses.',
    img: '/produtos/mordedor-elefante-azul.jpg',
    idade: '6-18m',
  },

  // ——— Copos e Pratos ———
  {
    slug: 'copo-com-bico',
    nome: 'Copo com Bico',
    categoria: 'Copos e Pratos',
    descricao:
      'O primeiro copo de gente grande: bico macio para a transição da mamadeira e alças firmes para o bebê treinar beber sozinho. Menos derramamento, mais autonomia.',
    img: '/produtos/copo-com-bico.svg',
    idade: '6-18m',
  },
  {
    slug: 'prato-infantil',
    nome: 'Prato Infantil',
    categoria: 'Copos e Pratos',
    descricao:
      'No tamanho certo das primeiras papinhas, leve de levar à mesa e resistente a quedas — porque elas vão acontecer. Fácil de lavar no dia a dia.',
    img: '/produtos/prato-infantil.svg',
    idade: '18m+',
  },

  // ——— Acessórios ———
  {
    slug: 'bico-mamadeira-826',
    nome: 'Bico de Mamadeira 826',
    categoria: 'Acessórios',
    descricao:
      'O bico de reposição que mantém a mamadeira da família sempre pronta: silicone redondo e macio, fácil de encaixar. Higienize como o original e troque a cada 2 meses de uso.',
    img: '/produtos/bico-mamadeira-826.jpg',
    idade: '0-6m',
  },
  {
    slug: 'protetor-de-seios-silicone',
    nome: 'Protetor de Seios de Silicone',
    categoria: 'Acessórios',
    descricao:
      'Silicone flexível e discreto para usar sob o sutiã, protegendo os seios durante a amamentação. Conforto para a mãe nos dias em que tudo está mais sensível.',
    img: '/produtos/protetor-de-seios-silicone.jpg',
  },
  {
    slug: 'alfinete-seguranca-3-unidades',
    nome: 'Alfinete de Segurança (3 unidades)',
    categoria: 'Acessórios',
    descricao:
      'O clássico que atravessa gerações: cabeça de ursinho e trava que mantém a ponta longe do bebê. Latão resistente à ferrugem, cartela com 3 unidades.',
    img: '/produtos/alfinete-seguranca-3-unidades.jpg',
  },
];

/**
 * Intro de 1 frase exibida sob o título de cada categoria em /produtos
 * (texto oficial: docs/copy-deck.md, seção 4.2).
 */
export const categoriaIntros: Record<Categoria, string> = {
  Mamadeiras:
    'Leves, livres de BPA e com válvula que ajuda a reduzir as cólicas — para mamadas tranquilas a qualquer hora, inclusive às 3 da manhã.',
  Chupetas:
    'Silicone macio, escudo ventilado e o tamanho certo para cada fase — do primeiro sono do recém-nascido em diante.',
  Mordedores:
    'Texturas que massageiam a gengiva e ocupam o bebê na chegada dos primeiros dentes — tudo atóxico e no peso certo para mãos pequenas.',
  'Copos e Pratos':
    'Para a fase do "eu sozinho": leves, resistentes a quedas e fáceis de lavar.',
  Acessórios:
    'Os coadjuvantes que seguram a rotina: bico de reposição, proteção para amamentar e clássicos que atravessam gerações.',
};

/** Âncoras das seções de categoria na página /produtos (sem acentos). */
const categoriaIds: Record<Categoria, string> = {
  Mamadeiras: 'mamadeiras',
  Chupetas: 'chupetas',
  Mordedores: 'mordedores',
  'Copos e Pratos': 'copos-e-pratos',
  Acessórios: 'acessorios',
};

export function categoriaId(categoria: Categoria): string {
  return categoriaIds[categoria];
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategoria(categoria: Categoria): Product[] {
  return products.filter((p) => p.categoria === categoria);
}

/**
 * Link wa.me do catálogo com a mensagem pré-preenchida do copy deck (4.6).
 * A montagem da URL vive em lib/site.ts (fonte única dos contatos); aqui só
 * entra o texto — com produto, o dois-pontos no fim evita problema de gênero.
 * Recebe o NOME do produto (diferente de whatsappLink de '@/lib/site', que
 * recebe a mensagem pronta — por isso o nome distinto).
 */
export function whatsappProductLink(nomeProduto?: string): string {
  const mensagem = nomeProduto
    ? `Olá! Vim pelo site da Pituca e quero saber mais sobre: ${nomeProduto}`
    : 'Olá! Vim pelo site da Pituca e quero saber mais sobre os produtos.';
  return siteWhatsappLink(mensagem);
}
