export interface ColorTheme {
  name: string
  dark: string
  medium: string
  light: string
}

export const THEMES: [ColorTheme, ...ColorTheme[]] = [
  {
    // Keep in sync with the colors in index.html and vite.config.ts
    name: 'Blue',
    dark: '#243342',
    medium: '#82A2BF',
    light: '#c8e4ee',
  },
  {
    name: 'Lilac',
    dark: '#30223A',
    medium: '#A182B5',
    light: '#C5B2D2',
  },
  {
    name: 'Berry',
    dark: '#46303E',
    medium: '#B998AB',
    light: '#DAC8D3',
  },
  {
    name: 'Ruby',
    dark: '#431E1E',
    medium: '#C57D7D',
    light: '#D39C9C',
  },
  {
    name: 'Sunset',
    dark: '#592727',
    medium: '#E2A46A',
    light: '#E6DA8F',
  },
  {
    name: 'Forest',
    dark: '#2A372B',
    medium: '#89A48D',
    light: '#A1C4A6',
  },
  {
    name: 'Wood',
    dark: '#3A2D22',
    medium: '#B09173',
    light: '#D6B38F',
  },
  {
    name: 'B&W',
    dark: '#080808',
    medium: '#eaeaea',
    light: '#eaeaea',
  },
  {
    name: 'Gray',
    dark: '#080808',
    medium: '#7A7A7A',
    light: '#C9C9C9',
  },

]

export const DEFAULT_THEME = THEMES[0]

/** Falls back to the default, e.g. for a theme that was renamed or removed. */
export const findTheme = (name: string | null) =>
  THEMES.find((theme) => theme.name === name) ?? DEFAULT_THEME
