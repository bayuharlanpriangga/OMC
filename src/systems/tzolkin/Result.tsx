import React from 'react';
import {
  OriasCard,
  OriasBadge,
  OriasTzolkinNawalCard,
  OriasTzolkinCastleCard,
  getTzolkinNawalById,
  type OriasTzolkinCastleId,
  type OriasTzolkinNawalId,
} from '@bayuharlanpriangga/orias-ui';
import { TzolkinCalculationResult, SolarSeal } from './types';
import { ResultLayout, SystemResultPageProps } from '../shared/ResultLayout';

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

export const TzolkinResult: React.FC<SystemResultPageProps<TzolkinCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const { destinyKin, oracle, wavespellSeal, wavespellDay, castle, colorDirection } = data;

  const destinyNawalId = toOriasNawalId(destinyKin.seal);
  const castleId = toOriasCastleId(castle);

  const renderOracleSlot = (seal: SolarSeal, role: string, isDestiny = false) => (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className={`text-[10px] font-bold uppercase tracking-wider ${
          isDestiny ? 'text-[#5227CC]' : 'text-[#545A6E]'
        }`}
      >
        {role}
      </span>
      <OriasTzolkinNawalCard
        nawalId={toOriasNawalId(seal)}
        size="sm"
        selected={isDestiny}
        showSubtitle
      />
    </div>
  );

  return (
    <ResultLayout
      systemId="tzolkin"
      result={result}
      backdropSrc="/backgrounds/tzolkin-bg.webp"
      libraryTitle="Pelajari Lebih Lanjut di Library Tzolkin"
      libraryDescription="Pahami Kin Tanda Galaktik, 20 Segel Surya (Solar Seals), 13 Nada Penciptaan, dan Salib Orakel Takdir 5-Bagian."
      libraryButtonLabel="Buka Library Tzolkin"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Galactic Signature Hero */}
      <OriasCard selected sparkle className="p-6 sm:p-7">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="shrink-0">
            <OriasTzolkinNawalCard nawalId={destinyNawalId} size="md" selected showSubtitle />
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <OriasBadge tone="prism" size="sm" sparkle>
                Kin {destinyKin.kinNumber}
              </OriasBadge>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#545A6E]">
                · {colorDirection}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold text-[#1A1429]">
              {destinyKin.seal.color} {destinyKin.tone.name} {destinyKin.seal.name}{' '}
              <span className="text-lg font-medium text-[#545A6E]">
                ({destinyKin.seal.mayaName})
              </span>
            </h2>

            <p className="text-sm font-medium italic text-[#5227CC]">"{destinyKin.affirmation}"</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E9ECF2] pt-3 text-xs text-[#545A6E]">
              <span>
                Action: <strong className="font-semibold text-[#1A1429]">{destinyKin.seal.action}</strong>
              </span>
              <span>·</span>
              <span>
                Power: <strong className="font-semibold text-[#1A1429]">{destinyKin.seal.power}</strong>
              </span>
              <span>·</span>
              <span>
                Tone {destinyKin.tone.number}:{' '}
                <strong className="font-semibold text-[#1A1429]">
                  {destinyKin.tone.creativePower}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </OriasCard>

      {/* Destiny Oracle Cross & Wavespell / Castle */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 5-Part Destiny Oracle Cross */}
        <OriasCard className="p-6 lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
            Galactic Cross
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
            The 5-Part Destiny Oracle Cross
          </h2>
          <p className="mt-1 text-xs text-[#545A6E]">
            Only the Destiny Core is your birth Kin — the other 4 are companion Solar Seals.
          </p>

          <div className="mt-6 flex flex-col items-center gap-4">
            {/* Guide (Top) */}
            {renderOracleSlot(oracle.guide, 'Higher Guide')}

            {/* Middle Row: Antipode · Destiny · Analog */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {renderOracleSlot(oracle.antipode, 'Antipode (Challenge)')}
              {renderOracleSlot(destinyKin.seal, 'Destiny Core', true)}
              {renderOracleSlot(oracle.analog, 'Analog (Support)')}
            </div>

            {/* Occult (Bottom) */}
            {renderOracleSlot(oracle.occult, 'Occult (Hidden Magic)')}
          </div>
        </OriasCard>

        {/* Wavespell & Castle Cycles */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <OriasCard className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
              Wavespell Architecture
            </p>
            <div className="mt-3 flex items-center gap-4">
              <div className="shrink-0">
                <OriasTzolkinNawalCard
                  nawalId={toOriasNawalId(wavespellSeal)}
                  size="sm"
                  showSubtitle={false}
                />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#1A1429]">
                  {wavespellSeal.name} Wavespell
                </h3>
                <p className="mt-1 text-sm text-[#545A6E]">
                  You were born on{' '}
                  <strong className="font-semibold text-[#5227CC]">Day {wavespellDay}</strong> of
                  this 13-day transformative wave.
                </p>
              </div>
            </div>
          </OriasCard>

          <OriasCard className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0A549E]">
              Galactic Castle
            </p>
            <div className="mt-3 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="shrink-0">
                <OriasTzolkinCastleCard castleId={castleId} size="sm" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#1A1429]">{castle}</h3>
                <p className="mt-1 text-sm text-[#545A6E]">
                  A 52-day evolutionary quadrant in the 260-day sacred spin.
                </p>
              </div>
            </div>
          </OriasCard>
        </div>
      </div>

      {/* Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">
          Galactic Interpretations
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
