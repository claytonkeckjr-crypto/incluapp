import type { PhotoKey } from '@/assets';
import { colors } from '@/theme/tokens';

export type PrefCategory = 'food' | 'night' | 'do';

export type PrefTile = {
  id: string;
  cat: PrefCategory;
  label: string;
  photo: PhotoKey;
};

/**
 * The 2021 concept's colour-coded preference categories, reframed: the AI fills
 * the grid from the interview and the user only taps what's wrong.
 */
export const prefTiles: PrefTile[] = [
  { id: 'f1', cat: 'food', label: 'Omakase', photo: 'sushi' },
  { id: 'f2', cat: 'food', label: 'Southern', photo: 'int3' },
  { id: 'f3', cat: 'food', label: 'Late dessert', photo: 'dessert' },
  { id: 'n1', cat: 'night', label: 'Live jazz', photo: 'bar' },
  { id: 'n2', cat: 'night', label: 'Whiskey bars', photo: 'wine' },
  { id: 'n3', cat: 'night', label: 'Rooftops', photo: 'rooftop' },
  { id: 'd1', cat: 'do', label: 'Sand volleyball', photo: 'courts' },
  { id: 'd2', cat: 'do', label: 'Record shops', photo: 'int2' },
  { id: 'd3', cat: 'do', label: 'Weekend hikes', photo: 'int1' },
];

export const prefSections: { cat: PrefCategory; title: string; color: string }[] = [
  { cat: 'food', title: 'Favorite foods.', color: colors.green },
  { cat: 'night', title: 'Nights out.', color: colors.amber },
  { cat: 'do', title: 'Things to do.', color: colors.ember },
];

/** Chips the interview says it has learned so far. */
export const learnedChips = [
  'Flavor over heat',
  'Omakase curious',
  'Live jazz',
  'Hates a line',
  '$$–$$$',
];

export type InterviewTurn = { from: 'ai' | 'me'; text: string };

export const interviewTranscript: InterviewTurn[] = [
  {
    from: 'ai',
    text: 'Okay — so you like heat. Are we talking sweat-through-your-shirt hot, or flavorful spicy?',
  },
  { from: 'me', text: 'Flavorful. I want to taste the food, not just the burn.' },
  {
    from: 'ai',
    text: "Got it. Last one on food — when you go out on a Friday, are you looking for a room that's loud and alive, or somewhere you can actually hear each other?",
  },
];

export type Dial = { left: string; right: string; pos: string };

export const tasteDials: Dial[] = [
  { left: 'Hole in the wall', right: 'White tablecloth', pos: '38%' },
  { left: 'Quiet room', right: 'Loud and alive', pos: '27%' },
  { left: 'Stick to what I know', right: 'Surprise me', pos: '72%' },
  { left: 'Walk to it', right: 'Worth the drive', pos: '61%' },
];

export const knownTags = [
  'Omakase',
  'Live jazz',
  'Whiskey bars',
  'Weekend hikes',
  'Black-owned first',
  'No lines',
];
