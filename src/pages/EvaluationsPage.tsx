import Typography from '@mui/material/Typography'
import { ChartBarIcon } from '@phosphor-icons/react'
import { DropMessage } from '../components/DropMessage'

export function EvaluationsPage() {
  return (
    <>
      <Typography variant="h1">Cry-nalysis</Typography>
      <DropMessage icon={ChartBarIcon} title="Coming soon...">
        Soon you&apos;ll see here when, why and how much you cry. Until then, just keep logging your
        cries.
      </DropMessage>
    </>
  )
}
