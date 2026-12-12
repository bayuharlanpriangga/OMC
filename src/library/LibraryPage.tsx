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
import { LibraryArticle } from '../types/library';
import { LIBRARY_ARTICLES } from './data';
import { SystemId } from '../types/systems';
import { ArticleCard } from './components/ArticleCard';
import { ArticleReader } from './components/ArticleReader';

interface LibraryPageProps {
  initialCategory?: SystemId;
  onStartCalculationForSystem?: (systemId: SystemId) => void;
}

interface SubTopicDef {
  id: string;
  label: string;
}

const SUB_TOPICS_BY_SYSTEM: Partial<Record<SystemId, SubTopicDef[]>> = {
  astrology: [
    { id: 'all', label: 'All' },
    { id: 'guides', label: 'Guides' },
    { id: 'planets', label: 'Planets' },
    { id: 'signs', label: 'Signs' },
    { id: 'houses', label: 'Houses' },
    { id: 'points', label: 'Points' },
    { id: 'aspects', label: 'Aspects' },
    { id: 'asteroids', label: 'Asteroids' },
  ],
  'human-design': [
    { id: 'all', label: 'All' },
    { id: 'guides', label: 'Guides' },
    { id: 'types', label: 'Types' },
    { id: 'authorities', label: 'Authorities' },
    { id: 'centers', label: 'Centers' },
    { id: 'profiles', label: 'Profiles' },
    { id: 'variables', label: 'Variables' },
    { id: 'channels', label: 'Channels' },
    { id: 'gates', label: 'Gates' },
  ],
};

const CATEGORIES: ReadonlyArray<{ id: SystemId; label: string }> = [
  { id: 'astrology', label: 'Astrology' },
  { id: 'human-design', label: 'Human Design' },
  { id: 'numerology', label: 'Numerology' },
  { id: 'bazi', label: 'BaZi' },
  { id: 'zi-wei-dou-shu', label: 'Zi Wei Dou Shu' },
  { id: 'tzolkin', label: 'Tzolkin' },
];

export const LibraryPage: React.FC<LibraryPageProps> = ({
  initialCategory = 'astrology',
  onStartCalculationForSystem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SystemId>(initialCategory || 'astrology');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedSubGroup, setSelectedSubGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<LibraryArticle | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setSelectedTopic('all');
      setSelectedSubGroup('all');
    }
  }, [initialCategory]);

  const availableSubTopics = SUB_TOPICS_BY_SYSTEM[selectedCategory] || null;

  const subTopicTabs = useMemo(() => {
    if (!availableSubTopics) return [];
    const systemItems = LIBRARY_ARTICLES.filter((a) => a.category === selectedCategory);
    return availableSubTopics.map((st) => {
      const count =
        st.id === 'all'
          ? systemItems.length
          : systemItems.filter((a) => a.topic === st.id).length;
      return {
        id: st.id,
        label: `${st.label} (${count})`,
      };
    });
  }, [availableSubTopics, selectedCategory]);

  const subGroupOptions = useMemo<OriasDropDownOption[]>(() => {
    if (selectedCategory !== 'human-design' || selectedTopic !== 'variables') return [];
    const topicItems = LIBRARY_ARTICLES.filter(
      (a) => a.category === selectedCategory && a.topic === selectedTopic
    );
    const counts = new Map<string, number>();
    for (const item of topicItems) {
      if (item.subGroup) {
        counts.set(item.subGroup, (counts.get(item.subGroup) || 0) + 1);
      }
    }
    if (counts.size <= 1) return [];

    return [
      { value: 'all', label: 'Semua Variables', badge: String(topicItems.length) },
      ...Array.from(counts.entries()).map(([group, count]) => ({
        value: group,
        label: group,
        badge: String(count),
      })),
    ];
  }, [selectedCategory, selectedTopic]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCategory = q.length > 0 || article.category === selectedCategory;
      const matchesTopic =
        q.length > 0 || !availableSubTopics || selectedTopic === 'all' || article.topic === selectedTopic;
      const matchesSubGroup =
        q.length > 0 ||
        subGroupOptions.length === 0 ||
        selectedSubGroup === 'all' ||
        article.subGroup === selectedSubGroup;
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
  }, [availableSubTopics, searchQuery, selectedCategory, selectedSubGroup, selectedTopic, subGroupOptions.length]);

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
    setSelectedTopic('all');
    setSelectedSubGroup('all');
    setSearchQuery('');
  };

  return (
    <OriasPageStage pageKey="library" showPortalSweep>
      <div className="min-h-screen pb-28 pt-20 sm:pt-20 lg:pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Primary OriasMagicTabs + Expanding OriasSearchBar + Sub-Topic Filter */}
          <div className="mb-8 space-y-4 border-b border-[#D4DBE6] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <OriasMagicTabs
                  tabs={CATEGORIES}
                  value={selectedCategory}
                  defaultTabId="astrology"
                  defaultOpen
                  onChange={(val) => {
                    setSelectedCategory(val);
                    setSelectedTopic('all');
                    setSelectedSubGroup('all');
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
                  size="md"
                  expandedWidthClass="w-[240px] sm:w-[320px]"
                  placeholder="Cari konsep, planet, tipe, channel, gate, profil, variabel..."
                  ariaLabel="Cari artikel perpustakaan"
                  openAriaLabel="Buka kolom pencarian perpustakaan"
                />
              </div>
            </div>

            {/* Level 2: Sub-Topic Horizontally Scrollable OriasTabs + Sub-Group OriasDropDown */}
            {subTopicTabs.length > 0 && !searchQuery.trim() && (
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <OriasTabs
                    tabs={subTopicTabs}
                    value={selectedTopic}
                    onChange={(topicId) => {
                      setSelectedTopic(topicId);
                      setSelectedSubGroup('all');
                      handleBackToGrid();
                    }}
                    ariaLabel="Filter topik artikel"
                    size="sm"
                    wrap={false}
                    className="w-max"
                  />
                </div>

                {subGroupOptions.length > 0 && (
                  <div className="w-full shrink-0 sm:w-[235px]">
                    <OriasDropDown
                      value={selectedSubGroup}
                      options={subGroupOptions}
                      onChange={(val) => {
                        setSelectedSubGroup(val);
                        handleBackToGrid();
                      }}
                      size="sm"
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
                selectedSubGroup !== 'all' && subGroupOptions.length > 0
                  ? selectedSubGroup
                  : selectedTopic !== 'all' && availableSubTopics
                    ? availableSubTopics.find((t) => t.id === selectedTopic)?.label ||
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
              title="No articles found matching criteria"
              description="Try clearing your search query or switching to another metaphysical discipline."
              actionLabel="Reset Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isActive={false}
                  onSelect={handleSelectArticle}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </OriasPageStage>
  );
};
