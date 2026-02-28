import AsyncStorage from '@react-native-async-storage/async-storage';

export interface DailyQuote {
  text: string;
  zodiacSign: string;
  userName: string;
  date: string;
  source: 'horoscope' | 'affirmation' | 'fallback';
  generatedAt: number;
}

const QUOTE_KEY = '@custom_affirmations/daily_quote';
const HISTORY_KEY = '@custom_affirmations/quote_history';

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export async function getCachedQuote(): Promise<DailyQuote | null> {
  try {
    const raw = await AsyncStorage.getItem(QUOTE_KEY);
    if (!raw) return null;
    const quote = JSON.parse(raw) as DailyQuote;
    if (quote.date === getTodayKey()) return quote;
    return null;
  } catch { return null; }
}

export async function setCachedQuote(quote: DailyQuote): Promise<void> {
  await AsyncStorage.setItem(QUOTE_KEY, JSON.stringify(quote));
  await addToHistory(quote);
}

export async function clearCachedQuote(): Promise<void> {
  await AsyncStorage.removeItem(QUOTE_KEY);
}

export async function getQuoteHistory(): Promise<DailyQuote[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as DailyQuote[];
  } catch { return []; }
}

async function addToHistory(quote: DailyQuote): Promise<void> {
  const history = await getQuoteHistory();
  const filtered = history.filter((q) => q.date !== quote.date);
  const updated = [quote, ...filtered].slice(0, 30);
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}
