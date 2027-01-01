import React, { useMemo, useRef, useState } from 'react';
import {
  OriasAstrologyAspectsBoard,
  OriasAstrologyBigThreeCard,
  OriasAstrologyCompositionCard,
  OriasAstrologyHousesGrid,
  OriasAstrologyPlanetsPanel,
  OriasAstrologyProfileBanner,
  OriasAstrologyWheelFrame,
  OriasBanner,
  OriasBirthChart,
  OriasButton,
  OriasTabs,
  type OriasAstrologyAspectKind,
  type OriasAstrologyAspectRow,
  type OriasAstrologyHouseRow,
  type OriasAstrologyPlanetId,
  type OriasAstrologyPlanetRow,
  type OriasAstrologySignId,
  type OriasBirthChartAspect,
  type OriasBirthChartAspectType,
  type OriasBirthChartPlacement,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult } from '../types';
import { downloadAstrologyChartSheetPng } from '../export/chart-sheet-png';
import { findPrimaryChartSvg } from '../../shared/export-chart-png';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';
import {
  buildAscendantInterpretation,
  buildAspectInterpretation,
  buildBigThreeInterpretation,
  buildHouseInterpretation,
  buildPlanetInterpretation,
} from '../interpretations';

const VALID_PLANET_IDS: ReadonlySet<OriasAstrologyPlanetId> = new Set([
  'sun',
  'moon',
  'mercury',
  'venus',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
  'north-node',
  'south-node',
  'chiron',
  'lilith',
  'fortune',
]);

function normalizePlanetId(raw: string): OriasAstrologyPlanetId | null {
  const slug = raw.toLowerCase().replace(/[\s_]+/g, '-');
  if (VALID_PLANET_IDS.has(slug as OriasAstrologyPlanetId)) {
    return slug as OriasAstrologyPlanetId;
  }
  if (slug.includes('north') && slug.includes('node')) return 'north-node';
  if (slug.includes('south') && slug.includes('node')) return 'south-node';
  if (slug.includes('lilith')) return 'lilith';
  if (slug.includes('fortune')) return 'fortune';
  if (slug.includes('chiron')) return 'chiron';
  return null;
}

function normalizeAspectBodyId(raw: string): OriasAstrologyPlanetId | 'ascendant' | 'midheaven' | null {
  const slug = raw.toLowerCase().replace(/[\s_]+/g, '-');
  if (slug === 'ascendant' || slug === 'asc') return 'ascendant';
  if (slug === 'midheaven' || slug === 'mc') return 'midheaven';
  return normalizePlanetId(raw);
}

function normalizeSignId(sign: string): OriasAstrologySignId {
  return sign.toLowerCase() as OriasAstrologySignId;
}

function capitalizeWords(raw: string): string {
  return raw
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

const HOUSE_THEMES: Record<number, string> = {
  1: 'Self & Identity',
  2: 'Resources & Values',
  3: 'Mind & Communication',
  4: 'Home & Roots',
  5: 'Creativity & Joy',
  6: 'Service & Health',
  7: 'Partnerships',
  8: 'Transformation',
  9: 'Philosophy & Horizon',
  10: 'Career & Calling',
  11: 'Community & Vision',
  12: 'Spirit & Subconscious',
};

const ASPECT_VISUAL_META: Record<
  OriasBirthChartAspectType,
  { label: string; symbol: string; color: string; dashed: boolean }
> = {
  conjunction: { label: 'Conjunction', symbol: '☌', color: '#5227CC', dashed: false },
  sextile: { label: 'Sextile', symbol: '⚹', color: '#0A549E', dashed: true },
  square: { label: 'Square', symbol: '□', color: '#E11D48', dashed: false },
  trine: { label: 'Trine', symbol: '△', color: '#0A549E', dashed: false },
  opposition: { label: 'Opposition', symbol: '☍', color: '#E11D48', dashed: false },
};

function formatReturnMoment(iso?: string, timeZone?: string): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: timeZone || 'UTC',
      dateStyle: 'medium',
      timeStyle: 'short',
      hour12: false,
    }).format(date);
  } catch {
    return date.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  }
}

