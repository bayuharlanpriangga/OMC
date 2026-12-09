import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  OriasDropDown,
  OriasEmptyState,
  OriasMagicTabs,
  OriasPageStage,
  OriasSearchBar,
  OriasTabs,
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
    { id: 'aspects', label: 'Aspects' },
    { id: 'asteroids', label: 'Asteroids' },
  ],
};

const ASPECT_GROUP_OPTIONS: Array<{ value: string; label: string; swatch?: string }> = [
  { value: 'all', label: 'All Aspects', swatch: '#5227CC' },
  { value: 'Conjunction', label: 'Conjunction (0°)', swatch: '#FFD426' },
  { value: 'Sextile', label: 'Sextile (60°)', swatch: '#49A6F2' },
  { value: 'Square', label: 'Square (90°)', swatch: '#E11D48' },
  { value: 'Trine', label: 'Trine (120°)', swatch: '#10B981' },
  { value: 'Opposition', label: 'Opposition (180°)', swatch: '#F97316' },
];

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
  const [selectedAspectGroup, setSelectedAspectGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<LibraryArticle | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
      setSelectedTopic('all');
      setSelectedAspectGroup('all');
    }
  }, [initialCategory]);

  const availableSubTopics = SUB_TOPICS_BY_SYSTEM[selectedCategory] || null;
  const showAspectFilter = selectedCategory === 'astrology' && selectedTopic === 'aspects';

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

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCategory = q.length > 0 || article.category === selectedCategory;
      const matchesTopic =
        q.length > 0 || !availableSubTopics || selectedTopic === 'all' || article.topic === selectedTopic;
      const matchesSubGroup =
        q.length > 0 ||
        !showAspectFilter ||
        selectedAspectGroup === 'all' ||
        article.subGroup === selectedAspectGroup;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.categoryName.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTopic && matchesSubGroup && matchesSearch;
    });
  }, [availableSubTopics, searchQuery, selectedAspectGroup, selectedCategory, selectedTopic, showAspectFilter]);

  const groupedAspectSections = useMemo(() => {
    if (!showAspectFilter || selectedAspectGroup !== 'all' || searchQuery.trim()) {
      return null;
    }
    return ASPECT_GROUP_OPTIONS.filter((opt) => opt.value !== 'all')
      .map((opt) => ({
        group: opt,
        items: filteredArticles.filter((a) => a.subGroup === opt.value),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [filteredArticles, searchQuery, selectedAspectGroup, showAspectFilter]);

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
    setSelectedAspectGroup('all');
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
                    setSelectedAspectGroup('all');
                    handleBackToGrid();
                  }}
                  ariaLabel="Metaphysical Systems"
                />
              </div>

              {/* Expanding OriasSearchBar (replaces the old Library search input) */}
              <div className="flex shrink-0 items-center justify-end">
                <OriasSearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  expandDirection="left"
                  size="md"
                  expandedWidthClass="w-[240px] sm:w-[320px]"
                  placeholder="Cari konsep, planet, zodiak, tag..."
                  ariaLabel="Cari artikel perpustakaan"
                  openAriaLabel="Buka kolom pencarian perpustakaan"
                />
              </div>
            </div>

            {/* Level 2: Sub-Topic Horizontally Scrollable OriasTabs + Aspect Dropdown */}
            {subTopicTabs.length > 0 && !searchQuery.trim() && (
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <OriasTabs
                    tabs={subTopicTabs}
                    value={selectedTopic}
                    onChange={(topicId) => {
                      setSelectedTopic(topicId);
                      if (topicId !== 'aspects') {
                        setSelectedAspectGroup('all');
                      }
                      handleBackToGrid();
                    }}
                    ariaLabel="Filter topik artikel"
                    size="sm"
                    wrap={false}
                    className="w-max"
                  />
                </div>

                {showAspectFilter && (
                  <div className="w-full shrink-0 sm:w-[210px]">
                    <OriasDropDown
                      ariaLabel="Filter aspect type"
                      value={selectedAspectGroup}
                      options={ASPECT_GROUP_OPTIONS}
                      size="sm"
                      onChange={(val) => {
                        setSelectedAspectGroup(val);
                        handleBackToGrid();
                      }}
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
          ) : groupedAspectSections ? (
            <div className="space-y-10">
              {groupedAspectSections.map(({ group, items }) => (
                <section key={group.value} className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-[#D4DBE6] pb-2">
                    <h2 className="font-display text-xl font-bold text-[#1A1429]">
                      {group.label}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSelectedAspectGroup(group.value)}
                      className="cursor-pointer text-xs font-semibold text-[#5227CC] hover:text-[#3B1899]"
                    >
                      Filter only {group.value} ({items.length})
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        isActive={false}
                        onSelect={handleSelectArticle}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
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
