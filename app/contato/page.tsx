import { Clock, Mail, MapPin, Phone, Store } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import ContactCard from '@/components/ContactCard';
import { pageMetadata } from '@/lib/metadata';
import {
  ADDRESS_DISPLAY,
  DUVIDA_MESSAGE,
  EMAIL,
  HOURS_DISPLAY,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  REVENDA_MESSAGE,
  whatsappLink,
} from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contato',
  description:
    'Fale com a Pituca: WhatsApp e telefone (11) 4506-9199 ou contato@pituca.com.br. Atendimento de segunda a sexta, das 8h às 17h. Ipiranga, São Paulo/SP.',
  path: '/contato',
});

export default function ContatoPage() {
  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden bg-linear-to-b from-pituca-background-white via-transparent to-transparent dark:from-pituca-quaternary/15">
      {/* Bolhas decorativas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 size-72 rounded-full bg-pituca-primary/10 blur-3xl" />
        <div className="absolute top-40 -right-28 size-80 rounded-full bg-pituca-secundary/15 blur-3xl" />
        <div className="absolute bottom-16 left-1/4 size-64 rounded-full bg-pituca-primary/5 blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-7xl flex-col gap-12 px-6 py-8 pb-24 sm:px-12 lg:px-16">
        <header className="mt-20 flex flex-col items-center gap-4 text-center motion-safe:animate-in motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
          <h1 className="font-heading text-4xl text-pituca-primary sm:text-5xl">
            Fale com a gente
          </h1>
          <p className="max-w-2xl text-lg text-pituca-tertiary">
            Sem formulário e sem espera no menu: escolha um canal e fale
            direto com a equipe Pituca.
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
            value={PHONE_DISPLAY}
            description="O caminho mais rápido: chame a gente e receba resposta em horário comercial."
            icon={<FaWhatsapp className="size-7" />}
            href={whatsappLink(DUVIDA_MESSAGE)}
            external
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <ContactCard
              title="Telefone"
              value={PHONE_DISPLAY}
              description="Prefere ligar? A gente atende em horário comercial."
              icon={<Phone className="size-6" />}
              href={PHONE_TEL}
              delay={0.1}
            />
            <ContactCard
              title="E-mail"
              value={EMAIL}
              description="Para o que pede mais detalhe: trocas, sugestões e parcerias."
              icon={<Mail className="size-6" />}
              href={`mailto:${EMAIL}`}
              delay={0.2}
            />
            {/* TODO: confirmar horário com o cliente (HOURS_DISPLAY, lib/site.ts) */}
            <ContactCard
              title="Horário de atendimento"
              value={HOURS_DISPLAY}
              description="Fora desse horário, a gente responde no próximo dia útil."
              icon={<Clock className="size-6" />}
              delay={0.3}
            />
            <ContactCard
              title="Revenda e atacado"
              value="Fale com o comercial"
              description="Vendemos no atacado para lojistas e distribuidores de todo o Brasil — é assim desde 1970."
              icon={<Store className="size-6" />}
              href={whatsappLink(REVENDA_MESSAGE)}
              external
              delay={0.4}
            />
          </div>
        </section>

        <section aria-labelledby="onde-estamos" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <h2
              id="onde-estamos"
              className="font-heading text-3xl text-pituca-primary sm:text-4xl"
            >
              Onde estamos
            </h2>
            <p className="text-lg text-pituca-tertiary">
              No Ipiranga, em São Paulo — o mesmo bairro desde 1970.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* lg:items-center: na linha do mapa o card estica até a altura
                do iframe; com o conteúdo centralizado ele preenche o cartão
                em vez de sobrar um vazio embaixo. */}
            <ContactCard
              title="Endereço"
              value={ADDRESS_DISPLAY}
              description="Toque e abra a rota no Google Maps."
              icon={<MapPin className="size-6" />}
              href={MAPS_URL}
              external
              className="lg:col-span-1 lg:items-center"
            />
            {/* O iframe usa h-full + min-h (não altura fixa): acompanha a
                altura da linha em qualquer largura/zoom, sem deixar faixa
                vazia dentro do cartão. O bg cobre o carregamento sem clarão
                branco no tema escuro. */}
            <div className="overflow-hidden rounded-4xl border border-pituca-primary/10 bg-pituca-white shadow-lg shadow-pituca-primary/10 lg:col-span-2 dark:border-pituca-primary/25 dark:bg-card">
              <iframe
                src={MAPS_EMBED_URL}
                title="Mapa do bairro Ipiranga, São Paulo/SP — região da Pituca"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 sm:min-h-[400px]"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
