import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ConfettiIcon } from '@phosphor-icons/react'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { CryCard } from '../components/CryCard'
import { DeleteCryDialog } from '../components/DeleteCryDialog'
import { DropMessage } from '../components/DropMessage'
import { FilterMenu } from '../components/FilterMenu'
import { Pill } from '../components/Pill'
import { CRY_LEVELS, type Cry } from '../cries/cry'
import { filterMonths, getMonths, NO_FILTERS, type CryFilters } from '../cries/overview'
import { deleteCry } from '../cries/storage'
import { useUserData } from '../cries/UserDataContext'

const MONTH_OPTIONS = Array.from({ length: 12 }, (_, month) => ({
  value: month,
  label: dayjs(new Date(2000, month, 1)).format('MMMM'),
}))

function Message({ title, children }: { title?: string; children: string }) {
  return (
    <Box sx={{ py: 3, textAlign: 'center' }}>
      {title && (
        <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3 }}>
          {title}
        </Typography>
      )}
      <Typography>{children}</Typography>
    </Box>
  )
}

function NoCriesYet({ children }: { children: string }) {
  return (
    <DropMessage icon={ConfettiIcon} title="Congratulations!">
      {children}
    </DropMessage>
  )
}

export function OverviewPage() {
  const uid = useAuth().user!.uid
  const navigate = useNavigate()
  const { cries } = useUserData()
  const [deleting, setDeleting] = useState<Cry>()
  const [filters, setFilters] = useState<CryFilters>(NO_FILTERS)
  const changeFilters = (changes: Partial<CryFilters>) => setFilters({ ...filters, ...changes })

  const months = useMemo(() => getMonths(cries), [cries])
  const shownMonths = useMemo(() => filterMonths(months, filters), [months, filters])

  const yearOptions = [...new Set(months.map(({ key }) => Number(key.slice(0, 4))))].map(
    (year) => ({ value: year, label: String(year) }),
  )
  const reasonOptions = [...new Set(cries.flatMap(({ reasons }) => reasons))]
    .sort((a, b) => a.localeCompare(b))
    .map((reason) => ({ value: reason, label: reason }))

  /** Months without any cries, no matter the filters. */
  const crylessMonths = new Set(
    months.filter((month) => month.cries.length === 0).map(({ key }) => key),
  )
  const currentMonth = dayjs().format('YYYY-MM')

  return (
    <>
      {months.length === 0 ? (
        <>
          <Typography variant="h1">{dayjs().format('MMMM YYYY')}</Typography>
          <NoCriesYet>No cries logged yet. Tap the + to add one.</NoCriesYet>
        </>
      ) : (
        <>
          {/* Only for screen readers: the months are the visible headings */}
          <Box component="h1" sx={{ position: 'absolute', m: 0, clipPath: 'inset(50%)' }}>
            Overview
          </Box>

          <Stack
            direction="row"
            role="group"
            aria-label="Filters"
            // Just narrow enough for all filters to fit on one line at 390px
            sx={{
              flexWrap: 'wrap',
              columnGap: '2px',
              rowGap: 0.5,
              // Stretch the pills so that each line is as wide as the cards
              '& > button, & > button > :first-of-type': { flexGrow: 1 },
            }}
          >
            <FilterMenu
              label="Year"
              options={yearOptions}
              selected={filters.years}
              onChange={(years) => changeFilters({ years })}
            />
            <FilterMenu
              label="Month"
              options={MONTH_OPTIONS}
              selected={filters.months}
              onChange={(selected) => changeFilters({ months: selected })}
            />
            <FilterMenu
              label="Reasons"
              options={reasonOptions}
              selected={filters.reasons}
              onChange={(reasons) => changeFilters({ reasons })}
            />
            <FilterMenu
              label="Level"
              options={CRY_LEVELS}
              selected={filters.levels}
              onChange={(levels) => changeFilters({ levels })}
            />
            <ButtonBase
              aria-pressed={filters.excludeHappy}
              onClick={() => changeFilters({ excludeHappy: !filters.excludeHappy })}
              sx={{ borderRadius: 999 }}
            >
              <Pill filled={filters.excludeHappy}>Exclude Happy-Cries</Pill>
            </ButtonBase>
          </Stack>

          {shownMonths.length === 0 && <Message>No months match your filters.</Message>}

          {shownMonths.map(({ key, cries: monthCries }) => {
            const name = dayjs(`${key}-01`).format('MMMM YYYY')
            return (
              <Box component="section" key={key} aria-labelledby={`month-${key}`} sx={{ mt: 4 }}>
                <Typography variant="h1" component="h2" id={`month-${key}`} gutterBottom>
                  {name}
                </Typography>
                {monthCries.length > 0 ? (
                  <Stack component="ul" spacing={1} sx={{ m: 0, p: 0, listStyle: 'none' }}>
                    {monthCries.map((cry) => (
                      <CryCard key={cry.id} cry={cry} onDelete={() => setDeleting(cry)} />
                    ))}
                  </Stack>
                ) : !crylessMonths.has(key) ? (
                  <Message>{`No matching cries in ${name}.`}</Message>
                ) : key === currentMonth ? (
                  <NoCriesYet>No cries logged this month yet. Tap the + to add one.</NoCriesYet>
                ) : (
                  <Message title="Congratulations!">{`No cries logged in ${name}!`}</Message>
                )}
              </Box>
            )
          })}
        </>
      )}

      {deleting && (
        <DeleteCryDialog
          cry={deleting}
          onDelete={async () => {
            await deleteCry(uid, deleting.id)
            setDeleting(undefined)
            navigate('/', { replace: true, state: { message: 'Cry deleted' } })
          }}
          onClose={() => setDeleting(undefined)}
        />
      )}
    </>
  )
}
