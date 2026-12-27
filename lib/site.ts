/**
 * Dados institucionais do site Pituca
 * -----------------------------------
 * Fonte única para URL, contatos e redes sociais. Navbar, Footer,
 * metadata, sitemap e as páginas internas importam DAQUI — não
 * duplique estes valores em outros arquivos.
 */

export const SITE_URL = 'https://pituca.com.br'; // TODO: confirmar domínio com o cliente
export const SITE_NAME = 'Pituca';

export const WHATSAPP_URL = 'https://wa.me/551145069199';
export const PHONE_DISPLAY = '(11) 4506-9199';
export const PHONE_TEL = 'tel:+551145069199';
export const EMAIL = 'contato@pituca.com.br';

export const ADDRESS_DISPLAY = 'Ipiranga — São Paulo/SP';
export const MAPS_URL = 'https://maps.app.goo.gl/PH52FSrAqDCgdULL9';
export const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Ipiranga%2C+S%C3%A3o+Paulo+-+SP&z=14&hl=pt-BR&output=embed';

export const HOURS_DISPLAY = 'Segunda a sexta, das 8h às 17h'; // TODO: confirmar horário com o cliente

export const INSTAGRAM_URL = 'https://www.instagram.com/pitucababy/';

/** Página do Facebook. null = o link não aparece no site. */
export const FACEBOOK_URL: string | null = null; // TODO: preencher quando o cliente passar a URL da página

/** Mensagem pré-preenchida dos CTAs de revenda (footer, FAQ, contato). */
export const REVENDA_MESSAGE =
  'Olá! Tenho interesse em revender os produtos Pituca.';

/** Mensagem pré-preenchida genérica dos links de atendimento do site. */
export const DUVIDA_MESSAGE =
  'Olá! Vim pelo site da Pituca e quero tirar uma dúvida.';

/** Mensagem pré-preenchida do CTA "Onde encontrar" (Home). */
export const REVENDEDOR_MESSAGE =
  'Olá! Vim pelo site da Pituca e quero encontrar um revendedor perto de mim.';

/** Link wa.me com mensagem pré-preenchida (urlencoded). */
export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
