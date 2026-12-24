import React from 'react';
import {
  OriasAstrologyIcon,
  OriasBaziArtwork,
  OriasMetaphysicsLibraryCard,
  OriasNumerologyArtwork,
  OriasSvgIcon,
  OriasTzolkinCastleArtwork,
  OriasTzolkinNawalArtwork,
  OriasZiWeiArtwork,
  ORIAS_TZOLKIN_CASTLES,
  ORIAS_TZOLKIN_NAWALS,
  getAstrologyIconById,
  type OriasAstrologyIconId,
} from '@bayuharlanpriangga/orias-ui';
import { LibraryArticle } from '../../../types/library';

interface ArticleCardProps {
  article: LibraryArticle;
  isActive: boolean;
  onSelect: (article: LibraryArticle) => void;
  bookmarked?: boolean;
  onBookmarkToggle?: (articleId: string, next: boolean) => void;
}

const ASTRO_IDS: readonly OriasAstrologyIconId[] = [
  'sun',
  'moon',
  'mercury',
  'venus',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
  'north-node',
  'south-node',
  'chiron',
  'lilith',
  'fortune',
  'aries',
  'taurus',
  'gemini',
  'cancer',
  'leo',
  'virgo',
  'libra',
  'scorpio',
  'sagittarius',
  'capricorn',
  'aquarius',
  'pisces',
];

const SYSTEM_SEALS: Record<string, string> = {
  astrology: '☉',
  'human-design': '◈',
  numerology: 'Φ',
  bazi: '八字',
  'zi-wei-dou-shu': '紫微',
  tzolkin: '✦',
  fundamentals: '✧',
};

