import { SystemId } from './systems';

export type LibraryCategory = SystemId | 'fundamentals';

export type AstrologyTopic =
  | 'guides'
  | 'planets'
  | 'signs'
  | 'houses'
  | 'points'
  | 'aspects'
  | 'asteroids';

export type HumanDesignTopic =
  | 'guides'
  | 'types'
  | 'authorities'
  | 'centers'
  | 'profiles'
  | 'variables'
  | 'channels'
  | 'gates'
  | 'cross';

export type NumerologyTopic = 'guides' | 'positions' | 'planes' | 'numbers';

export type BaZiTopic =
  | 'guides'
  | 'pillars'
  | 'elements'
  | 'stems'
  | 'branches'
  | 'ten-gods'
  | 'interactions'
  | 'symbolic-stars'
  | 'archetypes';

export type ZiWeiTopic =
  | 'guides'
  | 'palaces'
  | 'bureaus'
  | 'major-stars'
  | 'minor-stars'
  | 'transformations'
  | 'formations';

export type TzolkinTopic =
  | 'guides'
  | 'solar-seals'
  | 'galactic-tones'
  | 'castles'
  | 'wavespells'
  | 'oracle'
  | 'families';

export type AspectSubGroup = 'Conjunction' | 'Sextile' | 'Square' | 'Trine' | 'Opposition';

export interface LibraryArticle {
  id: string;
  category: LibraryCategory;
  categoryName: string;
  topic?:
    | AstrologyTopic
    | HumanDesignTopic
    | NumerologyTopic
    | BaZiTopic
    | ZiWeiTopic
    | TzolkinTopic
    | string;
  subGroup?: AspectSubGroup | string;
  /** Optional concise title shown on the grid card before clicking into the reader. */
  cardTitle?: string;
  title: string;
  subtitle: string;
  readTime: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
    keyPoints?: string[];
  }>;
  relatedSystems?: SystemId[];
}
