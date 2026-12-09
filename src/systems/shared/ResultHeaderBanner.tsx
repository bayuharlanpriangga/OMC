import React from 'react';
import {
  OriasCard,
  OriasButton,
  OriasBadge,
  OriasAvatar,
  OriasSvgIcon,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult } from '../../types/systems';
import { askMetaphysicaAi } from '../../components/MetaphysicaAiAssistant';

interface ResultHeaderBannerProps {
  result: BaseChartResult;
  onBackToHome: () => void;
  onReconfigure: () => void;
  onCalculateOtherSystem: () => void;
}

export const ResultHeaderBanner: React.FC<ResultHeaderBannerProps> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
}) => {
  const profile = result.profiles[0];

  return (
    <div className="mb-8 space-y-4">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <OriasButton variant="outline" size="sm" iconId="chevron-left" onClick={onBackToHome}>
          Kembali ke Beranda
        </OriasButton>

        <div className="flex flex-wrap items-center gap-2">
          <OriasButton
            variant="primary"
            size="sm"
            iconId="spark-prism"
            onClick={() =>
              askMetaphysicaAi(
                `Apa arti dari hasil chart ${result.systemName}${result.chartTypeName ? ` (${result.chartTypeName})` : ''} saya yang sedang tampil ini? Jelaskan poin-poin utamanya secara mudah dipahami.`
              )
            }
          >
            Tanya AI
          </OriasButton>
          <OriasButton variant="outline" size="sm" iconId="compass" onClick={onCalculateOtherSystem}>
            Hitung Sistem Lain
          </OriasButton>
          <OriasButton variant="ice" size="sm" iconId="sliders" onClick={onReconfigure}>
            Ubah Parameter
          </OriasButton>
        </div>
      </div>

      {/* Main Title & Profile Metadata Hero */}
      <OriasCard sparkle className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1
                className="font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {result.systemName}
              </h1>
              {result.chartTypeName && (
                <OriasBadge tone="prism" size="sm" sparkle>
                  {result.chartTypeName}
                </OriasBadge>
              )}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#545A6E]">
              Kalkulasi matriks kosmik dan arketipe metafisik berdasarkan data astronomis serta
              tradisi klasik.
            </p>
          </div>

          {profile && (
            <div className="w-full rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/85 p-4 lg:w-auto lg:min-w-[320px]">
              <div className="flex items-center gap-3">
                <OriasAvatar name={profile.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="truncate font-display text-sm font-bold text-[#1A1429]">
                      {profile.name}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5227CC]">
                      · {profile.relationship}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tabular-nums text-[#545A6E]">
                    <span className="inline-flex items-center gap-1 text-[#1A1429]">
                      <OriasSvgIcon id="calendar" size={13} variant="duotone-purple" />
                      {profile.birthDate}
                    </span>
                    <span className="text-[#94A3B8]">·</span>
                    <span className="inline-flex items-center gap-1">
                      <OriasSvgIcon id="clock" size={13} variant="duotone-ice" />
                      {profile.isTimeUnknown || !profile.birthTime ? (
                        <span className="font-semibold italic text-[#B45309]">
                          Waktu Tidak Diketahui
                        </span>
                      ) : (
                        <span className="font-mono font-semibold text-[#1A1429]">
                          {profile.birthTime}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#545A6E]">
                    <span className="inline-flex items-center gap-1">
                      <OriasSvgIcon id="compass" size={13} variant="duotone-purple" />
                      {profile.birthPlace}, {profile.country}
                    </span>
                    <span className="text-[#94A3B8]">·</span>
                    <span>{profile.timezone}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </OriasCard>
    </div>
  );
};
