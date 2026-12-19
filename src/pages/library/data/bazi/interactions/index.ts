import { LibraryArticle } from '../../../../../types/library';
import { BAZI_STEM_INTERACTION_ARTICLES } from './stem';
import { BAZI_BRANCH_INTERACTION_ARTICLES } from './branch';

export {
  BAZI_STEM_INTERACTION_ARTICLES,
  BAZI_BRANCH_INTERACTION_ARTICLES,
};

export const BAZI_INTERACTION_ARTICLES: LibraryArticle[] = [
  ...BAZI_STEM_INTERACTION_ARTICLES,
  ...BAZI_BRANCH_INTERACTION_ARTICLES,
];
