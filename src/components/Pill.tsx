import Box from '@mui/material/Box'
import type { ReactNode } from 'react'

export function Pill({ filled, children }: { filled: boolean; children: ReactNode }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 32,
        maxWidth: '100%',
        height: 30,
        px: 1,
        border: 2,
        borderColor: 'primary.main',
        borderRadius: 999,
        bgcolor: filled ? 'primary.main' : 'transparent',
        color: filled ? 'secondary.main' : 'primary.main',
        // Just small enough for all time labels to fit on one line at 390px
        // Buttons do not inherit the font on their own
        fontFamily: 'fontFamily',
        fontSize: '0.71875rem',
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </Box>
  )
}
