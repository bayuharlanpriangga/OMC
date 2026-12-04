import React, { useMemo, useRef, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  TextField,
  Chip,
  Button,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
} from '@mui/material';
import { BookOpen, Search } from 'lucide-react';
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

const ASPECT_GROUP_OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All Aspects' },
  { id: 'Conjunction', label: 'Conjunction (0°)' },
  { id: 'Sextile', label: 'Sextile (60°)' },
  { id: 'Square', label: 'Square (90°)' },
  { id: 'Trine', label: 'Trine (120°)' },
  { id: 'Opposition', label: 'Opposition (180°)' },
];

export const LibraryPage: React.FC<LibraryPageProps> = ({
  initialCategory = 'astrology',
  onStartCalculationForSystem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'astrology');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedAspectGroup, setSelectedAspectGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<LibraryArticle | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);

  const categories = [
    { id: 'astrology', label: 'Astrology' },
    { id: 'human-design', label: 'Human Design' },
    { id: 'numerology', label: 'Numerology' },
    { id: 'bazi', label: 'BaZi' },
    { id: 'zi-wei-dou-shu', label: 'Zi Wei Dou Shu' },
    { id: 'tzolkin', label: 'Tzolkin' },
  ];

  const availableSubTopics = SUB_TOPICS_BY_SYSTEM[selectedCategory as SystemId] || null;
  const showAspectFilter = selectedCategory === 'astrology' && selectedTopic === 'aspects';

  const topicCounts = useMemo(() => {
    if (!availableSubTopics) return new Map<string, number>();
    const map = new Map<string, number>();
    const systemItems = LIBRARY_ARTICLES.filter((a) => a.category === selectedCategory);
    map.set('all', systemItems.length);
    for (const st of availableSubTopics) {
      if (st.id === 'all') continue;
      map.set(st.id, systemItems.filter((a) => a.topic === st.id).length);
    }
    return map;
  }, [availableSubTopics, selectedCategory]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return LIBRARY_ARTICLES.filter((article) => {
      const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
      const matchesTopic =
        !availableSubTopics || selectedTopic === 'all' || article.topic === selectedTopic;
      const matchesSubGroup =
        !showAspectFilter || selectedAspectGroup === 'all' || article.subGroup === selectedAspectGroup;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTopic && matchesSubGroup && matchesSearch;
    });
  }, [availableSubTopics, searchQuery, selectedAspectGroup, selectedCategory, selectedTopic, showAspectFilter]);

  const groupedAspectSections = useMemo(() => {
    if (!showAspectFilter || selectedAspectGroup !== 'all' || searchQuery.trim()) {
      return null;
    }
    return ASPECT_GROUP_OPTIONS.filter((opt) => opt.id !== 'all')
      .map((opt) => ({
        group: opt,
        items: filteredArticles.filter((a) => a.subGroup === opt.id),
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

  return (
    <Box
      sx={{
        py: 6,
        minHeight: '100vh',
        position: 'relative',
        backgroundColor: '#000000',
        overflow: 'hidden',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundColor: '#000000',
          backgroundImage: {
            xs: 'url(/backgrounds/library-bg-mobile.png)',
            md: 'url(/backgrounds/library-bg.png)',
          },
          backgroundSize: 'cover',
          backgroundPosition: { xs: 'top center', md: 'center top' },
          backgroundRepeat: 'no-repeat',
        }}
      />
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                backgroundColor: 'rgba(224, 201, 154, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#E0C99A',
              }}
            >
              <BookOpen size={16} />
            </Box>
            <Typography variant="overline" sx={{ color: '#E0C99A', letterSpacing: '0.12em' }}>
              Metaphysica Codex
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Cinzel", serif',
              color: '#EDF1F7',
              fontWeight: 600,
              fontSize: { xs: '2rem', md: '2.8rem' },
            }}
          >
            Educational Library
          </Typography>
          <Typography variant="body1" sx={{ color: '#94A3B8', mt: 1, maxWidth: 680 }}>
            Curated treatises, foundational mechanics, mathematical concepts, and interpretation methodology across all six sovereign metaphysical systems.
          </Typography>
        </Box>

        {/* Level 1: Primary System Tabs + Search + Contextual Aspect Filter */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            mb: 4,
            pb: 2.5,
            borderBottom: '1px solid #1A1A1A',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'stretch', md: 'center' },
              gap: 2,
            }}
          >
            {/* Categories Tab Bar */}
            <Tabs
              value={categories.some((c) => c.id === selectedCategory) ? selectedCategory : false}
              onChange={(_, val) => {
                setSelectedCategory(val);
                setSelectedTopic('all');
                setSelectedAspectGroup('all');
                handleBackToGrid();
              }}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ minHeight: 44 }}
            >
              {categories.map((c) => (
                <Tab
                  key={c.id}
                  value={c.id}
                  label={c.label}
                  onClick={handleBackToGrid}
                  sx={{
                    color: selectedCategory === c.id ? '#E0C99A' : '#94A3B8',
                    minHeight: 44,
                    fontSize: '0.8125rem',
                  }}
                />
              ))}
            </Tabs>

            {/* Search Field (stationary on top-right) */}
            <TextField
              size="small"
              placeholder="Search concepts, tags, systems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={16} className="text-slate-400" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ minWidth: { xs: '100%', md: 280 }, flexShrink: 0 }}
            />
          </Box>

          {/* Level 2: Sub-Topic Strip + Contextual Aspect Select on the right */}
          {availableSubTopics && (
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 1.5,
                minHeight: 34,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  flexWrap: 'wrap',
                }}
              >
                {availableSubTopics.map((topic) => {
                  const isActive = selectedTopic === topic.id;
                  const count = topicCounts.get(topic.id) ?? 0;
                  return (
                    <Chip
                      key={topic.id}
                      label={`${topic.label} (${count})`}
                      onClick={() => {
                        setSelectedTopic(topic.id);
                        if (topic.id !== 'aspects') {
                          setSelectedAspectGroup('all');
                        }
                        handleBackToGrid();
                      }}
                      size="small"
                      sx={{
                        cursor: 'pointer',
                        height: 28,
                        fontSize: '0.75rem',
                        fontWeight: isActive ? 600 : 400,
                        backgroundColor: isActive ? 'rgba(224, 201, 154, 0.14)' : '#080808',
                        color: isActive ? '#E0C99A' : '#94A3B8',
                        border: '1px solid',
                        borderColor: isActive ? '#E0C99A' : '#1C1C1C',
                        '&:hover': {
                          borderColor: isActive ? '#E0C99A' : '#3A3A3A',
                          color: '#EDF1F7',
                        },
                      }}
                    />
                  );
                })}
              </Box>

              {showAspectFilter && (
                <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 190 }, flexShrink: 0 }}>
                  <Select
                    value={selectedAspectGroup}
                    onChange={(e) => {
                      setSelectedAspectGroup(e.target.value);
                      handleBackToGrid();
                    }}
                    displayEmpty
                    sx={{
                      height: 32,
                      backgroundColor: '#080808',
                      color: '#E0C99A',
                      fontSize: '0.78rem',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: '#262626' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#E0C99A' },
                    }}
                  >
                    {ASPECT_GROUP_OPTIONS.map((opt) => (
                      <MenuItem key={opt.id} value={opt.id} sx={{ fontSize: '0.8rem' }}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            </Box>
          )}
        </Box>

        {/* Content area */}
        {readingArticle ? (
          <ArticleReader
            ref={readerRef}
            article={readingArticle}
            onBack={handleBackToGrid}
            onStartCalculationForSystem={onStartCalculationForSystem}
          />
        ) : filteredArticles.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" sx={{ color: '#94A3B8', fontFamily: '"Cinzel", serif' }}>
              No articles found matching criteria.
            </Typography>
            <Button
              size="small"
              onClick={() => {
                setSelectedCategory('astrology');
                setSelectedTopic('all');
                setSelectedAspectGroup('all');
                setSearchQuery('');
              }}
              sx={{ mt: 2, color: '#E0C99A' }}
            >
              Reset Filters
            </Button>
          </Box>
        ) : groupedAspectSections ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {groupedAspectSections.map(({ group, items }) => (
              <Box key={group.id}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    mb: 2,
                    pb: 1,
                    borderBottom: '1px solid #1A1A1A',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontFamily: '"Cinzel", serif', color: '#E0C99A', fontWeight: 600 }}
                  >
                    {group.label}
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => setSelectedAspectGroup(group.id)}
                    sx={{ color: '#94A3B8', fontSize: '0.75rem', minWidth: 0, '&:hover': { color: '#E0C99A' } }}
                  >
                    Filter only {group.id} ({items.length})
                  </Button>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
                  {items.map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      isActive={false}
                      onSelect={handleSelectArticle}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                isActive={false}
                onSelect={handleSelectArticle}
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};
