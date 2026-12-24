import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  OriasDropDown,
  OriasEmptyState,
  OriasMagicTabs,
  OriasPageStage,
  OriasSearchBar,
  OriasTabs,
  type OriasDropDownOption,
} from '@bayuharlanpriangga/orias-ui';
import { LibraryArticle } from '../../types/library';
import { LIBRARY_ARTICLES } from './data';
import { SystemId } from '../../types/systems';
import { ArticleCard, formatCardTitle } from './components/ArticleCard';
import { ArticleReader } from './components/ArticleReader';

interface LibraryPageProps {
  initialCategory?: SystemId;
  onStartCalculationForSystem?: (systemId: SystemId) => void;
  onActivityTitleChange?: (activityTitle: string) => void;
}

interface SubTopicDef {
  id: string;
  label: string;
}

const SUB_TOPICS_BY_SYSTEM: Partial<Record<SystemId, SubTopicDef[]>> = {
  astrology: [
    { id: 'guides', label: 'Guides' },
    { id: 'planets', label: 'Planets' },
    { id: 'signs', label: 'Signs' },
    { id: 'houses', label: 'Houses' },
    { id: 'points', label: 'Points' },
    { id: 'aspects', label: 'Aspects' },
    { id: 'asteroids', label: 'Asteroids' },
  ],
  'human-design': [
    { id: 'guides', label: 'Guides' },
    { id: 'types', label: 'Types' },
    { id: 'authorities', label: 'Authorities' },
    { id: 'centers', label: 'Centers' },
    { id: 'profiles', label: 'Profiles' },
    { id: 'variables', label: 'Variables' },
    { id: 'channels', label: 'Channels' },
    { id: 'gates', label: 'Gates' },
    { id: 'cross', label: 'Cross' },
  ],
  numerology: [
    { id: 'guides', label: 'Guides' },
    { id: 'positions', label: 'Positions' },
    { id: 'planes', label: 'Planes' },
    { id: 'numbers', label: 'Numbers' },
  ],
  bazi: [
    { id: 'guides', label: 'Guides' },
    { id: 'pillars', label: 'Pillars' },
    { id: 'elements', label: 'Elements' },
    { id: 'stems', label: 'Stems' },
    { id: 'branches', label: 'Branches' },
    { id: 'ten-gods', label: 'Ten Gods' },
    { id: 'interactions', label: 'Interactions' },
    { id: 'symbolic-stars', label: 'Symbolic Stars' },
    { id: 'archetypes', label: 'Archetypes' },
  ],
  'zi-wei-dou-shu': [
    { id: 'guides', label: 'Guides' },
    { id: 'palaces', label: 'Palaces' },
    { id: 'bureaus', label: 'Bureaus' },
    { id: 'stars', label: 'Stars' },
    { id: 'transformations', label: 'Transformations' },
    { id: 'formations', label: 'Formations' },
  ],
  tzolkin: [
    { id: 'guides', label: 'Guides' },
    { id: 'solar-seals', label: 'Solar Seals' },
    { id: 'galactic-tones', label: 'Galactic Tones' },
    { id: 'castles', label: 'Castles' },
    { id: 'wavespells', label: 'Wavespells' },
    { id: 'oracle', label: 'Oracle' },
    { id: 'families', label: 'Families' },
  ],
};

const getDefaultTopicForSystem = (systemId: SystemId): string => {
  const topics = SUB_TOPICS_BY_SYSTEM[systemId];
  return topics && topics.length > 0 ? topics[0].id : '';
};

const CATEGORIES: ReadonlyArray<{ id: SystemId; label: string }> = [
  { id: 'astrology', label: 'Astrology' },
  { id: 'human-design', label: 'Human Design' },
  { id: 'numerology', label: 'Numerology' },
  { id: 'bazi', label: 'BaZi' },
  { id: 'zi-wei-dou-shu', label: 'Zi Wei Dou Shu' },
  { id: 'tzolkin', label: 'Tzolkin' },
];

const BOOKMARKS_STORAGE_KEY = 'orias-library-bookmarks';

function readStoredBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const LibraryPage: React.FC<LibraryPageProps> = ({
  initialCategory = 'astrology',
  onStartCalculationForSystem,
  onActivityTitleChange,
}) => {
  const startCategory = initialCategory || 'astrology';
  const [selectedCategory, setSelectedCategory] = useState<SystemId>(startCategory);
  const [selectedTopic, setSelectedTopic] = useState<string>(() =>
    getDefaultTopicForSystem(startCategory)
  );
  const [selectedSubGroup, setSelectedSubGroup] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<LibraryArticle | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(readStoredBookmarks);
  const readerRef = useRef<HTMLDivElement | null>(null);

  const handleToggleBookmark = (articleId: string, next: boolean) => {
    setBookmarkedIds((prev) => {
      const updated = next
        ? Array.from(new Set([...prev, articleId]))
        : prev.filter((id) => id !== articleId);
      try {
        window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors (private browsing / quota)
      }
      return updated;
    });
  };

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setSelectedTopic(getDefaultTopicForSystem(initialCategory));
      setSelectedSubGroup('');
    }
  }, [initialCategory]);

  const availableSubTopics = SUB_TOPICS_BY_SYSTEM[selectedCategory] || null;

  const effectiveTopic = useMemo(() => {
    if (!availableSubTopics || availableSubTopics.length === 0) return '';
    return availableSubTopics.some((t) => t.id === selectedTopic)
      ? selectedTopic
      : availableSubTopics[0].id;
  }, [availableSubTopics, selectedTopic]);

  const subTopicTabs = useMemo(() => {
    if (!availableSubTopics) return [];
    const systemItems = LIBRARY_ARTICLES.filter((a) => a.category === selectedCategory);
    return availableSubTopics.map((st) => {
      const isActive = st.id === effectiveTopic;
      if (!isActive) {
        return {
          id: st.id,
          label: st.label,
        };
      }
      const count = systemItems.filter((a) => a.topic === st.id).length;
      return {
        id: st.id,
        label: `${st.label} ${count}`,
      };
    });
  }, [availableSubTopics, effectiveTopic, selectedCategory]);

  const subGroupOptions = useMemo<OriasDropDownOption[]>(() => {
    const hasMultiSubGroups =
      (selectedCategory === 'human-design' &&
        (effectiveTopic === 'variables' || effectiveTopic === 'cross')) ||
      (selectedCategory === 'numerology' &&
        (effectiveTopic === 'positions' || effectiveTopic === 'numbers')) ||
      (selectedCategory === 'bazi' &&
        (effectiveTopic === 'interactions' || effectiveTopic === 'archetypes')) ||
      (selectedCategory === 'zi-wei-dou-shu' && effectiveTopic === 'stars') ||
      (selectedCategory === 'tzolkin' && effectiveTopic === 'solar-seals');

    if (!hasMultiSubGroups) return [];
    const topicItems = LIBRARY_ARTICLES.filter(
      (a) => a.category === selectedCategory && a.topic === effectiveTopic
    );

    if (
      (selectedCategory === 'bazi' && effectiveTopic === 'interactions') ||
      (selectedCategory === 'tzolkin' && effectiveTopic === 'solar-seals')
    ) {
      const parentMap = new Map<
        string,
        { total: number; children: Map<string, { value: string; count: number }> }
      >();

      for (const item of topicItems) {
        if (!item.subGroup) continue;
        const parts = item.subGroup.split(' · ');
        const parentLabel = parts[0]?.trim();
        const childLabel = parts.slice(1).join(' · ').trim();
        if (!parentLabel || !childLabel) continue;

        let parentEntry = parentMap.get(parentLabel);
        if (!parentEntry) {
          parentEntry = { total: 0, children: new Map() };
          parentMap.set(parentLabel, parentEntry);
        }
        parentEntry.total += 1;

        const existingChild = parentEntry.children.get(childLabel);
        if (existingChild) {
          existingChild.count += 1;
        } else {
          parentEntry.children.set(childLabel, { value: item.subGroup, count: 1 });
        }
      }

      return Array.from(parentMap.entries()).map(([parentLabel, entry]) => ({
        value: parentLabel,
        label: parentLabel,
        badge: String(entry.total),
        children: Array.from(entry.children.entries()).map(([childLabel, child]) => {
          const prefix = `${parentLabel} `;
          const displayLabel =
            selectedCategory === 'tzolkin' &&
            effectiveTopic === 'solar-seals' &&
            childLabel.startsWith(prefix)
              ? childLabel.slice(prefix.length)
              : childLabel;
          return {
            value: child.value,
            label: displayLabel,
            badge: String(child.count),
          };
        }),
      }));
    }

    const counts = new Map<string, number>();
    for (const item of topicItems) {
      if (item.subGroup) {
        counts.set(item.subGroup, (counts.get(item.subGroup) || 0) + 1);
      }
    }
    if (counts.size <= 1) return [];

    return Array.from(counts.entries()).map(([group, count]) => ({
      value: group,
      label: group,
      badge: String(count),
    }));
  }, [effectiveTopic, selectedCategory]);

  const selectableSubGroupValues = useMemo(() => {
    const leaves: string[] = [];
    const collect = (opts: readonly OriasDropDownOption[]) => {
      for (const opt of opts) {
        if (opt.children && opt.children.length > 0) {
          collect(opt.children);
        } else {
          leaves.push(opt.value);
        }
      }
    };
    collect(subGroupOptions);
    return leaves;
  }, [subGroupOptions]);

  const hasNestedSubGroups = useMemo(
    () => subGroupOptions.some((opt) => opt.children && opt.children.length > 0),
    [subGroupOptions]
  );

  const effectiveSubGroup = useMemo(() => {
    if (selectableSubGroupValues.length === 0) return '';
    return selectableSubGroupValues.includes(selectedSubGroup)
      ? selectedSubGroup
      : selectableSubGroupValues[0];
  }, [selectedSubGroup, selectableSubGroupValues]);

  useEffect(() => {
    if (!onActivityTitleChange) return;

    const categoryLabel =
      CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Library';
    const topicLabel = availableSubTopics?.find((t) => t.id === effectiveTopic)?.label;
    const trimmedSearch = searchQuery.trim();

    if (readingArticle) {
      const cleanArticleTitle = formatCardTitle(readingArticle)
        .replace(/\s*[—–]\s*/g, ' | ')
        .trim();
      onActivityTitleChange(`${cleanArticleTitle} | ${readingArticle.categoryName}`);
      return;
    }

    if (trimmedSearch) {
      onActivityTitleChange(`Cari "${trimmedSearch}" | Library`);
      return;
    }

    if (topicLabel && effectiveSubGroup) {
      const compactSubGroup = effectiveSubGroup
        .split(' · ')
        .map((part, idx, arr) => {
          if (idx > 0 && part.startsWith(`${arr[0]} `)) {
            return part.slice(arr[0].length + 1);
          }
          return part;
        })
        .join(' / ');
      onActivityTitleChange(`${topicLabel} (${compactSubGroup}) | ${categoryLabel}`);
      return;
    }

    if (topicLabel) {
      onActivityTitleChange(`${topicLabel} | ${categoryLabel}`);
      return;
    }

    onActivityTitleChange(`Library | ${categoryLabel}`);
  }, [
    availableSubTopics,
    effectiveSubGroup,
    effectiveTopic,
    onActivityTitleChange,
    readingArticle,
    searchQuery,
    selectedCategory,
  ]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCategory = q.length > 0 || article.category === selectedCategory;
      const matchesTopic =
        q.length > 0 || !availableSubTopics || article.topic === effectiveTopic;
      const matchesSubGroup =
        q.length > 0 || subGroupOptions.length === 0 || article.subGroup === effectiveSubGroup;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.categoryName.toLowerCase().includes(q) ||
        (article.subGroup && article.subGroup.toLowerCase().includes(q)) ||
        article.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTopic && matchesSubGroup && matchesSearch;
    });
  }, [
    availableSubTopics,
    effectiveSubGroup,
    effectiveTopic,
    searchQuery,
    selectedCategory,
    subGroupOptions.length,
  ]);

  const handleSelectArticle = (article: LibraryArticle) => {
    setReadingArticle(article);
    requestAnimationFrame(() => {
      readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleBackToGrid = () => {
    setReadingArticle(null);
  };

  const handleResetFilters = () => {
    setSelectedCategory('astrology');
    setSelectedTopic(getDefaultTopicForSystem('astrology'));
    setSelectedSubGroup('');
    setSearchQuery('');
  };

  return (
    <OriasPageStage pageKey="library" showPortalSweep>
      <div className="min-h-screen pb-24 pt-16 sm:pt-20 lg:pb-12">
        <div className="mx-auto max-w-[1200px] px-3 sm:px-6 lg:px-8">
          {/* Primary OriasMagicTabs + Expanding OriasSearchBar + Sub-Topic Filter */}
          <div className="mb-5 space-y-3 border-b border-[#D4DBE6] pb-4 sm:mb-7 sm:space-y-4 sm:pb-5">
            <div className="flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="min-w-0 flex-1">
                <OriasMagicTabs
                  tabs={CATEGORIES}
                  value={selectedCategory}
                  defaultTabId="astrology"
                  defaultOpen
                  onChange={(val) => {
                    setSelectedCategory(val);
                    setSelectedTopic(getDefaultTopicForSystem(val));
                    setSelectedSubGroup('');
                    handleBackToGrid();
                  }}
                  ariaLabel="Metaphysical Systems"
                />
              </div>

              {/* Expanding OriasSearchBar */}
              <div className="flex shrink-0 items-center justify-end">
                <OriasSearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  expandDirection="left"
                  size="sm"
                  expandedWidthClass="w-[210px] sm:w-[300px]"
                  placeholder="Cari artikel..."
                  ariaLabel="Cari artikel perpustakaan"
                  openAriaLabel="Buka kolom pencarian perpustakaan"
                />
              </div>
            </div>

            {/* Level 2: Sub-Topic Horizontally Scrollable OriasTabs + Sub-Group OriasDropDown */}
            {subTopicTabs.length > 0 && !searchQuery.trim() && (
              <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <div className="min-w-0 flex-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <OriasTabs
                    tabs={subTopicTabs}
                    value={effectiveTopic}
                    onChange={(topicId) => {
                      setSelectedTopic(topicId);
                      setSelectedSubGroup('');
                      handleBackToGrid();
                    }}
                    ariaLabel="Filter topik artikel"
                    size="sm"
                    wrap={false}
                    className="w-max"
                  />
                </div>

                {subGroupOptions.length > 0 && (
                  <div
                    className={
                      hasNestedSubGroups ? 'w-full shrink-0 sm:w-[280px]' : 'w-full shrink-0 sm:w-[225px]'
                    }
                  >
                    <OriasDropDown
                      value={effectiveSubGroup}
                      options={subGroupOptions}
                      onChange={(val) => {
                        setSelectedSubGroup(val);
                        handleBackToGrid();
                      }}
                      size="sm"
                      displayPath
                      ariaLabel="Filter kelompok artikel"
                      className="w-full"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Content Area */}
          {readingArticle ? (
            <ArticleReader
              ref={readerRef}
              article={readingArticle}
              backLabel={
                effectiveSubGroup && subGroupOptions.length > 0
                  ? effectiveSubGroup
                  : effectiveTopic && availableSubTopics
                    ? availableSubTopics.find((t) => t.id === effectiveTopic)?.label ||
                      CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
                      readingArticle.categoryName
                    : CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
                      readingArticle.categoryName
              }
              onBack={handleBackToGrid}
              onStartCalculationForSystem={onStartCalculationForSystem}
            />
          ) : filteredArticles.length === 0 ? (
            <OriasEmptyState
              illustration="search"
              title="Artikel tidak ditemukan"
              description="Coba ubah kata kunci pencarian atau pilih sistem lain."
              actionLabel="Reset Filter"
              onAction={handleResetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isActive={false}
                  onSelect={handleSelectArticle}
                  bookmarked={bookmarkedIds.includes(article.id)}
                  onBookmarkToggle={handleToggleBookmark}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </OriasPageStage>
  );
};
