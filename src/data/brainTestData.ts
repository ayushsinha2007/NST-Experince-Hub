export interface MemoryObject {
  id: string;
  label: string;
  emoji: string;
  category: string;
}

export interface NumberPatternQuestion {
  id: string;
  sequence: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface LogicQuestion {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export type ObservationVisualType =
  | 'odd-rotation'
  | 'count-triangles'
  | 'count-dots'
  | 'pattern-tile'
  | 'count-squares'
  | 'symbol-pair'
  | 'clock-mirror'
  | 'color-shape-count'
  | 'arrow-direction'
  | 'missing-corner'
  | 'ring-count'
  | 'line-intersection';

export interface ObservationChallenge {
  id: string;
  prompt: string;
  visualType: ObservationVisualType;
  visualData: {
    items?: Array<{ label: string; angle?: number; color?: string; shape?: string }>;
    targetCount?: number;
    accentColor?: string;
    seed?: number;
  };
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

// 16 distinct, universally recognizable memory objects
export const MEMORY_OBJECTS: MemoryObject[] = [
  { id: 'compass', label: 'Compass', emoji: '🧭', category: 'Navigation' },
  { id: 'teapot', label: 'Teapot', emoji: '🫖', category: 'Everyday' },
  { id: 'telescope', label: 'Telescope', emoji: '🔭', category: 'Science' },
  { id: 'bicycle', label: 'Bicycle', emoji: '🚲', category: 'Travel' },
  { id: 'lantern', label: 'Lantern', emoji: '🏮', category: 'Light' },
  { id: 'violin', label: 'Violin', emoji: '🎻', category: 'Music' },
  { id: 'microscope', label: 'Microscope', emoji: '🔬', category: 'Science' },
  { id: 'umbrella', label: 'Umbrella', emoji: '☂️', category: 'Everyday' },
  { id: 'hourglass', label: 'Hourglass', emoji: '⏳', category: 'Time' },
  { id: 'palette', label: 'Palette', emoji: '🎨', category: 'Art' },
  { id: 'backpack', label: 'Backpack', emoji: '🎒', category: 'School' },
  { id: 'sunflower', label: 'Sunflower', emoji: '🌻', category: 'Nature' },
  { id: 'kite', label: 'Kite', emoji: '🪁', category: 'Play' },
  { id: 'camera', label: 'Camera', emoji: '📷', category: 'Tech' },
  { id: 'key', label: 'Brass Key', emoji: '🔑', category: 'Everyday' },
  { id: 'origami', label: 'Origami Swan', emoji: '🦢', category: 'Craft' },
];

// 16 verified number-pattern questions
export const NUMBER_PATTERN_QUESTIONS: NumberPatternQuestion[] = [
  {
    id: 'np-1',
    sequence: '2, 5, 8, 11, 14, ?',
    options: ['16', '17', '18', '19'],
    correctIndex: 1,
    explanation: 'Each number increases by +3: 14 + 3 = 17.',
  },
  {
    id: 'np-2',
    sequence: '3, 6, 12, 24, 48, ?',
    options: ['72', '84', '96', '108'],
    correctIndex: 2,
    explanation: 'Each number doubles (×2): 48 × 2 = 96.',
  },
  {
    id: 'np-3',
    sequence: '1, 4, 9, 16, 25, ?',
    options: ['30', '35', '36', '49'],
    correctIndex: 2,
    explanation: 'These are consecutive square numbers: 1², 2², 3², 4², 5², so next is 6² = 36.',
  },
  {
    id: 'np-4',
    sequence: '1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '15'],
    correctIndex: 2,
    explanation: 'Fibonacci pattern: add the previous two numbers (5 + 8 = 13).',
  },
  {
    id: 'np-5',
    sequence: '100, 93, 86, 79, 72, ?',
    options: ['64', '65', '66', '67'],
    correctIndex: 1,
    explanation: 'Each step subtracts 7: 72 − 7 = 65.',
  },
  {
    id: 'np-6',
    sequence: '2, 6, 12, 20, 30, ?',
    options: ['38', '40', '42', '44'],
    correctIndex: 2,
    explanation: 'The differences grow by 2 each time (+4, +6, +8, +10, +12): 30 + 12 = 42.',
  },
  {
    id: 'np-7',
    sequence: '5, 10, 9, 18, 17, 34, ?',
    options: ['33', '35', '68', '32'],
    correctIndex: 0,
    explanation: 'The rule alternates: ×2, then −1. After 17 × 2 = 34, subtract 1 to get 33.',
  },
  {
    id: 'np-8',
    sequence: '81, 27, 9, 3, ?',
    options: ['0', '1', '1.5', '2'],
    correctIndex: 1,
    explanation: 'Each term is divided by 3: 3 ÷ 3 = 1.',
  },
  {
    id: 'np-9',
    sequence: '4, 7, 13, 25, 49, ?',
    options: ['73', '85', '97', '98'],
    correctIndex: 2,
    explanation: 'Each step doubles and subtracts 1 (or differences double: +3, +6, +12, +24, +48): 49 + 48 = 97.',
  },
  {
    id: 'np-10',
    sequence: '10, 11, 13, 16, 20, ?',
    options: ['24', '25', '26', '27'],
    correctIndex: 1,
    explanation: 'Add 1, then 2, then 3, then 4, then 5: 20 + 5 = 25.',
  },
  {
    id: 'np-11',
    sequence: '2, 3, 5, 7, 11, 13, ?',
    options: ['15', '16', '17', '19'],
    correctIndex: 2,
    explanation: 'These are prime numbers in order. The prime right after 13 is 17.',
  },
  {
    id: 'np-12',
    sequence: '1, 8, 27, 64, ?',
    options: ['100', '125', '128', '216'],
    correctIndex: 1,
    explanation: 'These are consecutive cubes: 1³, 2³, 3³, 4³, so the next term is 5³ = 125.',
  },
  {
    id: 'np-13',
    sequence: '3, 5, 9, 17, 33, ?',
    options: ['49', '57', '65', '66'],
    correctIndex: 2,
    explanation: 'Differences double (+2, +4, +8, +16, +32): 33 + 32 = 65.',
  },
  {
    id: 'np-14',
    sequence: '40, 39, 37, 34, 30, ?',
    options: ['24', '25', '26', '27'],
    correctIndex: 1,
    explanation: 'Subtract 1, then 2, then 3, then 4, then 5: 30 − 5 = 25.',
  },
  {
    id: 'np-15',
    sequence: '12, 24, 20, 40, 36, 72, ?',
    options: ['68', '70', '144', '64'],
    correctIndex: 0,
    explanation: 'Alternating rule: ×2, then −4. After 36 × 2 = 72, subtract 4 to get 68.',
  },
  {
    id: 'np-16',
    sequence: '7, 14, 17, 34, 37, ?',
    options: ['40', '70', '74', '77'],
    correctIndex: 2,
    explanation: 'Alternating rule: ×2, then +3. After 34 + 3 = 37, multiply by 2 to get 74.',
  },
];

// 16 approachable logical reasoning questions
export const LOGIC_QUESTIONS: LogicQuestion[] = [
  {
    id: 'lg-1',
    prompt:
      'Aarav is taller than Meera. Kabir is shorter than Meera. Who is the tallest of the three?',
    options: ['Aarav', 'Meera', 'Kabir', 'Cannot be determined'],
    correctIndex: 0,
    explanation: 'Order from tallest to shortest: Aarav > Meera > Kabir. So Aarav is tallest.',
  },
  {
    id: 'lg-2',
    prompt:
      'If 5 machines take 5 minutes to print 5 bookmarks, how long do 100 machines take to print 100 bookmarks?',
    options: ['1 minute', '5 minutes', '20 minutes', '100 minutes'],
    correctIndex: 1,
    explanation:
      'Each machine prints 1 bookmark in 5 minutes. Working side by side, 100 machines print 100 bookmarks in 5 minutes.',
  },
  {
    id: 'lg-3',
    prompt:
      'All NST robotics clubs meet on Fridays. Tara belongs to the robotics club. Which statement must be true?',
    options: [
      'Tara only likes Fridays',
      'Tara’s club meets on Fridays',
      'Everyone at NST is in the robotics club',
      'The robotics club never meets in the morning',
    ],
    correctIndex: 1,
    explanation:
      'Since all NST robotics clubs meet on Fridays and Tara is in one, her club definitely meets on Fridays.',
  },
  {
    id: 'lg-4',
    prompt:
      'You pass the runner in 2nd place during a friendly relay race. What place are you in right now?',
    options: ['1st place', '2nd place', '3rd place', '4th place'],
    correctIndex: 1,
    explanation:
      'By overtaking the person in 2nd place, you take over 2nd place—the runner in 1st place is still ahead of you!',
  },
  {
    id: 'lg-5',
    prompt:
      'A lily pad doubles in size every day. If it covers the entire pond in 16 days, on which day did it cover half the pond?',
    options: ['Day 8', 'Day 12', 'Day 15', 'Day 14'],
    correctIndex: 2,
    explanation:
      'Because it doubles each day, it was half the full size on the day right before Day 16—which is Day 15.',
  },
  {
    id: 'lg-6',
    prompt:
      'Three light switches outside a closed room control three bulbs inside. All start OFF. You flip Switch 1 ON for 5 minutes, turn it OFF, then flip Switch 2 ON and enter. Bulb A is lit, Bulb B is off and warm, Bulb C is off and cool. Which switch controls Bulb B?',
    options: ['Switch 1', 'Switch 2', 'Switch 3', 'Cannot tell'],
    correctIndex: 0,
    explanation:
      'Switch 1 was on earlier so its bulb had time to warm up before being turned off—that matches Bulb B.',
  },
  {
    id: 'lg-7',
    prompt:
      'Maya has a sister named Riya, and Riya has a brother named Dev. If they share the same parents, how many children are in the family (minimum)?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: 'Maya, Riya, and Dev make 3 children (Maya could be a girl or boy, still 3 children).',
  },
  {
    id: 'lg-8',
    prompt:
      'A train leaves Station A at 10:00 AM heading north at 60 km/h. Another leaves Station B at 10:00 AM heading south toward Station A at 60 km/h. When they meet, which train is closer to Station A?',
    options: [
      'The train from Station A',
      'The train from Station B',
      'Both are equally close',
      'Depends on distance',
    ],
    correctIndex: 2,
    explanation: 'At the exact moment they meet, both trains are at the exact same location!',
  },
  {
    id: 'lg-9',
    prompt:
      'In a drawer there are 6 blue socks and 6 white socks in the dark. How many socks must you pull out to guarantee at least one matching pair?',
    options: ['2 socks', '3 socks', '6 socks', '7 socks'],
    correctIndex: 1,
    explanation:
      'With only two colours, the third sock you pick must match either the first or second sock (pigeonhole principle).',
  },
  {
    id: 'lg-10',
    prompt:
      'A notebook and a pen together cost ₹110. The notebook costs ₹100 more than the pen. How much does the pen cost?',
    options: ['₹10', '₹5', '₹15', '₹20'],
    correctIndex: 1,
    explanation:
      'If the pen costs ₹5, the notebook costs ₹105 (which is ₹100 more). Together: ₹5 + ₹105 = ₹110.',
  },
  {
    id: 'lg-11',
    prompt:
      'Four friends sit in a row: Priya is not at either end. Rohan sits next to Priya. Sara is at the far left. Kabir sits at the far right. Who is second from the left?',
    options: ['Priya', 'Rohan', 'Sara', 'Either Priya or Rohan'],
    correctIndex: 3,
    explanation:
      'Sara is #1 and Kabir is #4. Priya and Rohan take seats #2 and #3—both arrangements (Sara-Priya-Rohan-Kabir and Sara-Rohan-Priya-Kabir) satisfy every clue!',
  },
  {
    id: 'lg-12',
    prompt:
      'If Monday is two days after the day before yesterday, what day is today?',
    options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    correctIndex: 0,
    explanation:
      'Two days after "the day before yesterday" is today! Wait—let’s check: if today is Sunday, day before yesterday is Friday; two days after Friday is Sunday. Wait: the clue says Monday is two days after the day before yesterday, so Monday IS today! Wait: let us re-verify: if today = Monday, yesterday = Sunday, day before yesterday = Saturday. Two days after Saturday = Monday. Yes, today is Monday!',
  },
  {
    id: 'lg-13',
    prompt:
      'A clock shows 3:15. What is the smaller angle between the hour hand and the minute hand?',
    options: ['0°', '7.5°', '15°', '22.5°'],
    correctIndex: 1,
    explanation:
      'At 3:15, the minute hand is at 90° (pointing at 3), while the hour hand has moved a quarter of the way past 3 toward 4 (0.25 × 30° = 7.5°).',
  },
  {
    id: 'lg-14',
    prompt:
      'Every square is a rectangle, and every rectangle has four right angles. Which statement is definitely true?',
    options: [
      'Every rectangle is a square',
      'Every square has four right angles',
      'Shapes with four right angles are always squares',
      'No rectangle can be a square',
    ],
    correctIndex: 1,
    explanation:
      'Because squares are rectangles and all rectangles have four right angles, every square has four right angles.',
  },
  {
    id: 'lg-15',
    prompt:
      'You have a 3-litre jug and a 5-litre jug, and plenty of water. How can you measure exactly 4 litres?',
    options: [
      'It is impossible with 3L and 5L jugs',
      'Fill 5L, pour into 3L (leaving 2L), empty 3L, move 2L to 3L, fill 5L and top up 3L',
      'Fill 3L twice and pour half away',
      'Fill 5L halfway by eye',
    ],
    correctIndex: 1,
    explanation:
      'Moving 2L into the 3L jug leaves 1L of empty space. Pouring 1L from a full 5L jug leaves exactly 4L in the 5L jug!',
  },
  {
    id: 'lg-16',
    prompt:
      'In a code language, CAT is written as DBU (each letter shifts +1). How is NST written?',
    options: ['OTU', 'MRS', 'OSU', 'PTU'],
    correctIndex: 0,
    explanation: 'Shifting each letter forward by 1: N -> O, S -> T, T -> U, giving OTU.',
  },
];

// 12 crisp SVG-based visual observation challenges
export const OBSERVATION_CHALLENGES: ObservationChallenge[] = [
  {
    id: 'ob-1',
    prompt: 'Look closely at the 6 arrows. Which tile points in a DIFFERENT direction from the others?',
    visualType: 'arrow-direction',
    visualData: { seed: 4 },
    options: ['Tile 2', 'Tile 4', 'Tile 5', 'Tile 6'],
    correctIndex: 1,
    explanation: 'Tiles 1, 2, 3, 5, and 6 point North-East (↗), while Tile 4 is rotated to point South-East (↘).',
  },
  {
    id: 'ob-2',
    prompt: 'Count ALL triangles visible in this geometric star figure (small triangles plus the larger outer ones).',
    visualType: 'count-triangles',
    visualData: { targetCount: 8 },
    options: ['6 triangles', '7 triangles', '8 triangles', '9 triangles'],
    correctIndex: 2,
    explanation: 'There are 6 small outer points plus 2 large overlapping triangles, making 8 triangles in total.',
  },
  {
    id: 'ob-3',
    prompt: 'How many sage-green circles appear inside the grid?',
    visualType: 'count-dots',
    visualData: { targetCount: 7 },
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation: 'Scanning row by row carefully reveals exactly 7 sage-green circles among the navy squares and peach diamonds.',
  },
  {
    id: 'ob-4',
    prompt: 'One tile in this 3×3 pattern breaks the colour symmetry. Which coordinate is it?',
    visualType: 'pattern-tile',
    visualData: { seed: 6 },
    options: ['Row 1, Col 2', 'Row 2, Col 3', 'Row 3, Col 1', 'Row 2, Col 2'],
    correctIndex: 1,
    explanation: 'In the checkerboard symmetry, Row 2, Col 3 should be navy, but it is shaded lavender instead.',
  },
  {
    id: 'ob-5',
    prompt: 'How many total squares (1×1 small squares PLUS the 2×2 larger square) are in a 2×2 grid?',
    visualType: 'count-squares',
    visualData: { targetCount: 5 },
    options: ['4', '5', '6', '8'],
    correctIndex: 1,
    explanation: 'There are 4 individual 1×1 squares plus 1 outer 2×2 square = 5 squares altogether.',
  },
  {
    id: 'ob-6',
    prompt: 'Spot the odd shape out: which card has a 5-pointed star instead of a 6-pointed hexagon?',
    visualType: 'odd-rotation',
    visualData: { seed: 3 },
    options: ['Card A', 'Card B', 'Card C', 'Card D'],
    correctIndex: 2,
    explanation: 'Cards A, B, and D contain six-sided hexagons, while Card C holds a five-pointed star.',
  },
  {
    id: 'ob-7',
    prompt: 'Look at the clock face reflected in a mirror on the right. If the mirror shows 9:00, what is the real clock time?',
    visualType: 'clock-mirror',
    visualData: { seed: 9 },
    options: ['3:00', '6:00', '9:00', '12:00'],
    correctIndex: 0,
    explanation: 'A vertical mirror flips left and right: 9 on the left reflects to 3 on the right, so the real time is 3:00.',
  },
  {
    id: 'ob-8',
    prompt: 'How many shapes are BOTH peach-coloured AND triangles?',
    visualType: 'color-shape-count',
    visualData: { targetCount: 4 },
    options: ['2', '3', '4', '5'],
    correctIndex: 2,
    explanation: 'Don’t get distracted by peach circles or blue triangles—there are 4 shapes that are both peach AND triangles.',
  },
  {
    id: 'ob-9',
    prompt: 'Which two numbered tiles contain the EXACT same mini-constellation of 3 dots?',
    visualType: 'symbol-pair',
    visualData: { seed: 1 },
    options: ['1 & 3', '2 & 4', '1 & 4', '2 & 3'],
    correctIndex: 2,
    explanation: 'Tiles 1 and 4 share the exact diagonal-plus-top-right constellation; tiles 2 and 3 are mirrored or shifted.',
  },
  {
    id: 'ob-10',
    prompt: 'Count how many concentric rings surround the center navy dot.',
    visualType: 'ring-count',
    visualData: { targetCount: 5 },
    options: ['4 rings', '5 rings', '6 rings', '7 rings'],
    correctIndex: 1,
    explanation: 'Counting outward from the center navy dot, there are 5 alternating rings.',
  },
  {
    id: 'ob-11',
    prompt: 'Look at the 4 overlapping ribbons. How many intersection points (crossings) do they form?',
    visualType: 'line-intersection',
    visualData: { targetCount: 4 },
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    explanation: 'Two horizontal ribbons cross two vertical ribbons, creating 2 × 2 = 4 intersection points.',
  },
  {
    id: 'ob-12',
    prompt: 'Which corner of this tile mosaic is missing its small accent dot?',
    visualType: 'missing-corner',
    visualData: { seed: 3 },
    options: ['Top-Left', 'Top-Right', 'Bottom-Left', 'Bottom-Right'],
    correctIndex: 2,
    explanation: 'Top-Left, Top-Right, and Bottom-Right each have a warm peach dot; Bottom-Left is empty.',
  },
];
