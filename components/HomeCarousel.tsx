'use client';

import * as React from 'react';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn, PITUCA_EASE } from '@/lib/utils';

const AUTOPLAY_DELAY_MS = 6000;

const SLIDES = [
  {
    src: '/home-01.jpg',
    alt: 'Bebê sorridente deitado de bruços sobre um lençol branco',
    preload: true,
  },
  {
    src: '/card-home.jpg',
    alt: 'Mão de um adulto segurando com carinho a mãozinha de um bebê',
    preload: false,
  },
];

const controlClasses =
  'pointer-events-auto inline-flex items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/70';

/**
 * Carrossel do hero da Home: autoplay pausável (respeita
 * prefers-reduced-motion), setas, dots e rótulos acessíveis.
 */
export default function HomeCarousel({ className }: { className?: string }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selected, setSelected] = React.useState(0);
  const [userIntent, setUserIntent] = React.useState<boolean | null>(null);
  const reduceMotion = useReducedMotion();

  // Autoplay: intenção explícita do usuário vence; sem ela, segue prefers-reduced-motion.
  const playing = !!api && (userIntent ?? !reduceMotion);

  const [autoplay] = React.useState(() =>
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      playOnInit: false,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  // Mantém o dot ativo em sincronia com o slide visível.
  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api]);

  // O estado `playing` comanda o plugin.
  React.useEffect(() => {
    if (!api) return;
    if (playing) autoplay.play();
    else autoplay.stop();
  }, [api, autoplay, playing]);

  // Com movimento reduzido, a troca de slide é instantânea (jump).
  const jump = !!reduceMotion;

  return (
    <div className={cn('relative', className)}>
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        plugins={[autoplay]}
        aria-label="Destaques da Pituca"
        className="overflow-hidden rounded-4xl border border-pituca-white/70 shadow-xl shadow-pituca-primary/15 dark:border-border"
      >
        <CarouselContent aria-live={playing ? 'off' : 'polite'}>
          {SLIDES.map((slide, index) => (
            <CarouselItem
              key={slide.src}
              aria-label={`Slide ${index + 1} de ${SLIDES.length}`}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1023px) 92vw, (max-width: 1279px) 44vw, 560px"
                  preload={slide.preload}
                  className="object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Setas */}
        <button
          type="button"
          onClick={() => api?.scrollPrev(jump)}
          aria-label="Slide anterior"
          className={cn(
            controlClasses,
            'absolute top-1/2 left-3 size-10 -translate-y-1/2 bg-pituca-white/85 text-pituca-quaternary shadow-md backdrop-blur-sm hover:bg-pituca-white dark:bg-background/80 dark:text-foreground dark:hover:bg-background',
          )}
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => api?.scrollNext(jump)}
          aria-label="Próximo slide"
          className={cn(
            controlClasses,
            'absolute top-1/2 right-3 size-10 -translate-y-1/2 bg-pituca-white/85 text-pituca-quaternary shadow-md backdrop-blur-sm hover:bg-pituca-white dark:bg-background/80 dark:text-foreground dark:hover:bg-background',
          )}
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>

        {/* Dots */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-pituca-quaternary/40 px-3 py-2 backdrop-blur-sm">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => api?.scrollTo(index, jump)}
                aria-label={`Ir para o slide ${index + 1}`}
                aria-current={selected === index ? 'true' : undefined}
                className={cn(
                  controlClasses,
                  'h-2.5 transition-all',
                  selected === index
                    ? 'w-6 bg-pituca-white'
                    : 'w-2.5 bg-pituca-white/60 hover:bg-pituca-white/90',
                )}
              />
            ))}
          </div>
        </div>

        {/* Pausar/retomar autoplay */}
        <button
          type="button"
          onClick={() => setUserIntent(!playing)}
          aria-label={
            playing
              ? 'Pausar a troca automática de fotos'
              : 'Retomar a troca automática de fotos'
          }
          className={cn(
            controlClasses,
            'absolute right-3 bottom-3 size-9 bg-pituca-quaternary/40 text-pituca-white backdrop-blur-sm hover:bg-pituca-quaternary/60',
          )}
        >
          {playing ? (
            <Pause aria-hidden className="size-4" />
          ) : (
            <Play aria-hidden className="size-4" />
          )}
        </button>
      </Carousel>
    </div>
  );
}

/**
 * Fade-in suave ao entrar na viewport (uma única vez).
 * Com prefers-reduced-motion o conteúdo aparece sem animação.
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
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: PITUCA_EASE }}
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
      <span aria-hidden>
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
