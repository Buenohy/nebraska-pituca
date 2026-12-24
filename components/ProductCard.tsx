'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappLink, type Product } from '@/lib/products';
import { PITUCA_EASE } from '@/lib/utils';

type ProductCardProps = {
  product: Product;
  /** Posição do card no grid, usada para escalonar a animação de entrada. */
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const reduceMotion = useReducedMotion();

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
      className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-pituca-white shadow-[0_8px_30px_rgba(20,156,223,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(20,156,223,0.22)]"
    >
      {product.destaque && (
        <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1 rounded-full bg-pituca-secundary px-3 py-1 text-xs font-bold text-pituca-quaternary shadow-sm">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Destaque
        </span>
      )}

      {/* As fotos têm fundo branco, então a "moldura" fica branca fixa de
          propósito (mesmo no tema escuro) para a foto não parecer recortada. */}
      <div className="m-4 mb-0 overflow-hidden rounded-3xl bg-white">
        <Image
          src={product.img}
          alt={product.nome}
          width={800}
          height={800}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
          className="aspect-square w-full object-contain p-4 transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-6 pt-4">
        <h3 className="text-lg font-bold leading-snug text-pituca-quaternary">
          {product.nome}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-pituca-tertiary">
          {product.descricao}
        </p>
        <a
          href={whatsappLink(product.nome)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${product.nome} pelo WhatsApp (abre em nova aba)`}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-pituca-secundary px-5 py-3 text-sm font-bold text-pituca-quaternary transition-[filter] duration-300 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary"
        >
          <FaWhatsapp className="size-4" aria-hidden="true" />
          Pedir pelo WhatsApp
        </a>
      </div>
    </motion.article>
  );
}
