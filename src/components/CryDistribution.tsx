import Box from '@mui/material/Box'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import type { ReactNode } from 'react'
import type { LevelCounts } from '../cries/evaluation'
import { EVALUATION_TITLES } from '../cries/evaluationSections'
import { ChartLegend } from './ChartLegend'
import { CHART_LEVELS } from './levelColors'

const PLOT_HEIGHT = 200
/** Keeps a single cry from filling the whole height. */
const MIN_AXIS_END = 4
const MAX_AXIS_STEPS = 4

/** Round numbers from 0 to at least the highest count. */
function getTicks(highest: number) {
  const end = Math.max(highest, MIN_AXIS_END)
  let step = 1
  // 1, 2, 5, 10, 20, 50, ...
  for (let i = 0; end / step > MAX_AXIS_STEPS; i++) step = [2, 5, 10][i % 3] * 10 ** Math.floor(i / 3)
  return Array.from({ length: Math.ceil(end / step) + 1 }, (_, index) => index * step)
}

const getTotal = (counts: LevelCounts) =>
  CHART_LEVELS.reduce((sum, { value }) => sum + counts[value], 0)

interface CryDistributionProps {
  /** One entry for each month, from January to December. */
  months: LevelCounts[]
  /** Months after this one are still to come, 0 is January. */
  lastMonth: number
  /** Shown above the chart. */
  children: ReactNode
}

/** A bar for each month, divided by the level of the cries. Tap a month for its numbers. */
export function CryDistribution({ months, lastMonth, children }: CryDistributionProps) {
  const ticks = getTicks(Math.max(...months.map(getTotal)))
  const axisEnd = ticks[ticks.length - 1]

  return (
    <Box component="section" aria-labelledby="cry-distribution" sx={{ mt: 4 }}>
      <Typography variant="h2" id="cry-distribution" gutterBottom>
        {EVALUATION_TITLES.monthly}
      </Typography>
      {children}
      <Box sx={{ fontSize: '0.75rem', lineHeight: 1.3 }}>
        <Box sx={{ mb: 1.5 }}># of cries</Box>

        <Box sx={{ position: 'relative', height: PLOT_HEIGHT, ml: 3 }}>
          {ticks.map((tick) => (
            <Box
              key={tick}
              aria-hidden
              sx={{
                position: 'absolute',
                insetInline: 0,
                bottom: `${(tick / axisEnd) * 100}%`,
                // Only the baseline is a strong line
                borderBottom: tick === 0 ? 2 : 1,
                borderColor: (theme) =>
                  tick === 0
                    ? theme.palette.primary.main
                    : `color-mix(in srgb, ${theme.palette.primary.main} 20%, transparent)`,
              }}
            >
              <Box sx={{ position: 'absolute', right: '100%', bottom: 0, mr: 0.75, transform: 'translateY(50%)' }}>
                {tick}
              </Box>
            </Box>
          ))}

          <Box
            component="ul"
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              m: 0,
              p: 0,
              listStyle: 'none',
            }}
          >
            {months.map((counts, month) => {
              const name = dayjs(new Date(2000, month, 1)).format('MMMM')
              const total = getTotal(counts)
              const upcoming = month > lastMonth
              const levels = CHART_LEVELS.filter(({ value }) => counts[value] > 0)
              const details = [
                `${name}: ${total === 0 ? 'no cries' : total === 1 ? '1 cry' : `${total} cries`}`,
                ...levels.toReversed().map(({ value, label }) => `${label}: ${counts[value]}`),
              ]

              return (
                <Box component="li" key={name} sx={{ position: 'relative' }}>
                  <Tooltip
                    title={upcoming ? '' : details.map((line) => <div key={line}>{line}</div>)}
                    enterTouchDelay={0}
                    leaveTouchDelay={4000}
                    slotProps={{
                      tooltip: {
                        sx: {
                          bgcolor: 'primary.main',
                          color: 'secondary.main',
                          fontSize: '0.75rem',
                          '& > :first-of-type': { fontWeight: 700 },
                        },
                      },
                    }}
                  >
                    <Box
                      role="img"
                      tabIndex={upcoming ? undefined : 0}
                      aria-label={upcoming ? `${name}: still to come` : details.join(', ')}
                      sx={{
                        // The whole column can be tapped, including the letter below
                        position: 'absolute',
                        inset: '0 0 -24px',
                        borderRadius: 1,
                        '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main' },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          insetInline: '14%',
                          bottom: 24,
                          display: total === 0 ? 'none' : 'flex',
                          flexDirection: 'column-reverse',
                          height: (total / axisEnd) * PLOT_HEIGHT,
                          overflow: 'hidden',
                          border: 2,
                          borderColor: 'primary.main',
                          borderRadius: '6px 6px 0 0',
                        }}
                      >
                        {levels.map(({ value, color }, index) => (
                          <Box
                            key={value}
                            sx={{
                              flex: `${counts[value]} 0 0`,
                              bgcolor: color,
                              borderBottom: index === 0 ? 0 : 2,
                              borderColor: 'primary.main',
                            }}
                          />
                        ))}
                      </Box>
                      <Box
                        sx={{
                          position: 'absolute',
                          insetInline: 0,
                          bottom: 0,
                          textAlign: 'center',
                          fontWeight: 700,
                          opacity: upcoming ? 0.4 : 1,
                        }}
                      >
                        {name[0]}
                      </Box>
                    </Box>
                  </Tooltip>
                </Box>
              )
            })}
          </Box>
        </Box>
        <Box sx={{ mt: 3.5, textAlign: 'right' }}>Month</Box>

        <ChartLegend items={CHART_LEVELS} />
      </Box>
    </Box>
  )
}
