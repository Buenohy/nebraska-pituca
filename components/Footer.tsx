import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import {
  ADDRESS_DISPLAY,
  EMAIL,
  FACEBOOK_URL,
  HOURS_DISPLAY,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  whatsappLink,
} from '@/lib/site';

/* Copy: docs/copy-deck.md (seção FOOTER). */

const PRODUTO_LINKS = [
  { label: 'Mamadeiras', href: '/produtos/#mamadeiras' },
  { label: 'Chupetas', href: '/produtos/#chupetas' },
  { label: 'Mordedores', href: '/produtos/#mordedores' },
  { label: 'Copos e Pratos', href: '/produtos/#copos-e-pratos' },
  { label: 'Acessórios', href: '/produtos/#acessorios' },
];

const INSTITUCIONAL_LINKS = [
  { label: 'Sobre', href: '/sobre' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contato', href: '/contato' },
];

const SELOS = [
  { src: '/selos/anvisa-aprovado.svg', alt: 'Selo: aprovado pela Anvisa' },
  {
    src: '/selos/inmetro-testado.svg',
    alt: 'Selo: testado por laboratórios credenciados pelo Inmetro',
  },
  { src: '/selos/bpa-free.svg', alt: 'Selo: livre de BPA' },
];

const linkClasses =
  'rounded-md text-pituca-white/85 transition-colors outline-none hover:text-pituca-secundary focus-visible:ring-2 focus-visible:ring-pituca-secundary/70';

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-sm font-semibold tracking-widest text-pituca-secundary uppercase">
      {children}
    </h2>
  );
}

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="w-full bg-pituca-navy text-pituca-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-12 lg:px-16">
        {/* Colunas */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.5fr]">
          {/* Marca */}
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              aria-label="Pituca — ir para a página inicial"
              className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-pituca-secundary/70"
            >
              <Image
                src="/pituca-logo-4x-background.png"
                width={160}
                height={160}
                alt="Logo Pituca"
                className="size-24 rounded-2xl object-cover sm:size-28"
              />
            </Link>
            <p className="font-heading text-lg font-medium text-pituca-white">
              Coisa de criança.<sup className="text-[0.6em]">®</sup>
            </p>
          </div>

          {/* Produtos */}
          <nav aria-label="Produtos" className="flex flex-col gap-3">
            <FooterHeading>Produtos</FooterHeading>
            <ul className="flex flex-col gap-2">
              {PRODUTO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Institucional */}
          <nav aria-label="Institucional" className="flex flex-col gap-3">
            <FooterHeading>Institucional</FooterHeading>
            <ul className="flex flex-col gap-2">
              {INSTITUCIONAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Atendimento */}
          <div className="flex flex-col gap-3">
            <FooterHeading>Atendimento</FooterHeading>
            <ul className="flex flex-col gap-2.5 text-sm sm:text-base">
              <li className="flex items-center gap-2.5">
                <FaWhatsapp
                  aria-hidden
                  className="size-4 shrink-0 text-pituca-secundary"
                />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  aria-hidden
                  className="size-4 shrink-0 text-pituca-secundary"
                />
                <a href={PHONE_TEL} className={linkClasses}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  aria-hidden
                  className="size-4 shrink-0 text-pituca-secundary"
                />
                <a href={`mailto:${EMAIL}`} className={linkClasses}>
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  aria-hidden
                  className="size-4 shrink-0 text-pituca-secundary"
                />
                <span className="text-pituca-white/85">{HOURS_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  aria-hidden
                  className="size-4 shrink-0 text-pituca-secundary"
                />
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClasses}
                >
                  {ADDRESS_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Seja um revendedor */}
        <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-pituca-white/5 p-6 ring-1 ring-pituca-white/10 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-1">
            <h2 className="font-heading text-xl font-medium text-pituca-white">
              Seja um revendedor
            </h2>
            <p className="max-w-xl text-sm text-pituca-white/85 sm:text-base">
              Vendemos no atacado para lojistas e distribuidores de todo o
              Brasil — é assim desde 1970.
            </p>
          </div>
          <a
            href={whatsappLink(
              'Olá! Tenho interesse em revender os produtos Pituca.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-pituca-secundary px-5 py-3 text-sm font-semibold text-pituca-navy transition-colors outline-none hover:bg-[#ffd04d] focus-visible:ring-2 focus-visible:ring-pituca-white/80"
          >
            <FaWhatsapp aria-hidden className="size-4" />
            Falar com o comercial no WhatsApp
          </a>
        </div>

        {/* Linha inferior: selos + Instagram + frase NEBRASKA + direitos */}
        <div className="mt-10 flex flex-col gap-6 border-t border-pituca-secundary/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <ul role="list" className="flex items-center gap-3">
              {SELOS.map((selo) => (
                <li key={selo.src}>
                  <Image
                    src={selo.src}
                    alt={selo.alt}
                    width={120}
                    height={120}
                    className="size-12"
                  />
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-5">
              {FACEBOOK_URL && (
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-sm ${linkClasses}`}
                >
                  <FaFacebook
                    aria-hidden
                    className="size-4 text-pituca-secundary"
                  />
                  Facebook
                </a>
              )}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm ${linkClasses}`}
              >
                <FaInstagram
                  aria-hidden
                  className="size-4 text-pituca-secundary"
                />
                @pitucababy
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-2 text-center text-sm text-pituca-white/85 sm:flex-row sm:text-start">
            <p>
              Coisa de criança.<sup className="text-[0.6em]">®</sup> desde
              1970. Pituca é uma marca{' '}
              <span className="font-semibold text-pituca-secundary">
                NEBRASKA
              </span>
              , fabricada no Ipiranga, em São Paulo.
            </p>
            <p className="shrink-0">
              © {ano} Nebraska — Todos os direitos reservados. Coisa de
              criança.® é marca registrada.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
