import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { SignOutIcon } from '@phosphor-icons/react'
import dayjs from 'dayjs'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { UserAvatar } from '../components/UserAvatar'
import type { Cry } from '../cries/cry'
import { useUserData } from '../cries/UserDataContext'

function getSummary(cries: Cry[]) {
  if (cries.length === 0) return 'No cries logged yet.'
  const first = cries.map(({ date }) => date).reduce((a, b) => (a < b ? a : b))
  const count = cries.length === 1 ? '1 cry' : `${cries.length} cries`
  return `${count} logged since ${dayjs(first).format('DD.MM.YYYY')}.`
}

export function UserPage() {
  const { user, signOut } = useAuth()
  const { cries } = useUserData()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSignOut = async () => {
    setBusy(true)
    setFailed(false)
    try {
      await signOut()
      // The next login starts on the overview instead of here
      navigate('/', { replace: true })
    } catch (error) {
      console.error(error)
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <>
      <Typography variant="h1">User</Typography>
      <Stack spacing={3} sx={{ mt: 2 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: 'center',
            p: 1.5,
            border: 2,
            borderColor: 'primary.main',
            borderRadius: 1,
          }}
        >
          <UserAvatar photoURL={user?.photoURL ?? null} />
          <Box sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
            <Typography variant="h2">{user?.displayName ?? 'Signed in'}</Typography>
            {user?.email && <Typography>{user.email}</Typography>}
          </Box>
        </Stack>

        <section aria-labelledby="your-cries">
          <Typography variant="h2" id="your-cries" gutterBottom>
            Your cries
          </Typography>
          <Typography>{getSummary(cries)}</Typography>
        </section>

        <Button
          variant="contained"
          size="large"
          disabled={busy}
          startIcon={<SignOutIcon weight="bold" />}
          onClick={handleSignOut}
          sx={{ alignSelf: 'flex-start' }}
        >
          Log out
        </Button>
        {failed && <Alert severity="error">Logging out failed. Please try again.</Alert>}
      </Stack>
    </>
  )
}
