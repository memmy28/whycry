import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ChartBarIcon } from '@phosphor-icons/react'
import { Drop } from '../components/Drop'

export function EvaluationsPage() {
  return (
    <>
      <Typography variant="h1">Evaluations</Typography>
      <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mt: 8 }}>
        <Box sx={{ position: 'relative', display: 'flex', color: 'secondary.main' }}>
          <Drop color="primary" sx={{ width: 120 }} />
          <Box sx={{ position: 'absolute', insetInline: 0, bottom: 30, display: 'grid' }}>
            <ChartBarIcon size={60} weight="fill" style={{ justifySelf: 'center' }} />
          </Box>
        </Box>
        <Typography variant="h2" sx={{ pt: 2 }}>
          Your tears will tell a story
        </Typography>
        <Typography sx={{ maxWidth: 300 }}>
          Soon you&apos;ll see here when, why and how much you cry. Until then, just keep logging
          your cries.
        </Typography>
      </Stack>
    </>
  )
}
