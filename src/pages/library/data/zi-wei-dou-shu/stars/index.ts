import { LibraryArticle } from '../../../../../types/library';
import { ZWDS_MAJOR_STAR_ARTICLES } from './major';
import { ZWDS_MINOR_STAR_ARTICLES } from './minor';

export * from './major';
export * from './minor';

export const ZWDS_STAR_ARTICLES: LibraryArticle[] = [
  ...ZWDS_MAJOR_STAR_ARTICLES,
  ...ZWDS_MINOR_STAR_ARTICLES,
];
