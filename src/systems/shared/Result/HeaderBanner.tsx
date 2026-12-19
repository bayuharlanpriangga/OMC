import React from 'react';
import {
  OriasCard,
  OriasButton,
  OriasBadge,
  OriasAvatar,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult } from '../../../types/systems';
import { askOriasAi } from '../../../components/OriasAI/OriasAI';

interface ResultHeaderBannerProps {
  result: BaseChartResult;
  onBackToHome: () => void;
  onReconfigure: () => void;
  onCalculateOtherSystem: () => void;
}

export const ResultHeaderBanner: React.FC<ResultHeaderBannerProps> = ({
  result,
}) => {
  const profile = result.profiles[0];

  const handleAskAi = () => {
    askOriasAi(
      `Apa arti dari hasil chart ${result.systemName}${result.chartTypeName ? ` (${result.chartTypeName})` : ''} saya yang sedang tampil ini? Jelaskan poin-poin utamanya secara mudah dipahami.`
    );
  };

  return (
    <div className="mb-3.5 sm:mb-5">
      <OriasCard className="p-3.5 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-lg font-bold tracking-tight text-[#1A1429] sm:text-2xl">
                {result.systemName}
              </h1>
              {result.chartTypeName && (
                <OriasBadge tone="prism" size="sm">
                  {result.chartTypeName}
                </OriasBadge>
              )}
            </div>

            {profile && (
              <div className="mt-2 flex items-center gap-2">
                <OriasAvatar name={profile.name} size="xs" />
                <div className="min-w-0 text-xs">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="truncate font-semibold text-[#1A1429]">{profile.name}</span>
                    <span className="text-[#CBD2E0]">·</span>
                    <span className="tabular-nums text-[#545A6E]">{profile.birthDate}</span>
                    {!profile.isTimeUnknown && profile.birthTime && (
                      <>
                        <span className="text-[#CBD2E0]">·</span>
                        <span className="font-mono font-medium text-[#1A1429]">
                          {profile.birthTime}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="truncate text-[11px] text-[#7A8196]">
                    {profile.birthPlace}, {profile.country}
                    {profile.isTimeUnknown ? ' · Jam tidak diketahui' : ''}
                  </p>
                </div>
              </div>
            )}
          </div>

          <OriasButton
            variant="primary"
            size="sm"
            iconId="spark-prism"
            onClick={handleAskAi}
            className="no-print shrink-0 whitespace-nowrap"
          >
            Tanya AI
          </OriasButton>
        </div>
      </OriasCard>
    </div>
  );
};
