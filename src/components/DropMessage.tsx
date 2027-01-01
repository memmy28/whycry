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

export function DropMessage({ icon: MessageIcon, title, children }: DropMessageProps) {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center', textAlign: 'center', mt: 5 }}>
      <Box sx={{ position: 'relative', display: 'flex', color: 'secondary.main' }}>
        <Drop color="primary" sx={{ width: 80 }} />
        <Box sx={{ position: 'absolute', insetInline: 0, bottom: 27, display: 'grid' }}>
          <MessageIcon size={40} weight="fill" style={{ justifySelf: 'center' }} />
        </Box>
      </Box>
      <Typography variant="h2" sx={{ pt: 2 }}>
        {title}
      </Typography>
      <Typography sx={{ maxWidth: 350 }}>{children}</Typography>
    </Stack>
  )
}
