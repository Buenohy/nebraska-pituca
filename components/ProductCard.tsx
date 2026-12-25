'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, Star } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { IDADE_CHIPS, whatsappProductLink, type Product } from '@/lib/products';
import { PITUCA_EASE } from '@/lib/utils';

/**
 * Selos do card. "Novo" usa o vermelho como borda/acento (texto marinho sobre
 * branco, 9,9:1) porque branco sobre #E23B22 reprova no AA (4,3:1).
 */
const BADGE: Record<
  NonNullable<Product['badge']>,
  { label: string; icon: typeof Star; className: string; iconClassName: string }
> = {
  'mais-vendido': {
    label: 'Mais vendido',
    icon: Star,
    className: 'bg-pituca-secundary text-pituca-navy',
    iconClassName: 'text-pituca-navy',
  },
  novo: {
    label: 'Novo',
    icon: Sparkles,
    className: 'border-2 border-pituca-red bg-white text-pituca-navy',
    iconClassName: 'text-pituca-red',
  },
};

type ProductCardProps = {
  product: Product;
  /** Posição do card no grid, usada para escalonar a animação de entrada. */
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const reduceMotion = useReducedMotion();

  const chip = product.idade ? IDADE_CHIPS[product.idade] : undefined;
  const badge = product.badge ? BADGE[product.badge] : undefined;

  return (
    <motion.article
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.6,
        ease: PITUCA_EASE,
        delay: (index % 3) * 0.1,
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-pituca-white shadow-lg shadow-pituca-sky/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-pituca-sky/20"
    >
      {badge && (
        <span
          className={`absolute left-5 top-5 z-10 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${badge.className}`}
        >
          <badge.icon
            className={`size-3.5 ${badge.iconClassName}`}
            aria-hidden="true"
          />
          {badge.label}
        </span>
      )}

      {chip && (
        <span
          className={`absolute right-5 top-5 z-10 inline-flex items-center rounded-full px-3 py-1 text-xs font-bold shadow-sm ${chip.className}`}
        >
          {chip.label}
        </span>
      )}

      {/* As fotos têm fundo branco, então a "moldura" fica branca fixa de
          propósito (mesmo no tema escuro) para a foto não parecer recortada. */}
      <div className="m-4 mb-0 overflow-hidden rounded-3xl bg-white">
        <div className="relative transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.04]">
          <Image
            src={product.img}
            alt={product.nome}
            width={800}
            height={800}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className={`aspect-square w-full object-contain p-4 ${
              product.img2
                ? 'transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-0'
                : ''
            }`}
          />
          {product.img2 && (
            <Image
              src={product.img2}
              alt=""
              aria-hidden="true"
              width={800}
              height={800}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
              className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-hover:opacity-100"
            />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-pituca-primary">
          {product.categoria}
        </p>
        <h3 className="font-heading text-lg leading-snug text-pituca-quaternary">
          {product.nome}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-pituca-tertiary">
          {product.descricao}
        </p>
        <a
          href={whatsappProductLink(product.nome)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${product.nome} pelo WhatsApp (abre em nova aba)`}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-pituca-secundary px-5 py-3 text-sm font-bold text-pituca-navy transition-colors duration-300 outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--secondary-foreground)_8%)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <FaWhatsapp className="size-4" aria-hidden="true" />
          Pedir pelo WhatsApp
        </a>
      </div>
    </motion.article>
  );
}
