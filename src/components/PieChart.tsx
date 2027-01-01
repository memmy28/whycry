import Box from '@mui/material/Box'
import type { Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { ChartLegend } from './ChartLegend'

const RADIUS = 100

/** A point on the edge of the pie. 0 is at the top, 1 is a full turn clockwise. */
function getPoint(turn: number) {
  const angle = turn * 2 * Math.PI
  return `${RADIUS * Math.sin(angle)} ${-RADIUS * Math.cos(angle)}`
}

interface PieChartProps {
  id: string
  title: string
  /** Clockwise from the top. */
  slices: { label: string; count: number; color: (theme: Theme) => string }[]
}

/** A section with a pie and its legend, which also has the numbers. */
export function PieChart({ id, title, slices }: PieChartProps) {
  const total = slices.reduce((sum, { count }) => sum + count, 0)

  const paths = slices.map(({ label, count, color }, index) => {
    const before = slices.slice(0, index).reduce((sum, slice) => sum + slice.count, 0)
    return { label, color, share: count / total, start: before / total }
  })

  return (
    <Box component="section" aria-labelledby={id} sx={{ mt: 4 }}>
      <Typography variant="h2" id={id} gutterBottom>
        {title}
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
            {paths
              .filter(({ share }) => share > 0)
              .map(({ label, color, share, start }) => (
                <Box
                  key={label}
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
          <ChartLegend
            items={slices.map(({ label, count, color }) => ({
              label: `${label}: ${count} (${Math.round((count / total) * 100)}%)`,
              color,
            }))}
            // The minimum keeps all pies the same size, even if their labels are shorter
            sx={{ flexDirection: 'column', flexShrink: 0, minWidth: 124, rowGap: 1, mt: 0 }}
          />
        </Box>
      )}
    </Box>
  )
}
