import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import {
  ChartBarIcon,
  GearSixIcon,
  HouseIcon,
  PlusCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { Link, Outlet, useLocation } from 'react-router'

const NAV_ITEMS = [
  { label: 'Overview', path: '/', Icon: HouseIcon },
  { label: 'Evaluations', path: '/evaluations', Icon: ChartBarIcon },
  { label: 'New cry', path: '/new-cry', Icon: PlusCircleIcon },
  { label: 'User', path: '/user', Icon: UserIcon },
  { label: 'Settings', path: '/settings', Icon: GearSixIcon },
]

export function AppLayout() {
  const { pathname } = useLocation()

  return (
    <>
      <Container
        component="main"
        maxWidth="sm"
        sx={{ pt: 3, pb: 'calc(80px + env(safe-area-inset-bottom))' }}
      >
        <Outlet />
      </Container>
      <Paper
        component="nav"
        aria-label="Main navigation"
        elevation={3}
        square
        sx={{
          position: 'fixed',
          insetInline: 0,
          bottom: 0,
          zIndex: 'appBar',
          pb: 'env(safe-area-inset-bottom)',
        }}
      >
        <BottomNavigation value={pathname}>
          {NAV_ITEMS.map(({ label, path, Icon }) => (
            <BottomNavigationAction
              key={path}
              component={Link}
              to={path}
              value={path}
              aria-label={label}
              aria-current={pathname === path ? 'page' : undefined}
              icon={<Icon size={28} weight={pathname === path ? 'fill' : 'regular'} />}
              sx={{ minWidth: 0 }}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </>
  )
}
