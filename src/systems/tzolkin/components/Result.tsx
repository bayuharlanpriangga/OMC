import React from 'react';
import {
  OriasCard,
  OriasTzolkinNawalArtwork,
  OriasTzolkinCastleArtwork,
  getTzolkinNawalById,
  type OriasTzolkinCastleId,
  type OriasTzolkinNawalId,
} from '@bayuharlanpriangga/orias-ui';
import { TzolkinCalculationResult, SolarSeal } from '../types';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

type OracleForceKey = 'guide' | 'analog' | 'antipode' | 'occult';

const ORACLE_FORCE_META: ReadonlyArray<{
  key: OracleForceKey;
  label: string;
  direction: string;
  badgeClass: string;
}> = [
  { key: 'guide', label: 'Guide', direction: 'Utara', badgeClass: 'bg-[#EFEAFE] text-[#5227CC]' },
  { key: 'analog', label: 'Analog', direction: 'Timur', badgeClass: 'bg-emerald-50 text-emerald-700' },
  { key: 'antipode', label: 'Antipode', direction: 'Barat', badgeClass: 'bg-rose-50 text-rose-700' },
  { key: 'occult', label: 'Occult', direction: 'Selatan', badgeClass: 'bg-sky-50 text-[#0A549E]' },
];

const CASTLE_STEPS: ReadonlyArray<{
  id: OriasTzolkinCastleId;
  short: string;
  range: string;
  dir: string;
  dotClass: string;
}> = [
  { id: 'red-castle', short: 'Red', range: 'Kin 1–52', dir: 'Timur', dotClass: 'bg-rose-500' },
  { id: 'white-castle', short: 'White', range: 'Kin 53–104', dir: 'Utara', dotClass: 'bg-slate-400' },
  { id: 'blue-castle', short: 'Blue', range: 'Kin 105–156', dir: 'Barat', dotClass: 'bg-[#0A549E]' },
  { id: 'yellow-castle', short: 'Yellow', range: 'Kin 157–208', dir: 'Selatan', dotClass: 'bg-amber-500' },
  { id: 'green-castle', short: 'Green', range: 'Kin 209–260', dir: 'Pusat', dotClass: 'bg-emerald-600' },
];

function toOriasNawalId(seal: SolarSeal): OriasTzolkinNawalId {
  const color = seal.color.toLowerCase();
  const slug = seal.name.toLowerCase().replace(/[\s-]+/g, '');
  const candidate = `${color}-${slug}`;
  if (getTzolkinNawalById(candidate)) {
    return candidate as OriasTzolkinNawalId;
  }
  return 'red-dragon';
}

function toOriasCastleId(castleName: string): OriasTzolkinCastleId {
  const lower = castleName.toLowerCase();
  if (lower.includes('red')) return 'red-castle';
  if (lower.includes('white')) return 'white-castle';
  if (lower.includes('blue')) return 'blue-castle';
  if (lower.includes('yellow')) return 'yellow-castle';
  if (lower.includes('green')) return 'green-castle';
  return 'red-castle';
}

/** Authentic Mayan bar-and-dot glyph for Galactic Tones 1–13 */
const MayanToneGlyph: React.FC<{ tone: number }> = ({ tone }) => {
  const bars = Math.floor(tone / 5);
  const dots = tone % 5;

  return (
    <div
      className="flex flex-col items-center justify-center gap-[3px]"
      aria-label={`Mayan Tone ${tone}`}
      title={`Tone ${tone}`}
    >
      {dots > 0 && (
        <div className="flex items-center justify-center gap-[3px]">
          {Array.from({ length: dots }).map((_, i) => (
            <span key={i} className="h-[5px] w-[5px] rounded-full bg-[#5227CC]" />
          ))}
        </div>
      )}
      {bars > 0 && (
        <div className="flex flex-col gap-[2.5px]">
          {Array.from({ length: bars }).map((_, i) => (
            <span key={i} className="h-[3.5px] w-7 rounded-full bg-[#5227CC]" />
          ))}
        </div>
      )}
    </div>
  );
};

