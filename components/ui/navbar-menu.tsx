'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export type NavItem = {
  href: string;
  label: string;
};

/**
 * Link do menu desktop com estado ativo e underline animado.
 * O underline compartilha um `layoutId`, então ele "desliza" entre os
 * itens quando a rota muda.
 */
export function NavbarLink({
  href,
  label,
  active,
}: NavItem & { active: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'relative rounded-lg px-3 py-2 text-sm transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        active
          ? 'font-semibold text-pituca-primary dark:text-foreground'
          : 'font-medium text-pituca-quaternary hover:text-pituca-primary dark:text-foreground/70 dark:hover:text-foreground',
      )}
    >
      {label}
      {active && (
        <motion.span
          aria-hidden
          layoutId="navbar-active-underline"
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 380, damping: 32 }
          }
          className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-pituca-secundary"
        />
      )}
    </Link>
  );
}

/**
 * Link grande do painel mobile. `onNavigate` fecha o painel ao tocar.
 */
export function MobileNavLink({
  href,
  label,
  active,
  onNavigate,
}: NavItem & { active: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex items-center justify-between rounded-2xl px-5 py-4 text-2xl font-semibold transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        active
          ? 'bg-pituca-background-white text-pituca-primary dark:bg-card dark:text-foreground'
          : 'text-pituca-quaternary hover:bg-pituca-background-white/60 dark:text-foreground/80 dark:hover:bg-card/60',
      )}
    >
      {label}
      {active && (
        <span aria-hidden className="size-2.5 rounded-full bg-pituca-secundary" />
      )}
    </Link>
  );
}
