import ButtonBase from '@mui/material/ButtonBase'
import { XIcon } from '@phosphor-icons/react'
import { CRY_LEVELS, type Cry } from '../cries/cry'
import { hasFilters, NO_FILTERS, type CryFilters } from '../cries/overview'
import { FilterMenu } from './FilterMenu'
import { Pill } from './Pill'

interface CryFilterPillsProps {
  /** Their reasons can be picked. */
  cries: Cry[]
  filters: CryFilters
  onChange: (changes: Partial<CryFilters>) => void
}

/**
 * The filters that decide which cries are shown, to be placed at the end of a row. The last
 * button resets all filters of the row.
 */
export function CryFilterPills({ cries, filters, onChange }: CryFilterPillsProps) {
  const reasonOptions = [...new Set(cries.flatMap(({ reasons }) => reasons))]
    .sort((a, b) => a.localeCompare(b))
    .map((reason) => ({ value: reason, label: reason }))

  return (
    <>
      <FilterMenu
        label="Reasons"
        options={reasonOptions}
        selected={filters.reasons}
        onChange={(reasons) => onChange({ reasons })}
      />
      <FilterMenu
        label="Level"
        options={CRY_LEVELS}
        selected={filters.levels}
        onChange={(levels) => onChange({ levels })}
      />
      <ButtonBase
        aria-pressed={filters.excludeHappy}
        onClick={() => onChange({ excludeHappy: !filters.excludeHappy })}
        sx={{ borderRadius: 999 }}
      >
        <Pill filled={filters.excludeHappy}>Exclude Happy-Cries</Pill>
      </ButtonBase>
      {hasFilters(filters) && (
        <ButtonBase
          aria-label="Reset filters"
          onClick={() => onChange(NO_FILTERS)}
          sx={{ borderRadius: 999 }}
        >
          <Pill filled={false}>
            <XIcon size={14} weight="bold" />
          </Pill>
        </ButtonBase>
      )}
    </>
  )
}
