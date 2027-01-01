import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { SignOutIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { DisplayNameField } from '../components/DisplayNameField'

export function UserPage() {
  const { user, signOut } = useAuth()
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
        <Box
          sx={{
            p: 1.5,
            border: 2,
            borderColor: 'primary.main',
            borderRadius: 1,
            overflowWrap: 'anywhere',
          }}
        >
          <Typography variant="h2">{user?.displayName ?? 'Signed in'}</Typography>
          {user?.email && <Typography>{user.email}</Typography>}
        </Box>

        <DisplayNameField />

        <Button
          variant="contained"
          size="large"
          disabled={busy}
          startIcon={<SignOutIcon weight="bold" />}
          onClick={handleSignOut}
        >
          Log out
        </Button>
        {failed && <Alert severity="error">Logging out failed. Please try again.</Alert>}
      </Stack>
    </>
  )
}
