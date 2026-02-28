import { fetchHoroscope } from './apiNinjas';
import { fetchAffirmation } from './zenQuotes';
import { personalizeQuote } from './claudePersonalizer';
import { getCachedQuote, setCachedQuote, DailyQuote } from '../store/quoteCache';

export interface QuoteRequest {
  userName: string;
  zodiacSign: string;
  zodiacElement: string;
  birthdate: string;
  forceRefresh?: boolean;
}

const FALLBACK_QUOTES = [
  "The universe doesn't owe you clarity — but you owe yourself the courage to sit with uncertainty until something real surfaces.",
  "Stop waiting for the right moment. You're the right moment. You've always been.",
  "Your patterns are not your destiny. They're just the story you haven't finished editing yet.",
  "Not every door that closes is a loss. Some are just the universe's way of redirecting your aim.",
  "The version of you that's afraid and the version that's ready? They're the same person. Only the breath is different.",
];

function getSeededFallback(zodiacSign: string): string {
  const seed = zodiacSign.charCodeAt(0) + new Date().getDate();
  return FALLBACK_QUOTES[seed % FALLBACK_QUOTES.length];
}

export async function getDailyQuote(request: QuoteRequest): Promise<DailyQuote> {
  const { userName, zodiacSign, zodiacElement, birthdate, forceRefresh } = request;

  if (!forceRefresh) {
    const cached = await getCachedQuote();
    if (cached && cached.zodiacSign === zodiacSign) return cached;
  }

  const [rawHoroscope, rawAffirmation] = await Promise.allSettled([
    fetchHoroscope(zodiacSign),
    fetchAffirmation(),
  ]).then((results) => [
    results[0].status === 'fulfilled' ? results[0].value : null,
    results[1].status === 'fulfilled' ? results[1].value : null,
  ]);

  let quoteText = await personalizeQuote({ userName, zodiacSign, zodiacElement, birthdate, rawHoroscope, rawAffirmation });
  let source: DailyQuote['source'] = 'fallback';
  if (quoteText) { source = rawHoroscope ? 'horoscope' : 'affirmation'; }
  else { quoteText = getSeededFallback(zodiacSign); }

  const today = new Date();
  const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const quote: DailyQuote = { text: quoteText, zodiacSign, userName, date: dateKey, source, generatedAt: Date.now() };
  await setCachedQuote(quote);
  return quote;
}
