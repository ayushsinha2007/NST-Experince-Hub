import type { ActivityMeta } from '../types/hub';

export const ACTIVITIES: ActivityMeta[] = [
  {
    id: 'ai-detective',
    title: 'AI Detective',
    shortTitle: 'AI Detective',
    tagline: 'Spot the real camera shot vs. AI synthesis',
    description:
      'Examine curated photographs and AI creations side by side, then learn why visual clues have limits.',
    duration: '3–4 min',
    accentBg: 'bg-navy',
    accentSoft: 'bg-sky-soft',
    accentText: 'text-navy',
    accentBorder: 'border-sky/30',
    badgeText: 'Visual Literacy',
  },
  {
    id: 'brain-test',
    title: 'Brain Test',
    shortTitle: 'Brain Test',
    tagline: 'Playful memory, pattern & logic puzzles',
    description:
      'Warm up your mind with short challenges in visual memory, number sequences, and everyday reasoning.',
    duration: '4–5 min',
    accentBg: 'bg-lavender',
    accentSoft: 'bg-lavender-soft',
    accentText: 'text-lavender-deep',
    accentBorder: 'border-lavender/30',
    badgeText: 'Mind & Logic',
  },
  {
    id: 'code-cracker',
    title: 'Code Cracker',
    shortTitle: 'Code Cracker',
    tagline: 'Predict what a short Python program prints',
    description:
      'Read bite-sized Python snippets, trace how variables and loops behave, and predict the exact output.',
    duration: '4–5 min',
    accentBg: 'bg-sage',
    accentSoft: 'bg-sage-soft',
    accentText: 'text-sage-deep',
    accentBorder: 'border-sage/30',
    badgeText: 'Python Thinking',
  },
  {
    id: 'ai-creator',
    title: 'AI Creator',
    shortTitle: 'AI Creator',
    tagline: 'Turn imaginative prompts into studio art',
    description:
      'Explore six creative themes, pick or shuffle prompts, and discover how ideas become visual concepts.',
    duration: '2–3 min',
    accentBg: 'bg-peach',
    accentSoft: 'bg-peach-soft',
    accentText: 'text-peach-deep',
    accentBorder: 'border-peach/30',
    badgeText: 'Creative Studio',
  },
  {
    id: 'optical-illusions',
    title: 'Optical Illusions',
    shortTitle: 'Optical Illusions',
    tagline: 'See how your brain interprets shapes & lines',
    description:
      'Test your perception with classic visual paradoxes, interactive measurement lines, and calm explanations.',
    duration: '3–4 min',
    accentBg: 'bg-powder',
    accentSoft: 'bg-powder-soft',
    accentText: 'text-powder-deep',
    accentBorder: 'border-powder/30',
    badgeText: 'Perception Lab',
  },
];

export const ACTIVITY_MAP = Object.fromEntries(
  ACTIVITIES.map((activity) => [activity.id, activity])
) as Record<ActivityMeta['id'], ActivityMeta>;
