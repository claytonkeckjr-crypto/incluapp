/**
 * Asset registry.
 *
 * The `ph-*` files are the design bundle's own striped placeholders — each one
 * is labelled with the photograph that belongs there ("sushi counter photo",
 * "interior — room"). They are authored at three sizes: card (`ph-x`), square
 * (`ph-x-sq`) and hero (`ph-x-hero`), so captions stay legible at every scale.
 * Swapping in real photography is a one-line change per entry below.
 */
import PhBar from '../../assets/design/ph-bar.svg';
import PhBarHero from '../../assets/design/ph-bar-hero.svg';
import PhBarSq from '../../assets/design/ph-bar-sq.svg';
import PhCourts from '../../assets/design/ph-courts.svg';
import PhCourtsHero from '../../assets/design/ph-courts-hero.svg';
import PhCourtsSq from '../../assets/design/ph-courts-sq.svg';
import PhDessert from '../../assets/design/ph-dessert.svg';
import PhDessertHero from '../../assets/design/ph-dessert-hero.svg';
import PhDessertSq from '../../assets/design/ph-dessert-sq.svg';
import PhInt1 from '../../assets/design/ph-int1.svg';
import PhInt1Hero from '../../assets/design/ph-int1-hero.svg';
import PhInt1Sq from '../../assets/design/ph-int1-sq.svg';
import PhInt2 from '../../assets/design/ph-int2.svg';
import PhInt2Hero from '../../assets/design/ph-int2-hero.svg';
import PhInt2Sq from '../../assets/design/ph-int2-sq.svg';
import PhInt3 from '../../assets/design/ph-int3.svg';
import PhInt3Hero from '../../assets/design/ph-int3-hero.svg';
import PhInt3Sq from '../../assets/design/ph-int3-sq.svg';
import PhOffer from '../../assets/design/ph-offer.svg';
import PhOfferHero from '../../assets/design/ph-offer-hero.svg';
import PhOfferSq from '../../assets/design/ph-offer-sq.svg';
import PhRooftop from '../../assets/design/ph-rooftop.svg';
import PhRooftopHero from '../../assets/design/ph-rooftop-hero.svg';
import PhRooftopSq from '../../assets/design/ph-rooftop-sq.svg';
import PhSushi from '../../assets/design/ph-sushi.svg';
import PhSushiHero from '../../assets/design/ph-sushi-hero.svg';
import PhSushiSq from '../../assets/design/ph-sushi-sq.svg';
import PhTiny from '../../assets/design/ph-tiny.svg';
import PhWine from '../../assets/design/ph-wine.svg';
import PhWineHero from '../../assets/design/ph-wine-hero.svg';
import PhWineSq from '../../assets/design/ph-wine-sq.svg';

export type PhotoKey =
  | 'sushi'
  | 'bar'
  | 'dessert'
  | 'courts'
  | 'rooftop'
  | 'wine'
  | 'int1'
  | 'int2'
  | 'int3'
  | 'offer';

export type PhotoSize = 'card' | 'square' | 'hero';

const photos = {
  sushi: { card: PhSushi, square: PhSushiSq, hero: PhSushiHero },
  bar: { card: PhBar, square: PhBarSq, hero: PhBarHero },
  dessert: { card: PhDessert, square: PhDessertSq, hero: PhDessertHero },
  courts: { card: PhCourts, square: PhCourtsSq, hero: PhCourtsHero },
  rooftop: { card: PhRooftop, square: PhRooftopSq, hero: PhRooftopHero },
  wine: { card: PhWine, square: PhWineSq, hero: PhWineHero },
  int1: { card: PhInt1, square: PhInt1Sq, hero: PhInt1Hero },
  int2: { card: PhInt2, square: PhInt2Sq, hero: PhInt2Hero },
  int3: { card: PhInt3, square: PhInt3Sq, hero: PhInt3Hero },
  offer: { card: PhOffer, square: PhOfferSq, hero: PhOfferHero },
} as const;

export function photo(key: PhotoKey, size: PhotoSize = 'card') {
  return photos[key][size];
}

/** 80×80 unlabelled placeholder used for thumbnails. */
export const thumbPlaceholder = PhTiny;

/** Real bitmaps that ship with the brand. */
export const brand = {
  logo: require('../../assets/design/logo.png'),
  avatar: require('../../assets/design/avatar.png'),
  welcomeHero: require('../../assets/design/wide1.jpg'),
} as const;
