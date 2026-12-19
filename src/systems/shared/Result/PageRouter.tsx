import React from 'react';
import { BaseChartResult, SystemId } from '../../../types/systems';
import { AstrologyResult } from '../../astrology';
import { HumanDesignResult } from '../../human-design';
import { NumerologyResult } from '../../numerology';
import { BaZiResult } from '../../bazi';
import { ZiWeiResult } from '../../zi-wei-dou-shu';
import { TzolkinResult } from '../../tzolkin';

interface ResultPageRouterProps {
  result: BaseChartResult;
  onBackToHome: () => void;
  onReconfigure: () => void;
  onCalculateOtherSystem: () => void;
  onNavigateToLibrary: (systemId?: SystemId) => void;
}

export const ResultPageRouter: React.FC<ResultPageRouterProps> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  switch (result.systemId) {
    case 'astrology':
      return (
        <AstrologyResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('astrology')}
        />
      );
    case 'human-design':
      return (
        <HumanDesignResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('human-design')}
        />
      );
    case 'numerology':
      return (
        <NumerologyResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('numerology')}
        />
      );
    case 'bazi':
      return (
        <BaZiResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('bazi')}
        />
      );
    case 'zi-wei-dou-shu':
      return (
        <ZiWeiResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('zi-wei-dou-shu')}
        />
      );
    case 'tzolkin':
      return (
        <TzolkinResult
          result={result as any}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
          onNavigateToLibrary={() => onNavigateToLibrary('tzolkin')}
        />
      );
    default:
      return null;
  }
};
