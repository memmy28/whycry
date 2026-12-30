import AppBar from '@mui/material/AppBar'
import Typography from '@mui/material/Typography'
import { DISPLAY_FONT } from '../theme'

export function TopBar() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ pt: 'env(safe-area-inset-top)' }}>
      <Typography
        component="div"
        sx={{
          ...DISPLAY_FONT,
          color: 'secondary.main',
          fontSize: '2rem',
          lineHeight: '72px',
          textAlign: 'center',
        }}
      >
        WhyCry
      </Typography>
    </AppBar>
  )
}
