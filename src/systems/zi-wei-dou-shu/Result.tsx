import React, { useState } from 'react';
import {
  OriasCard,
  OriasModal,
  OriasBadge,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { Crown } from 'lucide-react';
import { ZiWeiCalculationResult, ZiWeiPalace } from './types';
import { ResultLayout, SystemResultPageProps } from '../shared/ResultLayout';

export const ZiWeiResult: React.FC<SystemResultPageProps<ZiWeiCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const [inspectPalace, setInspectPalace] = useState<ZiWeiPalace | null>(null);

  return (
    <ResultLayout
      systemId="zi-wei-dou-shu"
      result={result}
      backdropSrc="/backgrounds/zi-wei-bg.webp"
      libraryTitle="Pelajari Lebih Lanjut di Library Zi Wei Dou Shu"
      libraryDescription="Pahami Istana Jiwa (Ming Gong), 14 Bintang Utama Kaisar Ungu, dan Transformasi Empat Si Hua (Lu, Quan, Ke, Ji)."
      libraryButtonLabel="Buka Library Zi Wei"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Imperial Chart Anchor Overview */}
      <OriasCard selected sparkle className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
              Imperial Chart Anchor
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#1A1429]">
              Life Palace in Branch {data.lifePalaceBranch} · {data.elementBureau}
            </h2>
            <p className="mt-1 text-sm text-[#545A6E]">
              Body Palace: Branch {data.bodyPalaceBranch} · {data.lunarBirthDate}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.transformationsSummary.map((t, idx) => (
              <OriasBadge key={idx} tone="amethyst" size="sm">
                {t.type.split(' ')[0]}: {t.star}
              </OriasBadge>
            ))}
          </div>
        </div>
      </OriasCard>

      {/* 12 Imperial Palaces Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
              Twelve Palaces
            </p>
            <h2 className="font-display text-xl font-bold text-[#1A1429]">
              The 12 Imperial Palaces Matrix
            </h2>
          </div>
          <p className="text-xs text-[#545A6E]">
            Klik salah satu istana untuk inspeksi bintang utama &amp; pendukung
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.palaces.map((palace) => {
            const isLife = palace.isLifePalace;
            const transformation = palace.majorStars.find((s) => s.transformation)?.transformation;

            return (
              <OriasCard
                key={palace.index}
                as="button"
                interactive
                selected={isLife}
                sparkle={isLife}
                onClick={() => setInspectPalace(palace)}
                className="flex h-full w-full flex-col justify-between p-4 text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#545A6E]">
                        {palace.heavenlyStem} {palace.earthlyBranch}
                      </p>
                      <h3
                        className={`mt-0.5 flex items-center gap-1.5 font-display text-sm font-bold ${
                          isLife ? 'text-[#5227CC]' : 'text-[#1A1429]'
                        }`}
                      >
                        {palace.name}
                        {isLife && <Crown size={14} className="text-[#E5B800]" />}
                      </h3>
                    </div>
                    <span className="font-display text-sm font-semibold text-[#545A6E]">
                      {palace.chinese}
                    </span>
                  </div>

                  {/* Major Stars */}
                  <div className="mt-3.5 space-y-1.5 border-t border-[#E9ECF2] pt-3">
                    {palace.majorStars.length > 0 ? (
                      palace.majorStars.map((star) => (
                        <div
                          key={star.name}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="font-semibold text-[#1A1429]">
                            {star.name.split('(')[0].trim()}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#0A549E]">
                            {star.brightness.split(' ')[0]}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs italic text-[#545A6E]">
                        Empty Palace (Borrow opposite)
                      </p>
                    )}
                  </div>
                </div>

                {transformation && (
                  <div className="mt-3 pt-2">
                    <OriasBadge tone="prism" size="sm">
                      {transformation.split(' ')[0]}
                    </OriasBadge>
                  </div>
                )}
              </OriasCard>
            );
          })}
        </div>
      </div>

      {/* Palace Inspection OriasModal */}
      <OriasModal
        open={Boolean(inspectPalace)}
        onClose={() => setInspectPalace(null)}
        title={inspectPalace ? `${inspectPalace.name} (${inspectPalace.chinese})` : ''}
        size="md"
        footer={
          <div className="flex justify-end">
            <OriasButton variant="outline" size="sm" onClick={() => setInspectPalace(null)}>
              Tutup
            </OriasButton>
          </div>
        }
      >
        {inspectPalace && (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5227CC]">
                Major Imperial Stars
              </p>
              {inspectPalace.majorStars.length === 0 ? (
                <p className="mt-2 text-sm italic text-[#545A6E]">
                  Istana ini kosong (meminjam pengaruh bintang dari istana seberang).
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-[#E9ECF2]">
                  {inspectPalace.majorStars.map((star) => (
                    <li key={star.name} className="py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#1A1429]">
                          {star.name} ({star.chinese})
                        </span>
                        <OriasBadge tone="ice" size="sm">
                          {star.brightness}
                        </OriasBadge>
                      </div>
                      {star.transformation && (
                        <div className="mt-2">
                          <OriasBadge tone="prism" size="sm">
                            Four Transformations: {star.transformation}
                          </OriasBadge>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {inspectPalace.minorStars.length > 0 && (
              <div className="border-t border-[#E9ECF2] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0A549E]">
                  Auxiliary &amp; Assistant Stars
                </p>
                <p className="mt-2 text-sm text-[#545A6E]">
                  {inspectPalace.minorStars.join(' · ')}
                </p>
              </div>
            )}
          </div>
        )}
      </OriasModal>

      {/* Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">
          Imperial Palace Interpretations
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {result.interpretations.map((sec, idx) => (
            <OriasCard key={idx} className="p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                {sec.category}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-[#1A1429]">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545A6E]">{sec.content}</p>
            </OriasCard>
          ))}
        </div>
      </div>
    </ResultLayout>
  );
};
