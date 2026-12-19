import React from 'react';
import { OriasArticleCard, OriasButton } from '@bayuharlanpriangga/orias-ui';
import { LibraryArticle } from '../../../types/library';
import { SystemId } from '../../../types/systems';
import { resolveArticleVisual } from './ArticleCard';

interface ArticleReaderProps {
  article: LibraryArticle;
  backLabel?: string;
  onBack?: () => void;
  onStartCalculationForSystem?: (systemId: SystemId) => void;
}

export const ArticleReader = React.forwardRef<HTMLDivElement, ArticleReaderProps>(
  ({ article, backLabel, onBack, onStartCalculationForSystem }, ref) => {
    const topicLabel = article.topic
      ? article.topic
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ')
      : null;

    const activeBackLabel = backLabel || article.categoryName;

    const categoryLine = article.subGroup
      ? `${article.categoryName} · ${topicLabel} · ${article.subGroup}`
      : topicLabel
        ? `${article.categoryName} · ${topicLabel}`
        : article.categoryName;

    const oriasSections = article.sections.map((sec, idx) => ({
      id: `article-sec-${article.id}-${idx}`,
      title: sec.heading,
      paragraphs: sec.body
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
      ...(sec.keyPoints && sec.keyPoints.length > 0
        ? {
            callout: {
              tone: 'magic' as const,
              title: 'Poin Utama',
              body: sec.keyPoints.map((kp) => `• ${kp}`).join('\n'),
            },
          }
        : {}),
    }));

    const subGroupLabel =
      article.topic === 'channels'
        ? 'Circuit'
        : article.topic === 'gates'
          ? 'Center'
          : article.topic === 'variables'
            ? 'Variable Group'
            : article.topic === 'cross'
              ? 'Angle'
              : article.topic === 'positions'
              ? 'Position Group'
              : article.topic === 'numbers'
                ? 'Number Group'
                : article.topic === 'interactions'
                  ? 'Interaction Group'
                  : article.topic === 'archetypes'
                    ? 'Archetype Group'
                    : article.topic === 'solar-seals'
                      ? 'Solar Seal'
                      : 'Aspect Group';

    const infoboxItems = [
      { label: 'Discipline', value: article.categoryName, accent: true },
      ...(topicLabel ? [{ label: 'Topic', value: topicLabel }] : []),
      ...(article.subGroup ? [{ label: subGroupLabel, value: article.subGroup }] : []),
      { label: 'Level', value: article.level },
      { label: 'Read Time', value: article.readTime },
      ...(article.tags.length > 0 ? [{ label: 'Concepts', value: article.tags.join(', ') }] : []),
    ];

    return (
      <div ref={ref} data-article-reader="true" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {onBack ? (
            <OriasButton variant="outline" size="sm" iconId="chevron-left" onClick={onBack}>
              {activeBackLabel}
            </OriasButton>
          ) : (
            <div />
          )}

          <span className="truncate text-xs font-semibold text-[#5227CC]">{categoryLine}</span>
        </div>

        <OriasArticleCard
          title={article.title}
          subtitle={article.subtitle}
          category={categoryLine}
          author="Orias"
          updatedAt={article.level}
          summary={article.summary}
          sections={oriasSections}
          infoboxTitle={article.categoryName}
          infoboxSubtitle={topicLabel || 'Foundational Treatise'}
          infoboxEmblem={resolveArticleVisual(article)}
          infoboxItems={infoboxItems}
          layout="wiki"
          showToolbar
          showReadingProgress
          dropCap
        />

        {onStartCalculationForSystem && article.category !== 'fundamentals' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4DBE6] pt-3.5">
            {onBack ? (
              <OriasButton variant="outline" size="sm" iconId="chevron-left" onClick={onBack}>
                Kembali
              </OriasButton>
            ) : (
              <div />
            )}
            <OriasButton
              variant="primary"
              size="sm"
              iconId="spark-prism"
              onClick={() => onStartCalculationForSystem(article.category as SystemId)}
            >
              Hitung {article.categoryName}
            </OriasButton>
          </div>
        )}
      </div>
    );
  }
);

ArticleReader.displayName = 'ArticleReader';
