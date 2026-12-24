'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from 'cn';
import { PITUCA_EASE } from '@/lib/utils';

type ContactCardProps = {
  /** Nome do canal (ex.: "WhatsApp"). Vira o nome acessível do link. */
  title: string;
  /** Valor em destaque (ex.: "(11) 4506-9199"). */
  value?: string;
  /** Texto de apoio curto. */
  description?: string;
  /** Ícone já renderizado (ex.: <Phone className="size-6" />). */
  icon: React.ReactNode;
  /** Destino. Sem href o cartão é apenas informativo (ex.: horário). */
  href?: string;
  /** Abre em nova aba com rel seguro (links externos). */
  external?: boolean;
  /** Variante amarela de destaque (CTA secundário, texto marinho). */
  highlight?: boolean;
  /** Atraso da animação de entrada, em segundos (stagger). */
  delay?: number;
  className?: string;
};

export default function ContactCard({
  title,
  value,
  description,
  icon,
  href,
  external = false,
  highlight = false,
  delay = 0,
  className,
}: ContactCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: PITUCA_EASE }}
      className={cn(
        'group relative flex items-start gap-4 rounded-4xl border p-6 transition-all duration-300 sm:gap-5 sm:p-8',
        href && 'hover:-translate-y-1 motion-reduce:hover:translate-y-0',
        highlight
          ? 'border-pituca-secundary bg-pituca-secundary shadow-xl shadow-pituca-secundary/30 hover:shadow-pituca-secundary/40'
          : 'border-pituca-primary/10 bg-pituca-white shadow-lg shadow-pituca-primary/10 hover:shadow-xl hover:shadow-pituca-primary/15 dark:border-pituca-primary/25 dark:bg-pituca-quaternary/20',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-2xl sm:size-14',
          // O card destaque é amarelo FIXO nos 2 temas: texto/ícone em marinho
          // fixo (pituca-navy, 6,2:1) e vidro branco fixo, nunca tokens que
          // clareiam no tema escuro.
          highlight
            ? 'bg-white/60 text-pituca-navy'
            : 'bg-pituca-background-white text-pituca-primary dark:bg-pituca-primary/15',
        )}
      >
        {icon}
      </span>

      <div className="flex min-w-0 flex-col gap-1">
        <h3
          className={cn(
            'text-lg font-bold sm:text-xl',
            highlight
              ? 'text-pituca-navy'
              : 'text-pituca-quaternary dark:text-pituca-background-white',
          )}
        >
          {href ? (
            <a
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="outline-none after:absolute after:inset-0 after:rounded-4xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-pituca-primary"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {value && (
          <p
            className={cn(
              'font-semibold break-words',
              highlight ? 'text-pituca-navy' : 'text-pituca-primary',
            )}
          >
            {value}
          </p>
        )}

        {description && (
          <p
            className={cn(
              'text-sm leading-relaxed',
              highlight
                ? 'text-pituca-navy/90'
                : 'text-pituca-tertiary dark:text-pituca-background-white/70',
            )}
          >
            {description}
          </p>
        )}
      </div>

      {href && (
        <ArrowUpRight
          aria-hidden="true"
          className={cn(
            'absolute top-6 right-6 size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none',
            highlight ? 'text-pituca-navy/70' : 'text-pituca-primary/50',
          )}
        />
      )}
    </motion.article>
  );
}
