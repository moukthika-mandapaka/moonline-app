const API_NINJAS_KEY = process.env.EXPO_PUBLIC_API_NINJAS_KEY ?? '';
const BASE_URL = 'https://api.api-ninjas.com/v1/horoscope';

export async function fetchHoroscope(zodiacSign: string): Promise<string | null> {
  if (!API_NINJAS_KEY) return null;
  try {
    const response = await fetch(`${BASE_URL}?zodiac=${zodiacSign.toLowerCase()}`, { headers: { 'X-Api-Key': API_NINJAS_KEY } });
    if (!response.ok) return null;
    const data = await response.json();
    return data.horoscope ?? null;
  } catch { return null; }
}
