export const Colors = {
  // Deep space palette
  background: '#0D0A1A',
  backgroundSecondary: '#13102A',
  surface: '#1A1535',
  surfaceLight: '#221E45',

  // Gold accents
  gold: '#C9A84C',
  goldLight: '#E8C97A',
  goldDim: '#7A6030',

  // Text
  textPrimary: '#F0E8D8',
  textSecondary: '#9B8FA8',
  textMuted: '#5A5070',

  // Accents
  indigo: '#4A3F8A',
  indigoLight: '#6B5EBD',
  violet: '#7B5EA7',

  // Card
  cardBackground: '#16122E',
  cardBorder: '#2E2558',
  cardGlow: 'rgba(201, 168, 76, 0.15)',

  // Status
  success: '#6BCB77',
  error: '#FF6B6B',

  // Widget
  widgetBackground: '#0D0A1A',
  widgetText: '#F0E8D8',
};

export const Typography = {
  fontFamily: {
    viaoda: 'ViaodaLibre_400Regular',
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 16,
    lg: 18,
    xl: 22,
    '2xl': 26,
    '3xl': 32,
    '4xl': 40,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

export const BorderRadius = {
  sm: 6,
  md: 12,
  lg: 18,
  xl: 24,
  card: 16,
};

export const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', dateRange: 'Mar 21 – Apr 19', element: 'Fire' },
  { name: 'Taurus', symbol: '♉', dateRange: 'Apr 20 – May 20', element: 'Earth' },
  { name: 'Gemini', symbol: '♊', dateRange: 'May 21 – Jun 20', element: 'Air' },
  { name: 'Cancer', symbol: '♋', dateRange: 'Jun 21 – Jul 22', element: 'Water' },
  { name: 'Leo', symbol: '♌', dateRange: 'Jul 23 – Aug 22', element: 'Fire' },
  { name: 'Virgo', symbol: '♍', dateRange: 'Aug 23 – Sep 22', element: 'Earth' },
  { name: 'Libra', symbol: '♎', dateRange: 'Sep 23 – Oct 22', element: 'Air' },
  { name: 'Scorpio', symbol: '♏', dateRange: 'Oct 23 – Nov 21', element: 'Water' },
  { name: 'Sagittarius', symbol: '♐', dateRange: 'Nov 22 – Dec 21', element: 'Fire' },
  { name: 'Capricorn', symbol: '♑', dateRange: 'Dec 22 – Jan 19', element: 'Earth' },
  { name: 'Aquarius', symbol: '♒', dateRange: 'Jan 20 – Feb 18', element: 'Air' },
  { name: 'Pisces', symbol: '♓', dateRange: 'Feb 19 – Mar 20', element: 'Water' },
] as const;

export type ZodiacSign = typeof ZODIAC_SIGNS[number]['name'];

export const BACKGROUND_TASK_NAME = 'MIDNIGHT_QUOTE_REFRESH';

export function getZodiacFromBirthdate(month: number, day: number): ZodiacSign {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

// Extra colors used by pre-generated components
// Extending Colors object isn't possible after declaration, so we export these separately
// and the Colors object is the canonical reference

export const ExtraColors = {
  card: '#13102A',
  void: '#05050F',
  primary: '#C9A84C',
};

export const ELEMENT_COLORS: Record<string, { primary: string; secondary: string }> = {
  Fire:  { primary: '#E8643C', secondary: '#F4A56A' },
  Earth: { primary: '#7CB87C', secondary: '#A8D4A8' },
  Air:   { primary: '#7BA8D4', secondary: '#A8C8E8' },
  Water: { primary: '#7B8FD4', secondary: '#A8B8EC' },
};

export const TAROT_CARD_TITLES: Record<string, string> = {
  Aries:       'The Pioneer',
  Taurus:      'The Cultivator',
  Gemini:      'The Messenger',
  Cancer:      'The Nurturer',
  Leo:         'The Luminary',
  Virgo:       'The Refiner',
  Libra:       'The Harmonist',
  Scorpio:     'The Transformer',
  Sagittarius: 'The Seeker',
  Capricorn:   'The Architect',
  Aquarius:    'The Visionary',
  Pisces:      'The Mystic',
};

export interface ZodiacSignData {
  name: ZodiacSign;
  symbol: string;
  element: string;
  dateRange: string;
}
