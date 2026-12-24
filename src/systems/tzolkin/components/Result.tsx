import React, { useMemo } from 'react';
import {
  getTzolkinNawalById,
  OriasTzolkinCastleCard,
  OriasTzolkinKinCard,
  OriasTzolkinOracleCard,
  OriasTzolkinProfileBanner,
  OriasTzolkinWavespellCard,
  type OriasTzolkinCastleId,
  type OriasTzolkinNawalId,
  type OriasTzolkinOracleEntry,
} from '@bayuharlanpriangga/orias-ui';
import { SolarSeal, TzolkinCalculationResult } from '../types';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultInterpretations, ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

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
  const { destinyKin, oracle, wavespellSeal, wavespellDay, castle } = data;

  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);
  const castleId = toOriasCastleId(castle);

  const oracleEntries = useMemo<OriasTzolkinOracleEntry[]>(
    () => [
      { role: 'Guide', direction: 'Utara', nawalId: toOriasNawalId(oracle.guide) },
      { role: 'Analog', direction: 'Timur', nawalId: toOriasNawalId(oracle.analog) },
      { role: 'Antipode', direction: 'Barat', nawalId: toOriasNawalId(oracle.antipode) },
      { role: 'Occult', direction: 'Selatan', nawalId: toOriasNawalId(oracle.occult) },
    ],
    [oracle]
  );

  const banner = (
    <OriasTzolkinProfileBanner
      title="Tzolkin (Mayan Calendar)"
      badgeLabel={`Kin ${destinyKin.kinNumber} · ${destinyKin.tone.name}`}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      calendarNote={`${castle.split(' of ')[0]} · ${data.colorDirection}`}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="tzolkin"
      result={result}
      backdropSrc="/backgrounds/tzolkin-bg.webp"
      banner={banner}
      libraryTitle="Library Tzolkin"
      libraryDescription="Pelajari Kin, 20 Segel Surya, 13 Nada, dan Orakel."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Row 1: Galactic Signature Kin Card + 4-Direction Oracle */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        <OriasTzolkinKinCard
          kin={destinyKin.kinNumber}
          tone={destinyKin.tone.number}
          nawalId={toOriasNawalId(destinyKin.seal)}
          title={`${destinyKin.seal.color} ${destinyKin.tone.name} ${destinyKin.seal.name}`}
          affirmation={destinyKin.affirmation}
          actionLabel={destinyKin.seal.action}
          powerLabel={destinyKin.seal.power}
          essenceLabel={destinyKin.seal.essence}
          className="lg:col-span-6"
        />

        <OriasTzolkinOracleCard
          title="Oracle (4 Arah)"
          entries={oracleEntries}
          className="lg:col-span-6"
        />
      </div>

      {/* Row 2: 13-Day Wavespell Stepper + 52-Day Galactic Castle */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        <OriasTzolkinWavespellCard
          nawalId={toOriasNawalId(wavespellSeal)}
          currentTone={wavespellDay}
          title={`${wavespellSeal.color} ${wavespellSeal.name} Wavespell`}
          className="lg:col-span-7"
        />

        <OriasTzolkinCastleCard
          castleId={castleId}
          className="lg:col-span-5"
        />
      </div>

      {/* Row 3: Interpretations */}
      <ResultInterpretations interpretations={result.interpretations} idPrefix="tzolkin" />
    </ResultLayout>
  );
};
