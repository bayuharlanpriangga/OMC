import { LibraryArticle } from '../../../../../../types/library';
import { BAZI_STEM_COMBINATION_ARTICLES } from './combination';
import { BAZI_STEM_CLASH_ARTICLES } from './clashes';

export {
  BAZI_STEM_COMBINATION_ARTICLES,
  BAZI_STEM_CLASH_ARTICLES,
};

export const BAZI_STEM_INTERACTION_ARTICLES: LibraryArticle[] = [
  ...BAZI_STEM_COMBINATION_ARTICLES,
  ...BAZI_STEM_CLASH_ARTICLES,
];
