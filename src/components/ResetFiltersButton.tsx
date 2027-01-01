import ButtonBase from '@mui/material/ButtonBase'
import { XIcon } from '@phosphor-icons/react'
import { Pill } from './Pill'

/** To be placed at the end of a row of filters while any of them is used. */
export function ResetFiltersButton({ onClick }: { onClick: () => void }) {
  return (
    <ButtonBase aria-label="Reset filters" onClick={onClick} sx={{ borderRadius: 999 }}>
      <Pill filled={false}>
        <XIcon size={14} weight="bold" />
      </Pill>
    </ButtonBase>
  )
}
