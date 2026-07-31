import { colors } from '@/theme/tokens';

export type PortalTab = 'overview' | 'profile' | 'keywords' | 'preview' | 'packages';

export const portalNav: { id: PortalTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'profile', label: 'AI profile interview' },
  { id: 'keywords', label: 'Match settings' },
  { id: 'preview', label: 'Customer preview' },
  { id: 'packages', label: 'Packages' },
];

export const kpis = [
  { label: 'Matched users', value: '4,182', delta: '+18% vs last month', up: true },
  { label: 'Saved to a list', value: '946', delta: '+7%', up: true },
  { label: 'Directions started', value: '311', delta: '-3%', up: false },
  { label: 'Drive-by accepts', value: '88', delta: '+41%', up: true },
];

export const weekBars = [
  { day: 'Mon', height: 26, color: colors.barIdle },
  { day: 'Tue', height: 34, color: colors.barIdle },
  { day: 'Wed', height: 46, color: colors.barIdle },
  { day: 'Thu', height: 72, color: colors.blue },
  { day: 'Fri', height: 100, color: colors.blue },
  { day: 'Sat', height: 88, color: colors.blue },
  { day: 'Sun', height: 40, color: colors.barIdle },
];

export const segments = [
  { name: 'Flavor-first diners', n: '1,840', w: '92%' },
  { name: 'Quiet date night', n: '1,210', w: '64%' },
  { name: 'Industry late night', n: '690', w: '38%' },
  { name: 'Visiting for the weekend', n: '442', w: '24%' },
];

export const nextActions = [
  {
    color: colors.blue,
    text: 'Say “no wait before 7” in your interview — 61% of your matches told Inclu they hate lines.',
  },
  {
    color: colors.amber,
    text: "You're 12 reviews from the star pin. Ask your Friday regulars.",
  },
  {
    color: colors.green,
    text: 'Run a Tuesday offer — your matches drive past 340×/week with nothing booked.',
  },
];

export const keywordWeights = [
  { name: 'Omakase', w: '94%', color: colors.blue },
  { name: 'Quiet / intimate', w: '81%', color: colors.blue },
  { name: 'Date night', w: '76%', color: colors.blue },
  { name: 'Late night', w: '52%', color: colors.cyan },
  { name: 'Large groups', w: '12%', color: colors.waveIdle },
];

export const audienceChips = [
  'Rate fish quality highly',
  'Book ahead',
  '$$$ comfortable',
  'Within 12 mi',
];

export const bestForChips = ['Quiet date night', 'Solo counter diner', 'Industry late night'];
export const notAFitChips = ['Big groups', "Kids' menus"];

export type Package = {
  name: string;
  price: string;
  priceSuffix?: string;
  blurb: string;
  cta: string;
  featured?: boolean;
  badge?: string;
};

export const packages: Package[] = [
  {
    name: 'Listed',
    price: 'Free',
    blurb: 'AI profile interview · match settings · monthly analytics · organic pins',
    cta: 'Current plan',
  },
  {
    name: 'Featured',
    price: '$149',
    priceSuffix: ' /mo',
    blurb:
      'Everything in Listed, plus outlined featured pin, drive-by eligibility, offer scheduling, weekly insight email',
    cta: 'Upgrade',
    featured: true,
    badge: 'MOST PICKED',
  },
  {
    name: 'Studio',
    price: '$690',
    priceSuffix: ' /quarter',
    blurb:
      'Featured, plus a photo + video shoot, profile copywriting, and a quarterly session with an Inclu strategist',
    cta: 'Talk to us',
  },
];

export const portalInterview: { from: 'ai' | 'biz'; text: string; emphasis?: string }[] = [
  { from: 'ai', text: 'Who leaves your restaurant saying “I have to bring someone here”?' },
  {
    from: 'biz',
    text: 'People who care about the fish, not the scene. Couples, industry folks after their shift.',
  },
  { from: 'ai', text: 'Good. And who should we not send you?', emphasis: 'not' },
];
