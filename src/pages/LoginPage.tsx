import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { GoogleLogoIcon } from '@phosphor-icons/react'
import { FirebaseError } from 'firebase/app'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'

const CANCELLED_CODES = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request']

export function LoginPage() {
  const { signIn } = useAuth()
  const [failed, setFailed] = useState(false)

  const handleSignIn = async () => {
    setFailed(false)
    try {
      await signIn()
    } catch (error) {
      if (error instanceof FirebaseError && CANCELLED_CODES.includes(error.code)) return
      console.error(error)
      setFailed(true)
    }
  }

  return (
    <Stack
      component="main"
      spacing={3}
      sx={{ minHeight: '100dvh', alignItems: 'center', justifyContent: 'center', p: 3 }}
    >
      <Typography variant="h1" sx={{ fontSize: '3rem' }}>
        WhyCry
      </Typography>
      <Button
        variant="contained"
        size="large"
        startIcon={<GoogleLogoIcon weight="bold" />}
        onClick={handleSignIn}
      >
        Sign in with Google
      </Button>
      {failed && <Alert severity="error">Sign-in failed. Please try again.</Alert>}
    </Stack>
  )
}
