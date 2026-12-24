import { LIBRARY_ARTICLES } from '../../../pages/library/data';
import { LibraryArticle } from '../../../types/library';

export type LibraryArticleSection = LibraryArticle['sections'][number];

let articleByIdCache: Map<string, LibraryArticle> | null = null;

function getArticleIndex(): Map<string, LibraryArticle> {
  if (!articleByIdCache) {
    articleByIdCache = new Map();
    for (const article of LIBRARY_ARTICLES) {
      articleByIdCache.set(article.id, article);
    }
  }
  return articleByIdCache;
}

/** O(1) lookup for any Library article by its canonical ID. */
export function getLibraryArticleById(id: string): LibraryArticle | undefined {
  return getArticleIndex().get(id);
}

/** Extracts the first paragraph of a multi-paragraph Library section body. */
export function extractFirstParagraph(body?: string): string | undefined {
  if (!body) return undefined;
  const first = body
    .split(/\n+/)
    .map((part) => part.trim())
    .find(Boolean);
  return first || undefined;
}

/** Finds a section in a Library article whose heading matches any keyword. */
export function findLibrarySection(
  article: LibraryArticle | undefined,
  headingKeywords: readonly string[]
): LibraryArticleSection | undefined {
  if (!article?.sections?.length) return undefined;
  const lowered = headingKeywords.map((k) => k.toLowerCase());
  return article.sections.find((sec) => {
    const heading = sec.heading.toLowerCase();
    return lowered.some((kw) => heading.includes(kw));
  });
}

/** Extracts a specific keyPoint line matching any prefix/keyword (e.g. 'Kunci keseimbangan:'). */
export function findLibraryKeyPoint(
  article: LibraryArticle | undefined,
  keywords: readonly string[]
): string | undefined {
  if (!article?.sections?.length) return undefined;
  const lowered = keywords.map((k) => k.toLowerCase());
  for (const sec of article.sections) {
    if (!sec.keyPoints) continue;
    for (const point of sec.keyPoints) {
      const pLower = point.toLowerCase();
      if (lowered.some((kw) => pLower.includes(kw))) {
        return point;
      }
    }
  }
  return undefined;
}

/** Extracts up to `limit` concise key points from a given section index (default 0). */
export function getLibraryKeyPoints(
  article: LibraryArticle | undefined,
  sectionIndex = 0,
  limit = 2
): string[] {
  const sec = article?.sections?.[sectionIndex];
  if (!sec?.keyPoints?.length) return [];
  return sec.keyPoints.slice(0, limit);
}
