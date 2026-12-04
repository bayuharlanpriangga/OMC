import { SystemId } from './systems';

export type LibraryCategory = SystemId | 'fundamentals';

export type AstrologyTopic = 'guides' | 'planets' | 'signs' | 'houses' | 'aspects' | 'asteroids';

export type AspectSubGroup = 'Conjunction' | 'Sextile' | 'Square' | 'Trine' | 'Opposition';

export interface LibraryArticle {
  id: string;
  category: LibraryCategory;
  categoryName: string;
  topic?: AstrologyTopic | string;
  subGroup?: AspectSubGroup | string;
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
