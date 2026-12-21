import React, { useMemo, useState } from 'react';
import {
  OriasCard,
  OriasModal,
  OriasBadge,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { Crown } from 'lucide-react';
import { ZiWeiCalculationResult, ZiWeiPalace, ZiWeiStar } from '../types';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

/**
 * Traditional Zi Wei Dou Shu 4x4 Ming Pan (命盤) Earthly Branch ring positions:
 * Row 1: Si, Wu, Wei, Shen
 * Row 2: Chen, [Center 2x2], You
 * Row 3: Mao,  [Center 2x2], Xu
 * Row 4: Yin, Chou, Zi, Hai
 */
const BOARD_BRANCH_POSITION: Record<string, string> = {
  Si: 'md:col-start-1 md:row-start-1',
  Wu: 'md:col-start-2 md:row-start-1',
  Wei: 'md:col-start-3 md:row-start-1',
  Shen: 'md:col-start-4 md:row-start-1',
  You: 'md:col-start-4 md:row-start-2',
  Xu: 'md:col-start-4 md:row-start-3',
  Hai: 'md:col-start-4 md:row-start-4',
  Zi: 'md:col-start-3 md:row-start-4',
  Chou: 'md:col-start-2 md:row-start-4',
  Yin: 'md:col-start-1 md:row-start-4',
  Mao: 'md:col-start-1 md:row-start-3',
  Chen: 'md:col-start-1 md:row-start-2',
};

const SI_HUA_SHORT_COLOR: Record<string, string> = {
  'Hua Lu': 'text-emerald-700',
  'Hua Quan': 'text-amber-700',
  'Hua Ke': 'text-[#0A549E]',
  'Hua Ji': 'text-rose-700',
};

function getSiHuaShort(transformation: string): string {
  const parts = transformation.split(' ');
  return `${parts[0]} ${parts[1]}`;
}

export const ZiWeiResult: React.FC<SystemResultPageProps<ZiWeiCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const [inspectPalace, setInspectPalace] = useState<ZiWeiPalace | null>(null);
  const meta = data.calculationMeta;

  const palaceByBranch = useMemo(() => {
    const map = new Map<string, ZiWeiPalace>();
    for (const p of data.palaces) {
      map.set(p.earthlyBranch, p);
    }
    return map;
  }, [data.palaces]);

  const currentAge = useMemo(() => {
    const dob = result.profiles[0]?.birthDate;
    if (!dob) return null;
    const [y, m, d] = dob.split('-').map(Number);
    if (!y || !m || !d) return null;
    const now = new Date();
    let age = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) {
      age -= 1;
    }
    return Math.max(0, age);
  }, [result.profiles]);

  const sortedDaXianPalaces = useMemo(
    () => data.palaces.slice().sort((a, b) => a.daXian.startAge - b.daXian.startAge),
    [data.palaces]
  );

  const renderPalaceCell = (palace: ZiWeiPalace, extraClass = '') => {
    const isLife = palace.isLifePalace;
    const isBody = palace.isBodyPalace;

    // Collect Si Hua transformations from both Major and Lucky stars
    const palaceTransforms = [...palace.majorStars, ...palace.luckyStars]
      .filter((s): s is ZiWeiStar & { transformation: NonNullable<ZiWeiStar['transformation']> } =>
        Boolean(s.transformation)
      )
      .map((s) => ({
        star: s.name.split('(')[0].trim(),
        short: getSiHuaShort(s.transformation),
      }));

    const auxPreview = [
      ...palace.luckyStars.map((s) => ({ label: s.name, tone: 'text-[#0A549E]' })),
      ...palace.shaStars.map((s) => ({ label: s.name, tone: 'text-rose-700/85' })),
    ];

    return (
      <OriasCard
        key={palace.index}
        as="button"
        interactive
        selected={isLife}
        onClick={() => setInspectPalace(palace)}
        className={`flex h-full w-full flex-col justify-between p-2.5 text-left sm:p-3.5 ${extraClass}`}
      >
        <div>
          <div className="flex items-start justify-between gap-1">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold text-[#7A8196]">
                {palace.heavenlyStem} {palace.earthlyBranch}
                {isBody ? ' · 身' : ''}
              </p>
              <h3
                className={`mt-0.5 flex items-center gap-1 truncate font-display text-xs font-bold sm:text-[13px] ${
                  isLife ? 'text-[#5227CC]' : 'text-[#1A1429]'
                }`}
              >
                {palace.name.split('(')[0].trim()}
                {isLife && <Crown size={11} className="shrink-0 text-[#E5B800]" />}
              </h3>
            </div>
            <span className="shrink-0 font-display text-[11px] font-semibold text-[#7A8196]">
              {palace.chinese}
            </span>
          </div>

          <div className="mt-2 space-y-1 border-t border-[#EEF1F6] pt-1.5">
            {palace.majorStars.length > 0 ? (
              palace.majorStars.map((star) => (
                <div
                  key={star.name}
                  className="flex items-center justify-between gap-1 text-[11px]"
                >
                  <span className="truncate font-semibold text-[#1A1429]">
                    {star.name.split('(')[0].trim()}
                  </span>
                  {star.brightness && (
                    <span className="shrink-0 font-mono text-[10px] font-semibold text-[#0A549E]">
                      {star.brightness.split(' ')[0]}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <p className="text-[11px] italic text-[#9BA2B5]">Kosong</p>
            )}
          </div>

          {auxPreview.length > 0 && (
            <p className="mt-1.5 line-clamp-1 text-[10px] leading-snug text-[#7A8196]">
              {auxPreview.map((item, idx) => (
                <React.Fragment key={`${item.label}-${idx}`}>
                  {idx > 0 && <span className="text-[#CBD5E1]"> · </span>}
                  <span className={item.tone}>{item.label}</span>
                </React.Fragment>
              ))}
            </p>
          )}
        </div>

        <div className="mt-2 flex items-end justify-between gap-1.5 border-t border-[#F1F4F9] pt-1.5">
          <div className="min-w-0">
            {palaceTransforms.length > 0 ? (
              <p className="truncate text-[10px] font-semibold">
                {palaceTransforms.map((t, idx) => (
                  <React.Fragment key={`${t.star}-${t.short}-${idx}`}>
                    {idx > 0 && <span className="text-[#CBD5E1]"> · </span>}
                    <span className={SI_HUA_SHORT_COLOR[t.short] || 'text-[#5227CC]'}>
                      {t.short}
                    </span>
                  </React.Fragment>
                ))}
              </p>
            ) : (
              <span className="text-[10px] text-[#9BA2B5]">{palace.changSheng.chinese}</span>
            )}
          </div>
          <span
            className="shrink-0 font-mono text-[10px] font-semibold tabular-nums text-[#545A6E]"
            title={`Da Xian (大限): usia ${palace.daXian.label} · ${palace.changSheng.name} (${palace.changSheng.chinese})`}
          >
            {palace.daXian.label}
          </span>
        </div>
      </OriasCard>
    );
  };

  return (
    <ResultLayout
      systemId="zi-wei-dou-shu"
      result={result}
      backdropSrc="/backgrounds/zi-wei-bg.webp"
      libraryTitle="Library Zi Wei Dou Shu"
      libraryDescription="Pelajari 12 Istana, 14 Bintang Utama, Enam Bintang Keberuntungan & Tantangan, Da Xian, dan Si Hua."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Desktop / Tablet: Authentic 4x4 Ming Pan Imperial Palace Board */}
      <section aria-label="Papan 12 Istana Zi Wei Dou Shu">
        <div className="hidden md:grid md:grid-cols-4 md:grid-rows-4 md:gap-2.5 lg:gap-3">
          {Object.entries(BOARD_BRANCH_POSITION).map(([branch, posClass]) => {
            const palace = palaceByBranch.get(branch);
            if (!palace) return null;
            return renderPalaceCell(palace, posClass);
          })}

          {/* Classic 2x2 Center Chart Seal (Ming Pan Core) */}
          <OriasCard
            selected
            className="flex flex-col justify-between p-4 md:col-span-2 md:col-start-2 md:row-span-2 md:row-start-2 lg:p-5"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#1A1429] lg:text-xl">
                  {data.elementBureau}
                </h2>
                <span className="font-mono text-[11px] font-semibold text-[#5227CC]">
                  {meta.yinYangGenderLabel}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#545A6E]">{data.lunarBirthDate}</p>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#7A8196]">
                {meta.shiChenLabel}
                {meta.trueSolarTimeApplied && meta.trueSolarTimeFormatted
                  ? ` · True Solar ${meta.trueSolarTimeFormatted}`
                  : ''}
                {meta.lateZiShifted ? ' · Late Zi (+1 Hari)' : ''}
              </p>

              <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#EEF1F6] py-3 text-xs">
                <div>
                  <dt className="text-[11px] text-[#7A8196]">Life Palace (命宮)</dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-[#5227CC]">
                    {data.lifePalaceBranch}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7A8196]">Body Palace (身宮)</dt>
                  <dd className="mt-0.5 font-display text-sm font-bold text-[#1A1429]">
                    {data.bodyPalaceBranch}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7A8196]">Ming Zhu (命主)</dt>
                  <dd className="mt-0.5 font-semibold text-[#1A1429]">{data.mingZhu}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#7A8196]">Shen Zhu (身主)</dt>
                  <dd className="mt-0.5 font-semibold text-[#1A1429]">{data.shenZhu}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-[#7A8196]">Si Hua (Four Transformations)</span>
                <span className="font-mono text-[10px] text-[#7A8196]">
                  Da Xian {meta.daXianDirection === 'Clockwise' ? '順行 (Searah)' : '逆行 (Berlawanan)'}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                {data.transformationsSummary.map((t, idx) => {
                  const short = t.type.split(' (')[0];
                  return (
                    <div key={idx} className="flex items-baseline justify-between gap-2">
                      <span className={`font-semibold ${SI_HUA_SHORT_COLOR[short] || 'text-[#5227CC]'}`}>
                        {short}
                      </span>
                      <span className="truncate font-medium text-[#1A1429]">{t.star}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </OriasCard>
        </div>

        {/* Mobile: Compact Ming Pan Strip + 2-Column 12 Palaces Grid */}
        <div className="space-y-3 md:hidden">
          <OriasCard selected className="p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-[#1A1429]">
                {data.elementBureau}
              </h2>
              <span className="font-mono text-[11px] font-semibold text-[#5227CC]">
                {meta.yinYangGenderLabel}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#7A8196]">{data.lunarBirthDate}</p>
            <p className="mt-1 text-xs text-[#545A6E]">
              Ming: <strong className="text-[#5227CC]">{data.lifePalaceBranch}</strong> · Shen:{' '}
              <strong className="text-[#1A1429]">{data.bodyPalaceBranch}</strong>
            </p>
            <p className="mt-0.5 text-[11px] text-[#545A6E]">
              Ming Zhu: <strong className="text-[#1A1429]">{data.mingZhu}</strong> · Shen Zhu:{' '}
              <strong className="text-[#1A1429]">{data.shenZhu}</strong>
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-[#EEF1F6] pt-2 text-[11px]">
              {data.transformationsSummary.map((t, idx) => {
                const short = t.type.split(' (')[0];
                return (
                  <div key={idx} className="flex items-baseline justify-between gap-1.5">
                    <span className={`font-semibold ${SI_HUA_SHORT_COLOR[short] || 'text-[#5227CC]'}`}>
                      {short}
                    </span>
                    <span className="truncate text-[#1A1429]">{t.star}</span>
                  </div>
                );
              })}
            </div>
          </OriasCard>

          <div className="grid grid-cols-2 gap-2.5">
            {data.palaces.map((palace) => renderPalaceCell(palace))}
          </div>
        </div>
      </section>

      {/* Dedicated Da Xian (10-Year Luck Cycles) & Chang Sheng Timeline */}
      <OriasCard className="p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
              Da Xian (大限) · Siklus Keberuntungan 10 Tahunan
            </h2>
            <p className="mt-0.5 text-xs text-[#545A6E]">
              {meta.yinYangGenderLabel} · Arah{' '}
              {meta.daXianDirection === 'Clockwise' ? 'Searah Jarum Jam (順行)' : 'Berlawanan Jarum Jam (逆行)'}
              {currentAge !== null ? ` · Usia saat ini ${currentAge} tahun` : ''}
            </p>
          </div>
          <OriasBadge tone="amethyst" size="sm">
            Mulai Usia {meta.bureauNumber}
          </OriasBadge>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {sortedDaXianPalaces.map((palace) => {
            const isCurrentDecade =
              currentAge !== null &&
              currentAge >= palace.daXian.startAge &&
              currentAge <= palace.daXian.endAge;
            const majorPreview = palace.majorStars.length
              ? palace.majorStars.map((s) => s.name.split('(')[0].trim()).join(', ')
              : 'Kosong';
            const palaceSiHua = [...palace.majorStars, ...palace.luckyStars]
              .filter((s): s is ZiWeiStar & { transformation: NonNullable<ZiWeiStar['transformation']> } =>
                Boolean(s.transformation)
              )
              .map((s) => getSiHuaShort(s.transformation));

            return (
              <button
                key={`daxian-${palace.index}`}
                type="button"
                onClick={() => setInspectPalace(palace)}
                className={`flex flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                  isCurrentDecade
                    ? 'border-[#5227CC] bg-[#EFEAFE]/65 shadow-[0_4px_14px_rgba(82,39,204,0.12)]'
                    : 'border-[#E4E8F0] bg-white/80 hover:border-[#C4B5FD] hover:bg-[#FAF8FF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isCurrentDecade ? 'text-[#5227CC]' : 'text-[#1A1429]'
                      }`}
                    >
                      Usia {palace.daXian.label}
                    </span>
                    {isCurrentDecade ? (
                      <span className="rounded-full bg-[#5227CC] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        Aktif
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-[#7A8196]">
                        {palace.heavenlyStemChinese}
                        {palace.earthlyBranchChinese}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 truncate font-display text-xs font-bold text-[#1A1429]">
                    {palace.name.split('(')[0].trim()}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#545A6E]">{majorPreview}</p>
                </div>

                <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-[#EEF1F6] pt-1.5 text-[10px]">
                  <span className="truncate text-[#7A8196]">
                    {palace.changSheng.chinese} · {palace.changSheng.name}
                  </span>
                  {palaceSiHua.length > 0 && (
                    <span
                      className={`shrink-0 font-semibold ${
                        SI_HUA_SHORT_COLOR[palaceSiHua[0]] || 'text-[#5227CC]'
                      }`}
                    >
                      {palaceSiHua[0]}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </OriasCard>

      {/* Palace Inspection OriasModal */}
      <OriasModal
        open={Boolean(inspectPalace)}
        onClose={() => setInspectPalace(null)}
        title={inspectPalace ? `${inspectPalace.name} (${inspectPalace.chinese})` : ''}
        subtitle={
          inspectPalace
            ? `${inspectPalace.heavenlyStem} ${inspectPalace.earthlyBranch} (${inspectPalace.heavenlyStemChinese}${inspectPalace.earthlyBranchChinese}) · Da Xian ${inspectPalace.daXian.label} · ${inspectPalace.changSheng.name} (${inspectPalace.changSheng.chinese})`
            : undefined
        }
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
          <div className="space-y-4">
            {/* Major Stars */}
            <div>
              <p className="text-xs font-bold text-[#1A1429]">Bintang Utama (主星)</p>
              {inspectPalace.majorStars.length === 0 ? (
                <p className="mt-1.5 text-xs italic text-[#545A6E]">
                  Istana kosong (Kong Gong — meminjam pengaruh dari istana seberang).
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-[#EEF1F6]">
                  {inspectPalace.majorStars.map((star) => (
                    <li key={star.name} className="py-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1A1429] sm:text-sm">
                          {star.name} ({star.chinese})
                        </span>
                        {star.brightness && (
                          <OriasBadge tone="ice" size="sm">
                            {star.brightness}
                          </OriasBadge>
                        )}
                      </div>
                      {star.transformation && (
                        <p
                          className={`mt-1 text-xs font-semibold ${
                            SI_HUA_SHORT_COLOR[getSiHuaShort(star.transformation)] || 'text-[#5227CC]'
                          }`}
                        >
                          {star.transformation}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Six Lucky Stars */}
            {inspectPalace.luckyStars.length > 0 && (
              <div className="border-t border-[#EEF1F6] pt-3">
                <p className="text-xs font-bold text-[#0A549E]">Bintang Keberuntungan (六吉星)</p>
                <ul className="mt-1.5 space-y-1.5">
                  {inspectPalace.luckyStars.map((star) => (
                    <li key={star.name} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1A1429]">
                        {star.name} ({star.chinese})
                      </span>
                      {star.transformation && (
                        <span
                          className={`font-semibold ${
                            SI_HUA_SHORT_COLOR[getSiHuaShort(star.transformation)] || 'text-[#5227CC]'
                          }`}
                        >
                          {star.transformation}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Six Sha Stars */}
            {inspectPalace.shaStars.length > 0 && (
              <div className="border-t border-[#EEF1F6] pt-3">
                <p className="text-xs font-bold text-rose-700">Bintang Tantangan (六煞星)</p>
                <p className="mt-1 text-xs text-[#545A6E]">
                  {inspectPalace.shaStars.map((s) => `${s.name} (${s.chinese})`).join(' · ')}
                </p>
              </div>
            )}

            {/* Helper Stars (Lu Cun, Tian Ma, Hong Luan, Tian Xi) */}
            {inspectPalace.helperStars.length > 0 && (
              <div className="border-t border-[#EEF1F6] pt-3">
                <p className="text-xs font-bold text-[#1A1429]">Bintang Pendukung &amp; Relasi</p>
                <p className="mt-1 text-xs text-[#545A6E]">
                  {inspectPalace.helperStars.map((s) => `${s.name} (${s.chinese})`).join(' · ')}
                </p>
              </div>
            )}
          </div>
        )}
      </OriasModal>

      {/* Interpretations */}
      <OriasCard className="divide-y divide-[#EEF1F6] p-3.5 sm:p-5">
        {result.interpretations.map((sec, idx) => (
          <div key={idx} className={idx === 0 ? 'pb-3.5' : 'py-3.5 last:pb-0'}>
            <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
              {sec.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#545A6E] sm:text-sm">
              {sec.content}
            </p>
          </div>
        ))}
      </OriasCard>
    </ResultLayout>
  );
};
