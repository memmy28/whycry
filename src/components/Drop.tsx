import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

const DROP_PATH =
  'M64 4C67-1 75-1 78 4C100 34 142 80 142 121A71 71 0 0 1 0 121C0 80 42 34 64 4Z'

/** The drop as a CSS mask, to clip other elements to its shape. */
export const DROP_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 142 192'%3E%3Cpath d='${DROP_PATH}'/%3E%3C/svg%3E") center / 100% 100% no-repeat`

/** Teardrop shape. Set the width via `sx`; the height follows. */
export function Drop({ outlined = false, sx, ...props }: SvgIconProps & { outlined?: boolean }) {
  return (
    <SvgIcon
      viewBox="0 0 142 192"
      sx={[
        { height: 'auto', aspectRatio: '142 / 192', overflow: 'visible' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    >
      <path
        d={DROP_PATH}
        fill={outlined ? 'none' : undefined}
        stroke="currentColor"
        strokeWidth={outlined ? 2 : 0}
        vectorEffect="non-scaling-stroke"
      />
    </SvgIcon>
  )
}
