import AppBar from '@mui/material/AppBar'
import Typography from '@mui/material/Typography'

export function TopBar() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ pt: 'env(safe-area-inset-top)' }}>
      <Typography
        component="div"
        sx={{
          color: 'secondary.main',
          fontSize: '2rem',
          fontWeight: 700,
          lineHeight: '72px',
          textAlign: 'center',
        }}
      >
        WHYCRY
      </Typography>
    </AppBar>
  )
}
