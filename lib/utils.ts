export { cn } from "cn"

/** Easing padrão da marca para animações calmas. */
export const PITUCA_EASE = [0.22, 1, 0.36, 1] as const

/** Link de texto padrão (royal, sublinha no hover, foco AA). */
export const TEXT_LINK_CLASSES =
  'rounded-md font-semibold text-pituca-primary underline-offset-4 transition-colors outline-none hover:text-pituca-quaternary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
