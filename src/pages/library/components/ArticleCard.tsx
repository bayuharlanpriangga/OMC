import React from 'react';
import {
  OriasAstrologyIcon,
  OriasCard,
  OriasSvgIcon,
  OriasTzolkinCastleArtwork,
  OriasTzolkinNawalArtwork,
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

export function resolveArticleVisual(article: LibraryArticle): React.ReactNode {
  const haystack = `${article.id} ${article.title}`.toLowerCase();

  if (article.category === 'astrology') {
    for (const id of ASTRO_IDS) {
      const pattern = new RegExp(`\\b${id.replace('-', '[\\s-]')}\\b`, 'i');
      if (pattern.test(haystack) && getAstrologyIconById(id)) {
        return <OriasAstrologyIcon id={id} size={24} active showSpark />;
      }
    }
    if (article.topic === 'aspects') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'points') {
      return <OriasAstrologyIcon id="fortune" size={24} active showSpark />;
    }
    return <OriasAstrologyIcon id="sun" size={24} active showSpark />;
  }

  if (article.category === 'tzolkin') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={21} active />;
    }
    if (article.topic === 'galactic-tones') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'oracle') {
      return <OriasAstrologyIcon id="north-node" size={24} active showSpark />;
    }
    if (article.topic === 'families') {
      return <OriasSvgIcon id="grid" size={21} active />;
    }
    if (article.topic === 'castles' || haystack.includes('castle')) {
      const matchedCastle =
        ORIAS_TZOLKIN_CASTLES.find((c) => haystack.includes(c.color.toLowerCase())) ||
        ORIAS_TZOLKIN_CASTLES[0];
      return <OriasTzolkinCastleArtwork castle={matchedCastle} className="h-8 w-8" />;
    }
    const matchedNawal = ORIAS_TZOLKIN_NAWALS.find(
      (n) =>
        haystack.includes(n.name.toLowerCase()) || haystack.includes(n.mayanName.toLowerCase())
    );
    return (
      <OriasTzolkinNawalArtwork
        nawal={matchedNawal || ORIAS_TZOLKIN_NAWALS[19]}
        className="h-8 w-8"
      />
    );
  }

  if (article.category === 'human-design') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={21} active />;
    }
    if (article.topic === 'types') {
      return <OriasAstrologyIcon id="sun" size={24} active showSpark />;
    }
    if (article.topic === 'authorities') {
      return <OriasAstrologyIcon id="moon" size={24} active showSpark />;
    }
    if (article.topic === 'centers') {
      return <OriasSvgIcon id="grid" size={21} active />;
    }
    if (article.topic === 'profiles') {
      return <OriasAstrologyIcon id="north-node" size={24} active showSpark />;
    }
    if (article.topic === 'variables') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'channels') {
      return <OriasAstrologyIcon id="uranus" size={24} active showSpark />;
    }
    if (article.topic === 'gates') {
      return <OriasAstrologyIcon id="fortune" size={24} active showSpark />;
    }
    if (article.topic === 'cross') {
      return <OriasAstrologyIcon id="jupiter" size={24} active showSpark />;
    }
    return <OriasAstrologyIcon id="uranus" size={24} active showSpark />;
  }

  if (article.category === 'zi-wei-dou-shu') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={21} active />;
    }
    if (article.topic === 'palaces') {
      return <OriasSvgIcon id="grid" size={21} active />;
    }
    if (article.topic === 'bureaus') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'major-stars') {
      return <OriasAstrologyIcon id="sun" size={24} active showSpark />;
    }
    if (article.topic === 'minor-stars') {
      return <OriasAstrologyIcon id="moon" size={24} active showSpark />;
    }
    if (article.topic === 'transformations') {
      return <OriasAstrologyIcon id="north-node" size={24} active showSpark />;
    }
    return <OriasAstrologyIcon id="jupiter" size={24} active showSpark />;
  }

  if (article.category === 'numerology') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={21} active />;
    }
    if (article.topic === 'positions') {
      return <OriasAstrologyIcon id="fortune" size={24} active showSpark />;
    }
    if (article.topic === 'planes') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    return <OriasSvgIcon id="grid" size={21} active />;
  }

  if (article.category === 'bazi') {
    if (article.topic === 'guides') {
      return <OriasSvgIcon id="layers" size={21} active />;
    }
    if (article.topic === 'pillars') {
      return <OriasSvgIcon id="grid" size={21} active />;
    }
    if (article.topic === 'elements') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'stems') {
      return <OriasAstrologyIcon id="sun" size={24} active showSpark />;
    }
    if (article.topic === 'branches') {
      return <OriasAstrologyIcon id="moon" size={24} active showSpark />;
    }
    if (article.topic === 'ten-gods') {
      return <OriasAstrologyIcon id="fortune" size={24} active showSpark />;
    }
    if (article.topic === 'interactions') {
      return <OriasSvgIcon id="spark-prism" size={21} active />;
    }
    if (article.topic === 'symbolic-stars') {
      return <OriasAstrologyIcon id="north-node" size={24} active showSpark />;
    }
    if (article.topic === 'archetypes') {
      return <OriasAstrologyIcon id="jupiter" size={24} active showSpark />;
    }
    return <OriasSvgIcon id="layers" size={21} active />;
  }

  return <OriasSvgIcon id="spark-prism" size={21} active />;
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

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, isActive, onSelect }) => {
  return (
    <OriasCard
      as="button"
      type="button"
      selected={isActive}
      interactive
      onClick={() => onSelect(article)}
      className="group flex h-full w-full cursor-pointer flex-col justify-between bg-white/95 p-3.5 text-left sm:p-5"
    >
      <div className="w-full">
        <div className="mb-2.5 flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D8E6F8] bg-gradient-to-br from-[#F4F0FF] via-[#EEF7FF] to-[#FFFBEA]">
              {resolveArticleVisual(article)}
            </div>
            <span className="truncate text-[11px] font-semibold text-[#5227CC]">
              {formatTopicLine(article)}
            </span>
          </div>

          <span className="shrink-0 whitespace-nowrap text-[11px] tabular-nums text-[#7A8196]">
            {article.readTime}
          </span>
        </div>

        <h3
          className="mb-1.5 line-clamp-2 font-display text-sm font-bold leading-snug text-[#1A1429] transition-colors group-hover:text-[#5227CC] sm:text-base"
          style={{ textWrap: 'balance' }}
        >
          {formatCardTitle(article)}
        </h3>

        <p className="line-clamp-2 text-xs leading-relaxed text-[#545A6E] sm:line-clamp-3 sm:text-[13px]">
          {article.summary}
        </p>
      </div>

      <div className="mt-3.5 flex w-full items-center justify-between gap-3 border-t border-[#ECEFF5] pt-2.5">
        <span className="text-[11px] font-medium text-[#7A8196]">{article.level}</span>
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#5227CC]">
          {isActive ? 'Dibaca' : 'Baca'}
          <OriasSvgIcon
            id="arrow-chamfer"
            size={13}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </OriasCard>
  );
};
