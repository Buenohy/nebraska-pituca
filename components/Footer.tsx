import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pitucababy/',
    icon: FaInstagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: FaFacebookF,
  },
  {
    name: 'Whatsapp',
    href: 'https://wa.me/551145069199',
    icon: FaWhatsapp,
  },
];

const CONTACT_INFO = [
  {
    label: 'Telefone: (11) 4506-9199',
    href: 'tel:+551145069199',
    icon: Phone,
    isExternal: false,
  },
  {
    label: 'E-mail: contato@pituca.com.br',
    href: 'mailto:contato@pituca.com.br',
    icon: Mail,
    isExternal: false,
  },
  {
    label: 'Endereço: Ipiranga - São Paulo/SP',
    href: 'https://maps.app.goo.gl/PH52FSrAqDCgdULL9',
    icon: MapPin,
    isExternal: true,
  },
];

export default function Footer() {
  return (
    <footer className="flex flex-col bg-pituca-primary p-7 w-full h-fit">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-between">
        {/* Logo */}
        <div>
          <Image
            src="/pituca-logo-4x-background.png"
            width={200}
            height={200}
            alt="Logo Pituca"
            priority
          />
        </div>

        {/* Mapeamento das Redes Sociais */}
        <div className="flex flex-col gap-2 justify-start">
          {SOCIAL_LINKS.map((social) => {
            const IconComponent = social.icon;
            return (
              <div
                key={social.name}
                className="flex gap-2 items-center justify-center md:justify-start"
              >
                <IconComponent className="w-4 h-4 text-pituca-secundary" />
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pituca-white hover:text-pituca-secundary transition-colors"
                >
                  {social.name}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Mapeamento das Informações de Contato */}
        <div className="flex flex-col items-center md:items-start justify-center gap-2">
          {CONTACT_INFO.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <div
                key={contact.label}
                className="flex gap-2 items-center justify-center"
              >
                <IconComponent className="w-4 h-4 text-pituca-secundary" />
                {contact.isExternal ? (
                  <Link
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pituca-white hover:text-pituca-secundary transition-colors"
                  >
                    {contact.label}
                  </Link>
                ) : (
                  <a
                    href={contact.href}
                    className="text-pituca-white hover:text-pituca-secundary transition-colors"
                  >
                    {contact.label}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Direitos Reservados */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-4 border-t border-pituca-secundary/20">
        <p className="text-pituca-white text-sm">
          Pituca é uma empresa{' '}
          <span className="text-pituca-secundary font-semibold">NEBRASKA</span>.
        </p>
        <p className="text-pituca-white text-sm">
          Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
