import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Icon } from '@phosphor-icons/react'
import { Drop } from './Drop'

interface DropMessageProps {
  icon: Icon
  title: string
  children: string
}

/** Fills an otherwise empty page: an icon in a big drop with a message below. */
export function DropMessage({ icon: MessageIcon, title, children }: DropMessageProps) {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mt: 8 }}>
      <Box sx={{ position: 'relative', display: 'flex', color: 'secondary.main' }}>
        <Drop color="primary" sx={{ width: 120 }} />
        <Box sx={{ position: 'absolute', insetInline: 0, bottom: 30, display: 'grid' }}>
          <MessageIcon size={60} weight="fill" style={{ justifySelf: 'center' }} />
        </Box>
      </Box>
      <Typography variant="h2" sx={{ pt: 2 }}>
        {title}
      </Typography>
      <Typography sx={{ maxWidth: 300 }}>{children}</Typography>
    </Stack>
  )
}
