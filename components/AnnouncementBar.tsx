'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PITUCA_EASE } from '@/lib/utils';

const MESSAGES = [
  'Desde 1970 ao lado das famílias brasileiras',
  'Aprovado pela Anvisa · Livre de BPA',
  'Testado por laboratórios credenciados pelo Inmetro',
];

const INTERVAL_MS = 5000;

/**
 * Faixa fixa de 36px (h-9) acima da Navbar, alternando mensagens de
 * confiança. Com prefers-reduced-motion a 1ª mensagem fica fixa; a
 * rotação também pausa com o ponteiro ou o foco sobre a faixa.
 * A altura participa de --pituca-header-h (globals.css).
 */
export function AnnouncementBar() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const rotating = !reduceMotion && !paused;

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
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-center overflow-hidden bg-pituca-navy px-4 text-center"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={message}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: PITUCA_EASE }}
          className="truncate text-xs font-semibold tracking-wide text-pituca-secundary sm:text-sm"
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
