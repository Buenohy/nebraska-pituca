'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { PITUCA_EASE } from '@/lib/utils';

const MESSAGES = [
  'Desde 1970 ao lado das famílias brasileiras',
  'Aprovado pela Anvisa · Livre de BPA',
  'Testado por laboratórios credenciados pelo Inmetro',
];

const INTERVAL_MS = 5000;

/**
 * Faixa fixa de 36px (h-9) acima da Navbar com mensagens de confiança.
 * WCAG 2.2.2: em ≥lg as 3 mensagens aparecem ESTÁTICAS lado a lado (nada
 * auto-atualiza; medido: não cabem em sm/md — 778px de texto). Abaixo de lg
 * a rotação tem botão de pausa/retomada, pausa com o ponteiro sobre a faixa
 * e respeita prefers-reduced-motion (1ª mensagem fixa, botão oculto).
 * A altura participa de --pituca-header-h (globals.css).
 */
export function AnnouncementBar() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [stopped, setStopped] = React.useState(false);

  const rotating = !reduceMotion && !paused && !stopped;

  React.useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % MESSAGES.length),
      INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [rotating]);

  const message = reduceMotion ? MESSAGES[0] : MESSAGES[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-center overflow-hidden bg-pituca-navy px-4 text-center"
    >
      {/* ≥lg: estático (sem rotação) */}
      <p className="hidden truncate text-sm font-semibold tracking-wide text-pituca-secundary lg:block">
        {MESSAGES.join(' · ')}
      </p>
      {/* <lg: uma mensagem por vez + botão de pausa (WCAG 2.2.2) */}
      <div className="flex min-w-0 items-center gap-1.5 lg:hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={message}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: PITUCA_EASE }}
            className="truncate text-xs font-semibold tracking-wide text-pituca-secundary"
          >
            {message}
          </motion.p>
        </AnimatePresence>
        {/* Com reduced-motion nada gira: o botão some via CSS (sem
            mismatch de hidratação). 28px ≥ alvo mínimo de 24px. */}
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-pressed={stopped}
          aria-label={
            stopped
              ? 'Retomar a troca automática de mensagens'
              : 'Pausar a troca automática de mensagens'
          }
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-pituca-secundary transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-pituca-secundary focus-visible:ring-offset-2 focus-visible:ring-offset-pituca-navy motion-reduce:hidden"
        >
          {stopped ? (
            <Play aria-hidden className="size-3.5" />
          ) : (
            <Pause aria-hidden className="size-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
