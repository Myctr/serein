export type ThemePreference = 'system' | 'light' | 'dark';
export type ThemeScheme = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  border: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  accent: string;
  accentSoft: string;
  accentStrong: string;
  onAccent: string;
  mint: string;
  danger: string;
  overlay: string;
  shadow: string;
  tabBar: string;
}

export const lightColors: ThemeColors = {
  background: '#F4F6F3',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#E9EFEB',
  border: '#DDE6E0',
  text: '#0E1F1A',
  textMuted: '#566B63',
  textSubtle: '#788A83',
  accent: '#0F766E',
  accentSoft: '#D8F1EC',
  accentStrong: '#0B5D57',
  onAccent: '#FFFFFF',
  mint: '#7DE8D1',
  danger: '#B42318',
  overlay: 'rgba(6, 16, 20, 0.45)',
  shadow: '#0A1F1A',
  tabBar: 'rgba(255, 255, 255, 0.96)',
};

export const darkColors: ThemeColors = {
  background: '#07111B',
  surface: '#0E1B28',
  surfaceElevated: '#152536',
  surfaceMuted: '#142434',
  border: '#22364A',
  text: '#F1F7F5',
  textMuted: '#A9BFCC',
  textSubtle: '#8298A8',
  accent: '#7DE8D1',
  accentSoft: '#123C3B',
  accentStrong: '#9BF0DF',
  onAccent: '#062019',
  mint: '#7DE8D1',
  danger: '#FF8A80',
  overlay: 'rgba(0, 0, 0, 0.62)',
  shadow: '#000000',
  tabBar: 'rgba(8, 19, 30, 0.96)',
};

export const themes: Record<ThemeScheme, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
} as const;

export const typography = {
  display: 'Ubuntu-Bold',
  heading: 'Ubuntu-Bold',
  subheading: 'Ubuntu-Medium',
  body: 'Ubuntu',
  bodyStrong: 'Ubuntu-Medium',
  caption: 'Ubuntu',
} as const;
