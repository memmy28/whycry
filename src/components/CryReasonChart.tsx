import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { ReasonCount } from '../cries/evaluation'
import { EVALUATION_TITLES } from '../cries/evaluationSections'
import { Pill } from './Pill'

/** Space after the longest bar for its number. */
const NUMBER_WIDTH = 36

/** A bar for each reason, from the most to the least common. */
export function CryReasonChart({ reasons }: { reasons: ReasonCount[] }) {
  const highest = Math.max(...reasons.map(({ count }) => count))

  return (
    <Box component="section" aria-labelledby="cry-reason-chart" sx={{ mt: 4 }}>
      <Typography variant="h2" id="cry-reason-chart" gutterBottom>
        {EVALUATION_TITLES.reasons}
      </Typography>
      {reasons.length === 0 ? (
        <Typography>No cries to show yet.</Typography>
      ) : (
        <Box
          component="ul"
          sx={{
            display: 'grid',
            // As wide as the longest reason, which is cut off if it needs too much space
            gridTemplateColumns: 'fit-content(45%) 1fr',
            columnGap: 1,
            m: 0,
            mt: 1.5,
            p: 0,
            listStyle: 'none',
          }}
        >
          {reasons.map(({ reason, count }) => (
            <Box
              component="li"
              key={reason}
              sx={{ display: 'grid', gridColumn: '1 / -1', gridTemplateColumns: 'subgrid' }}
            >
              <Box sx={{ minWidth: 0, py: 0.5 }}>
                <Pill filled={false}>
                  <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {reason}
                  </Box>
                </Pill>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  // Together these are the axis
                  borderLeft: 2,
                  borderColor: 'primary.main',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                <Box
                  sx={{
                    width: `calc((100% - ${NUMBER_WIDTH}px) * ${count / highest})`,
                    height: 24,
                    bgcolor: 'primary.main',
                    borderRadius: '0 6px 6px 0',
                  }}
                />
                {count}
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}
