import { createTheme } from '@mui/material/styles'

// Keep in sync with the theme colors in index.html and vite.config.ts
const DARK_BLUE = '#30445b'
const LIGHT_BLUE = '#c8e4ee'
const GRADIENT_TOP = '#7794b6'
export const GRADIENT_BOTTOM = '#dffaff'

/** Only has weight 400; anything bolder would be faked by the browser. */
export const DISPLAY_FONT = {
  fontFamily: '"Henny Penny", system-ui, sans-serif',
  fontWeight: 400,
}

export const theme = createTheme({
  palette: {
    primary: { main: DARK_BLUE, contrastText: '#ffffff' },
    secondary: { main: LIGHT_BLUE, contrastText: DARK_BLUE },
    text: { primary: DARK_BLUE },
    // Fallback behind the gradient
    background: { default: LIGHT_BLUE },
  },
  typography: {
    fontFamily: '"PT Serif", Georgia, serif',
    // PT Serif has no 500 weight
    fontWeightMedium: 700,
    h1: { ...DISPLAY_FONT, fontSize: '2.125rem', lineHeight: 1.2 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // A fixed layer keeps the gradient at screen height while pages scroll.
        // (`background-attachment: fixed` is unreliable on iOS.)
        'body::before': {
          content: '""',
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          background: `linear-gradient(to bottom, ${GRADIENT_TOP}, ${GRADIENT_BOTTOM})`,
        },
      },
    },
  },
})
