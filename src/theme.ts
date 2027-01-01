import { createTheme } from '@mui/material/styles'
import type { ColorTheme } from './themes'

/** Keeps the app as narrow as a large phone on wider screens. */
export const CONTENT_WIDTH = 430

/** Only has weight 400; anything bolder would be faked by the browser. */
export const DISPLAY_FONT = {
  fontFamily: '"Henny Penny", system-ui, sans-serif',
  fontWeight: 400,
}

export function createAppTheme({ dark, medium, light }: ColorTheme) {
  return createTheme({
    palette: {
      primary: { main: dark, contrastText: '#ffffff' },
      secondary: { main: light, contrastText: dark },
      text: { primary: dark },
      // Fallback behind the gradient
      background: { default: light },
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
            backgroundColor: light,
            border: `2px solid ${dark}`,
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
            backgroundColor: light,
            color: dark,
            border: `2px solid ${dark}`,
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
            backgroundColor: light,
            border: `2px solid ${dark}`,
          },
          listbox: {
            padding: 4,
            '& .MuiAutocomplete-option': {
              borderRadius: 6,
              paddingInline: 10,
              overflowWrap: 'anywhere',
              '&.Mui-focused': { backgroundColor: dark, color: light },
            },
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            marginBlock: 4,
            maxHeight: '60vh',
            backgroundColor: light,
            border: `2px solid ${dark}`,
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
              backgroundColor: dark,
              color: light,
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          notchedOutline: { borderWidth: 2, borderColor: dark },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          // Slim rounded scrollbars
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-track': { background: 'transparent' },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: dark,
            borderRadius: 999,
            // The transparent border makes the bar slimmer than its grab area
            border: '2px solid transparent',
            backgroundClip: 'content-box',
          },
          // Firefox has no ::-webkit-scrollbar
          '@supports not selector(::-webkit-scrollbar)': {
            '*': { scrollbarWidth: 'thin', scrollbarColor: `${dark} transparent` },
          },
          // A fixed layer keeps the gradient at screen height while pages scroll.
          // (`background-attachment: fixed` is unreliable on iOS.)
          'body::before': {
            content: '""',
            position: 'fixed',
            inset: 0,
            zIndex: -1,
            background: `linear-gradient(to bottom, ${medium}, ${light})`,
          },
        },
      },
    },
  })
}
