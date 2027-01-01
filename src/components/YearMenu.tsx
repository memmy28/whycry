import ButtonBase from '@mui/material/ButtonBase'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { CaretDownIcon } from '@phosphor-icons/react'
import { useId, useState } from 'react'

interface YearMenuProps {
  years: number[]
  /** `null` means all years. */
  value: number | null
  onChange: (year: number | null) => void
}

const getLabel = (year: number | null) => (year === null ? 'All cries' : String(year))

/** Picks a year from within a heading, in the style of that heading. */
export function YearMenu({ years, value, onChange }: YearMenuProps) {
  const id = useId()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      <ButtonBase
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        aria-controls={anchor ? id : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ gap: 0.25, borderRadius: 1, font: 'inherit', whiteSpace: 'nowrap' }}
      >
        {getLabel(value)}
        <CaretDownIcon size={20} weight="fill" />
      </ButtonBase>
      <Menu
        id={id}
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        slotProps={{ list: { 'aria-label': 'Year' } }}
      >
        {[...years, null].map((year) => (
          <MenuItem
            key={getLabel(year)}
            role="menuitemradio"
            aria-checked={year === value}
            selected={year === value}
            onClick={() => {
              onChange(year)
              setAnchor(null)
            }}
          >
            {getLabel(year)}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
