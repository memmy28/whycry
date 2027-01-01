import { createTheme } from '@mui/material/styles'

// Keep in sync with the theme colors in index.html and vite.config.ts
const DARK_BLUE = '#243342'
const LIGHT_BLUE = '#c8e4ee'
const GRADIENT_TOP = '#82A2BF'
export const GRADIENT_BOTTOM = LIGHT_BLUE

/** Keeps the app as narrow as a large phone on wider screens. */
export const CONTENT_WIDTH = 430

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
  // Corners of fields, cards, dialogs and everything else that is not a pill
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"PT Serif", Georgia, serif',
    // PT Serif has no 500 weight
    fontWeightMedium: 700,
    h1: { ...DISPLAY_FONT, fontSize: '2.125rem', lineHeight: 1.2 },
    h2: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3 },
  },
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: LIGHT_BLUE,
          border: `2px solid ${DARK_BLUE}`,
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          flexGrow: 0,
          flexWrap: 'nowrap',
          padding: '0 6px 0 12px',
          '&&': { minWidth: 0 },
          backgroundColor: LIGHT_BLUE,
          color: DARK_BLUE,
          border: `2px solid ${DARK_BLUE}`,
          fontSize: '0.875rem',
          fontWeight: 700,
        },
        action: { marginRight: 0, paddingLeft: 4 },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          marginBlock: 4,
          backgroundColor: LIGHT_BLUE,
          border: `2px solid ${DARK_BLUE}`,
        },
        listbox: {
          padding: 4,
          '& .MuiAutocomplete-option': {
            borderRadius: 6,
            paddingInline: 10,
            overflowWrap: 'anywhere',
            '&.Mui-focused': { backgroundColor: DARK_BLUE, color: LIGHT_BLUE },
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          marginBlock: 4,
          maxHeight: '60vh',
          backgroundColor: LIGHT_BLUE,
          border: `2px solid ${DARK_BLUE}`,
        },
        list: { display: 'grid', gap: 2, padding: 4 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          paddingInline: 10,
          whiteSpace: 'normal',
          overflowWrap: 'anywhere',
          '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': {
            backgroundColor: DARK_BLUE,
            color: LIGHT_BLUE,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderWidth: 2, borderColor: DARK_BLUE },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        // Slim rounded scrollbars
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-track': { background: 'transparent' },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: DARK_BLUE,
          borderRadius: 999,
          // The transparent border makes the bar slimmer than its grab area
          border: '2px solid transparent',
          backgroundClip: 'content-box',
        },
        // Firefox has no ::-webkit-scrollbar
        '@supports not selector(::-webkit-scrollbar)': {
          '*': { scrollbarWidth: 'thin', scrollbarColor: `${DARK_BLUE} transparent` },
        },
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