export const AstrologyResult: React.FC<SystemResultPageProps<AstrologyCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const { planets, houses, aspects, elementBalance, modalityBalance } = data;

  const [activeTab, setActiveTab] = useState<'planets' | 'houses' | 'aspects'>('planets');
  const [selectedPlanetId, setSelectedPlanetId] = useState<OriasAstrologyPlanetId | null>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);

  const systemSummaryNote = useMemo(() => {
    const parts = [capitalizeWords(data.houseSystem), capitalizeWords(data.zodiacSystem)];
    if (data.metadata.nodeType) {
      parts.push(`${capitalizeWords(data.metadata.nodeType)} Node`);
    }
    return parts.join(' · ');
  }, [data.houseSystem, data.metadata.nodeType, data.zodiacSystem]);

  const oriasPlacements = useMemo<OriasBirthChartPlacement[]>(() => {
    const out: OriasBirthChartPlacement[] = [];
    for (const p of planets) {
      const id = normalizePlanetId(p.id);
      if (!id) continue;
      out.push({
        id,
        longitude: p.absoluteDegree,
        house: p.house > 0 ? p.house : undefined,
        retrograde: p.isRetrograde,
      });
    }
    return out;
  }, [planets]);

  const oriasAspects = useMemo<OriasBirthChartAspect[]>(() => {
    const out: OriasBirthChartAspect[] = [];
    aspects.forEach((asp, idx) => {
      const from = normalizePlanetId(asp.planet1);
      const to = normalizePlanetId(asp.planet2);
      if (!from || !to) return;
      const type = asp.aspectType.toLowerCase() as OriasBirthChartAspectType;
      const meta = ASPECT_VISUAL_META[type];
      if (!meta) return;
      out.push({
        id: `${from}-${type}-${to}-${idx}`,
        from,
        to,
        type,
        label: meta.label,
        symbol: meta.symbol,
        angle: asp.angle,
        orb: asp.orb,
        color: meta.color,
        dashed: meta.dashed,
      });
    });
    return out;
  }, [aspects]);

  const houseCuspsDegrees = useMemo(
    () => (data.hasExactTime && houses.length === 12 ? houses.map((h) => h.absoluteDegree) : undefined),
    [data.hasExactTime, houses]
  );

  const selectedPlanet = useMemo(
    () => (selectedPlanetId ? planets.find((p) => normalizePlanetId(p.id) === selectedPlanetId) ?? null : null),
    [planets, selectedPlanetId]
  );

  const sun = planets.find((p) => p.name === 'Sun');
  const moon = planets.find((p) => p.name === 'Moon');

  const planetRows = useMemo<OriasAstrologyPlanetRow[]>(() => {
    const out: OriasAstrologyPlanetRow[] = [];
    for (const p of planets) {
      const planetId = normalizePlanetId(p.id);
      if (!planetId) continue;
      out.push({
        id: p.id,
        planetId,
        name: p.name,
        signId: normalizeSignId(p.sign),
        signName: p.sign,
        degree: `${p.degree}° ${String(p.minute).padStart(2, '0')}′`,
        house: p.house,
        element: p.element,
        modality: p.modality,
        retrograde: p.isRetrograde,
        interpretation: buildPlanetInterpretation(p, planetId, data),
      });
    }
    return out;
  }, [data, planets]);

  const houseRows = useMemo<OriasAstrologyHouseRow[]>(
    () =>
      houses.map((h) => {
        const rulerId = normalizePlanetId(h.ruler) ?? 'sun';
        return {
          house: h.house,
          signId: normalizeSignId(h.sign),
          signName: h.sign,
          degree: `${h.degree}° ${String(h.minute).padStart(2, '0')}′`,
          rulerId,
          rulerName: h.ruler,
          theme: HOUSE_THEMES[h.house],
          interpretation: buildHouseInterpretation(h, rulerId, data),
        };
      }),
    [data, houses]
  );

  const aspectRows = useMemo<OriasAstrologyAspectRow[]>(() => {
    const out: OriasAstrologyAspectRow[] = [];
    aspects.forEach((a, idx) => {
      const bodyA = normalizeAspectBodyId(a.planet1);
      const bodyB = normalizeAspectBodyId(a.planet2);
      if (!bodyA || !bodyB) return;
      const aspect = a.aspectType.toLowerCase() as OriasAstrologyAspectKind;
      if (!ASPECT_VISUAL_META[aspect]) return;
      out.push({
        id: `${bodyA}-${aspect}-${bodyB}-${idx}`,
        bodyA,
        bodyALabel: a.planet1,
        bodyB,
        bodyBLabel: a.planet2,
        aspect,
        angle: `${a.angle}°`,
        orb: a.orb,
        phase: a.isApplying ? 'Applying' : 'Separating',
        interpretation: buildAspectInterpretation(a, bodyA, data),
      });
    });
    return out;
  }, [aspects, data]);

  const sunInterpretation = useMemo(
    () => buildBigThreeInterpretation('sun', sun, data),
    [data, sun]
  );

  const moonInterpretation = useMemo(
    () => buildBigThreeInterpretation('moon', moon, data),
    [data, moon]
  );

  const ascendantInterpretation = useMemo(
    () => buildAscendantInterpretation(data.ascendant, data),
    [data]
  );

  const returnMomentFormatted = useMemo(() => {
    if (data.chartType !== 'solar-return' && data.chartType !== 'lunar-return') return null;
    return formatReturnMoment(data.metadata.utcTimestamp, result.profiles[0]?.timezone);
  }, [data.chartType, data.metadata.utcTimestamp, result.profiles]);

  const handleDownloadChart = async () => {
    const svg = findPrimaryChartSvg(wheelRef.current);
    if (!svg || downloading) return;
    setDownloading(true);
    try {
      const name = (result.profiles[0]?.name || 'chart').replace(/\s+/g, '-').toLowerCase();
      await downloadAstrologyChartSheetPng(svg, result, `metaphysica-astrology-${name}.png`);
    } catch (err) {
      console.error('Gagal mengunduh chart:', err);
    } finally {
      setDownloading(false);
    }
  };

  const tabs = useMemo(
    () =>
      data.hasExactTime
        ? [
            { id: 'planets', label: 'Planetary Bodies' },
            { id: 'houses', label: 'House Cusps (1-12)' },
            { id: 'aspects', label: 'Major Aspects' },
          ]
        : [
            { id: 'planets', label: 'Planetary Bodies' },
            { id: 'aspects', label: 'Major Aspects' },
          ],
    [data.hasExactTime]
  );

  const banner = (
    <OriasAstrologyProfileBanner
      title={result.systemName}
      badgeLabel={result.chartTypeName || 'Natal Chart'}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      chartSystem={systemSummaryNote}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="astrology"
      result={result}
      backdropSrc="/backgrounds/astrology-bg.webp"
      banner={banner}
      libraryTitle="Library Astrologi"
      libraryDescription="Pelajari rumah, planet, tanda zodiak, dan aspek kosmik."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {returnMomentFormatted && (
        <OriasBanner
          tone="info"
          title="Momen Return Eksak"
          message={`${returnMomentFormatted} (${result.profiles[0]?.timezone || 'UTC'})`}
        />
      )}

      {data.metadata.polarFallback && (
        <OriasBanner
          tone="warning"
          title="Fallback Lintang Kutub (>66.5°)"
          message="Sistem rumah otomatis menggunakan Porphyry standar Swiss Ephemeris untuk koordinat lintang ekstrem."
        />
      )}

      {/* Chart-First Opening: Natal Wheel Frame + Big Three & Composition */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <OriasAstrologyWheelFrame
          title="Natal Wheel"
          badgeLabel={`${capitalizeWords(data.houseSystem)} · ${capitalizeWords(data.zodiacSystem)}`}
          className="lg:col-span-7"
          action={
            <OriasButton
              variant="outline"
              size="sm"
              iconId="download"
              className="no-print"
              onClick={handleDownloadChart}
              disabled={downloading}
            >
              {downloading ? 'Menyiapkan...' : 'PNG'}
            </OriasButton>
          }
          footer={
            selectedPlanet ? (
              <p className="text-center text-xs font-semibold tabular-nums text-[#5227CC]">
                {selectedPlanet.name} · {selectedPlanet.sign} {selectedPlanet.degree}°
                {String(selectedPlanet.minute).padStart(2, '0')}′
                {selectedPlanet.house ? ` · H${selectedPlanet.house}` : ''}
                {selectedPlanet.isRetrograde ? ' · Rx' : ''}
              </p>
            ) : undefined
          }
        >
          <div ref={wheelRef} className="-my-2 flex w-full justify-center">
            <OriasBirthChart
              placements={oriasPlacements}
              ascendant={data.ascendant?.absoluteDegree ?? 0}
              midheaven={data.midheaven?.absoluteDegree}
              houseCusps={houseCuspsDegrees}
              aspects={oriasAspects}
              showHouses={data.hasExactTime}
              showAspects
              showDegreeTicks
              showLegend
              selectedPlanetId={selectedPlanetId}
              onSelectPlanet={(placement) => setSelectedPlanetId(placement?.id ?? null)}
              size={640}
              className="w-full"
            />
          </div>
        </OriasAstrologyWheelFrame>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <OriasAstrologyBigThreeCard
            title="Big Three"
            systemNote={systemSummaryNote}
            sun={{
              signId: sun ? normalizeSignId(sun.sign) : 'aries',
              degree: sun ? `${sun.degree}° ${String(sun.minute).padStart(2, '0')}′` : '—',
              caption: sun?.house ? `House ${sun.house}` : undefined,
              interpretation: sunInterpretation,
            }}
            moon={{
              signId: moon ? normalizeSignId(moon.sign) : 'cancer',
              degree: moon ? `${moon.degree}° ${String(moon.minute).padStart(2, '0')}′` : '—',
              caption: moon?.house ? `House ${moon.house}` : undefined,
              interpretation: moonInterpretation,
            }}
            ascendant={
              data.ascendant
                ? {
                    signId: normalizeSignId(data.ascendant.sign),
                    degree: `${data.ascendant.degree}° ${String(data.ascendant.minute).padStart(2, '0')}′`,
                    caption: 'House 1 Cusp',
                    interpretation: ascendantInterpretation,
                  }
                : {
                    signId: '—' as OriasAstrologySignId,
                    degree: '',
                    caption: 'Jam lahir tidak diketahui',
                    interpretation: ascendantInterpretation,
                  }
            }
          />

          <OriasAstrologyCompositionCard
            title="Komposisi"
            elements={{
              fire: elementBalance.Fire,
              earth: elementBalance.Earth,
              air: elementBalance.Air,
              water: elementBalance.Water,
            }}
            modalities={{
              cardinal: modalityBalance.Cardinal,
              fixed: modalityBalance.Fixed,
              mutable: modalityBalance.Mutable,
            }}
          />
        </div>
      </div>

      {/* Slidable Tabs + Dedicated Astrology System Panels */}
      <div className="space-y-3">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <OriasTabs
            tabs={tabs}
            value={activeTab}
            onChange={(next) => setActiveTab(next as 'planets' | 'houses' | 'aspects')}
            size="sm"
            wrap={false}
            className="w-max"
          />
        </div>

        {activeTab === 'planets' && (
          <OriasAstrologyPlanetsPanel
            title="Planetary Positions"
            planets={planetRows}
            searchable
            filterable
          />
        )}

        {activeTab === 'houses' && data.hasExactTime && (
          <OriasAstrologyHousesGrid
            title="House Cusps (1–12)"
            houses={houseRows}
          />
        )}

        {activeTab === 'aspects' && (
          <OriasAstrologyAspectsBoard
            title="Major Aspects"
            aspects={aspectRows}
            filterable
          />
        )}
      </div>
    </ResultLayout>
  );
};
