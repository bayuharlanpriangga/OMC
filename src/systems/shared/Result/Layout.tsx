import React from 'react';
import {
  OriasAccordion,
  OriasAstrologyIcon,
  OriasBaziArtwork,
  OriasInterpretationProvider,
  OriasMetaphysicsLibraryCard,
  OriasNumerologyArtwork,
  OriasPageStage,
  OriasSvgIcon,
  OriasTzolkinNawalArtwork,
  OriasZiWeiArtwork,
  type OriasMetaphysicsSystem,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult, ChartInterpretationSection, SystemId } from '../../../types/systems';
import { SystemInterpretationModal } from './SystemInterpretationModal';

export interface SystemResultPageProps<T = any> {
  result: BaseChartResult<T>;
  onBackToHome: () => void;
  onReconfigure: () => void;
  onCalculateOtherSystem: () => void;
  onNavigateToLibrary: () => void;
}

interface ResultLayoutProps extends Omit<SystemResultPageProps, 'result'> {
  systemId: SystemId;
  result: BaseChartResult;
  backdropSrc: string;
  watermark?: React.ReactNode;
  banner: React.ReactNode;
  libraryTitle: string;
  libraryDescription: string;
  libraryButtonLabel: string;
  children: React.ReactNode;
}

const SYSTEM_TO_INTERPRETATION_MODAL: Record<SystemId, OriasMetaphysicsSystem> = {
  astrology: 'astrology',
  'human-design': 'human-design',
  numerology: 'numerology',
  bazi: 'bazi',
  'zi-wei-dou-shu': 'ziwei',
  tzolkin: 'tzolkin',
};

const SYSTEM_LIBRARY_META: Record<
  SystemId,
  { seal: string; category: string; tags: readonly string[]; icon: React.ReactNode }
> = {
  astrology: {
    seal: '☉',
    category: 'Orias Library · Astrology',
    tags: ['Planets', 'Houses', 'Aspects'],
    icon: <OriasAstrologyIcon id="sun" size={24} active showSpark />,
  },
  'human-design': {
    seal: '◈',
    category: 'Orias Library · Human Design',
    tags: ['9 Centers', 'Authority', 'Channels'],
    icon: <OriasSvgIcon id="spark-prism" size={22} active />,
  },
  numerology: {
    seal: 'Φ',
    category: 'Orias Library · Numerology',
    tags: ['Life Path', 'Master Numbers', 'Cycles'],
    icon: <OriasNumerologyArtwork number="11" size={28} showAura={false} showSparkles={false} animated={false} />,
  },
  bazi: {
    seal: '八字',
    category: 'Orias Library · BaZi',
    tags: ['Empat Pilar', 'Wu Xing', 'Ten Gods'],
    icon: <OriasBaziArtwork symbol="甲" size={28} showAura={false} showSparkles={false} animated={false} />,
  },
  'zi-wei-dou-shu': {
    seal: '紫微',
    category: 'Orias Library · Zi Wei Dou Shu',
    tags: ['12 Istana', 'Da Xian', 'Si Hua'],
    icon: <OriasZiWeiArtwork id="zi-wei" size={28} showAura={false} showSparkles={false} />,
  },
  tzolkin: {
    seal: '✦',
    category: 'Orias Library · Tzolkin',
    tags: ['20 Segel', '13 Nada', 'Orakel'],
    icon: <OriasTzolkinNawalArtwork nawalId="yellow-sun" className="h-7 w-7" showAura={false} animated={false} />,
  },
};

export const ResultInterpretations: React.FC<{
  interpretations: ChartInterpretationSection[];
  idPrefix: string;
}> = ({ interpretations, idPrefix }) => {
  if (!interpretations || interpretations.length === 0) return null;

  const items = interpretations.map((sec, idx) => ({
    id: `${idPrefix}-interp-${idx}`,
    title: sec.title,
    subtitle: sec.category,
    content: (
      <div className="space-y-2.5 text-xs leading-relaxed text-[#545A6E] sm:text-sm">
        <p>{sec.content}</p>
        {sec.keywords && sec.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {sec.keywords.map((kw, kwIdx) => (
              <span
                key={`${idPrefix}-kw-${idx}-${kwIdx}`}
                className="rounded-full border border-[#E3DAFA] bg-[#F6F3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5227CC]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
      </div>
    ),
  }));

  return (
    <OriasAccordion
      items={items}
      tone="prism"
      allowMultiple
      numbered
      defaultOpenIds={[items[0].id]}
    />
  );
};

export const ResultLayout: React.FC<ResultLayoutProps> = ({
  systemId,
  banner,
  libraryTitle,
  libraryDescription,
  libraryButtonLabel,
  onNavigateToLibrary,
  children,
}) => {
  const libraryMeta = SYSTEM_LIBRARY_META[systemId];

  return (
    <OriasInterpretationProvider
      system={SYSTEM_TO_INTERPRETATION_MODAL[systemId]}
      renderModal={(modalProps) => (
        <SystemInterpretationModal {...modalProps} systemId={systemId} />
      )}
    >
      <OriasPageStage
        pageKey={`result-${systemId}`}
        className="min-h-screen px-3 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-12"
      >
        <div className="mx-auto w-full max-w-5xl space-y-4 sm:space-y-6">
          {banner}

          <div className="space-y-4 sm:space-y-6">{children}</div>

          {/* Dedicated Enchanted Scroll Library CTA */}
          <div className="pt-1 sm:pt-2">
            <OriasMetaphysicsLibraryCard
              category={libraryMeta.category}
              title={libraryTitle}
              excerpt={libraryDescription}
              icon={libraryMeta.icon}
              seal={libraryMeta.seal}
              tags={libraryMeta.tags}
              ctaLabel={libraryButtonLabel}
              onClick={onNavigateToLibrary}
            />
          </div>
        </div>
      </OriasPageStage>
    </OriasInterpretationProvider>
  );
};
