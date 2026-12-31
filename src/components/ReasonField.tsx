import Autocomplete from '@mui/material/Autocomplete'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { XIcon } from '@phosphor-icons/react'
import { DEFAULT_REASON } from '../cries/cry'
import { addReason, findReason, MAX_REASON_LENGTH } from '../cries/reasons'

interface ReasonFieldProps {
  labelledBy: string
  knownReasons: string[]
  reasons: string[]
  onReasonsChange: (reasons: string[]) => void
  /** Typed text that has not been turned into a reason yet. */
  inputValue: string
  onInputChange: (value: string) => void
}

export function ReasonField({
  labelledBy,
  knownReasons,
  reasons,
  onReasonsChange,
  inputValue,
  onInputChange,
}: ReasonFieldProps) {
  const newReason = inputValue.trim()
  const isNew =
    newReason !== '' && !findReason(knownReasons, newReason) && !findReason(reasons, newReason)
  const options = knownReasons.filter((reason) => !reasons.includes(reason))

  const removeReason = (reason: string) => {
    const remaining = reasons.filter((other) => other !== reason)
    onReasonsChange(remaining.length > 0 ? remaining : [DEFAULT_REASON])
  }

  return (
    <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
      <Autocomplete
        freeSolo
        disableClearable
        openOnFocus
        options={isNew ? [...options, newReason] : options}
        getOptionLabel={(option) => option}
        renderOption={({ key, ...props }, option) => (
          <li key={key} {...props}>
            {isNew && option === newReason ? `Add "${option}"` : option}
          </li>
        )}
        // Selected reasons are shown next to the field, so the field itself stays empty
        value=""
        onChange={(_, reason) => {
          onReasonsChange(addReason(reasons, reason, knownReasons))
          onInputChange('')
        }}
        inputValue={inputValue}
        onInputChange={(_, value, cause) => {
          if (cause === 'input') onInputChange(value)
        }}
        onKeyDown={(event) => {
          // Enter picks a reason; it must not submit the form
          if (event.key === 'Enter') event.preventDefault()
        }}
        sx={{ width: 180 }}
        renderInput={(params) => (
          <TextField
            {...params}
            size="small"
            placeholder="Pick or create"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-labelledby': labelledBy,
                maxLength: MAX_REASON_LENGTH,
              },
            }}
          />
        )}
      />
      {reasons.map((reason) => (
        <Chip
          key={reason}
          label={reason}
          color="primary"
          deleteIcon={<XIcon weight="bold" aria-label={`Remove ${reason}`} />}
          onDelete={reason === DEFAULT_REASON ? undefined : () => removeReason(reason)}
          sx={{
            height: 30,
            borderRadius: 999,
            color: 'secondary.main',
            fontWeight: 700,
            '& .MuiChip-label': { px: 1.75 },
            '& .MuiChip-deleteIcon': { color: 'inherit', fontSize: 16 },
          }}
        />
      ))}
    </Stack>
  )
}
