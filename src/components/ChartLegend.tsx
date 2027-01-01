import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'

interface ChartLegendProps {
  items: { label: string; color: (theme: Theme) => string }[]
  sx?: SxProps<Theme>
}

/** Explains the colors of a chart. */
export function ChartLegend({ items, sx }: ChartLegendProps) {
  return (
    <Box
      component="ul"
      aria-label="Legend"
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
      {items.map(({ label, color }) => (
        <Box component="li" key={label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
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
          {label}
        </Box>
      ))}
    </Box>
  )
}
