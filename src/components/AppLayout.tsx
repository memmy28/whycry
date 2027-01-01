import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Snackbar from '@mui/material/Snackbar'
import { XIcon } from '@phosphor-icons/react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { CONTENT_WIDTH } from '../theme'
import { BOTTOM_BAR_HEIGHT, BottomBar, DROP_OVERHANG } from './BottomBar'
import { TopBar } from './TopBar'

export function AppLayout() {
  const { pathname, state } = useLocation()
  const navigate = useNavigate()
  /** Pages can pass a message to the page they navigate to. */
  const message: string | undefined = state?.message
  const dismissMessage = () => navigate(pathname, { replace: true, state: null })

  return (
    <>
      <TopBar />
      <Container
        component="main"
        maxWidth={false}
        sx={{
          maxWidth: CONTENT_WIDTH,
          pt: 3,
          // Lets the end of a page scroll clear of the "+" drop
          pb: `calc(${BOTTOM_BAR_HEIGHT + DROP_OVERHANG + 16}px + env(safe-area-inset-bottom))`,
        }}
      >
        <Outlet />
      </Container>
      <Snackbar
        open={message !== undefined}
        message={message}
        autoHideDuration={4000}
        onClose={(_, reason) => {
          // A tap elsewhere may be opening another page, which must not be undone here
          if (reason !== 'clickaway') dismissMessage()
        }}
        action={
          <IconButton size="small" color="inherit" aria-label="Dismiss" onClick={dismissMessage}>
            <XIcon size={16} weight="bold" />
          </IconButton>
        }
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        // Small enough to fit into the corner between the bottom bar and the "+" drop
        sx={{
          left: 'auto',
          right: 8,
          bottom: `calc(${BOTTOM_BAR_HEIGHT + 10}px + env(safe-area-inset-bottom))`,
        }}
      />
      <BottomBar />
    </>
  )
}
