export type IllusionCategory =
  | 'Ambiguous Images'
  | 'Geometric Illusions'
  | 'Impossible Shapes'
  | 'Motion Illusions'
  | 'Figure-Ground Illusions'
  | 'Perspective Illusions';

export interface OpticalIllusionItem {
  id: string;
  title: string;
  category: IllusionCategory;
  promptQuestion: string;
  observationInstruction: string;
  hint: string;
  explanation: string;
  interactiveToggleLabel?: string;
}

export const OPTICAL_ILLUSIONS: OpticalIllusionItem[] = [
  {
    id: 'rubin-vase',
    title: 'Rubin Vase',
    category: 'Figure-Ground Illusions',
    promptQuestion: 'What do you notice first—a dark vase or two silhouettes facing each other?',
    observationInstruction:
      'Focus on the centre ivory shape, then shift your attention to the two navy shapes on the left and right.',
    hint: 'Your brain decides which region is the "foreground object" and which is the "background".',
    explanation:
      'Named after Danish psychologist Edgar Rubin, this classic figure-ground illusion shares one boundary contour between two valid interpretations: a central vase or two facing profiles. Your brain flips between them because it refuses to treat both sides of a border as objects at the exact same instant.',
    interactiveToggleLabel: 'Highlight Edge Contour',
  },
  {
    id: 'muller-lyer',
    title: 'Müller-Lyer Illusion',
    category: 'Geometric Illusions',
    promptQuestion: 'Which horizontal middle bar looks longer—Top (A) or Bottom (B)?',
    observationInstruction:
      'Compare only the straight middle segments between the two arrowheads, ignoring the angled fins.',
    hint: 'Look at the vertical alignment of the endpoints of both horizontal lines.',
    explanation:
      'Both horizontal bars are the exact same length! Outward-pointing fins suggest an interior corner receding away from you, while inward-pointing fins suggest a closer exterior corner. Your visual system subconsciously adjusts perceived length to match depth cues.',
    interactiveToggleLabel: 'Show Alignment Guides',
  },
  {
    id: 'duck-rabbit',
    title: 'Duck–Rabbit Ambiguous Figure',
    category: 'Ambiguous Images',
    promptQuestion: 'Can you see both a duck looking left and a rabbit looking right?',
    observationInstruction:
      'First view the long extensions on the left as a duck’s bill; then re-imagine them as a rabbit’s ears.',
    hint: 'The small round shape near the back of the head works as an eye in both animals.',
    explanation:
      'Popularised by psychologist Joseph Jastrow in 1899, the Duck–Rabbit shows that perception is an active interpretation, not a passive camera recording. The ink lines stay identical while your brain’s expectation switches the meaning of every curve.',
    interactiveToggleLabel: 'Show Direction Cues',
  },
  {
    id: 'ebbinghaus',
    title: 'Ebbinghaus Size Illusion',
    category: 'Geometric Illusions',
    promptQuestion: 'Which peach centre circle appears larger—Left or Right?',
    observationInstruction:
      'Look directly at the two inner peach circles and compare their diameters.',
    hint: 'Try covering the surrounding rings of blue circles with your fingers.',
    explanation:
      'Both peach centre circles have the exact same diameter! Because our brains judge size relative to nearby objects, a circle surrounded by tiny circles feels spacious and large, while an identical circle framed by big circles feels compact.',
    interactiveToggleLabel: 'Hide Surrounding Circles',
  },
  {
    id: 'penrose-triangle',
    title: 'Penrose Impossible Triangle',
    category: 'Impossible Shapes',
    promptQuestion: 'Follow each beam around the triangle—can this solid object exist in 3D space?',
    observationInstruction:
      'Trace one corner smoothly to the next and watch how the flat faces twist.',
    hint: 'Look closely at how each 2D corner appears valid on its own, yet all three together break 3D geometry.',
    explanation:
      'Created by Lionel and Roger Penrose in the 1950s, each individual corner looks like an ordinary 90-degree beam joint. Because your brain assumes consistent depth everywhere at once, it tries to build a 3D object out of three pieces that cannot connect in three dimensions.',
    interactiveToggleLabel: 'Highlight 3 Separate Beams',
  },
  {
    id: 'ponzo',
    title: 'Ponzo Perspective Illusion',
    category: 'Perspective Illusions',
    promptQuestion: 'Does the upper horizontal bar look wider than the lower horizontal bar?',
    observationInstruction:
      'Compare the two solid peach bars resting between the converging diagonal rails.',
    hint: 'Think about how railway tracks appear to narrow as they stretch into the distance.',
    explanation:
      'Both horizontal bars are identical in width. Converging lines act as a powerful distance cue: since the upper bar spans more of the narrowing "distant" track, your brain scales it up and perceives it as physically larger.',
    interactiveToggleLabel: 'Show Equal Width Guides',
  },
  {
    id: 'cafe-wall',
    title: 'Café Wall Illusion',
    category: 'Geometric Illusions',
    promptQuestion: 'Do the thin grey lines between the rows look tilted or perfectly parallel?',
    observationInstruction:
      'Scan slowly from top to bottom along the mortar lines separating the staggered dark and light tiles.',
    hint: 'Look along a single grey line from edge to edge of the card.',
    explanation:
      'Every horizontal line is completely straight and parallel! When high-contrast dark and light tiles are offset slightly and separated by medium-grey mortar, light-dark border detectors in the retina pull adjacent edges slightly askew, creating an illusion of tilted wedges.',
    interactiveToggleLabel: 'Align Tiles Vertically',
  },
  {
    id: 'kanizsa-triangle',
    title: 'Kanizsa Illusory Triangle',
    category: 'Figure-Ground Illusions',
    promptQuestion: 'Do you see a bright white triangle sitting on top of the three notched circles?',
    observationInstruction:
      'Notice how the central white area looks slightly brighter and sharper-edged than the surrounding background.',
    hint: 'Check whether any lines actually connect the three notched circles.',
    explanation:
      'No triangle is actually drawn in the centre! Psychologists call this an "illusory contour". Your visual cortex prefers the simplest explanation for three aligned cut-outs—that a bright opaque triangle is hiding their corners.',
    interactiveToggleLabel: 'Show Hidden Outlines',
  },
  {
    id: 'necker-cube',
    title: 'Necker Wireframe Cube',
    category: 'Ambiguous Images',
    promptQuestion: 'Which square face is in front—the lower-left square or the upper-right square?',
    observationInstruction:
      'Stare softly at the centre intersection for a few seconds and notice whether the cube "pops" inside out.',
    hint: 'Focus on the bottom-left face to pull it forward, then focus on the top-right face.',
    explanation:
      'Because a simple 2D wireframe lacks occlusion cues (no solid faces blocking the back edges), both 3D orientations are equally valid mathematically. Your brain alternates spontaneously between the two interpretations.',
    interactiveToggleLabel: 'Shade Front Face A / B',
  },
  {
    id: 'peripheral-drift',
    title: 'Calm Peripheral Drift',
    category: 'Motion Illusions',
    promptQuestion: 'Do the patterned rings seem to gently rotate when your eyes glance around the image?',
    observationInstruction:
      'Let your eyes drift naturally between the left and right rings—nothing on the screen is actually moving.',
    hint: 'Fixate steadily on the tiny centre dot of one ring to see the apparent motion pause.',
    explanation:
      'This static artwork uses carefully ordered luminance steps (dark → medium → light). Tiny involuntary eye movements (microsaccades) cause your brain’s motion sensors to process bright and dark edges at slightly different speeds, producing a gentle illusion of drift.',
    interactiveToggleLabel: 'Toggle Calm Contrast Mode',
  },
  {
    id: 'corridor-perspective',
    title: 'Hallway Size Perspective',
    category: 'Perspective Illusions',
    promptQuestion: 'Which explorer silhouette appears taller—the one near the front or the one further back?',
    observationInstruction:
      'Compare the actual pixel height of the two figures placed along the perspective corridor.',
    hint: 'Notice how the receding ceiling and floor lines push the rear figure "farther away" mentally.',
    explanation:
      'Both figures are drawn at the exact same height! Our brains apply size constancy: when an object appears far down a hallway yet fills the same space on our retina as a closer object, the brain concludes the distant one must be huge.',
    interactiveToggleLabel: 'Show Horizontal Height Bars',
  },
  {
    id: 'impossible-fork',
    title: 'Impossible Trident (Blivet)',
    category: 'Impossible Shapes',
    promptQuestion: 'Count the prongs on the left, then follow them to the right—how many prongs does it have?',
    observationInstruction:
      'Cover the right half first to count three cylinders, then cover the left half to see two rectangular tines.',
    hint: 'Watch the middle prong as it travels from right to left—it turns into empty space!',
    explanation:
      'On the left side, three rounded prongs look completely coherent; on the right side, two solid rectangular bars connect cleanly. Mid-way across, shared contour lines switch roles between solid edge and empty gap—a clever 2D trick impossible to carve in 3D.',
    interactiveToggleLabel: 'Show Left / Right Split',
  },
];
