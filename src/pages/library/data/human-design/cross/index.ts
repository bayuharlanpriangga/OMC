import { LibraryArticle } from '../../../../../types/library';
import { HD_RIGHT_ANGLE_CROSS_ARTICLES } from './right-angle';
import { HD_LEFT_ANGLE_CROSS_ARTICLES } from './left-angle';
import { HD_JUXTAPOSITION_CROSS_ARTICLES } from './juxtaposition';

export {
  HD_RIGHT_ANGLE_CROSS_ARTICLES,
  HD_LEFT_ANGLE_CROSS_ARTICLES,
  HD_JUXTAPOSITION_CROSS_ARTICLES,
};

export const HUMAN_DESIGN_CROSS_ARTICLES: LibraryArticle[] = [
  ...HD_RIGHT_ANGLE_CROSS_ARTICLES,
  ...HD_LEFT_ANGLE_CROSS_ARTICLES,
  ...HD_JUXTAPOSITION_CROSS_ARTICLES,
];
