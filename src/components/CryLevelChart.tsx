import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { CryLevel } from '../cries/cry'
import type { LevelCounts } from '../cries/evaluation'
import { CHART_LEVELS } from './levelColors'
import { LevelLegend } from './LevelLegend'

const RADIUS = 100

/** A point on the edge of the pie. 0 is at the top, 1 is a full turn clockwise. */
function getPoint(turn: number) {
  const angle = turn * 2 * Math.PI
  return `${RADIUS * Math.sin(angle)} ${-RADIUS * Math.cos(angle)}`
}

/** A pie of the cry levels, clockwise from the strongest to the weakest. */
export function CryLevelChart({ counts }: { counts: LevelCounts }) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0)

  const slices = CHART_LEVELS.map(({ value, color }, index) => {
    const before = CHART_LEVELS.slice(0, index).reduce(
      (sum, level) => sum + counts[level.value],
      0,
    )
    return { value, color, share: counts[value] / total, start: before / total }
  }).filter(({ share }) => share > 0)

  const details = Object.fromEntries(
    CHART_LEVELS.map(({ value }) => [
      value,
      `${counts[value]} (${Math.round((counts[value] / total) * 100)}%)`,
    ]),
  ) as Record<CryLevel, string>

  return (
    <Box component="section" aria-labelledby="cry-level-chart" sx={{ mt: 4 }}>
      <Typography variant="h2" id="cry-level-chart" gutterBottom>
        Cry-Level
      </Typography>
      {total === 0 ? (
        <Typography>No cries to show yet.</Typography>
      ) : (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
          <Box
            component="svg"
            // Room for the outline
            viewBox="-102 -102 204 204"
            // The legend has the same numbers as text
            aria-hidden
            // Takes the space that the legend leaves
            sx={{ flex: '0 1 220px', minWidth: 0 }}
          >
            {slices.map(({ value, color, share, start }) => (
              <Box
                key={value}
                component="path"
                d={
                  share === 1
                    ? // An arc cannot go all the way around, so this takes two
                      `M${getPoint(0)}A${RADIUS} ${RADIUS} 0 0 1 ${getPoint(0.5)}A${RADIUS} ${RADIUS} 0 0 1 ${getPoint(0)}Z`
                    : `M0 0L${getPoint(start)}A${RADIUS} ${RADIUS} 0 ${share > 0.5 ? 1 : 0} 1 ${getPoint(start + share)}Z`
                }
                sx={{
                  fill: color,
                  stroke: ({ palette }) => palette.primary.main,
                  strokeWidth: 2,
                  strokeLinejoin: 'round',
                }}
              />
            ))}
          </Box>
          <LevelLegend details={details} sx={{ flexDirection: 'column', flexShrink: 0, rowGap: 1, mt: 0 }} />
        </Box>
      )}
    </Box>
  )
}
