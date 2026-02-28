export async function fetchAffirmation(): Promise<string | null> {
  try {
    const response = await fetch('https://zenquotes.io/api/today');
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.length === 0) return null;
    return `${data[0].q} — ${data[0].a}`;
  } catch { return null; }
}
