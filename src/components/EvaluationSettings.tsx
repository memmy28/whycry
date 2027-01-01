import Alert from '@mui/material/Alert'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import {
  EVALUATION_SECTIONS,
  EVALUATION_TITLES,
  type EvaluationSection,
} from '../cries/evaluationSections'
import { updatePreferences } from '../cries/storage'
import { useUserData } from '../cries/UserDataContext'

export function EvaluationSettings() {
  const uid = useAuth().user!.uid
  const { hiddenEvaluations } = useUserData().preferences
  const [failed, setFailed] = useState(false)

  const toggle = async (section: EvaluationSection) => {
    setFailed(false)
    try {
      await updatePreferences(uid, {
        hiddenEvaluations: hiddenEvaluations.includes(section)
          ? hiddenEvaluations.filter((hidden) => hidden !== section)
          : [...hiddenEvaluations, section],
      })
    } catch (error) {
      console.error(error)
      setFailed(true)
    }
  }

  return (
    <section aria-labelledby="evaluation-settings">
      <Typography variant="h2" id="evaluation-settings" gutterBottom>
        Cry-nalysis
      </Typography>
      <FormGroup role="group" aria-labelledby="evaluation-settings">
        {EVALUATION_SECTIONS.map((section) => (
          <FormControlLabel
            key={section}
            label={EVALUATION_TITLES[section]}
            control={
              <Checkbox
                checked={!hiddenEvaluations.includes(section)}
                onChange={() => toggle(section)}
                sx={{ py: 0.5, color: 'primary.main' }}
              />
            }
          />
        ))}
      </FormGroup>
      {failed && (
        <Alert severity="error" sx={{ mt: 1 }}>
          Your change could not be saved. Please try again.
        </Alert>
      )}
    </section>
  )
}
