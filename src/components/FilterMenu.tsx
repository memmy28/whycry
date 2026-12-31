import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useId, useState } from 'react'
import { Pill } from './Pill'

interface FilterMenuProps<T> {
  label: string
  options: readonly { value: T; label: string }[]
  /** Empty means no filter. */
  selected: T[]
  onChange: (selected: T[]) => void
}

/** A pill that opens a menu to pick any number of options. */
export function FilterMenu<T extends string | number>({
  label,
  options,
  selected,
  onChange,
}: FilterMenuProps<T>) {
  const id = useId()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const active = selected.length > 0
  const summary =
    selected.length === 1
      ? // The option is gone once the last cry with it is deleted
        (options.find(({ value }) => value === selected[0])?.label ?? selected[0])
      : `${label} (${selected.length})`

  const toggle = (value: T) =>
    onChange(
      selected.includes(value) ? selected.filter((other) => other !== value) : [...selected, value],
    )

  return (
    <>
      <ButtonBase
        aria-label={active ? `${label}: ${selected.length} selected` : label}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        aria-controls={anchor ? id : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ borderRadius: 999 }}
      >
        <Pill filled={active}>
          <Box component="span" sx={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {active ? summary : label}
          </Box>
        </Pill>
      </ButtonBase>
      <Menu
        id={id}
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        slotProps={{ list: { 'aria-label': label } }}
      >
        <MenuItem
          role="menuitemcheckbox"
          aria-checked={!active}
          selected={!active}
          onClick={() => {
            onChange([])
            setAnchor(null)
          }}
        >
          All
        </MenuItem>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            role="menuitemcheckbox"
            aria-checked={selected.includes(option.value)}
            selected={selected.includes(option.value)}
            onClick={() => toggle(option.value)}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
