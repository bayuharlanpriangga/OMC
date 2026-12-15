import React from 'react';
import { OriasArticleCard, OriasButton } from '@bayuharlanpriangga/orias-ui';
import { LibraryArticle } from '../../types/library';
import { SystemId } from '../../types/systems';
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
      <div ref={ref} data-article-reader="true" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBack ? (
            <OriasButton variant="outline" size="sm" iconId="chevron-left" onClick={onBack}>
              Back to {activeBackLabel}
            </OriasButton>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#93D2FF]/70 bg-gradient-to-br from-[#EFEAFE] via-[#E5F4FF] to-[#FFF8D4]">
              {resolveArticleVisual(article)}
            </div>
            <span className="text-xs font-semibold text-[#5227CC]">{categoryLine}</span>
          </div>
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
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D4DBE6] pt-4">
            {onBack ? (
              <OriasButton variant="outline" size="sm" iconId="chevron-left" onClick={onBack}>
                Back to {activeBackLabel}
              </OriasButton>
            ) : (
              <div />
            )}
            <OriasButton
              variant="primary"
              iconId="spark-prism"
              onClick={() => onStartCalculationForSystem(article.category as SystemId)}
            >
              Calculate {article.categoryName} Chart
            </OriasButton>
          </div>
        )}
      </div>
    );
  }
);

ArticleReader.displayName = 'ArticleReader';
