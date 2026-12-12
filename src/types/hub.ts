export type ActivityId =
  | 'ai-detective'
  | 'brain-test'
  | 'code-cracker'
  | 'ai-creator'
  | 'optical-illusions';

export interface ActivityMeta {
  id: ActivityId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  duration: string;
  accentBg: string;
  accentSoft: string;
  accentText: string;
  accentBorder: string;
  badgeText: string;
}

export type UsageCounts = Record<ActivityId, number>;

export interface SessionSummary {
  totalRuns: number;
  lastActivity: ActivityId | null;
  lastUpdated: string;
}
