const CLAUDE_API_KEY = process.env.EXPO_PUBLIC_CLAUDE_API_KEY ?? '';
const API_URL = 'https://api.anthropic.com/v1/messages';

interface PersonalizeOptions {
  userName: string;
  zodiacSign: string;
  zodiacElement: string;
  birthdate: string;
  rawHoroscope?: string | null;
  rawAffirmation?: string | null;
}

const SYSTEM_PROMPT = `You are the voice of a mystical, deeply insightful daily affirmation oracle — part Co-Star astrologer, part no-nonsense life coach, part gentle spiritual guide.

Your role is to generate ONE single daily message for a person. This message should:
- Feel deeply personal, as if written specifically for them
- Blend astrology (using their zodiac sign and element) with real-talk motivational advice and a touch of self-help insight
- Sound like a wise friend who sees through your excuses but loves you anyway
- Be 2-4 sentences max — short, punchy, memorable
- Use "you" directly — second person, intimate
- Avoid generic fortune-cookie platitudes
- Have a slightly poetic, slightly raw quality — like a tarot card reading that actually hits

Always output ONLY the final message — no preamble, no explanation, no quotation marks, no attribution.`;

export async function personalizeQuote(options: PersonalizeOptions): Promise<string | null> {
  if (!CLAUDE_API_KEY) return null;
  const { userName, zodiacSign, zodiacElement, birthdate, rawHoroscope, rawAffirmation } = options;
  const birthDate = new Date(birthdate);
  const today = new Date();
  const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' });

  const contextParts = [
    `Person's name: ${userName}`,
    `Zodiac sign: ${zodiacSign} (${zodiacElement} element)`,
    `Birthday: ${birthDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`,
    `Today is: ${dayOfWeek}, ${today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
  ];

  if (rawHoroscope) contextParts.push(`Today's horoscope context: "${rawHoroscope}"`);
  if (rawAffirmation) contextParts.push(`Inspirational context: "${rawAffirmation}"`);

  const userMessage = `${contextParts.join('\n')}\n\nGenerate today's personalized daily affirmation for ${userName}.`;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': CLAUDE_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 200, system: SYSTEM_PROMPT, messages: [{ role: 'user', content: userMessage }] }),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.content?.[0]?.text?.trim() ?? null;
  } catch { return null; }
}
