'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import {
  MobileNavLink,
  NavbarLink,
  type NavItem,
} from '@/components/ui/navbar-menu';
import { ModeToggle } from './dark-mode';
import { cn, PITUCA_EASE } from '@/lib/utils';

const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contato', label: 'Contato' },
];

export function Navbar({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  // Fecha o painel mobile ao navegar (ajuste durante o render, sem effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Esc fecha o painel e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // A11y do painel: ao abrir, foca o 1º link; Tab após o último item e
  // Shift+Tab antes do primeiro voltam ao botão (foco contido no menu).
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>('a[href]');
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        triggerRef.current?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Trava o scroll da página enquanto o painel está aberto.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    // top-9 = logo abaixo da AnnouncementBar (h-9); total do cabeçalho
    // fixo = --pituca-header-h (globals.css).
    <header className={cn('fixed inset-x-0 top-9 z-50', className)}>
      <div className="border-b border-pituca-primary/10 bg-pituca-white/80 backdrop-blur-md dark:border-border dark:bg-background/80">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Pituca — ir para a página inicial"
            className="shrink-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Image
              src="/pituca-logo-192.png"
              alt=""
              width={192}
              height={192}
              loading="eager"
              className="size-10 rounded-xl object-cover shadow-sm shadow-pituca-primary/20"
            />
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavbarLink
                key={item.href}
                {...item}
                active={isActive(item.href)}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ModeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              // Só aponta para o painel quando ele existe no DOM (HTML
              // estático sem painel não deve ter id órfão).
              aria-controls={open ? 'menu-mobile' : undefined}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-pituca-primary/15 text-pituca-primary transition-colors outline-none hover:bg-pituca-background-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden dark:border-border dark:text-foreground dark:hover:bg-card"
            >
              {open ? (
                <X aria-hidden className="size-5" />
              ) : (
                <Menu aria-hidden className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu principal"
            ref={panelRef}
            tabIndex={-1}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.3, ease: PITUCA_EASE }}
            className="fixed inset-x-0 top-(--pituca-header-h) bottom-0 overflow-y-auto bg-pituca-white/95 px-4 pt-6 pb-12 backdrop-blur-xl md:hidden dark:bg-background/95"
          >
            <ul className="mx-auto flex w-full max-w-7xl flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <MobileNavLink
                    {...item}
                    active={isActive(item.href)}
                    onNavigate={() => setOpen(false)}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center text-sm font-medium text-pituca-tertiary dark:text-muted-foreground">
              Coisa de criança.<sup>®</sup>
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
