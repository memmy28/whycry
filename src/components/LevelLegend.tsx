import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import type { CryLevel } from '../cries/cry'
import { CHART_LEVELS } from './levelColors'

interface LevelLegendProps {
  /** Shown after the name of each level. */
  details?: Record<CryLevel, string>
  sx?: SxProps<Theme>
}

/** Explains the level colors of a chart. */
export function LevelLegend({ details, sx }: LevelLegendProps) {
  return (
    <Box
      component="ul"
      aria-label="Levels"
      sx={[
        {
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: 1.5,
          rowGap: 0.5,
          m: 0,
          mt: 1,
          p: 0,
          listStyle: 'none',
          fontSize: '0.75rem',
          lineHeight: 1.3,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {CHART_LEVELS.map(({ value, label, color }) => (
        <Box component="li" key={value} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box
            sx={{
              width: 14,
              height: 14,
              bgcolor: color,
              border: 2,
              borderColor: 'primary.main',
              borderRadius: '4px',
            }}
          />
          {details ? `${label}: ${details[value]}` : label}
        </Box>
      ))}
    </Box>
  )
}
