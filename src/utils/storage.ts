import type { ActivityId, UsageCounts } from '../types/hub';

const USAGE_STORAGE_KEY = 'nst_hub_usage_counts_v1';
const SESSION_ID_KEY = 'nst_hub_session_id_v1';

export const DEFAULT_USAGE_COUNTS: UsageCounts = {
  'ai-detective': 0,
  'brain-test': 0,
  'code-cracker': 0,
  'ai-creator': 0,
  'optical-illusions': 0,
};

function safeReadLocalStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteLocalStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (e.g. private browsing quota); keep app working in memory
  }
}

export function getUsageCounts(): UsageCounts {
  const raw = safeReadLocalStorage(USAGE_STORAGE_KEY);
  if (!raw) return { ...DEFAULT_USAGE_COUNTS };

  try {
    const parsed = JSON.parse(raw) as Partial<UsageCounts>;
    return {
      'ai-detective': Number(parsed['ai-detective']) || 0,
      'brain-test': Number(parsed['brain-test']) || 0,
      'code-cracker': Number(parsed['code-cracker']) || 0,
      'ai-creator': Number(parsed['ai-creator']) || 0,
      'optical-illusions': Number(parsed['optical-illusions']) || 0,
    };
  } catch {
    return { ...DEFAULT_USAGE_COUNTS };
  }
}

export function incrementUsageCount(activityId: ActivityId): UsageCounts {
  const current = getUsageCounts();
  const updated: UsageCounts = {
    ...current,
    [activityId]: (current[activityId] || 0) + 1,
  };
  safeWriteLocalStorage(USAGE_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function resetAllSessionData(): UsageCounts {
  const fresh = { ...DEFAULT_USAGE_COUNTS };
  safeWriteLocalStorage(USAGE_STORAGE_KEY, JSON.stringify(fresh));
  const newToken = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  safeWriteLocalStorage(SESSION_ID_KEY, newToken);
  return fresh;
}

export function getOrCreateVisitorSessionToken(): string {
  const existing = safeReadLocalStorage(SESSION_ID_KEY);
  if (existing) return existing;
  const token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  safeWriteLocalStorage(SESSION_ID_KEY, token);
  return token;
}