export const TzolkinResult: React.FC<SystemResultPageProps<TzolkinCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const { destinyKin, oracle, wavespellSeal, wavespellDay, castle } = data;

  const castleId = toOriasCastleId(castle);
  const activeCastleMeta = CASTLE_STEPS.find((c) => c.id === castleId) ?? CASTLE_STEPS[0];

  return (
    <ResultLayout
      systemId="tzolkin"
      result={result}
      backdropSrc="/backgrounds/tzolkin-bg.webp"
      libraryTitle="Library Tzolkin"
      libraryDescription="Pelajari Kin, 20 Segel Surya, 13 Nada, dan Orakel."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Row 1: Kin Inti (Left) + Oracle 4 Arah (Right) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* Card 1: Kin Inti */}
        <OriasCard selected className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F6] pb-3">
              <h2 className="min-w-0 truncate font-display text-lg font-extrabold text-[#1A1429] sm:text-xl">
                {destinyKin.seal.color} {destinyKin.tone.name} {destinyKin.seal.name}
              </h2>

              <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#F6F3FF] px-2.5 py-1.5">
                <MayanToneGlyph tone={destinyKin.tone.number} />
                <div className="text-left">
                  <p className="font-mono text-[11px] font-bold tabular-nums text-[#5227CC]">
                    Kin {destinyKin.kinNumber}
                  </p>
                  <p className="text-[10px] font-medium text-[#545A6E]">
                    Tone {destinyKin.tone.number}
                  </p>
                </div>
              </div>
            </div>

            {/* Central Single Destiny Artwork + Affirmation */}
            <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-5">
              <div className="h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                <OriasTzolkinNawalArtwork
                  nawalId={toOriasNawalId(destinyKin.seal)}
                  showAura
                  animated
                />
              </div>

              <p className="min-w-0 flex-1 rounded-xl border border-[#EAE5FB] bg-[#FAF8FF] px-3.5 py-3 text-center text-xs font-medium italic leading-relaxed text-[#5227CC] sm:text-left">
                &ldquo;{destinyKin.affirmation}&rdquo;
              </p>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EEF1F6] pt-3 text-center">
            <div className="rounded-xl bg-[#F8F9FC] px-2 py-2">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#7A8196]">
                Action
              </dt>
              <dd className="mt-0.5 truncate text-xs font-bold text-[#1A1429]">
                {destinyKin.seal.action}
              </dd>
            </div>
            <div className="rounded-xl bg-[#F8F9FC] px-2 py-2">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#7A8196]">
                Power
              </dt>
              <dd className="mt-0.5 truncate text-xs font-bold text-[#1A1429]">
                {destinyKin.seal.power}
              </dd>
            </div>
            <div className="rounded-xl bg-[#F8F9FC] px-2 py-2">
              <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#7A8196]">
                Essence
              </dt>
              <dd className="mt-0.5 truncate text-xs font-bold text-[#1A1429]">
                {destinyKin.seal.essence}
              </dd>
            </div>
          </dl>
        </OriasCard>

        {/* Card 2: Oracle (4 Arah) */}
        <OriasCard className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-6">
          <div className="border-b border-[#EEF1F6] pb-3">
            <h3 className="font-display text-base font-bold text-[#1A1429] sm:text-lg">
              Oracle
            </h3>
          </div>

          <div className="mt-3.5 grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ORACLE_FORCE_META.map((meta) => {
              const seal = oracle[meta.key];
              return (
                <div
                  key={meta.key}
                  className="flex items-center gap-3 rounded-2xl border border-[#E8ECF4] bg-[#FBFCFE] p-3"
                >
                  <div className="h-14 w-14 shrink-0">
                    <OriasTzolkinNawalArtwork
                      nawalId={toOriasNawalId(seal)}
                      showAura
                      animated={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-[10px] text-[#7A8196]">{meta.direction}</span>
                    </div>
                    <p className="mt-1 truncate font-display text-xs font-bold text-[#1A1429] sm:text-sm">
                      {seal.color} {seal.name}
                    </p>
                    <p className="truncate text-[11px] text-[#7A8196]">{seal.mayaName}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </OriasCard>
      </div>

      {/* Row 2: Wavespell + Castle */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* Card 3: Wavespell */}
        <OriasCard className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-7">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 shrink-0 sm:h-16 sm:w-16">
              <OriasTzolkinNawalArtwork
                nawalId={toOriasNawalId(wavespellSeal)}
                showAura
                animated={false}
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-display text-sm font-bold text-[#1A1429] sm:text-base">
                {wavespellSeal.color} {wavespellSeal.name} Wavespell
              </h3>
              <p className="mt-0.5 text-xs text-[#545A6E]">
                Hari ke-<strong className="tabular-nums text-[#5227CC]">{wavespellDay}</strong> dari 13
              </p>
            </div>
          </div>

          {/* 13-Day Wavespell Rhythm Strip */}
          <div className="mt-4 border-t border-[#EEF1F6] pt-3">
            <div
              className="grid gap-1 sm:gap-1.5"
              style={{ gridTemplateColumns: 'repeat(13, minmax(0, 1fr))' }}
            >
              {Array.from({ length: 13 }, (_, idx) => {
                const day = idx + 1;
                const isCurrent = day === wavespellDay;
                const isPassed = day < wavespellDay;
                return (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <span
                      className={`h-2 w-full rounded-full transition-colors ${
                        isCurrent
                          ? 'bg-[#5227CC]'
                          : isPassed
                            ? 'bg-[#C5B3FF]'
                            : 'bg-[#ECEFF5]'
                      }`}
                    />
                    <span
                      className={`font-mono text-[9px] tabular-nums sm:text-[10px] ${
                        isCurrent ? 'font-bold text-[#5227CC]' : 'text-[#9BA2B5]'
                      }`}
                    >
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </OriasCard>

        {/* Card 4: Castle */}
        <OriasCard className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center gap-3.5">
            <div className="w-20 shrink-0 sm:w-24">
              <OriasTzolkinCastleArtwork castleId={castleId} showAura animated />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-sm font-bold leading-snug text-[#1A1429] sm:text-base">
                {castle}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#5227CC]">
                {activeCastleMeta.range} · {activeCastleMeta.dir}
              </p>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-5 gap-1.5 border-t border-[#EEF1F6] pt-3 text-center">
            {CASTLE_STEPS.map((step) => {
              const isActive = step.id === castleId;
              return (
                <div
                  key={step.id}
                  className={`rounded-lg px-1 py-1.5 text-[10px] transition-colors ${
                    isActive
                      ? 'bg-[#EFEAFE] font-bold text-[#5227CC]'
                      : 'bg-[#F6F7FA] text-[#7A8196]'
                  }`}
                >
                  <span className={`mx-auto mb-1 block h-1.5 w-1.5 rounded-full ${step.dotClass}`} />
                  {step.short}
                </div>
              );
            })}
          </div>
        </OriasCard>
      </div>

      {/* Row 3: Interpretations */}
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
