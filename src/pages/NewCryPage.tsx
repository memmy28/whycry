import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { InfoIcon } from '@phosphor-icons/react'
import dayjs from 'dayjs'
import 'dayjs/locale/en-gb'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { ChoiceGroup } from '../components/ChoiceGroup'
import { Drop } from '../components/Drop'
import { LEVEL_DROP_WIDTHS } from '../components/levelDropWidths'
import { LevelInfoDialog } from '../components/LevelInfoDialog'
import { Pill } from '../components/Pill'
import { ReasonField } from '../components/ReasonField'
import { SaveHintDialog } from '../components/SaveHintDialog'
import {
  CRY_LEVELS,
  CRY_TIMES,
  DEFAULT_REASON,
  type CryLevel,
  type CryTime,
} from '../cries/cry'
import { addReason, getKnownReasons } from '../cries/reasons'
import { addCry, updatePreferences } from '../cries/storage'
import { getCryTimeAt } from '../cries/times'
import { useUserData } from '../cries/UserDataContext'
import { NEW_CRY_FORM_ID } from '../newCryForm'

const SAVE_HINT_DELAY_MS = 20_000

const TIME_OPTIONS: { value: CryTime | null; label: string }[] = [
  ...CRY_TIMES,
  { value: null, label: 'X' },
]

const HAPPY_OPTIONS = [
  { value: false, label: 'No' },
  { value: true, label: 'Yes' },
]

export function NewCryPage() {
  const uid = useAuth().user!.uid
  const navigate = useNavigate()
  const { cries, preferences } = useUserData()
  const knownReasons = useMemo(
    () => getKnownReasons(cries, preferences.reasonLabels),
    [cries, preferences.reasonLabels],
  )

  const [date, setDate] = useState(() => dayjs())
  const [time, setTime] = useState<CryTime | null>(() =>
    getCryTimeAt(dayjs().hour(), preferences.startHours),
  )
  const [level, setLevel] = useState<CryLevel>()
  const [happy, setHappy] = useState(false)
  const [reasons, setReasons] = useState([DEFAULT_REASON])
  const [reasonInput, setReasonInput] = useState('')
  const [details, setDetails] = useState('')

  const [levelMissing, setLevelMissing] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)
  const [levelInfoOpen, setLevelInfoOpen] = useState(false)
  const [saveHintOpen, setSaveHintOpen] = useState(false)
  const levelRef = useRef<HTMLDivElement>(null)
  /** Keeps a second tap on "+" from saving the cry twice. */
  const savingRef = useRef(false)

  const levels = CRY_LEVELS.filter(({ value }) => value !== 'teary' || preferences.logTearyEyes)

  // Every other required field has a default, so the form is complete once a level is picked
  const complete = level !== undefined

  useEffect(() => {
    if (!complete || !preferences.showSaveHint) return
    const timer = setTimeout(() => setSaveHintOpen(true), SAVE_HINT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [complete, preferences.showSaveHint])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (savingRef.current) return
    if (level === undefined) {
      setLevelMissing(true)
      levelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    savingRef.current = true
    setSaveFailed(false)
    try {
      await addCry(uid, {
        date: date.format('YYYY-MM-DD'),
        time,
        level,
        happy,
        // Keep a reason that was typed but not confirmed
        reasons: addReason(reasons, reasonInput, knownReasons),
        details: details.trim(),
      })
    } catch (error) {
      console.error(error)
      setSaveFailed(true)
      savingRef.current = false
      return
    }
    navigate('/', { state: { message: 'Cry added' } })
  }

  return (
    <>
      <Typography variant="h1">Why did you cry?</Typography>
      <Stack
        component="form"
        id={NEW_CRY_FORM_ID}
        noValidate
        onSubmit={handleSubmit}
        spacing={3}
        sx={{ mt: 2 }}
      >
        <section aria-labelledby="cry-date">
          <Typography variant="h2" id="cry-date" gutterBottom>
            Cry-Date
          </Typography>
          <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
            <Box sx={{ border: 2, borderColor: 'primary.main', borderRadius: 1 }}>
              <DateCalendar
                value={date}
                onChange={(value) => value && setDate(value)}
                maxDate={dayjs()}
                views={['year', 'day']}
                sx={{ width: '100%', maxWidth: 320 }}
              />
            </Box>
          </LocalizationProvider>
        </section>

        <div>
          <Typography variant="h2" id="cry-time" gutterBottom>
            Cry-Time
          </Typography>
          <ChoiceGroup
            labelledBy="cry-time"
            options={TIME_OPTIONS}
            value={time}
            onChange={setTime}
            renderOption={({ label }, selected) => <Pill filled={selected}>{label}</Pill>}
            sx={{ flexWrap: 'wrap', columnGap: '3px', rowGap: 0.5 }}
          />
        </div>

        <div ref={levelRef}>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <Typography variant="h2" id="cry-level">
              Cry-Level
            </Typography>
            <IconButton
              color="primary"
              aria-label="Explain the cry levels"
              onClick={() => setLevelInfoOpen(true)}
            >
              <InfoIcon size={26} weight="bold" />
            </IconButton>
          </Stack>
          <ChoiceGroup
            labelledBy="cry-level"
            options={levels}
            value={level}
            onChange={(value) => {
              setLevel(value)
              setLevelMissing(false)
            }}
            renderOption={({ value }, selected) => (
              <Box sx={{ display: 'flex', p: 1 }}>
                <Drop color="primary" outlined={!selected} sx={{ width: LEVEL_DROP_WIDTHS[value] }} />
              </Box>
            )}
            sx={{ alignItems: 'center', justifyContent: 'space-evenly' }}
          />
          <Box role="alert">
            {levelMissing && (
              <Alert severity="error" sx={{ mt: 1 }} role={undefined}>
                Please pick a level first.
              </Alert>
            )}
          </Box>
        </div>

        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="h2" id="happy-cry">
            Happy-Cry?
          </Typography>
          <ChoiceGroup
            labelledBy="happy-cry"
            options={HAPPY_OPTIONS}
            value={happy}
            onChange={setHappy}
            renderOption={({ label }, selected) => <Pill filled={selected}>{label}</Pill>}
            sx={{ gap: 0.5 }}
          />
        </Stack>

        <div>
          <Typography variant="h2" id="cry-reason" gutterBottom>
            Cry-Reason
          </Typography>
          <ReasonField
            labelledBy="cry-reason"
            knownReasons={knownReasons}
            reasons={reasons}
            onReasonsChange={setReasons}
            inputValue={reasonInput}
            onInputChange={setReasonInput}
          />
        </div>

        <div>
          <Typography variant="h2" id="cry-details" gutterBottom>
            Cry-Details
          </Typography>
          <TextField
            multiline
            fullWidth
            minRows={3}
            placeholder="What happened? (optional)"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            slotProps={{ htmlInput: { 'aria-labelledby': 'cry-details' } }}
          />
        </div>

        {saveFailed && (
          <Alert severity="error">Your cry could not be saved. Please try again.</Alert>
        )}
      </Stack>

      <LevelInfoDialog
        levels={levels}
        open={levelInfoOpen}
        onClose={() => setLevelInfoOpen(false)}
      />
      <SaveHintDialog
        open={saveHintOpen}
        onClose={(dontShowAgain) => {
          setSaveHintOpen(false)
          if (dontShowAgain) updatePreferences(uid, { showSaveHint: false }).catch(console.error)
        }}
      />
    </>
  )
}
