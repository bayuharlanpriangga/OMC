import { LibraryArticle } from '../../../../types/library';
import { ZWDS_GUIDE_ARTICLES } from './guides';
import { ZWDS_PALACE_ARTICLES } from './palaces';
import { ZWDS_BUREAU_ARTICLES } from './bureaus';
import { ZWDS_MAJOR_STAR_ARTICLES } from './major-stars';
import { ZWDS_MINOR_STAR_ARTICLES } from './minor-stars';
import { ZWDS_TRANSFORMATION_ARTICLES } from './transformations';
import { ZWDS_FORMATION_ARTICLES } from './formations';

export {
  ZWDS_GUIDE_ARTICLES,
  ZWDS_PALACE_ARTICLES,
  ZWDS_BUREAU_ARTICLES,
  ZWDS_MAJOR_STAR_ARTICLES,
  ZWDS_MINOR_STAR_ARTICLES,
  ZWDS_TRANSFORMATION_ARTICLES,
  ZWDS_FORMATION_ARTICLES,
};

export const ZI_WEI_DOU_SHU_ARTICLES: LibraryArticle[] = [
  ...ZWDS_GUIDE_ARTICLES,
  ...ZWDS_PALACE_ARTICLES,
  ...ZWDS_BUREAU_ARTICLES,
  ...ZWDS_MAJOR_STAR_ARTICLES,
  ...ZWDS_MINOR_STAR_ARTICLES,
  ...ZWDS_TRANSFORMATION_ARTICLES,
  ...ZWDS_FORMATION_ARTICLES,
];
