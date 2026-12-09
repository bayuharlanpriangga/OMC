import React from 'react';
import {
  OriasPageStage,
  OriasCard,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult, SystemId } from '../../types/systems';
import { ResultHeaderBanner } from './ResultHeaderBanner';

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
  libraryTitle: string;
  libraryDescription: string;
  libraryButtonLabel: string;
  children: React.ReactNode;
}

export const ResultLayout: React.FC<ResultLayoutProps> = ({
  systemId,
  result,
  libraryTitle,
  libraryDescription,
  libraryButtonLabel,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
  children,
}) => {
  return (
    <OriasPageStage
      pageKey={`result-${systemId}`}
      className="min-h-screen px-4 pb-28 pt-20 sm:px-6 lg:px-8 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <ResultHeaderBanner
          result={result}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
        />

        <div className="space-y-8">{children}</div>

        {/* Educational Library Footer CTA */}
        <OriasCard className="mt-10 p-6 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                Referensi &amp; Pembelajaran
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#1A1429]">
                {libraryTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#545A6E]">
                {libraryDescription}
              </p>
            </div>
            <OriasButton
              variant="ice"
              size="md"
              iconId="layers"
              onClick={onNavigateToLibrary}
              className="shrink-0 whitespace-nowrap"
            >
              {libraryButtonLabel}
            </OriasButton>
          </div>
        </OriasCard>
      </div>
    </OriasPageStage>
  );
};
