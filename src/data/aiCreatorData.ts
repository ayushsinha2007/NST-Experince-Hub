export type CreatorCategory =
  | 'Future World'
  | 'Fantasy'
  | 'Space Exploration'
  | 'Animal Kingdom'
  | 'Futuristic India'
  | 'Creative Architecture';

export interface AICreatorPrompt {
  id: string;
  category: CreatorCategory;
  title: string;
  promptText: string;
  description: string;
  styleTag: string;
  imagePath: string;
  fallbackSvgPath: string;
}

export const CREATOR_CATEGORIES: CreatorCategory[] = [
  'Future World',
  'Fantasy',
  'Space Exploration',
  'Animal Kingdom',
  'Futuristic India',
  'Creative Architecture',
];

export const AI_CREATOR_ITEMS: AICreatorPrompt[] = [
  // Future World (3)
  {
    id: 'fw-solar-city',
    category: 'Future World',
    title: 'Solar Canopy Walkways',
    promptText:
      'A peaceful sunlit eco-city with elevated timber walkways, rooftop gardens, and a quiet elevated sky tram.',
    description:
      'Notices how warm wood, greenery, and clean transit transform a dense city into a walkable garden.',
    styleTag: 'Editorial Concept Art',
    imagePath: '/images/ai-creator/future-solar-city.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'fw-ocean-lab',
    category: 'Future World',
    title: 'Floating Coral Sanctuary',
    promptText:
      'A circular floating marine research sanctuary on calm turquoise water with solar sails and coral viewing domes.',
    description:
      'Imagines ocean science stations powered by sunlight and designed to protect living reefs below.',
    styleTag: 'Architectural Illustration',
    imagePath: '/images/ai-creator/future-ocean-lab.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'fw-library-dome',
    category: 'Future World',
    title: 'Botanical Reading Dome',
    promptText:
      'A sunlit glass-and-timber botanical library dome where olive trees grow beside cozy reading tables.',
    description:
      'Pairs quiet natural daylight with shared learning spaces—a future library built for curiosity.',
    styleTag: 'Studio Illustration',
    imagePath: '/images/ai-creator/future-library-dome.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },

  // Fantasy (3)
  {
    id: 'fn-lantern-forest',
    category: 'Fantasy',
    title: 'Lantern Moss Trail',
    promptText:
      'An enchanted twilight forest path gently illuminated by warm amber paper lanterns and glowing sage moss.',
    description:
      'Demonstrates how warm colour temperature guides the viewer’s eye down a calm storybook trail.',
    styleTag: 'Gouache Storybook',
    imagePath: '/images/ai-creator/fantasy-lantern-forest.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'fn-cloud-observatory',
    category: 'Fantasy',
    title: 'Cloudtop Observatory',
    promptText:
      'A charming brass-and-stone astronomical observatory perched on a grassy cliff above soft pastel clouds.',
    description:
      'Blends Victorian brass instruments with floating-island architecture at golden hour.',
    styleTag: 'Dreamscape Painting',
    imagePath: '/images/ai-creator/fantasy-cloud-observatory.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'fn-clockwork-owl',
    category: 'Fantasy',
    title: 'The Clockwork Owl',
    promptText:
      'A gentle brass and ceramic clockwork owl perched calmly on stacked vintage notebooks in morning light.',
    description:
      'Combines playful mechanical gears with warm ceramic textures to create a friendly companion.',
    styleTag: 'Tactile Craft Art',
    imagePath: '/images/ai-creator/fantasy-clockwork-owl.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },

  // Space Exploration (3)
  {
    id: 'sp-europa-base',
    category: 'Space Exploration',
    title: 'Europa Ringed Horizon',
    promptText:
      'A peaceful geodesic scientific research dome on an icy moon beneath a huge striped ringed gas giant.',
    description:
      'Contrasts cozy amber indoor lights against the vast quiet scale of outer planetary rings.',
    styleTag: 'Painterly Sci-Fi',
    imagePath: '/images/ai-creator/space-europa-base.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'sp-solar-sail',
    category: 'Space Exploration',
    title: 'Origami Solar Sail',
    promptText:
      'A delicate origami-inspired golden solar sail spacecraft drifting peacefully past soft pastel nebula clouds.',
    description:
      'Real spacecraft engineers actually borrow origami folding patterns to pack huge solar sails into tiny rockets!',
    styleTag: 'Editorial Space Art',
    imagePath: '/images/ai-creator/space-solar-sail.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'sp-mars-greenhouse',
    category: 'Space Exploration',
    title: 'Red Soil Greenhouse',
    promptText:
      'Inside a warm geodesic greenhouse dome on red Martian soil filled with thriving green saplings and warm lamps.',
    description:
      'Explores how future botanists might grow fresh food inside sunlit pressurised domes on Mars.',
    styleTag: 'Habitat Concept',
    imagePath: '/images/ai-creator/space-mars-greenhouse.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },

  // Animal Kingdom (3)
  {
    id: 'an-red-panda',
    category: 'Animal Kingdom',
    title: 'Morning Mist Red Panda',
    promptText:
      'A red panda curled peacefully on a mossy bamboo branch in soft morning mist with warm sunlight.',
    description:
      'Soft atmospheric haze and warm rim lighting highlight the calm personality of Himalayan wildlife.',
    styleTag: 'Wildlife Illustration',
    imagePath: '/images/ai-creator/animal-red-panda.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'an-origami-kingfisher',
    category: 'Animal Kingdom',
    title: 'Paper-Cut Kingfisher',
    promptText:
      'A vibrant blue-and-peach kingfisher perched on a reed, crafted in layered paper-cut collage style.',
    description:
      'Shows how specifying a physical medium ("paper-cut collage") changes AI style as much as the subject.',
    styleTag: 'Paper-Cut Collage',
    imagePath: '/images/ai-creator/animal-origami-kingfisher.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'an-arctic-fox',
    category: 'Animal Kingdom',
    title: 'Aurora Arctic Fox',
    promptText:
      'A fluffy white arctic fox sitting calmly on smooth snow reflecting soft lavender and sage aurora lights.',
    description:
      'Demonstrates colour harmony: cool snow shadows pick up the pastel greens and violets from the sky.',
    styleTag: 'Pastel Nocturne',
    imagePath: '/images/ai-creator/animal-arctic-fox.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },

  // Futuristic India (3)
  {
    id: 'in-jaipur-solar',
    category: 'Futuristic India',
    title: 'Jaipur Solar Stepwell',
    promptText:
      'A traditional Rajasthani sandstone stepwell courtyard reimagined with shaded solar-leaf canopies and lotus pools.',
    description:
      'Celebrates centuries-old Indian water-harvesting architecture paired with delicate clean-energy shade.',
    styleTag: 'Heritage Futurism',
    imagePath: '/images/ai-creator/india-jaipur-solar.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'in-kerala-ferry',
    category: 'Futuristic India',
    title: 'Kerala Solar Eco-Ferry',
    promptText:
      'A sleek bamboo-and-solar quiet passenger boat gliding across calm emerald Kerala backwaters at golden hour.',
    description:
      'Blends local craft materials with silent electric water transport inspired by real solar ferries in Kerala.',
    styleTag: 'Editorial Concept',
    imagePath: '/images/ai-creator/india-kerala-eco-ferry.jpg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'in-himalayan-campus',
    category: 'Futuristic India',
    title: 'Himalayan Maker Studio',
    promptText:
      'A peaceful timber-and-stone mountain innovation studio terrace overlooking snowy Himalayan peaks at dawn.',
    description:
      'Imagines an inspiring hillside campus built with local stone, warm wood, and panoramic daylight.',
    styleTag: 'Mountain Architecture',
    imagePath: '/images/ai-creator/india-himalayan-campus.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },

  // Creative Architecture (3)
  {
    id: 'ar-spiral-pavilion',
    category: 'Creative Architecture',
    title: 'Cedar Spiral Pavilion',
    promptText:
      'A sweeping curved cedar-wood museum pavilion surrounded by calm shallow reflecting pools and stone walkways.',
    description:
      'Organic sweeping curves soften monumental architecture so buildings feel welcoming and natural.',
    styleTag: 'Parametric Timber',
    imagePath: '/images/ai-creator/arch-spiral-pavilion.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'ar-bamboo-bridge',
    category: 'Creative Architecture',
    title: 'Woven Bamboo Bridge',
    promptText:
      'An organic arched pedestrian bridge made of intricately woven bamboo spanning a tranquil misty river valley.',
    description:
      'Shows how traditional basket-weaving geometry scales up into strong, lightweight structural arches.',
    styleTag: 'Biophilic Design',
    imagePath: '/images/ai-creator/arch-woven-bamboo-bridge.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
  {
    id: 'ar-ceramic-tea-house',
    category: 'Creative Architecture',
    title: 'Terracotta Tea Courtyard',
    promptText:
      'A minimalist curved terracotta and glass courtyard pavilion shaded by an olive tree in soft afternoon sun.',
    description:
      'Celebrates warm earthy textures, dappled tree shadows, and quiet human-scale proportions.',
    styleTag: 'Warm Minimalism',
    imagePath: '/images/ai-creator/arch-ceramic-tea-house.svg',
    fallbackSvgPath: '/images/ai-creator/fallback-studio.svg',
  },
];
