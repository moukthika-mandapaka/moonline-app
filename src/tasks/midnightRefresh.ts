import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';
import { getCachedQuote, clearCachedQuote } from '../store/quoteCache';

export const MIDNIGHT_REFRESH_TASK = 'MIDNIGHT_QUOTE_REFRESH';

TaskManager.defineTask(MIDNIGHT_REFRESH_TASK, async () => {
  try {
    const cached = await getCachedQuote();
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    if (!cached || cached.date !== todayKey) {
      await clearCachedQuote();
      return BackgroundFetch.BackgroundFetchResult.NewData;
    }
    return BackgroundFetch.BackgroundFetchResult.NoData;
  } catch { return BackgroundFetch.BackgroundFetchResult.Failed; }
});

export async function registerMidnightRefresh(): Promise<void> {
  try {
    const status = await BackgroundFetch.getStatusAsync();
    if (status === BackgroundFetch.BackgroundFetchStatus.Restricted || status === BackgroundFetch.BackgroundFetchStatus.Denied) return;
    await BackgroundFetch.registerTaskAsync(MIDNIGHT_REFRESH_TASK, { minimumInterval: 60 * 60, stopOnTerminate: false, startOnBoot: true });
  } catch (err) { console.error('[MidnightRefresh] Registration failed:', err); }
}

export async function unregisterMidnightRefresh(): Promise<void> {
  try {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(MIDNIGHT_REFRESH_TASK);
    if (isRegistered) await BackgroundFetch.unregisterTaskAsync(MIDNIGHT_REFRESH_TASK);
  } catch {}
}

export function msUntilMidnight(): number {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setDate(midnight.getDate() + 1);
  midnight.setHours(0, 0, 0, 0);
  return midnight.getTime() - now.getTime();
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((v) => String(v).padStart(2, '0')).join(':');
}
