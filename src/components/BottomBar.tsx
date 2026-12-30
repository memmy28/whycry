import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import {
  ChartBarIcon,
  GearSixIcon,
  HouseIcon,
  PlusIcon,
  UserIcon,
  type Icon,
} from '@phosphor-icons/react'
import { Link, useLocation } from 'react-router'
import { GRADIENT_BOTTOM } from '../theme'
import { Drop, DROP_MASK } from './Drop'

/** Height below the line, without the safe area. */
export const BOTTOM_BAR_HEIGHT = 60
/** How far the "+" drop sticks out above the line. */
export const DROP_OVERHANG = 64

const PILL_WIDTH = 56
const PILL_HEIGHT = 40

interface NavItemProps {
  label: string
  path: string
  icon: Icon
}

function NavItem({ label, path, icon: ItemIcon }: NavItemProps) {
  const active = useLocation().pathname === path

  return (
    <ButtonBase
      component={Link}
      to={path}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      sx={{
        height: BOTTOM_BAR_HEIGHT,
        color: active ? 'secondary.main' : 'primary.main',
        // Clip the click ripple to the pill instead of the whole tap area
        '& .MuiTouchRipple-root': {
          inset: `calc(50% - ${PILL_HEIGHT / 2}px) calc(50% - ${PILL_WIDTH / 2}px)`,
          borderRadius: 999,
        },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: PILL_WIDTH,
          height: PILL_HEIGHT,
          borderRadius: 999,
          bgcolor: active ? 'primary.main' : 'transparent',
          transition: 'background-color 150ms',
        }}
      >
        <ItemIcon size={28} weight="fill" />
      </Box>
    </ButtonBase>
  )
}

function NewCryButton() {
  const active = useLocation().pathname === '/new-cry'

  return (
    <Box sx={{ position: 'relative' }}>
      <ButtonBase
        component={Link}
        to="/new-cry"
        aria-label="New cry"
        aria-current={active ? 'page' : undefined}
        sx={{
          position: 'absolute',
          top: -DROP_OVERHANG,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'secondary.main',
          '& .MuiTouchRipple-root': { mask: DROP_MASK },
        }}
      >
        <Drop color="primary" sx={{ width: 78 }} />
        <Box sx={{ position: 'absolute', display: 'flex', bottom: 28 }}>
          {/* The stroke makes it thicker than the boldest Phosphor weight. */}
          <PlusIcon size={34} weight="bold" stroke="currentColor" strokeWidth={10} />
        </Box>
      </ButtonBase>
    </Box>
  )
}

export function BottomBar() {
  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        position: 'fixed',
        insetInline: 0,
        bottom: 0,
        zIndex: 'appBar',
        pb: 'env(safe-area-inset-bottom)',
        borderTop: 2,
        borderColor: 'primary.main',
        bgcolor: GRADIENT_BOTTOM,
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 110px 1fr 1fr',
          maxWidth: 'sm',
          mx: 'auto',
        }}
      >
        <NavItem label="Overview" path="/" icon={HouseIcon} />
        <NavItem label="Evaluations" path="/evaluations" icon={ChartBarIcon} />
        <NewCryButton />
        <NavItem label="Settings" path="/settings" icon={GearSixIcon} />
        <NavItem label="User" path="/user" icon={UserIcon} />
      </Box>
    </Box>
  )
}
