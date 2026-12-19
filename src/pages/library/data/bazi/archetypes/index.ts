import { LibraryArticle } from '../../../../../types/library';
import { BAZI_JIA_ZI_ARTICLES } from './jia-zi';
import { BAZI_NA_YIN_ARTICLES } from './na-yin';

export {
  BAZI_JIA_ZI_ARTICLES,
  BAZI_NA_YIN_ARTICLES,
};

export const BAZI_ARCHETYPE_ARTICLES: LibraryArticle[] = [
  ...BAZI_JIA_ZI_ARTICLES,
  ...BAZI_NA_YIN_ARTICLES,
];
