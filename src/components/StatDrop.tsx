import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { DISPLAY_FONT } from '../theme'
import { Drop } from './Drop'

interface StatDropProps {
  /** Two short lines. */
  label: [string, string]
  children: ReactNode
}

/** One key fact in a big drop. Belongs into a `StatDropRow`. */
export function StatDrop({ label, children }: StatDropProps) {
  return (
    <Box sx={{ position: 'relative', color: 'secondary.main', textAlign: 'center' }}>
      <Drop color="primary" sx={{ display: 'block', width: '100%' }} />
      <Box
        sx={{
          position: 'absolute',
          inset: '30% 8% 5%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box
          component="dt"
          sx={{ fontSize: '0.6875rem', fontWeight: 700, lineHeight: 1.25, whiteSpace: 'pre-line' }}
        >
          {label.join('\n')}
        </Box>
        <Box component="dd" sx={{ flexGrow: 1, display: 'grid', placeItems: 'center', m: 0 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}

export function StatNumber({ children }: { children: ReactNode }) {
  return <Box sx={{ ...DISPLAY_FONT, mb: 1, fontSize: '2rem', lineHeight: 1 }}>{children}</Box>
}

/** Has room for three drops. */
export function StatDropRow({ children }: { children: ReactNode }) {
  return (
    <Box
      component="dl"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 1,
        mt: 2,
        mb: 2.5,
      }}
    >
      {children}
    </Box>
  )
}
