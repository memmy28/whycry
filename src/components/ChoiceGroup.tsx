import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { useId, type ReactNode } from 'react'

interface ChoiceGroupProps<T> {
  /** Id of the element that names the group. */
  labelledBy: string
  options: readonly { value: T; label: string }[]
  /** `undefined` means nothing is selected yet. */
  value: T | undefined
  onChange: (value: T) => void
  renderOption: (option: { value: T; label: string }, selected: boolean) => ReactNode
  sx?: SxProps<Theme>
}

/** Radio buttons with a custom look. */
export function ChoiceGroup<T>({
  labelledBy,
  options,
  value,
  onChange,
  renderOption,
  sx,
}: ChoiceGroupProps<T>) {
  const name = useId()

  return (
    <Box
      role="radiogroup"
      aria-labelledby={labelledBy}
      sx={[{ display: 'flex' }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <Box
            key={option.label}
            component="label"
            sx={{
              position: 'relative',
              cursor: 'pointer',
              borderRadius: 999,
              '&:has(:focus-visible)': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 3,
              },
            }}
          >
            <Box
              component="input"
              type="radio"
              name={name}
              aria-label={option.label}
              checked={selected}
              onChange={() => onChange(option.value)}
              sx={{ position: 'absolute', inset: 0, m: 0, opacity: 0, cursor: 'inherit' }}
            />
            {renderOption(option, selected)}
          </Box>
        )
      })}
    </Box>
  )
}
