import { LibraryArticle } from '../../../../types/library';
import { CONJUNCTION_ARTICLES } from './conjunction';
import { SEXTILE_ARTICLES } from './sextile';
import { SQUARE_ARTICLES } from './square';
import { TRINE_ARTICLES } from './trine';
import { OPPOSITION_ARTICLES } from './opposition';

export const ASTROLOGY_ASPECTS_ARTICLES: LibraryArticle[] = [
  ...CONJUNCTION_ARTICLES,
  ...SEXTILE_ARTICLES,
  ...SQUARE_ARTICLES,
  ...TRINE_ARTICLES,
  ...OPPOSITION_ARTICLES,
];
