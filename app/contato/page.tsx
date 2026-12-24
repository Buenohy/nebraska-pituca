import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ContactCard from '@/components/ContactCard';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com a Pituca pelo WhatsApp, telefone (11) 4506-9199 ou e-mail contato@pituca.com.br. Atendimento de segunda a sexta, das 8h às 17h. Ipiranga — São Paulo/SP.',
};

const WHATSAPP_URL = 'https://wa.me/551145069199';
const MAPS_URL = 'https://maps.app.goo.gl/PH52FSrAqDCgdULL9';
const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Ipiranga%2C+S%C3%A3o+Paulo+-+SP&z=14&hl=pt-BR&output=embed';

export default function ContatoPage() {
  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden bg-gradient-to-b from-pituca-background-white via-transparent to-transparent dark:from-pituca-quaternary/15">
      {/* Bolhas decorativas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 size-72 rounded-full bg-pituca-primary/10 blur-3xl" />
        <div className="absolute top-40 -right-28 size-80 rounded-full bg-pituca-secundary/15 blur-3xl" />
        <div className="absolute bottom-16 left-1/4 size-64 rounded-full bg-pituca-primary/5 blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-7xl flex-col gap-12 px-6 py-8 pb-24 sm:px-12 lg:px-16">
        <header className="mt-20 flex flex-col items-center gap-4 text-center motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <h1 className="text-4xl font-bold text-pituca-primary sm:text-5xl">
            Fale com a gente
          </h1>
          <p className="max-w-2xl text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
            Atendimento direto, sem formulários: escolha o canal que preferir e
            fale agora com a equipe Pituca.
          </p>
        </header>

        <section
          aria-labelledby="canais-de-atendimento"
          className="flex flex-col gap-6"
        >
          <h2 id="canais-de-atendimento" className="sr-only">
            Canais de atendimento
          </h2>

          {/* WhatsApp em destaque */}
          <ContactCard
            highlight
            title="WhatsApp"
            value="(11) 4506-9199"
            description="Nosso canal mais rápido: chame a equipe e receba resposta em horário comercial."
            icon={<FaWhatsapp className="size-7" />}
            href={WHATSAPP_URL}
            external
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ContactCard
              title="Telefone"
              value="(11) 4506-9199"
              description="Ligue para o nosso atendimento em horário comercial."
              icon={<Phone className="size-6" />}
              href="tel:+551145069199"
              delay={0.1}
            />
            <ContactCard
              title="E-mail"
              value="contato@pituca.com.br"
              description="Para dúvidas detalhadas, trocas, sugestões e parcerias."
              icon={<Mail className="size-6" />}
              href="mailto:contato@pituca.com.br"
              delay={0.2}
            />
            {/* TODO: confirmar horário com o cliente */}
            <ContactCard
              title="Horário de atendimento"
              value="Segunda a sexta, das 8h às 17h"
              description="Mensagens fora desse horário são respondidas no próximo dia útil."
              icon={<Clock className="size-6" />}
              delay={0.3}
            />
          </div>
        </section>

        <section aria-labelledby="onde-estamos" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <h2
              id="onde-estamos"
              className="text-3xl font-bold text-pituca-primary"
            >
              Onde estamos
            </h2>
            <p className="text-lg text-pituca-tertiary dark:text-pituca-background-white/75">
              Estamos no Ipiranga, em São Paulo/SP — o mesmo bairro desde 1970.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <ContactCard
              title="Endereço"
              value="Ipiranga — São Paulo/SP"
              description="Toque para abrir a rota no Google Maps."
              icon={<MapPin className="size-6" />}
              href={MAPS_URL}
              external
              className="lg:col-span-1"
            />
            <div className="overflow-hidden rounded-4xl border border-pituca-primary/10 shadow-lg shadow-pituca-primary/10 lg:col-span-2 dark:border-pituca-primary/25">
              <iframe
                src={MAPS_EMBED_URL}
                title="Mapa do bairro Ipiranga, São Paulo/SP — região da Pituca"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[400px]"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