export function resolveArticleVisual(article: LibraryArticle): React.ReactNode {
  const haystack = `${article.id} ${article.title}`.toLowerCase();

  if (article.category === 'astrology') {
    for (const id of ASTRO_IDS) {
      const pattern = new RegExp(`\\b${id.replace('-', '[\\s-]')}\\b`, 'i');
      if (pattern.test(haystack) && getAstrologyIconById(id)) {
        return <OriasAstrologyIcon id={id} size={22} active showSpark />;
      }
    }
    if (article.topic === 'aspects') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    if (article.topic === 'points') {
      return <OriasAstrologyIcon id="fortune" size={22} active showSpark />;
    }
    return <OriasAstrologyIcon id="sun" size={22} active showSpark />;
  }

  if (article.category === 'tzolkin') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={20} active />;
    }
    if (article.topic === 'galactic-tones') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    if (article.topic === 'oracle') {
      return <OriasAstrologyIcon id="north-node" size={22} active showSpark />;
    }
    if (article.topic === 'families') {
      return <OriasSvgIcon id="grid" size={20} active />;
    }
    if (article.topic === 'castles' || haystack.includes('castle')) {
      const matchedCastle =
        ORIAS_TZOLKIN_CASTLES.find((c) => haystack.includes(c.color.toLowerCase())) ||
        ORIAS_TZOLKIN_CASTLES[0];
      return <OriasTzolkinCastleArtwork castle={matchedCastle} className="h-7 w-7" />;
    }
    const matchedNawal = ORIAS_TZOLKIN_NAWALS.find(
      (n) =>
        haystack.includes(n.name.toLowerCase()) || haystack.includes(n.mayanName.toLowerCase())
    );
    return (
      <OriasTzolkinNawalArtwork
        nawal={matchedNawal || ORIAS_TZOLKIN_NAWALS[19]}
        className="h-7 w-7"
      />
    );
  }

  if (article.category === 'human-design') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={20} active />;
    }
    if (article.topic === 'types') {
      return <OriasAstrologyIcon id="sun" size={22} active showSpark />;
    }
    if (article.topic === 'authorities') {
      return <OriasAstrologyIcon id="moon" size={22} active showSpark />;
    }
    if (article.topic === 'centers') {
      return <OriasSvgIcon id="grid" size={20} active />;
    }
    if (article.topic === 'profiles') {
      return <OriasAstrologyIcon id="north-node" size={22} active showSpark />;
    }
    if (article.topic === 'variables') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    if (article.topic === 'channels') {
      return <OriasAstrologyIcon id="uranus" size={22} active showSpark />;
    }
    if (article.topic === 'gates') {
      return <OriasAstrologyIcon id="fortune" size={22} active showSpark />;
    }
    if (article.topic === 'cross') {
      return <OriasAstrologyIcon id="jupiter" size={22} active showSpark />;
    }
    return <OriasAstrologyIcon id="uranus" size={22} active showSpark />;
  }

  if (article.category === 'zi-wei-dou-shu') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={20} active />;
    }
    if (article.topic === 'palaces') {
      return <OriasSvgIcon id="grid" size={20} active />;
    }
    if (article.topic === 'bureaus') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    if (article.topic === 'stars') {
      return (
        <OriasZiWeiArtwork
          id={article.subGroup === 'Minor' ? 'tai-yin' : 'zi-wei'}
          size={24}
          showAura={false}
          showSparkles={false}
        />
      );
    }
    if (article.topic === 'transformations') {
      return <OriasZiWeiArtwork id="hua-lu" size={24} showAura={false} showSparkles={false} />;
    }
    return <OriasZiWeiArtwork id="zi-wei" size={24} showAura={false} showSparkles={false} />;
  }

  if (article.category === 'numerology') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={20} active />;
    }
    if (article.topic === 'positions') {
      return <OriasNumerologyArtwork number="1" size={24} showAura={false} showSparkles={false} animated={false} />;
    }
    if (article.topic === 'planes') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    return <OriasNumerologyArtwork number="11" size={24} showAura={false} showSparkles={false} animated={false} />;
  }

  if (article.category === 'bazi') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={20} active />;
    }
    if (article.topic === 'pillars') {
      return <OriasBaziArtwork symbol="甲" size={24} showAura={false} showSparkles={false} animated={false} />;
    }
    if (article.topic === 'elements') {
      return <OriasBaziArtwork symbol="丙" size={24} showAura={false} showSparkles={false} animated={false} />;
    }
    if (article.topic === 'stems') {
      return <OriasBaziArtwork symbol="甲" size={24} showAura={false} showSparkles={false} animated={false} />;
    }
    if (article.topic === 'branches') {
      return <OriasBaziArtwork symbol="子" size={24} showAura={false} showSparkles={false} animated={false} />;
    }
    if (article.topic === 'ten-gods') {
      return <OriasAstrologyIcon id="fortune" size={22} active showSpark />;
    }
    if (article.topic === 'interactions') {
      return <OriasSvgIcon id="spark-prism" size={20} active />;
    }
    if (article.topic === 'symbolic-stars') {
      return <OriasAstrologyIcon id="north-node" size={22} active showSpark />;
    }
    if (article.topic === 'archetypes') {
      return <OriasAstrologyIcon id="jupiter" size={22} active showSpark />;
    }
    return <OriasSvgIcon id="layers" size={20} active />;
  }

  return <OriasSvgIcon id="spark-prism" size={20} active />;
}

export function formatCardTitle(article: LibraryArticle): string {
  if (article.cardTitle) return article.cardTitle;
  const sepIdx = article.title.indexOf(' - ');
  const base = sepIdx > 0 ? article.title.slice(0, sepIdx).trim() : article.title.trim();
  const withoutTrailingParen = base.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return withoutTrailingParen || base;
}

const formatTopicLabel = (topic: string): string =>
  topic
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const formatTopicLine = (article: LibraryArticle): string => {
  if (!article.topic) return article.categoryName;
  const topicLabel = formatTopicLabel(article.topic);
  if (article.subGroup) {
    return `${topicLabel} · ${article.subGroup}`;
  }
  return `${article.categoryName} · ${topicLabel}`;
};

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  isActive,
  onSelect,
  bookmarked,
  onBookmarkToggle,
}) => {
  const tags = [article.level, ...article.tags.filter((t) => t !== article.level)].slice(0, 3);

  return (
    <OriasMetaphysicsLibraryCard
      category={formatTopicLine(article)}
      readingTime={article.readTime}
      title={formatCardTitle(article)}
      excerpt={article.summary}
      icon={resolveArticleVisual(article)}
      seal={SYSTEM_SEALS[article.category] || '✦'}
      tags={tags}
      ctaLabel={isActive ? 'Dibaca' : 'Baca'}
      onClick={() => onSelect(article)}
      bookmarked={bookmarked}
      onBookmarkToggle={
        onBookmarkToggle ? (next) => onBookmarkToggle(article.id, next) : undefined
      }
      className="w-full min-w-0 max-w-full"
    />
  );
};
