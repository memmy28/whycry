import Alert from '@mui/material/Alert'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type FormEvent } from 'react'
import { useAuth } from '../auth/AuthContext'
import { updatePreferences } from '../cries/storage'
import { useUserData } from '../cries/UserDataContext'

const MAX_LENGTH = 30

/** The name in shared files. Saved when the field is left or Enter is pressed. */
export function DisplayNameField() {
  const uid = useAuth().user!.uid
  const { displayName } = useUserData().preferences
  const [name, setName] = useState(displayName)
  const [failed, setFailed] = useState(false)

  const save = async () => {
    const trimmed = name.trim()
    setName(trimmed)
    if (trimmed === displayName) return
    setFailed(false)
    try {
      await updatePreferences(uid, { displayName: trimmed })
    } catch (error) {
      console.error(error)
      setFailed(true)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    save()
  }

  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h2" component="label" htmlFor="display-name">
        Display name
      </Typography>
      <TextField
        fullWidth
        size="small"
        id="display-name"
        autoComplete="nickname"
        placeholder="Your name (optional)"
        helperText="Used in the title of your exports and downloads."
        value={name}
        onChange={(event) => setName(event.target.value)}
        onBlur={save}
        slotProps={{
          htmlInput: { maxLength: MAX_LENGTH },
          formHelperText: { sx: { mx: 0, color: 'text.primary' } },
        }}
        sx={{ mt: 1 }}
      />
      {failed && (
        <Alert severity="error" sx={{ mt: 1 }}>
          Your name could not be saved. Please try again.
        </Alert>
      )}
    </form>
  )
}
