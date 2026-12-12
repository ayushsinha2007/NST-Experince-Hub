export type DetectiveSubject =
  | 'Animals'
  | 'Landscapes'
  | 'Food'
  | 'Architecture'
  | 'Everyday Objects';

export interface AIDetectiveItem {
  id: string;
  title: string;
  subject: DetectiveSubject;
  isAI: boolean;
  imagePath: string;
  fallbackPath: string;
  explanation: string;
}

export const AI_DETECTIVE_EDUCATION_NOTE =
  'Visual inspection is a helpful first habit, but it is no longer foolproof. Modern image models can match real camera depth of field, skin or fabric textures, and natural lighting—while real studio photographs can sometimes look surprisingly "synthetic." Always check the original source, context, and digital provenance rather than relying on eyes alone.';

export const AI_DETECTIVE_ITEMS: AIDetectiveItem[] = [
  // REAL PHOTOGRAPHS (11)
  {
    id: 'det-r1',
    title: 'Eurasian Eagle-Owl',
    subject: 'Animals',
    isAI: false,
    imagePath: '/images/ai-detective/real-owl.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real wildlife photograph. Notice the intricate asymmetry of individual feathers and natural reflections in the bird’s orange eyes—though modern AI can imitate feather detail surprisingly well too.',
  },
  {
    id: 'det-r2',
    title: 'Grey Cat on Scooter Seat',
    subject: 'Animals',
    isAI: false,
    imagePath: '/images/ai-detective/real-cat.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real candid street photograph taken in Piran, Slovenia. The weathered vinyl stitching and stray whiskers feel natural, yet everyday lighting like this is increasingly easy for AI to mimic.',
  },
  {
    id: 'det-r3',
    title: 'Alpine Meadow Lake',
    subject: 'Landscapes',
    isAI: false,
    imagePath: '/images/ai-detective/real-lake.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real landscape photograph of Scheideggseeli in the Swiss Alps. Distant ridge textures stay consistent and un-smoothed, even though crisp mountain sunlight can look almost "rendered".',
  },
  {
    id: 'det-r4',
    title: 'Golden Sunrise on Lake Titicaca',
    subject: 'Landscapes',
    isAI: false,
    imagePath: '/images/ai-detective/real-titicaca.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real sunrise photograph from Puno, Peru. Dramatic silhouettes and mirror-like water gradients often trick viewers into guessing AI when nature itself creates vivid symmetry.',
  },
  {
    id: 'det-r5',
    title: 'Snowy Peaks Above the Mist',
    subject: 'Landscapes',
    isAI: false,
    imagePath: '/images/ai-detective/real-mountain.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real mountain photograph from Scuol, Switzerland. Subtle tree density variations across the sunlit ridge come from a real camera sensor.',
  },
  {
    id: 'det-r6',
    title: 'Café Croissant & Espresso',
    subject: 'Food',
    isAI: false,
    imagePath: '/images/ai-detective/real-croissant.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real café photograph. Real crumbs, uneven pastry lamination, and authentic ceramic reflections in the coffee surface tell a natural everyday story.',
  },
  {
    id: 'det-r7',
    title: 'Saffron Kulhad Chai',
    subject: 'Food',
    isAI: false,
    imagePath: '/images/ai-detective/real-chai.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real food photograph of saffron chai in a clay cup. Warm food photography with soft wisps of steam can resemble AI-styled imagery—showing why visual style alone is never proof.',
  },
  {
    id: 'det-r8',
    title: 'Colourful Waterfront Facades',
    subject: 'Architecture',
    isAI: false,
    imagePath: '/images/ai-detective/real-facades.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real photograph of Handelskade in Curaçao. Bright pastel buildings and crisp blue skies look almost like architectural concept art, even though every shop sign is real.',
  },
  {
    id: 'det-r9',
    title: 'Riverside Landmark at Dusk',
    subject: 'Architecture',
    isAI: false,
    imagePath: '/images/ai-detective/real-parliament.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real long-exposure photograph of the Hungarian Parliament in Budapest. Long camera exposures smooth river ripples into painterly golden streaks that many viewers mistake for AI.',
  },
  {
    id: 'det-r10',
    title: 'Glass Teapot & Cup',
    subject: 'Everyday Objects',
    isAI: false,
    imagePath: '/images/ai-detective/real-teapot.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real studio photograph. Clean white product photography with subtle glass condensation is so tidy that it frequently gets misidentified as a 3D or AI render!',
  },
  {
    id: 'det-r11',
    title: 'Teacup Splash Freeze',
    subject: 'Everyday Objects',
    isAI: false,
    imagePath: '/images/ai-detective/real-tea-action.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This is a real high-speed flash photograph. Real physics—tiny droplets suspended mid-air and refracted through the saucer rim—can look surreal without any AI involvement.',
  },

  // AI-GENERATED IMAGES (11)
  {
    id: 'det-a1',
    title: 'Hedgehog on Mossy Branch',
    subject: 'Animals',
    isAI: true,
    imagePath: '/images/ai-detective/ai-hedgehog.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by AI. Notice how convincingly it simulates shallow camera depth of field and soft fur—proving that modern models no longer leave obvious "plastic" clues.',
  },
  {
    id: 'det-a2',
    title: 'Polar Cub in Fresh Snow',
    subject: 'Animals',
    isAI: true,
    imagePath: '/images/ai-detective/ai-icebear.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by Midjourney. Look closely at the paw symmetry and stylized glowing fur strands—yet at a quick glance on a phone screen, it easily passes as dramatic wildlife photography.',
  },
  {
    id: 'det-a3',
    title: 'Cliffside Castle Valley',
    subject: 'Landscapes',
    isAI: true,
    imagePath: '/images/ai-detective/ai-castle.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by Midjourney. Dramatic golden-hour haze and painterly cliff shadows blend fantasy lighting with realistic landscape proportions.',
  },
  {
    id: 'det-a4',
    title: 'Chocolate Sprinkled Doughnut',
    subject: 'Food',
    isAI: true,
    imagePath: '/images/ai-detective/ai-donut.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was AI-generated. Studio-lit food shots are one of the hardest categories to judge by eye alone because both cameras and AI models aim for clean, appetizing symmetry.',
  },
  {
    id: 'det-a5',
    title: 'Braided Chocolate Babka',
    subject: 'Food',
    isAI: true,
    imagePath: '/images/ai-detective/ai-babka.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by ChatGPT’s image model. The parchment paper creases and baked glaze look remarkably authentic—a reminder that visual cues alone cannot guarantee authenticity.',
  },
  {
    id: 'det-a6',
    title: 'Garlic Herb Mushrooms',
    subject: 'Food',
    isAI: true,
    imagePath: '/images/ai-detective/ai-mushrooms.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was AI-generated. Glossy highlights and scattered parsley flecks replicate food-magazine styling closely enough to fool even careful observers.',
  },
  {
    id: 'det-a7',
    title: 'Countryside Stone Chapel',
    subject: 'Architecture',
    isAI: true,
    imagePath: '/images/ai-detective/ai-chapel.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by Gemini. It creates convincing weathered plaster, dry-stone walls, and natural overcast grass—showing why checking source metadata matters more than guessing textures.',
  },
  {
    id: 'det-a8',
    title: 'Historic Pink Civic Building',
    subject: 'Architecture',
    isAI: true,
    imagePath: '/images/ai-detective/ai-gemini-6.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was AI-generated in the style of an archival colourised photograph. AI models can even imitate film grain, faded sky tones, and historical atmosphere.',
  },
  {
    id: 'det-a9',
    title: 'Hardcover Mountain Volume',
    subject: 'Everyday Objects',
    isAI: true,
    imagePath: '/images/ai-detective/ai-gemini-1.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by Gemini. Newer image models can render crisp gold foil lines, linen bookbinding texture, and clean lettering that older models used to scramble.',
  },
  {
    id: 'det-a10',
    title: 'University Lecture Hall',
    subject: 'Everyday Objects',
    isAI: true,
    imagePath: '/images/ai-detective/ai-gemini-3.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was generated by Gemini. While the overall room lighting looks natural, inspecting distant background rows reveals subtle facial and posture inconsistencies—though those clues are rapidly disappearing.',
  },
  {
    id: 'det-a11',
    title: 'Spirit Level on Wooden Board',
    subject: 'Everyday Objects',
    isAI: true,
    imagePath: '/images/ai-detective/ai-gemini-4.jpg',
    fallbackPath: '/images/ai-detective/fallback-detective.svg',
    explanation:
      'This image was AI-generated. Playful or absurd combinations captured with convincing wood grain and kitchen bokeh remind us to question context ("why would someone level a sausage?") as much as pixels.',
  },
];
