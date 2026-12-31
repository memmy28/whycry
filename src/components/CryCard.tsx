import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { CaretDownIcon, CaretUpIcon, SmileyIcon, TrashIcon } from '@phosphor-icons/react'
import dayjs from 'dayjs'
import { useEffect, useId, useRef, useState } from 'react'
import { CRY_LEVELS, CRY_TIMES, type Cry } from '../cries/cry'
import { Drop } from './Drop'
import { LEVEL_DROP_WIDTHS } from './levelDropWidths'
import { Pill } from './Pill'

/** The big drop leaves room for this many lines of details without opening the card. */
const PREVIEW_LINES = 3

export function CryCard({ cry, onDelete }: { cry: Cry; onDelete: () => void }) {
  const { date, time, level, happy, reasons, details } = cry
  const detailsId = useId()
  const detailsRef = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [previewCut, setPreviewCut] = useState(false)

  const hasPreview = level === 'strong'
  const expandable = details !== '' && (!hasPreview || previewCut)
  const formattedDate = dayjs(date).format('DD.MM.YYYY')

  useEffect(() => {
    const element = detailsRef.current
    // An open card shows everything, so only the preview can tell whether text is cut off
    if (!element || !hasPreview || open) return
    const observer = new ResizeObserver(() =>
      setPreviewCut(element.scrollHeight > element.clientHeight),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [hasPreview, open, details])

  return (
    <Box
      component="li"
      sx={{
        display: 'flex',
        gap: 1.5,
        p: 1.25,
        border: 2,
        borderColor: 'primary.main',
        borderRadius: 1,
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          width: LEVEL_DROP_WIDTHS.strong,
        }}
      >
        <Drop
          color="primary"
          titleAccess={CRY_LEVELS.find(({ value }) => value === level)?.label}
          sx={{ width: LEVEL_DROP_WIDTHS[level] }}
        />
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={{ fontWeight: 700, lineHeight: 1.3, mb: 0.75 }}>
              {formattedDate}
            </Typography>
            <Stack direction="row" useFlexGap spacing={0.5} sx={{ flexWrap: 'wrap' }}>
              {reasons.map((reason) => (
                <Pill key={reason} filled>
                  <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {reason}
                  </Box>
                </Pill>
              ))}
              {time && (
                <Pill filled={false}>{CRY_TIMES.find(({ value }) => value === time)?.label}</Pill>
              )}
              {happy && (
                <Pill filled={false}>
                  <SmileyIcon size={18} weight="bold" aria-label="Happy-Cry" />
                </Pill>
              )}
            </Stack>
          </Box>
          <Stack sx={{ flexShrink: 0, alignItems: 'center', mt: -0.75, mr: -0.75 }}>
            <IconButton
              color="primary"
              aria-label={`Delete cry from ${formattedDate}`}
              onClick={onDelete}
              sx={{ p: 0.75 }}
            >
              <TrashIcon size={20} weight="bold" />
            </IconButton>
            {expandable && (
              <IconButton
                color="primary"
                aria-label={`Details of ${formattedDate}`}
                aria-expanded={open}
                aria-controls={open || hasPreview ? detailsId : undefined}
                onClick={() => setOpen(!open)}
                sx={{ p: 0.5 }}
              >
                {open ? (
                  <CaretUpIcon size={24} weight="fill" />
                ) : (
                  <CaretDownIcon size={24} weight="fill" />
                )}
              </IconButton>
            )}
          </Stack>
        </Stack>
        {details !== '' && (open || hasPreview) && (
          <Typography
            id={detailsId}
            ref={detailsRef}
            sx={{
              mt: 0.75,
              lineHeight: 1.35,
              whiteSpace: 'pre-wrap',
              overflowWrap: 'anywhere',
              ...(!open && {
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: PREVIEW_LINES,
                overflow: 'hidden',
              }),
            }}
          >
            {details}
          </Typography>
        )}
      </Box>
    </Box>
  )
}
