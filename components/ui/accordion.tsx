'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from 'cn';

type WithClassName = { className?: string };

function Accordion({
  className,
  ...props
}: AccordionPrimitive.Root.Props & WithClassName) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    />
  );
}

function AccordionItem({
  className,
  ...props
}: AccordionPrimitive.Item.Props & WithClassName) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'rounded-3xl border border-pituca-primary/10 bg-pituca-white shadow-lg shadow-pituca-primary/5 transition-shadow duration-300 data-open:shadow-xl data-open:shadow-pituca-primary/10 dark:border-pituca-primary/25 dark:bg-pituca-quaternary/20',
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props & WithClassName) {
  return (
    <AccordionPrimitive.Header className="m-0">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left text-base font-semibold text-pituca-quaternary transition-colors outline-none select-none hover:text-pituca-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pituca-primary data-panel-open:text-pituca-primary sm:px-7 sm:py-5 sm:text-lg dark:text-pituca-background-white dark:data-panel-open:text-pituca-primary',
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-pituca-background-white text-pituca-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180 motion-reduce:transition-none dark:bg-pituca-primary/15"
        >
          <ChevronDown className="size-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props & WithClassName) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(
        'h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <div className="px-5 pb-5 text-base leading-relaxed text-pituca-tertiary sm:px-7 sm:pb-6 dark:text-pituca-background-white/75">
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
