import React from 'react';
import { BirthProfile } from '../../types/birth-data';
import { BaseChartResult, SystemId } from '../../types/systems';
import { AstrologyLoadingScreen } from '../astrology';
import { HumanDesignLoadingScreen } from '../human-design';
import { NumerologyLoadingScreen } from '../numerology';
import { BaZiLoadingScreen } from '../bazi';
import { ZiWeiLoadingScreen } from '../zi-wei-dou-shu';
import { TzolkinLoadingScreen } from '../tzolkin';

export interface LoadingScreenRouterProps {
  systemId?: SystemId;
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewResult?: BaseChartResult;
}

export const LoadingScreenRouter: React.FC<LoadingScreenRouterProps> = ({
  systemId,
  systemName,
  chartTypeName,
  profile,
  previewResult,
}) => {
  switch (systemId) {
    case 'astrology':
      return (
        <AstrologyLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'astrology' ? previewResult.data : undefined}
        />
      );
    case 'human-design':
      return (
        <HumanDesignLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'human-design' ? previewResult.data : undefined}
        />
      );
    case 'numerology':
      return (
        <NumerologyLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'numerology' ? previewResult.data : undefined}
        />
      );
    case 'bazi':
      return (
        <BaZiLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'bazi' ? previewResult.data : undefined}
        />
      );
    case 'zi-wei-dou-shu':
      return (
        <ZiWeiLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'zi-wei-dou-shu' ? previewResult.data : undefined}
        />
      );
    case 'tzolkin':
      return (
        <TzolkinLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'tzolkin' ? previewResult.data : undefined}
        />
      );
    default:
      return (
        <AstrologyLoadingScreen
          systemName={systemName}
          chartTypeName={chartTypeName}
          profile={profile}
          previewData={previewResult?.systemId === 'astrology' ? previewResult.data : undefined}
        />
      );
  }
};
