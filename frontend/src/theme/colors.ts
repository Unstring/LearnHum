export const colors = {
  // Light mode colors
  light: {
    background: '#FFFFFF',
    foreground: '#000000',
    card: '#FFFFFF',
    cardBorder: '#E5E5E5',
    muted: '#F5F5F5',
    mutedForeground: '#737373',
    border: '#E5E5E5',
    input: '#FFFFFF',
    primary: '#000000',
    primaryForeground: '#FFFFFF',
    secondary: '#F5F5F5',
    secondaryForeground: '#000000',
  },
  
  // Dark mode colors - improved contrast
  dark: {
    background: '#0A0A0A',
    foreground: '#FAFAFA',
    card: '#1A1A1A',
    cardBorder: '#404040',
    muted: '#262626',
    mutedForeground: '#D4D4D4',
    border: '#404040',
    input: '#1A1A1A',
    primary: '#FAFAFA',
    primaryForeground: '#0A0A0A',
    secondary: '#262626',
    secondaryForeground: '#FAFAFA',
  },
  
  // Grays (same for both modes, used contextually)
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0A0A0A',
  },
  
  // Accent colors (same for both modes)
  red: {
    primary: '#EF4444',
    light: '#FCA5A5',
    dark: '#DC2626',
  },
  yellow: {
    primary: '#F59E0B',
    light: '#FCD34D',
    dark: '#D97706',
  },
  green: {
    primary: '#10B981',
    light: '#6EE7B7',
    dark: '#059669',
  },
  blue: {
    primary: '#3B82F6',
    light: '#93C5FD',
    dark: '#2563EB',
  },
};

export const getThemeColors = (theme: 'light' | 'dark') => {
  return theme === 'dark' ? colors.dark : colors.light;
};

export const getAccentColor = (type: 'red' | 'yellow' | 'green' | 'blue') => {
  return colors[type].primary;
};
