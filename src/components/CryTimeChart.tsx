import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { MoonStarsIcon, SunDimIcon, SunHorizonIcon, SunIcon, type Icon } from '@phosphor-icons/react'
import { CRY_TIMES, type CryTime } from '../cries/cry'
import type { TimeCounts } from '../cries/evaluation'
import { EVALUATION_TITLES } from '../cries/evaluationSections'

const PLOT_HEIGHT = 190
/** Lower than the highest bar, which sticks out of the sky. */
const ARC_HEIGHT = 140
const SYMBOL_SIZE = 32

const SYMBOLS: Record<CryTime, Icon> = {
  morning: SunHorizonIcon,
  noon: SunIcon,
  afternoon: SunDimIcon,
  evening: SunHorizonIcon,
  night: MoonStarsIcon,
}

/** How high the arc is above the middle of a column. */
function getArcHeight(index: number) {
  // From -1 at the left end of the arc to 1 at the right end
  const x = ((index + 0.5) / CRY_TIMES.length) * 2 - 1
  return ARC_HEIGHT * Math.sqrt(1 - x * x)
}

/** A bar for each time of day, in front of the sun's way across the sky. */
export function CryTimeChart({ counts }: { counts: TimeCounts }) {
  const highest = Math.max(1, ...CRY_TIMES.map(({ value }) => counts[value]))

  return (
    <Box component="section" aria-labelledby="cry-time-chart" sx={{ mt: 4 }}>
      <Typography variant="h2" id="cry-time-chart" gutterBottom>
        {EVALUATION_TITLES.times}
      </Typography>
      <Box sx={{ fontSize: '0.75rem', lineHeight: 1.3 }}>
        <Box sx={{ position: 'relative' }}>
          <Box
            sx={{
              position: 'absolute',
              insetInline: 0,
              top: PLOT_HEIGHT - ARC_HEIGHT,
              height: ARC_HEIGHT,
              border: '2px dashed',
              borderBottom: 0,
              borderColor: ({ palette }) =>
                `color-mix(in srgb, ${palette.primary.main} 50%, transparent)`,
              borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
              bgcolor: ({ palette }) =>
                `color-mix(in srgb, ${palette.secondary.main} 40%, transparent)`,
            }}
          />
          <Box
            component="ul"
           
            sx={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: `repeat(${CRY_TIMES.length}, 1fr)`,
              m: 0,
              p: 0,
              listStyle: 'none',
              textAlign: 'center',
            }}
          >
            {CRY_TIMES.map(({ value, label }, index) => {
              const SymbolIcon = SYMBOLS[value]
              const night = value === 'night'
              return (
                <Box component="li" key={value}>
                  <Box
                    sx={{
                      position: 'relative',
                      height: PLOT_HEIGHT,
                      // Together these are the baseline
                      borderBottom: 2,
                      borderColor: 'primary.main',
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        // Wider than the symbol, so the end of the bar is never hidden
                        insetInline: '14%',
                        bottom: 0,
                        height: `${(counts[value] / highest) * 100}%`,
                        bgcolor: 'primary.main',
                        borderRadius: '6px 6px 0 0',
                      }}
                    />
                    <Box
                      aria-hidden
                      sx={{
                        position: 'absolute',
                        left: `calc(50% - ${SYMBOL_SIZE / 2}px)`,
                        bottom: getArcHeight(index) - SYMBOL_SIZE / 2,
                        display: 'grid',
                        placeItems: 'center',
                        width: SYMBOL_SIZE,
                        height: SYMBOL_SIZE,
                        border: 2,
                        borderColor: night ? 'secondary.main' : 'primary.main',
                        borderRadius: '50%',
                        bgcolor: night ? 'primary.main' : 'secondary.main',
                        color: night ? 'secondary.main' : 'primary.main',
                      }}
                    >
                      <SymbolIcon size={20} weight="fill" />
                    </Box>
                  </Box>
                  <Box sx={{ mt: 0.75 }}>{label}</Box>
                  <Box sx={{ fontWeight: 700 }}>{counts[value]}</Box>
                </Box>
              )
            })}
          </Box>
        </Box>
        {counts.unknown > 0 && (
          <Box sx={{ mt: 1 }}>
            {counts.unknown === 1
              ? '1 cry without a time is not shown.'
              : `${counts.unknown} cries without a time are not shown.`}
          </Box>
        )}
      </Box>
    </Box>
  )
}
