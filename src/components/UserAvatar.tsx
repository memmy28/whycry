import Avatar from '@mui/material/Avatar'
import { decomposeColor, useTheme } from '@mui/material/styles'
import { UserIcon } from '@phosphor-icons/react'
import { useId } from 'react'

/** Midtones lean towards the dark color, so colorful backgrounds end up close to it. */
const MIDTONE = 0.25

/** The profile picture in the colors of the design, or an icon if there is none. */
export function UserAvatar({ photoURL }: { photoURL: string | null }) {
  const filterId = useId()
  const { primary, secondary } = useTheme().palette
  const dark = decomposeColor(primary.main).values
  const light = decomposeColor(secondary.main).values

  /** What black, medium gray and white turn into, for one color channel. */
  const channel = (index: 0 | 1 | 2) =>
    [0, MIDTONE, 1]
      .map((amount) => (dark[index] + (light[index] - dark[index]) * amount) / 255)
      .join(' ')

  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={channel(0)} />
            <feFuncG type="table" tableValues={channel(1)} />
            <feFuncB type="table" tableValues={channel(2)} />
          </feComponentTransfer>
        </filter>
      </svg>
      <Avatar
        src={photoURL ?? undefined}
        alt=""
        slotProps={{
          img: {
            // Google refuses some profile pictures when it is told the page they are on
            referrerPolicy: 'no-referrer',
            style: { filter: `url("#${filterId}")` },
          },
        }}
        sx={{ width: 64, height: 64, bgcolor: 'primary.main', color: 'secondary.main' }}
      >
        <UserIcon size={36} weight="fill" />
      </Avatar>
    </>
  )
}
