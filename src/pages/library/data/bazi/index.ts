import { LibraryArticle } from '../../../../types/library';
import { BAZI_GUIDE_ARTICLES } from './guides';
import { BAZI_PILLAR_ARTICLES } from './pillars';
import { BAZI_ELEMENT_ARTICLES } from './elements';
import { BAZI_STEM_ARTICLES } from './stems';
import { BAZI_BRANCH_ARTICLES } from './branches';
import { BAZI_TEN_GOD_ARTICLES } from './ten-gods';
import { BAZI_INTERACTION_ARTICLES } from './interactions';
import { BAZI_SYMBOLIC_STAR_ARTICLES } from './symbolic-stars';
import { BAZI_ARCHETYPE_ARTICLES } from './archetypes';

export {
  BAZI_GUIDE_ARTICLES,
  BAZI_PILLAR_ARTICLES,
  BAZI_ELEMENT_ARTICLES,
  BAZI_STEM_ARTICLES,
  BAZI_BRANCH_ARTICLES,
  BAZI_TEN_GOD_ARTICLES,
  BAZI_INTERACTION_ARTICLES,
  BAZI_SYMBOLIC_STAR_ARTICLES,
  BAZI_ARCHETYPE_ARTICLES,
};

export const BAZI_ARTICLES: LibraryArticle[] = [
  ...BAZI_GUIDE_ARTICLES,
  ...BAZI_PILLAR_ARTICLES,
  ...BAZI_ELEMENT_ARTICLES,
  ...BAZI_STEM_ARTICLES,
  ...BAZI_BRANCH_ARTICLES,
  ...BAZI_TEN_GOD_ARTICLES,
  ...BAZI_INTERACTION_ARTICLES,
  ...BAZI_SYMBOLIC_STAR_ARTICLES,
  ...BAZI_ARCHETYPE_ARTICLES,
];
