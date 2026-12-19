import React, { useState } from 'react';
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

type OracleRoleKey = 'destiny' | 'guide' | 'antipode' | 'analog' | 'occult';

const ROLE_META: Record<OracleRoleKey, { label: string; hint: string }> = {
  destiny: { label: 'Destiny', hint: 'Inti energi utama kelahiran' },
  guide: { label: 'Guide', hint: 'Arah & bimbingan perjalanan' },
  analog: { label: 'Analog', hint: 'Energi pendukung yang selaras' },
  antipode: { label: 'Antipode', hint: 'Tantangan yang memperkuat karakter' },
  occult: { label: 'Occult', hint: 'Potensi tersembunyi & intuisi' },
};

const CASTLE_RANGE: Record<OriasTzolkinCastleId, string> = {
  'red-castle': 'Kin 1–52 · Timur',
  'white-castle': 'Kin 53–104 · Utara',
  'blue-castle': 'Kin 105–156 · Barat',
  'yellow-castle': 'Kin 157–208 · Selatan',
  'green-castle': 'Kin 209–260 · Pusat',
};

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
  const { destinyKin, oracle, wavespellSeal, wavespellDay, castle, colorDirection } = data;
  const [selectedRole, setSelectedRole] = useState<OracleRoleKey>('destiny');

  const castleId = toOriasCastleId(castle);

  const oracleByRole: Record<OracleRoleKey, SolarSeal> = {
    destiny: destinyKin.seal,
    guide: oracle.guide,
    antipode: oracle.antipode,
    analog: oracle.analog,
    occult: oracle.occult,
  };

  const activeSeal = oracleByRole[selectedRole];
  const activeRoleMeta = ROLE_META[selectedRole];

  const renderMedallion = (role: OracleRoleKey, isCenter = false) => {
    const seal = oracleByRole[role];
    const isActive = selectedRole === role;

    return (
      <button
        type="button"
        onClick={() => setSelectedRole(role)}
        aria-pressed={isActive}
        className="group relative z-10 flex cursor-pointer flex-col items-center rounded-2xl px-1.5 py-1 transition-transform duration-200 hover:scale-[1.03] focus:outline-none"
      >
        <div
          className={`relative flex items-center justify-center rounded-full transition-all duration-200 ${
            isCenter ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-14 w-14 sm:h-17 sm:w-17'
          } ${
            isActive
              ? 'ring-2 ring-[#5227CC]/55 ring-offset-2 ring-offset-white'
              : 'opacity-90 group-hover:opacity-100'
          }`}
        >
          <OriasTzolkinNawalArtwork
            nawalId={toOriasNawalId(seal)}
            showAura
            animated={isCenter}
          />
        </div>

        <span
          className={`mt-1 text-[10px] font-bold tracking-wide ${
            isActive ? 'text-[#5227CC]' : 'text-[#7A8196]'
          }`}
        >
          {ROLE_META[role].label}
        </span>
        <span className="max-w-[92px] truncate text-[11px] font-semibold text-[#1A1429] sm:max-w-[112px] sm:text-xs">
          {seal.name}
        </span>
      </button>
    );
  };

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
      {/* Interactive Medallion Oracle Cross + Wavespell & Floating Citadel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <OriasCard selected className="p-3.5 sm:p-5 lg:col-span-7">
          {/* Galactic Signature Header with Mayan Bar-and-Dot Tone */}
          <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F6] pb-3">
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-[#1A1429] sm:text-lg">
                {destinyKin.seal.color} {destinyKin.tone.name} {destinyKin.seal.name}{' '}
                <span className="text-xs font-medium text-[#7A8196] sm:text-sm">
                  ({destinyKin.seal.mayaName})
                </span>
              </h2>
              <p className="mt-0.5 text-[11px] text-[#7A8196]">
                Kin <strong className="tabular-nums text-[#5227CC]">{destinyKin.kinNumber}</strong>{' '}
                · {colorDirection}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-1 rounded-xl bg-[#F6F3FF] px-2.5 py-1.5">
              <MayanToneGlyph tone={destinyKin.tone.number} />
              <span className="font-mono text-[10px] font-semibold text-[#5227CC]">
                Tone {destinyKin.tone.number}
              </span>
            </div>
          </div>

          {/* 5-Way Borderless Celestial Medallion Cross */}
          <div className="relative mx-auto my-3 grid max-w-[340px] grid-cols-3 items-center justify-items-center gap-y-2 py-2 sm:my-4 sm:max-w-[390px] sm:gap-y-3">
            {/* Subtle Cardinal Axes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-10 bottom-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D7CCF8] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-10 right-10 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#D7CCF8] to-transparent"
            />

            {/* North: Guide */}
            <div className="col-start-2 row-start-1">{renderMedallion('guide')}</div>

            {/* West: Antipode */}
            <div className="col-start-1 row-start-2">{renderMedallion('antipode')}</div>

            {/* Center: Destiny */}
            <div className="col-start-2 row-start-2">{renderMedallion('destiny', true)}</div>

            {/* East: Analog */}
            <div className="col-start-3 row-start-2">{renderMedallion('analog')}</div>

            {/* South: Occult */}
            <div className="col-start-2 row-start-3">{renderMedallion('occult')}</div>
          </div>

          {/* Selected Seal Inspector / Destiny Affirmation */}
          <div className="border-t border-[#EEF1F6] pt-3">
            {selectedRole === 'destiny' ? (
              <div className="text-center">
                <p className="text-xs font-medium italic text-[#5227CC] sm:text-sm">
                  &ldquo;{destinyKin.affirmation}&rdquo;
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-[#545A6E] sm:text-xs">
                  <span>
                    Action: <strong className="text-[#1A1429]">{destinyKin.seal.action}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Power: <strong className="text-[#1A1429]">{destinyKin.seal.power}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Essence: <strong className="text-[#1A1429]">{destinyKin.seal.essence}</strong>
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display font-bold text-[#1A1429]">
                    {activeRoleMeta.label}: {activeSeal.color} {activeSeal.name}{' '}
                    <span className="font-normal text-[#7A8196]">({activeSeal.mayaName})</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedRole('destiny')}
                    className="shrink-0 text-[11px] font-semibold text-[#5227CC] hover:underline"
                  >
                    Ke Destiny
                  </button>
                </div>
                <p className="text-[11px] text-[#7A8196]">{activeRoleMeta.hint}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#545A6E]">
                  <span>
                    Action: <strong className="text-[#1A1429]">{activeSeal.action}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Power: <strong className="text-[#1A1429]">{activeSeal.power}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Essence: <strong className="text-[#1A1429]">{activeSeal.essence}</strong>
                  </span>
                </div>
              </div>
            )}
          </div>
        </OriasCard>

        {/* Right Column: Wavespell 13-Day Track & Floating Sky Citadel */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <OriasCard className="p-3.5 sm:p-5">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                <OriasTzolkinNawalArtwork
                  nawalId={toOriasNawalId(wavespellSeal)}
                  showAura
                  animated={false}
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                  {wavespellSeal.name} Wavespell
                </h3>
                <p className="mt-0.5 text-xs text-[#545A6E]">
                  Hari ke-<strong className="tabular-nums text-[#5227CC]">{wavespellDay}</strong>{' '}
                  dari 13 · {wavespellSeal.mayaName}
                </p>
              </div>
            </div>

            {/* 13-Day Wavespell Rhythm Strip */}
            <div className="mt-3.5 border-t border-[#EEF1F6] pt-3">
              <div className="grid grid-cols-13 gap-1">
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
                        className={`font-mono text-[9px] tabular-nums ${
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

          <OriasCard className="p-3.5 sm:p-5">
            <div className="flex items-center gap-3.5">
              <div className="w-24 shrink-0 sm:w-28">
                <OriasTzolkinCastleArtwork castleId={castleId} showAura animated />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                  {castle}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#5227CC]">
                  {CASTLE_RANGE[castleId]}
                </p>
                <p className="mt-1 text-xs text-[#545A6E]">
                  Siklus 52 hari dalam putaran 260 Kin.
                </p>
              </div>
            </div>
          </OriasCard>
        </div>
      </div>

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
