import React, { useState } from 'react';
import {
  OriasCard,
  OriasTabs,
  OriasBadge,
  OriasProgress,
  OriasNumerologyArtwork,
  type OriasNumerologyId,
} from '@bayuharlanpriangga/orias-ui';
import {
  NumerologyCalculationResult,
  NumerologyNumber,
  NumerologyPeriod,
} from '../types';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

const VALID_NUMEROLOGY_IDS = new Set<string>([
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '11',
  '22',
  '33',
]);

function toNumerologyArtworkId(num: NumerologyNumber): OriasNumerologyId | null {
  const key = String(num.value);
  return VALID_NUMEROLOGY_IDS.has(key) ? (key as OriasNumerologyId) : null;
}

const ReportRow: React.FC<{
  label: string;
  value: React.ReactNode;
  caption?: string;
  highlight?: boolean;
}> = ({ label, value, caption, highlight }) => (
  <div className="flex items-baseline justify-between gap-4 border-b border-[#E9ECF2] py-3 last:border-b-0">
    <div className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-[#1A1429]">{label}</span>
        {highlight && (
          <OriasBadge tone="citrine" size="sm">
            Now
          </OriasBadge>
        )}
      </div>
      {caption && <p className="mt-0.5 text-xs text-[#545A6E]">{caption}</p>}
    </div>
    <span className="shrink-0 text-right font-display text-lg font-bold tabular-nums text-[#5227CC]">
      {value}
    </span>
  </div>
);

const ageRange = (p: NumerologyPeriod) =>
  p.endAge === null ? `Age ${p.startAge}+` : `Age ${p.startAge}-${p.endAge}`;

const isCurrentPeriod = (p: NumerologyPeriod, age: number) =>
  age >= p.startAge && (p.endAge === null || age <= p.endAge);

const REPORT_TABS = [
  { id: 'birth', label: 'Date of Birth' },
  { id: 'name', label: 'Name' },
  { id: 'planes', label: 'Planes of Expression' },
  { id: 'hybrid', label: 'Hybrid' },
  { id: 'dominant', label: 'Persentation' },
] as const;

type ReportTabId = (typeof REPORT_TABS)[number]['id'];

export const NumerologyResult: React.FC<SystemResultPageProps<NumerologyCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const {
    lifePathNumber,
    destinyNumber,
    soulUrgeNumber,
    personalityNumber,
    birthdayNumber,
    maturityNumber,
  } = data;
  const [reportTab, setReportTab] = useState<ReportTabId>('birth');

  const lifePathArtId = toNumerologyArtworkId(lifePathNumber);

  // Supporting core numbers only — Life Path is the centerpiece on the left
  const supportingCards = [
    { title: 'Expression', num: destinyNumber },
    { title: 'Soul Urge', num: soulUrgeNumber },
    { title: 'Personality', num: personalityNumber },
    { title: 'Birthday', num: birthdayNumber },
    { title: 'Maturity', num: maturityNumber },
  ].filter((c): c is { title: string; num: NumerologyNumber } => c.num !== null);

  return (
    <ResultLayout
      systemId="numerology"
      result={result}
      backdropSrc="/backgrounds/numerology-bg.webp"
      libraryTitle="Library Numerologi"
      libraryDescription="Pelajari Life Path, Master Number 11/22/33, dan siklus angka."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Core Numeral Hierarchy: Life Path Centerpiece + Supporting Core Numbers */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12 lg:items-stretch">
        <OriasCard selected className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="h-18 w-18 shrink-0 sm:h-22 sm:w-22">
              {lifePathArtId ? (
                <OriasNumerologyArtwork
                  number={lifePathArtId}
                  showAura
                  showSparkles
                  animated
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-3xl font-extrabold tabular-nums text-[#5227CC]">
                  {lifePathNumber.display}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#5227CC]">
                Life Path {lifePathNumber.display}
                {lifePathNumber.isMasterNumber ? ' · Master' : ''}
              </p>
              <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429] sm:text-xl">
                {lifePathNumber.name}
              </h2>
              <p className="mt-1 text-xs italic text-[#545A6E]">
                &ldquo;{lifePathNumber.tagline}&rdquo;
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF1F6] pt-3 text-[11px] text-[#7A8196]">
            <span>{lifePathNumber.keywords.join(' · ')}</span>
            <span className="font-semibold tabular-nums text-[#1A1429]">
              Personal Year {data.personalYearNumber} ({data.currentYear})
            </span>
          </div>
        </OriasCard>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-7">
          {supportingCards.map((item) => {
            const artId = toNumerologyArtworkId(item.num);
            return (
              <OriasCard key={item.title} className="flex items-center gap-2.5 p-3 sm:gap-3 sm:p-3.5">
                <div className="h-10 w-10 shrink-0 sm:h-11 sm:w-11">
                  {artId ? (
                    <OriasNumerologyArtwork
                      number={artId}
                      showAura
                      showSparkles={false}
                      animated={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-lg font-extrabold tabular-nums text-[#5227CC]">
                      {item.num.display}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-[#7A8196]">
                    {item.title}{' '}
                    <span className="font-mono font-semibold text-[#5227CC]">
                      {item.num.display}
                    </span>
                  </p>
                  <h3 className="truncate font-display text-xs font-bold text-[#1A1429] sm:text-sm">
                    {item.num.name}
                  </h3>
                  <p className="truncate text-[11px] text-[#7A8196]">
                    {item.num.keywords.slice(0, 2).join(' · ')}
                  </p>
                </div>
              </OriasCard>
            );
          })}
        </div>
      </div>

      {/* Full Report — Horizontally Slidable Tabs */}
      <section aria-label="Laporan Numerologi" className="space-y-3">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <OriasTabs
            tabs={REPORT_TABS}
            value={reportTab}
            onChange={(next) => setReportTab(next as ReportTabId)}
            size="sm"
            wrap={false}
            className="w-max"
          />
        </div>

        <OriasCard className="p-3.5 sm:p-5">

        {reportTab === 'birth' && (
          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
            <div>
              <ReportRow label="Life Path" value={data.birth.lifePath.display} />
              <ReportRow label="Birth Day" value={data.birth.birthDay.display} />
              <ReportRow
                label="Karmic Debt"
                value={
                  data.birth.karmicDebts.length === 0 ? '0' : data.birth.karmicDebts.join(', ')
                }
              />
              <ReportRow
                label="Personal Year"
                value={data.personalYearNumber}
                caption={`${data.currentYear}`}
              />
              {data.birth.cycles.map((p, i) => (
                <ReportRow
                  key={`cyc-${i}`}
                  label={`${['First', 'Second', 'Third'][i]} Cycle`}
                  value={p.value}
                  caption={ageRange(p)}
                  highlight={isCurrentPeriod(p, data.currentAge)}
                />
              ))}
            </div>
            <div>
              {data.birth.pinnacles.map((p, i) => (
                <ReportRow
                  key={`pin-${i}`}
                  label={`${['First', 'Second', 'Third', 'Fourth'][i]} Pinnacle`}
                  value={p.value}
                  caption={ageRange(p)}
                  highlight={isCurrentPeriod(p, data.currentAge)}
                />
              ))}
              {data.birth.challenges?.map((c, i) => (
                <ReportRow
                  key={`chl-${i}`}
                  label={`${['First', 'Second', 'Third', 'Fourth'][i]} Challenge`}
                  value={c.value}
                  caption={ageRange(c)}
                  highlight={isCurrentPeriod(c, data.currentAge)}
                />
              ))}
            </div>
          </div>
        )}

        {reportTab === 'name' &&
          (data.name ? (
            <div>
              <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                <div>
                  <ReportRow label="Expression" value={data.name.expression.display} />
                  <ReportRow label="Minor Expression" value={data.name.minorExpression.display} />
                  <ReportRow label="Heart's Desire" value={data.name.heartsDesire.display} />
                  <ReportRow
                    label="Minor Heart's Desire"
                    value={data.name.minorHeartsDesire.display}
                  />
                  <ReportRow label="Personality" value={data.name.personality.display} />
                </div>
                <div>
                  <ReportRow
                    label="Heart's Desire / Personality Bridge"
                    value={data.name.heartPersonalityBridge}
                  />
                  <ReportRow label="Balance" value={data.name.balance.display} />
                  <ReportRow label="Cornerstone" value={data.name.cornerstone} />
                  <ReportRow label="Subconscious Self" value={data.name.subconsciousSelf} />
                  <ReportRow
                    label="Karmic Lessons"
                    value={
                      data.name.karmicLessons.length === 0
                        ? '-'
                        : data.name.karmicLessons.join(', ')
                    }
                  />
                </div>
              </div>
              {data.name.nameKarmicDebts.length > 0 && (
                <p className="mt-3 text-xs font-medium text-[#545A6E]">
                  Karmic Debt:{' '}
                  {data.name.nameKarmicDebts.map((k) => `${k.source} ${k.display}`).join(', ')}
                </p>
              )}
            </div>
          ) : (
            <p className="py-4 text-xs text-[#7A8196]">
              Nama tidak mengandung huruf A–Z.
            </p>
          ))}

        {reportTab === 'planes' &&
          (data.planesOfExpression ? (
            <div className="max-w-2xl">
              <ReportRow
                label="Physical"
                value={data.planesOfExpression.physical.figure.display}
                caption={`${data.planesOfExpression.physical.count} huruf${data.planesOfExpression.physical.letters.length ? ` (${data.planesOfExpression.physical.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Mental"
                value={data.planesOfExpression.mental.figure.display}
                caption={`${data.planesOfExpression.mental.count} huruf${data.planesOfExpression.mental.letters.length ? ` (${data.planesOfExpression.mental.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Emotional"
                value={data.planesOfExpression.emotional.figure.display}
                caption={`${data.planesOfExpression.emotional.count} huruf${data.planesOfExpression.emotional.letters.length ? ` (${data.planesOfExpression.emotional.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Intuitive"
                value={data.planesOfExpression.intuitive.figure.display}
                caption={`${data.planesOfExpression.intuitive.count} huruf${data.planesOfExpression.intuitive.letters.length ? ` (${data.planesOfExpression.intuitive.letters.join(', ')})` : ''}`}
              />
            </div>
          ) : (
            <p className="py-4 text-xs text-[#7A8196]">
              Nama tidak mengandung huruf A–Z.
            </p>
          ))}

        {reportTab === 'hybrid' &&
          (data.hybrid ? (
            <div className="max-w-xl">
              <ReportRow label="Maturity" value={data.hybrid.maturity.display} />
              <ReportRow
                label="Life Path / Expression Bridge"
                value={data.hybrid.lifePathExpressionBridge}
              />
              <ReportRow label="Rational Thought" value={data.hybrid.rationalThought.display} />
            </div>
          ) : (
            <p className="py-4 text-xs text-[#7A8196]">
              Nama tidak mengandung huruf A–Z.
            </p>
          ))}

        {reportTab === 'dominant' && (
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#1A1429] sm:text-sm">
              Dominan:{' '}
              <span className="font-display font-bold text-[#5227CC]">
                {data.dominantNumbers.join(', ') || '-'}
              </span>
            </p>

            <div className="space-y-2.5">
              {[...data.numberDistribution].reverse().map((e) => {
                const dominant = data.dominantNumbers.includes(e.number);
                return (
                  <OriasProgress
                    key={e.number}
                    value={e.percent}
                    label={`Angka ${e.number}`}
                    statusText={`${e.percent}% · ${e.count}x`}
                    tone={dominant ? 'prism' : 'ice'}
                    size="sm"
                  />
                );
              })}
            </div>
          </div>
        )}
        </OriasCard>
      </section>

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
