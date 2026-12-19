import React from 'react';
import {
  OriasPageStage,
  OriasCard,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult, SystemId } from '../../../types/systems';
import { ResultHeaderBanner } from './HeaderBanner';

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
      className="min-h-screen px-3 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-5xl">
        <ResultHeaderBanner
          result={result}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
        />

        <div className="space-y-4 sm:space-y-6">{children}</div>

        {/* Compact Library Footer CTA */}
        <OriasCard className="mt-5 p-4 sm:mt-8 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                {libraryTitle}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-[#545A6E] sm:text-sm">
                {libraryDescription}
              </p>
            </div>
            <OriasButton
              variant="ice"
              size="sm"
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
