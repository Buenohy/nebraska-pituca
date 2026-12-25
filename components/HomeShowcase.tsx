'use client';

import * as React from 'react';
import Image from 'next/image';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { cn, PITUCA_EASE } from '@/lib/utils';

/**
 * Fade-in suave ao entrar na viewport (uma única vez).
 * Alvos SEMPRE definidos (como em ProductCard): com prefers-reduced-motion
 * a transição tem duração 0, mas o whileInView ainda restaura opacity: 1 —
 * nunca deixe o alvo undefined, senão quem tem RM fica preso em opacity: 0
 * (o build estático emite o estado inicial com useReducedMotion() = false).
 * NÃO usar no conteúdo above-the-fold: lá o padrão é CSS (motion-safe:
 * animate-in), que pinta antes da hidratação.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease: PITUCA_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Número com contagem animada quando entra na viewport.
 * SSR e leitores de tela recebem o valor final direto.
 */
export function StatValue({
  from = 0,
  to,
  suffix = '',
  grouped = false,
  className,
}: {
  from?: number;
  to: number;
  suffix?: string;
  grouped?: boolean;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = React.useState(to);

  const format = React.useCallback(
    (n: number) =>
      grouped ? Math.round(n).toLocaleString('pt-BR') : String(Math.round(n)),
    [grouped],
  );

  React.useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(from, to, {
      duration: 1.6,
      ease: PITUCA_EASE,
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, from, to]);

  return (
    <span ref={ref} className={className}>
      {/* select-none: evita texto duplicado ao selecionar/copiar — quem
          entra na seleção é só o sr-only com o valor final. */}
      <span aria-hidden className="select-none">
        {format(value)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(to)}
        {suffix}
      </span>
    </span>
  );
}

/**
 * Visual do hero da Home: foto real de produto recortada em círculo,
 * flutuando suavemente, com o selo "Desde 1970" orbitando a borda.
 * Com prefers-reduced-motion tudo fica estático (selo no topo).
 */
export function HeroShowcase({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn('relative mx-auto w-full max-w-[26rem] p-8', className)}>
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative aspect-square"
      >
        {/* Anel pontilhado decorativo (trilha do selo) */}
        <div
          aria-hidden
          className="absolute -inset-7 rounded-full border-2 border-dashed border-pituca-sky/35"
        />
        {/* Foto do produto em círculo com borda suave e sombra azulada */}
        <div className="relative size-full overflow-hidden rounded-full border-[10px] border-pituca-white bg-pituca-white shadow-[0_32px_80px_-16px] shadow-pituca-sky/50 dark:border-card dark:bg-card dark:shadow-black/40">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 639px) 80vw, 416px"
            preload
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        {/* Selo "Desde 1970" orbitando (decorativo: o texto já está no pill do hero) */}
        <div aria-hidden className="pointer-events-none absolute -inset-7">
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              >
                <span className="inline-block rounded-full bg-pituca-secundary px-4 py-1.5 font-heading text-sm font-semibold whitespace-nowrap text-pituca-navy shadow-lg shadow-pituca-primary/20 ring-4 ring-pituca-white dark:ring-card">
                  Desde 1970
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
