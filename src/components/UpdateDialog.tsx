import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

/** For an app that stays open. Opening it or coming back to it checks as well. */
const CHECK_INTERVAL = 5 * 60_000

/** Appears once a new version is deployed and can only be left by refreshing the app. */
export function UpdateDialog() {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration>()
  const [updated, setUpdated] = useState(false)

  useRegisterSW({
    // By now the new version is installed, this page is just still the old one
    onNeedReload: () => setUpdated(true),
    onRegisteredSW: (_, newRegistration) => setRegistration(newRegistration),
  })

  useEffect(() => {
    if (!registration) return
    const check = () => {
      // Fails when offline, the next check is soon enough
      if (document.visibilityState === 'visible') registration.update().catch(() => {})
    }
    const interval = setInterval(check, CHECK_INTERVAL)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', check)
    }
  }, [registration])

  return (
    // Without `onClose`, so a tap outside or Escape does nothing
    <Dialog open={updated} aria-labelledby="update-title" aria-describedby="update-text">
      <DialogTitle id="update-title">New version available</DialogTitle>
      <DialogContent>
        <DialogContentText id="update-text">
          WhyCry has been updated. Please refresh the app to continue.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Refresh
        </Button>
      </DialogActions>
    </Dialog>
  )
}
