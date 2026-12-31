import type { CryLevel } from '../cries/cry'

/** The stronger the cry, the bigger the drop. */
export const LEVEL_DROP_WIDTHS: Record<CryLevel, number> = {
  teary: 32,
  light: 46,
  medium: 58,
  strong: 74,
}
