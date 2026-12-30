import Container from '@mui/material/Container'
import { Outlet } from 'react-router'
import { BOTTOM_BAR_HEIGHT, BottomBar, DROP_OVERHANG } from './BottomBar'
import { TopBar } from './TopBar'

export function AppLayout() {
  return (
    <>
      <TopBar />
      <Container
        component="main"
        maxWidth="sm"
        sx={{
          pt: 3,
          // Lets the end of a page scroll clear of the "+" drop
          pb: `calc(${BOTTOM_BAR_HEIGHT + DROP_OVERHANG + 16}px + env(safe-area-inset-bottom))`,
        }}
      >
        <Outlet />
      </Container>
      <BottomBar />
    </>
  )
}
