import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { CRY_TIMES } from '../cries/cry'
import { updatePreferences, type Preferences } from '../cries/storage'
import { formatHour, getEndHour, getStartHourOptions, type TimeFormat } from '../cries/times'
import { useUserData } from '../cries/UserDataContext'
import { ChoiceGroup } from './ChoiceGroup'
import { Pill } from './Pill'

const FORMAT_OPTIONS: { value: TimeFormat; label: string }[] = [
  { value: '12h', label: '12h' },
  { value: '24h', label: '24h' },
]

export function TimeSettings() {
  const uid = useAuth().user!.uid
  const { startHours, timeFormat } = useUserData().preferences
  const [failed, setFailed] = useState(false)

  const save = async (changes: Partial<Preferences>) => {
    setFailed(false)
    try {
      await updatePreferences(uid, changes)
    } catch (error) {
      console.error(error)
      setFailed(true)
    }
  }

  return (
    <section aria-labelledby="time-settings">
      <Typography variant="h2" id="time-settings" gutterBottom>
        Cry-Times
      </Typography>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5 }}>
        <Typography id="time-format">Format:</Typography>
        <ChoiceGroup
          labelledBy="time-format"
          options={FORMAT_OPTIONS}
          value={timeFormat}
          onChange={(value) => save({ timeFormat: value })}
          renderOption={({ label }, selected) => <Pill filled={selected}>{label}</Pill>}
          sx={{ gap: 0.5 }}
        />
      </Stack>

      <Box sx={{ px: 1.5, py: 0.75, border: 2, borderColor: 'primary.main', borderRadius: 1 }}>
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
            '& th, & td': { p: 0, py: 0.5, textAlign: 'left', fontWeight: 400 },
            '& thead th': { fontWeight: 700 },
          }}
        >
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">From</th>
              <th scope="col">Until</th>
            </tr>
          </thead>
          <tbody>
            {CRY_TIMES.map(({ value: time, label }) => (
              <tr key={time}>
                <th scope="row" id={`start-${time}`}>
                  {label}
                </th>
                <td>
                  <Select
                    size="small"
                    labelId={`start-${time}`}
                    id={`start-${time}-select`}
                    value={startHours[time]}
                    onChange={(event) =>
                      save({ startHours: { ...startHours, [time]: Number(event.target.value) } })
                    }
                    // Looks like a pill
                    sx={{
                      width: 104,
                      height: 30,
                      borderRadius: 999,
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      '& .MuiSelect-icon': { color: 'primary.main' },
                    }}
                  >
                    {getStartHourOptions(time, startHours).map((hour) => (
                      <MenuItem key={hour} value={hour}>
                        {formatHour(hour, timeFormat)}
                      </MenuItem>
                    ))}
                  </Select>
                </td>
                <td>{formatHour(getEndHour(time, startHours), timeFormat)}</td>
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Each time lasts until the next one starts. Cries you already saved keep their time.
      </Typography>
      {failed && (
        <Alert severity="error" sx={{ mt: 1 }}>
          Your change could not be saved. Please try again.
        </Alert>
      )}
    </section>
  )
}
