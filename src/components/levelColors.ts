import type { Theme } from '@mui/material/styles'
import { CRY_LEVELS, type CryLevel } from '../cries/cry'

/** The stronger the cry, the darker: how much of the dark color is mixed into the light one. */
const LEVEL_SHADES: Record<CryLevel, number> = { strong: 100, medium: 70, light: 38, teary: 0 }

/** The levels with their colors in charts, from the strongest to the weakest. */
export const CHART_LEVELS = CRY_LEVELS.toReversed().map(({ value, label }) => ({
  value,
  label,
  color: ({ palette }: Theme) =>
    `color-mix(in srgb, ${palette.primary.main} ${LEVEL_SHADES[value]}%, ${palette.secondary.main})`,
}))
