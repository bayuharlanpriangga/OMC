import React, { useState } from 'react';
import {
  OriasCard,
  OriasTabs,
  OriasBadge,
  OriasProgress,
} from '@bayuharlanpriangga/orias-ui';
import {
  NumerologyCalculationResult,
  NumerologyNumber,
  NumerologyPeriod,
} from './types';
import { ResultLayout, SystemResultPageProps } from '../shared/ResultLayout';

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

  const coreCards = [
    {
      title: 'Life Path Number',
      num: lifePathNumber,
      desc: 'Central cosmic highway and evolutionary curriculum',
    },
    {
      title: 'Expression / Destiny',
      num: destinyNumber,
      desc: 'Acoustic nominal frequency and natural talents',
    },
    {
      title: 'Soul Urge / Heart',
      num: soulUrgeNumber,
      desc: 'Subconscious yearnings and spiritual longing',
    },
    {
      title: 'Personality Number',
      num: personalityNumber,
      desc: 'Outer demeanor and first impression frequency',
    },
    {
      title: 'Birthday Number',
      num: birthdayNumber,
      desc: 'Specific catalyst gift endowed on day of arrival',
    },
    {
      title: 'Maturity Number',
      num: maturityNumber,
      desc: 'Mid-life synthesis of Life Path and Destiny',
    },
  ].filter((c): c is { title: string; num: NumerologyNumber; desc: string } => c.num !== null);

  return (
    <ResultLayout
      systemId="numerology"
      result={result}
      backdropSrc="/backgrounds/numerology-bg.webp"
      libraryTitle="Pelajari Lebih Lanjut di Library Numerologi"
      libraryDescription="Pelajari esensi getaran Angka Jalur Hidup (Life Path), Angka Master 11/22/33, dan Tahun Pribadi Anda."
      libraryButtonLabel="Buka Library Numerologi"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Primary Life Path Hero */}
      <OriasCard selected sparkle className="p-6 sm:p-7">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#5227CC] via-[#49A6F2] to-[#3B1899] text-white shadow-[0_12px_28px_rgba(82,39,204,0.28)]">
            <span
              className={`font-display font-extrabold leading-none tabular-nums ${
                lifePathNumber.display.length > 3 ? 'text-2xl' : 'text-4xl'
              }`}
            >
              {lifePathNumber.display}
            </span>
            {lifePathNumber.isMasterNumber && (
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#FFE678]">
                Master
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold text-[#1A1429]">
                {lifePathNumber.name}
              </h2>
              {lifePathNumber.isMasterNumber && (
                <OriasBadge tone="citrine" size="sm" sparkle>
                  Master Vibration
                </OriasBadge>
              )}
            </div>
            <p className="mt-1 font-medium italic text-[#5227CC]">"{lifePathNumber.tagline}"</p>
            <p className="mt-2 text-xs font-medium text-[#545A6E]">
              {lifePathNumber.keywords.join(' · ')}
            </p>
          </div>
        </div>
      </OriasCard>

      {/* Core Numbers Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreCards.map((item) => (
          <OriasCard key={item.title} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
                  {item.title}
                </p>
                <span
                  className={`inline-flex min-w-[40px] items-center justify-center rounded-xl px-2.5 py-1 font-display text-lg font-extrabold tabular-nums ${
                    item.num.isMasterNumber
                      ? 'bg-[#FFF8D4] text-[#92400E] ring-1 ring-[#FFD426]'
                      : 'bg-[#EFEAFE] text-[#5227CC]'
                  }`}
                >
                  {item.num.display}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#1A1429]">
                {item.num.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#545A6E]">{item.desc}</p>
            </div>
            <p className="mt-4 border-t border-[#E9ECF2] pt-3 text-[11px] font-medium text-[#5227CC]">
              {item.num.keywords.slice(0, 3).join(' · ')}
            </p>
          </OriasCard>
        ))}
      </div>

      {/* Full Report Tabs */}
      <OriasCard className="p-6">
        <div className="mb-5">
          <OriasTabs
            tabs={REPORT_TABS}
            value={reportTab}
            onChange={(next) => setReportTab(next as ReportTabId)}
            size="md"
          />
        </div>

        {reportTab === 'birth' && (
          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
            <div>
              <ReportRow
                label="Life Path"
                value={data.birth.lifePath.display}
                caption="Month + day + year, each reduced first"
              />
              <ReportRow
                label="Birth Day"
                value={data.birth.birthDay.display}
                caption="Day of birth"
              />
              <ReportRow
                label="Karmic Debt"
                value={
                  data.birth.karmicDebts.length === 0 ? '0' : data.birth.karmicDebts.join(', ')
                }
                caption="13, 14, 16 or 19 in Life Path or Birth Day"
              />
              <ReportRow
                label="Personal Year"
                value={data.personalYearNumber}
                caption={`Calendar year ${data.currentYear}`}
              />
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
          </div>
        )}

        {reportTab === 'name' &&
          (data.name ? (
            <div>
              <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                <div>
                  <ReportRow
                    label="Expression"
                    value={data.name.expression.display}
                    caption="All letters, each name reduced then added"
                  />
                  <ReportRow
                    label="Minor Expression"
                    value={data.name.minorExpression.display}
                    caption="First + last name only"
                  />
                  <ReportRow
                    label="Heart's Desire"
                    value={data.name.heartsDesire.display}
                    caption="Vowels"
                  />
                  <ReportRow
                    label="Minor Heart's Desire"
                    value={data.name.minorHeartsDesire.display}
                    caption="Vowels of first + last name"
                  />
                  <ReportRow
                    label="Personality"
                    value={data.name.personality.display}
                    caption="Consonants"
                  />
                </div>
                <div>
                  <ReportRow
                    label="Heart's Desire / Personality Bridge"
                    value={data.name.heartPersonalityBridge}
                    caption="Difference between the two"
                  />
                  <ReportRow
                    label="Balance"
                    value={data.name.balance.display}
                    caption="Sum of initials"
                  />
                  <ReportRow
                    label="Cornerstone"
                    value={data.name.cornerstone}
                    caption="First letter of first name"
                  />
                  <ReportRow
                    label="Subconscious Self"
                    value={data.name.subconsciousSelf}
                    caption="9 minus the number of Karmic Lessons"
                  />
                  <ReportRow
                    label="Karmic Lessons"
                    value={
                      data.name.karmicLessons.length === 0
                        ? '-'
                        : data.name.karmicLessons.join(', ')
                    }
                    caption="Numbers missing from your name"
                  />
                </div>
              </div>
              {data.name.nameKarmicDebts.length > 0 && (
                <p className="mt-4 text-xs font-medium text-[#545A6E]">
                  Karmic Debt in name:{' '}
                  {data.name.nameKarmicDebts.map((k) => `${k.source} ${k.display}`).join(', ')}
                </p>
              )}
            </div>
          ) : (
            <p className="py-4 text-sm text-[#545A6E]">
              Name numbers could not be calculated because the name has no A-Z letters.
            </p>
          ))}

        {reportTab === 'planes' &&
          (data.planesOfExpression ? (
            <div className="max-w-2xl">
              <ReportRow
                label="Plane of Expression Physical"
                value={data.planesOfExpression.physical.figure.display}
                caption={`Letters D, E, M, W · ${data.planesOfExpression.physical.count} letter${data.planesOfExpression.physical.count === 1 ? '' : 's'}${data.planesOfExpression.physical.letters.length ? ` (${data.planesOfExpression.physical.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Plane of Expression Mental"
                value={data.planesOfExpression.mental.figure.display}
                caption={`Letters A, G, H, J, L, N, P · ${data.planesOfExpression.mental.count} letter${data.planesOfExpression.mental.count === 1 ? '' : 's'}${data.planesOfExpression.mental.letters.length ? ` (${data.planesOfExpression.mental.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Plane of Expression Emotional"
                value={data.planesOfExpression.emotional.figure.display}
                caption={`Letters B, I, O, R, S, T, X, Z · ${data.planesOfExpression.emotional.count} letter${data.planesOfExpression.emotional.count === 1 ? '' : 's'}${data.planesOfExpression.emotional.letters.length ? ` (${data.planesOfExpression.emotional.letters.join(', ')})` : ''}`}
              />
              <ReportRow
                label="Plane of Expression Intuitive"
                value={data.planesOfExpression.intuitive.figure.display}
                caption={`Letters C, F, K, Q, U, V, Y · ${data.planesOfExpression.intuitive.count} letter${data.planesOfExpression.intuitive.count === 1 ? '' : 's'}${data.planesOfExpression.intuitive.letters.length ? ` (${data.planesOfExpression.intuitive.letters.join(', ')})` : ''}`}
              />
            </div>
          ) : (
            <p className="py-4 text-sm text-[#545A6E]">
              Planes of Expression could not be calculated because the name has no A-Z letters.
            </p>
          ))}

        {reportTab === 'hybrid' &&
          (data.hybrid ? (
            <div className="max-w-xl">
              <ReportRow
                label="Maturity"
                value={data.hybrid.maturity.display}
                caption="Life Path + Expression"
              />
              <ReportRow
                label="Life Path / Expression Bridge"
                value={data.hybrid.lifePathExpressionBridge}
                caption="Difference between the two"
              />
              <ReportRow
                label="Rational Thought"
                value={data.hybrid.rationalThought.display}
                caption="First name + Birth Day"
              />
            </div>
          ) : (
            <p className="py-4 text-sm text-[#545A6E]">
              Hybrid numbers could not be calculated because the name has no A-Z letters.
            </p>
          ))}

        {reportTab === 'dominant' && (
          <div className="max-w-2xl space-y-4">
            <div>
              <p className="text-sm font-semibold text-[#1A1429]">
                Dominant number{data.dominantNumbers.length > 1 ? 's' : ''}:{' '}
                <span className="font-display text-base font-bold text-[#5227CC]">
                  {data.dominantNumbers.join(', ') || '-'}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-[#545A6E]">
                Weighted percentage of numbers 1-9 across all Birth, Name, Planes of Expression, and
                Hybrid figures. Master numbers count toward their base single digit.
              </p>
            </div>

            <div className="space-y-3">
              {[...data.numberDistribution].reverse().map((e) => {
                const dominant = data.dominantNumbers.includes(e.number);
                return (
                  <OriasProgress
                    key={e.number}
                    value={e.percent}
                    label={`Number ${e.number}`}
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

      {/* Mathematical Derivation Proof */}
      <OriasCard className="p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
          Calculation Proof
        </p>
        <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
          Mathematical Derivation ({data.calculationMethod} Method)
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/80 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0A549E]">
              Life Path Calculation
            </p>
            <div className="mt-2.5 space-y-1 font-mono text-xs text-[#1A1429] tabular-nums">
              {data.digitBreakdown.lifePathSteps.map((step, sIdx) => (
                <p key={sIdx}>{step}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/80 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0A549E]">
              Expression Calculation
            </p>
            <div className="mt-2.5 space-y-1 font-mono text-xs text-[#1A1429] tabular-nums">
              {data.digitBreakdown.destinySteps.map((step, sIdx) => (
                <p key={sIdx}>{step}</p>
              ))}
            </div>
          </div>
        </div>
      </OriasCard>

      {/* Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">
          Vibrational Interpretations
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
