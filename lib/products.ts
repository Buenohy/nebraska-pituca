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
 *  - descricao: 1 a 2 frases curtas
 *  - img:       caminho da foto dentro de /public (ex.: /produtos/minha-foto.jpg)
 *  - destaque:  opcional; `true` mostra o selo "Destaque" no card
 *
 * As fotos ficam em public/produtos/ — a origem de cada uma está em
 * public/produtos/FONTES.md (validar direitos antes de publicar).
 */

export const categorias = [
  'Mamadeiras',
  'Chupetas',
  'Mordedores',
  'Copos e Pratos',
  'Acessórios',
] as const;

export type Categoria = (typeof categorias)[number];

export type Product = {
  slug: string;
  nome: string;
  categoria: Categoria;
  descricao: string;
  img: string;
  destaque?: boolean;
};

export const products: Product[] = [
  // ——— Mamadeiras ———
  {
    slug: 'mamadeira-acint-london-azul-240ml',
    nome: 'Mamadeira Acint London Azul 240 ml',
    categoria: 'Mamadeiras',
    descricao:
      'Mamadeira leve da linha Acint, com bico e válvula de silicone que ajudam a reduzir as cólicas. Tampa protetora contra vazamentos e corpo com relevo Pituca.',
    img: '/produtos/mamadeira-acint-london-azul-240ml.jpg',
    destaque: true,
  },
  {
    slug: 'mamadeira-acint-london-rosa-240ml',
    nome: 'Mamadeira Acint London Rosa 240 ml',
    categoria: 'Mamadeiras',
    descricao:
      'A mesma mamadeira Acint London, agora em rosa translúcido. 240 ml na medida certa para acompanhar as mamadas do dia a dia, livre de BPA.',
    img: '/produtos/mamadeira-acint-london-rosa-240ml.jpg',
  },

  // ——— Chupetas ———
  {
    slug: 'chupeta-recem-nascido-azul-360',
    nome: 'Chupeta Recém-Nascido Azul',
    categoria: 'Chupetas',
    descricao:
      'Chupeta pensada para os primeiros meses: bico de silicone macio, escudo anatômico com furos de ventilação e argola fácil de segurar. Sem BPA.',
    img: '/produtos/chupeta-recem-nascido-azul-360.jpg',
  },
  {
    slug: 'chupeta-recem-nascido-rosa-360',
    nome: 'Chupeta Recém-Nascido Rosa',
    categoria: 'Chupetas',
    descricao:
      'A companheira dos primeiros sonos, em rosa. Silicone macio e leve, no tamanho certo para recém-nascidos, com a qualidade de mais de 50 anos da Pituca.',
    img: '/produtos/chupeta-recem-nascido-rosa-360.jpg',
    destaque: true,
  },
  {
    slug: 'chupeta-tamanho-2',
    nome: 'Chupeta Tamanho 2',
    categoria: 'Chupetas',
    descricao:
      'Para bebês que já cresceram um pouquinho: a chupeta Pituca no tamanho 2, com bico de silicone e escudo ventilado que acompanham essa nova fase.',
    img: '/produtos/chupeta-tamanho-2.svg',
  },

  // ——— Mordedores ———
  {
    slug: 'mordedor-london-chaves',
    nome: 'Mordedor Chaves (London)',
    categoria: 'Mordedores',
    descricao:
      'Um molho de chaves só do bebê! Texturas variadas que massageiam a gengiva e aliviam a chegada dos primeiros dentes. Atóxico e sem BPA.',
    img: '/produtos/mordedor-london-chaves.jpg',
    destaque: true,
  },
  {
    slug: 'mordedor-figuras-rosa',
    nome: 'Mordedor Figuras Rosa',
    categoria: 'Mordedores',
    descricao:
      'Mordedor com formato divertido e superfície texturizada para o bebê explorar com segurança. Material atóxico, indicado a partir dos 2 meses.',
    img: '/produtos/mordedor-figuras-rosa.jpg',
  },
  {
    slug: 'mordedor-urso-azul',
    nome: 'Mordedor Urso Azul',
    categoria: 'Mordedores',
    descricao:
      'O ursinho que vira alívio na fase da dentição: leve, macio e fácil de segurar com as mãozinhas. Atóxico e livre de BPA.',
    img: '/produtos/mordedor-urso-azul.png',
  },
  {
    slug: 'mordedor-elefante-azul',
    nome: 'Mordedor Elefante Azul',
    categoria: 'Mordedores',
    descricao:
      'Elefantinho com argola para morder, apertar e descobrir texturas. Massageia a gengiva e ainda diverte. Indicado para bebês a partir de 2 meses.',
    img: '/produtos/mordedor-elefante-azul.jpg',
  },

  // ——— Copos e Pratos ———
  {
    slug: 'copo-com-bico',
    nome: 'Copo com Bico',
    categoria: 'Copos e Pratos',
    descricao:
      'O copo de transição Pituca: bico macio e alças firmes para o bebê aprender a beber sozinho, com muito menos derramamento.',
    img: '/produtos/copo-com-bico.svg',
  },
  {
    slug: 'prato-infantil',
    nome: 'Prato Infantil',
    categoria: 'Copos e Pratos',
    descricao:
      'Prato de plástico resistente, leve e fácil de higienizar, no tamanho ideal para as primeiras papinhas e refeições da criança.',
    img: '/produtos/prato-infantil.svg',
  },

  // ——— Acessórios ———
  {
    slug: 'bico-mamadeira-826',
    nome: 'Bico de Mamadeira 826',
    categoria: 'Acessórios',
    descricao:
      'Bico de reposição em silicone, redondo e macio, fácil de higienizar e de encaixar. Mantém a mamadeira da família sempre pronta para o uso.',
    img: '/produtos/bico-mamadeira-826.jpg',
  },
  {
    slug: 'protetor-de-seios-silicone',
    nome: 'Protetor de Seios de Silicone',
    categoria: 'Acessórios',
    descricao:
      'Protetor discreto de silicone flexível para usar sob o sutiã, ajudando a proteger os seios durante o período de amamentação.',
    img: '/produtos/protetor-de-seios-silicone.jpg',
  },
  {
    slug: 'alfinete-seguranca-3-unidades',
    nome: 'Alfinete de Segurança (3 unidades)',
    categoria: 'Acessórios',
    descricao:
      'Um clássico Pituca: alfinetes com cabeça de ursinho e trava de segurança, em latão resistente à ferrugem. Cartela com 3 unidades.',
    img: '/produtos/alfinete-seguranca-3-unidades.jpg',
  },
];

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

/** WhatsApp oficial de atendimento (Nebraska / Pituca). */
export const WHATSAPP_NUMBER = '551145069199';

/** Link wa.me com mensagem pré-preenchida citando o produto. */
export function whatsappLink(nomeProduto?: string): string {
  const mensagem = nomeProduto
    ? `Olá! Vim pelo site da Pituca e gostaria de saber mais sobre: ${nomeProduto}`
    : 'Olá! Vim pelo site da Pituca e gostaria de saber mais sobre os produtos.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}
