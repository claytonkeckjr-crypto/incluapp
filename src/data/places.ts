import type { PhotoKey } from '@/assets';

/** Matches the map's filter chips. */
export type Category = 'Food' | 'Nightlife' | 'Do';

export type Place = {
  id: string;
  photo: PhotoKey;
  name: string;
  /** Taste-match percentage */
  match: number;
  meta: string;
  /** Inclu's one-line reason, always in the user's own words */
  why: string;
  category: Category;
};

/** The four places the prototype carries; index order is the pin order. */
export const places: Place[] = [
  {
    id: 'kaji',
    photo: 'sushi',
    name: 'Kaji Sushi',
    match: 96,
    meta: 'Omakase · $$$ · 0.8 mi',
    why: 'Quiet counter, no line at 7:30',
    category: 'Food',
  },
  {
    id: 'ottos',
    photo: 'bar',
    name: "Otto's Back Room",
    match: 91,
    meta: 'Cocktails · $$ · 1.4 mi',
    why: 'Live trio Fridays, packed by 10',
    category: 'Nightlife',
  },
  {
    id: 'sweet-hour',
    photo: 'dessert',
    name: 'Sweet Hour',
    match: 88,
    meta: 'Dessert · $ · 2.1 mi',
    why: 'Open late, worth the drive',
    category: 'Food',
  },
  {
    id: 'grove-courts',
    photo: 'courts',
    name: 'The Grove Courts',
    match: 84,
    meta: 'Sand volleyball · 3.6 mi',
    why: 'Open play Saturdays at 9',
    category: 'Do',
  },
];

export function placeById(id: string | undefined): Place {
  return places.find((p) => p.id === id) ?? places[0];
}

export type FeedItem = Place & {
  tag: string;
  tagColor: string;
};

export const feed: FeedItem[] = [
  {
    ...places[1],
    meta: 'Cocktails · 1.4 mi · open till 2',
    tag: 'Popular now',
    tagColor: '#FF5B2E',
    why: 'You said live jazz — their Friday trio starts at 9.',
  },
  {
    ...places[2],
    meta: 'Dessert · 2.1 mi · open till midnight',
    tag: 'Just opened',
    tagColor: '#7A5CF0',
    why: 'Opened Tuesday. Two friends already saved it.',
  },
  {
    ...places[3],
    meta: 'Sand volleyball · 3.6 mi',
    tag: '2-for-1 today',
    tagColor: '#12B981',
    why: "You've been asking for something outdoors that isn't a hike.",
  },
];

export type SavedItem = {
  id: string;
  placeId: string;
  photo: PhotoKey;
  name: string;
  meta: string;
  note: string;
};

export const savedFromTheRoad: SavedItem[] = [
  {
    id: 'saved-kaji',
    placeId: 'kaji',
    photo: 'sushi',
    name: 'Kaji Sushi',
    meta: 'Omakase · $$$ · 0.8 mi',
    note: 'Saved while driving, Tue 7:14 PM',
  },
  {
    id: 'saved-ninth',
    placeId: 'ottos',
    photo: 'wine',
    name: 'Ninth & Vine',
    meta: 'Wine bar · $$ · 2.8 mi',
    note: 'Dre saved this too',
  },
  {
    id: 'saved-rowan',
    placeId: 'sweet-hour',
    photo: 'rooftop',
    name: 'Rowan Rooftop',
    meta: 'Views · $$ · 4.2 mi',
    note: 'Waiting on a clear evening',
  },
];

export type SavedList = {
  id: string;
  name: string;
  count: string;
  photo: PhotoKey;
};

export const savedLists: SavedList[] = [
  { id: 'date-night', name: 'Date night', count: '9 places', photo: 'rooftop' },
  { id: 'sushi-crawl', name: 'Sushi crawl', count: '5 places', photo: 'sushi' },
  { id: 'sunday-reset', name: 'Sunday reset', count: '6 places', photo: 'wine' },
];
