import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { PencilSimpleIcon, PlusIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { DEFAULT_REASON } from '../cries/cry'
import { getKnownReasons, replaceReason } from '../cries/reasons'
import { updatePreferences, updateReasons } from '../cries/storage'
import { useUserData } from '../cries/UserDataContext'
import { Pill } from './Pill'
import { ReasonDialog } from './ReasonDialog'

export function ReasonSettings() {
  const uid = useAuth().user!.uid
  const { cries, preferences } = useUserData()
  const { reasonLabels } = preferences
  /** `null` adds a new label, `undefined` means the dialog is closed. */
  const [editing, setEditing] = useState<string | null>()

  const [defaultReason, ...others] = getKnownReasons(cries, reasonLabels)
  const reasons = [defaultReason, ...others.sort((a, b) => a.localeCompare(b))]
  const affected = cries.filter((cry) => cry.reasons.some((reason) => reason === editing))

  const replaceInCries = (reason: string, replacement: string) =>
    affected.map((cry) => ({
      id: cry.id,
      reasons: replaceReason(cry.reasons, reason, replacement),
    }))
  const labelsWithout = (reason: string | null) => reasonLabels.filter((other) => other !== reason)

  return (
    <section aria-labelledby="reason-settings">
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="h2" id="reason-settings">
          Cry-Reasons
        </Typography>
        <ButtonBase onClick={() => setEditing(null)} sx={{ borderRadius: 999 }}>
          <Pill filled={false}>
            <PlusIcon size={12} weight="bold" style={{ marginRight: 4 }} />
            Add new
          </Pill>
        </ButtonBase>
      </Stack>

      <Stack
        component="ul"
        direction="row"
        useFlexGap
        spacing={0.75}
        sx={{ flexWrap: 'wrap', m: 0, p: 0, listStyle: 'none' }}
      >
        {reasons.map((reason) => (
          <Box component="li" key={reason} sx={{ display: 'flex', maxWidth: '100%' }}>
            {reason === DEFAULT_REASON ? (
              <Pill filled>{reason}</Pill>
            ) : (
              <ButtonBase
                aria-label={`Edit ${reason}`}
                onClick={() => setEditing(reason)}
                sx={{ borderRadius: 999, maxWidth: '100%' }}
              >
                <Pill filled>
                  <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {reason}
                  </Box>
                  <PencilSimpleIcon
                    size={12}
                    weight="bold"
                    style={{ marginLeft: 6, flexShrink: 0 }}
                  />
                </Pill>
              </ButtonBase>
            )}
          </Box>
        ))}
      </Stack>

      {editing !== undefined && (
        <ReasonDialog
          reason={editing}
          knownReasons={reasons}
          cryCount={affected.length}
          onSave={(name) =>
            editing === null
              ? updatePreferences(uid, { reasonLabels: [...reasonLabels, name] })
              : updateReasons(uid, replaceInCries(editing, name), [...labelsWithout(editing), name])
          }
          onDelete={(replacement) =>
            updateReasons(uid, replaceInCries(editing!, replacement), labelsWithout(editing))
          }
          onClose={() => setEditing(undefined)}
        />
      )}
    </section>
  )
}
