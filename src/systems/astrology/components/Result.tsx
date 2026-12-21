import React, { useMemo, useRef, useState } from 'react';
import {
  OriasBirthChart,
  OriasAstrologyIcon,
  OriasCard,
  OriasTabs,
  OriasTable,
  OriasTableBadge,
  OriasButton,
  type OriasAstrologyPlanetId,
  type OriasAstrologySignId,
  type OriasBirthChartAspect,
  type OriasBirthChartAspectType,
  type OriasBirthChartPlacement,
  type OriasTableColumn,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, ChartAspect, HouseCusp, PlanetPosition } from '../types';
import { downloadSvgAsPng, findPrimaryChartSvg } from '../../shared/export-chart-png';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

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

function normalizeSignId(sign: string): OriasAstrologySignId {
  return sign.toLowerCase() as OriasAstrologySignId;
}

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

const ELEMENT_DOT_COLOR: Record<string, string> = {
  Fire: 'text-rose-600',
  Earth: 'text-emerald-600',
  Air: 'text-[#0A549E]',
  Water: 'text-[#5227CC]',
};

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

  const handleDownloadChart = async () => {
    const svg = findPrimaryChartSvg(wheelRef.current);
    if (!svg || downloading) return;
    setDownloading(true);
    try {
      const name = (result.profiles[0]?.name || 'chart').replace(/\s+/g, '-').toLowerCase();
      await downloadSvgAsPng(svg, `metaphysica-astrology-${name}.png`);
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

  const planetColumns: OriasTableColumn<PlanetPosition>[] = useMemo(
    () => [
      {
        key: 'name',
        header: 'Planet',
        sortable: true,
        sortValue: (p) => p.name,
        render: (p) => {
          const iconId = normalizePlanetId(p.id);
          return (
            <span className="inline-flex items-center gap-2 font-semibold text-[#1A1429]">
              {iconId ? <OriasAstrologyIcon id={iconId} size={18} /> : <span>{p.glyph}</span>}
              {p.name}
            </span>
          );
        },
      },
      {
        key: 'sign',
        header: 'Zodiac Sign',
        sortable: true,
        sortValue: (p) => p.sign,
        render: (p) => (
          <span className="inline-flex items-center gap-2 text-[#1A1429]">
            <OriasAstrologyIcon id={normalizeSignId(p.sign)} size={16} />
            {p.sign}
          </span>
        ),
      },
      {
        key: 'position',
        header: 'Position',
        numeric: true,
        sortable: true,
        sortValue: (p) => p.absoluteDegree,
        render: (p) => (
          <span className="font-mono text-xs font-semibold tabular-nums text-[#1A1429]">
            {p.degree}° {String(p.minute).padStart(2, '0')}′
          </span>
        ),
      },
      {
        key: 'house',
        header: 'House',
        numeric: true,
        sortable: true,
        sortValue: (p) => p.house,
        render: (p) => (
          <span className="text-xs font-medium text-[#545A6E]">
            {p.house ? `House ${p.house}` : '—'}
          </span>
        ),
      },
      {
        key: 'element',
        header: 'Element / Modality',
        hideOnMobile: true,
        render: (p) => (
          <span className="text-xs text-[#545A6E]">
            {p.element} · {p.modality}
          </span>
        ),
      },
      {
        key: 'motion',
        header: 'Motion',
        render: (p) =>
          p.isRetrograde ? (
            <OriasTableBadge tone="rose">Retrograde (Rx)</OriasTableBadge>
          ) : (
            <span className="text-xs text-[#545A6E]">Direct</span>
          ),
      },
    ],
    []
  );

  const houseColumns: OriasTableColumn<HouseCusp>[] = useMemo(
    () => [
      {
        key: 'house',
        header: 'House',
        numeric: true,
        render: (h) => <span className="font-semibold text-[#1A1429]">House {h.house}</span>,
      },
      {
        key: 'sign',
        header: 'Sign Cusp',
        render: (h) => (
          <span className="inline-flex items-center gap-2 text-[#1A1429]">
            <OriasAstrologyIcon id={normalizeSignId(h.sign)} size={16} />
            {h.sign}
          </span>
        ),
      },
      {
        key: 'degree',
        header: 'Exact Degree',
        numeric: true,
        render: (h) => (
          <span className="font-mono text-xs font-semibold tabular-nums text-[#1A1429]">
            {h.degree}° {String(h.minute).padStart(2, '0')}′
          </span>
        ),
      },
      {
        key: 'ruler',
        header: 'Ruling Planet',
        render: (h) => <span className="font-semibold text-[#5227CC]">{h.ruler}</span>,
      },
    ],
    []
  );

  const aspectColumns: OriasTableColumn<ChartAspect>[] = useMemo(
    () => [
      {
        key: 'planet1',
        header: 'Body 1',
        sortable: true,
        sortValue: (a) => a.planet1,
        render: (a) => <span className="font-semibold text-[#1A1429]">{a.planet1}</span>,
      },
      {
        key: 'aspectType',
        header: 'Aspect',
        sortable: true,
        sortValue: (a) => a.aspectType,
        render: (a) => {
          const tone =
            a.aspectType === 'Trine' || a.aspectType === 'Sextile'
              ? 'ice'
              : a.aspectType === 'Square' || a.aspectType === 'Opposition'
                ? 'rose'
                : 'amethyst';
          return <OriasTableBadge tone={tone}>{a.aspectType}</OriasTableBadge>;
        },
      },
      {
        key: 'planet2',
        header: 'Body 2',
        sortable: true,
        sortValue: (a) => a.planet2,
        render: (a) => <span className="font-semibold text-[#1A1429]">{a.planet2}</span>,
      },
      {
        key: 'angle',
        header: 'Angle',
        numeric: true,
        sortable: true,
        sortValue: (a) => a.angle,
        render: (a) => (
          <span className="font-mono text-xs tabular-nums text-[#1A1429]">{a.angle}°</span>
        ),
      },
      {
        key: 'orb',
        header: 'Orb',
        numeric: true,
        sortable: true,
        sortValue: (a) => a.orb,
        render: (a) => (
          <span className="font-mono text-xs tabular-nums text-[#545A6E]">{a.orb}°</span>
        ),
      },
      {
        key: 'motion',
        header: 'Fase',
        hideOnMobile: true,
        sortable: true,
        sortValue: (a) => (a.isApplying ? 0 : 1),
        render: (a) => (
          <span
            className={`text-xs font-medium ${
              a.isApplying ? 'text-[#5227CC]' : 'text-[#7A8196]'
            }`}
          >
            {a.isApplying ? 'Applying' : 'Separating'}
          </span>
        ),
      },
    ],
    []
  );

  return (
    <ResultLayout
      systemId="astrology"
      result={result}
      backdropSrc="/backgrounds/astrology-bg.webp"
      libraryTitle="Library Astrologi"
      libraryDescription="Pelajari rumah, planet, tanda zodiak, dan aspek kosmik."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Chart-First Opening: Natal Wheel + Big Three & Balance */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <OriasCard className="flex flex-col items-center p-3 sm:p-4 lg:col-span-7">
          <div className="mb-1 flex w-full items-center justify-between gap-2 px-0.5">
            <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
              Natal Wheel
            </h2>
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
          </div>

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

          {selectedPlanet && (
            <p className="mt-2 text-center text-xs font-semibold tabular-nums text-[#5227CC]">
              {selectedPlanet.name} · {selectedPlanet.sign} {selectedPlanet.degree}°
              {String(selectedPlanet.minute).padStart(2, '0')}′
              {selectedPlanet.house ? ` · H${selectedPlanet.house}` : ''}
              {selectedPlanet.isRetrograde ? ' · Rx' : ''}
            </p>
          )}
        </OriasCard>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Big Three Ledger */}
          <OriasCard className="p-3.5 sm:p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
                Big Three
              </h2>
              <span className="text-[11px] capitalize text-[#7A8196]">
                {data.houseSystem} · {data.zodiacSystem}
                {data.metadata.nodeType ? ` · ${data.metadata.nodeType} node` : ''}
              </span>
            </div>

            {(data.chartType === 'solar-return' || data.chartType === 'lunar-return') &&
              data.metadata.utcTimestamp && (
                <p className="mt-2 rounded-xl border border-[#E4E8F0] bg-[#F7F8FB] px-3 py-1.5 text-[11px] text-[#545A6E]">
                  Momen Return Eksak:{' '}
                  <strong className="font-semibold tabular-nums text-[#1A1429]">
                    {formatReturnMoment(data.metadata.utcTimestamp, result.profiles[0]?.timezone)}
                  </strong>{' '}
                  <span className="text-[#7A8196]">
                    ({result.profiles[0]?.timezone || 'UTC'})
                  </span>
                </p>
              )}

            {data.metadata.polarFallback && (
              <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-[11px] text-amber-800">
                Lintang kutub (&gt;66.5°): House otomatis menggunakan fallback Porphyry standar Swiss Ephemeris.
              </p>
            )}

            <dl className="mt-2.5 divide-y divide-[#EEF1F6] text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="flex items-center gap-2 text-[#545A6E]">
                  <OriasAstrologyIcon id="sun" size={16} />
                  <span>Sun</span>
                </dt>
                <dd className="flex items-center gap-1.5 font-display font-bold tabular-nums text-[#1A1429]">
                  {sun && <OriasAstrologyIcon id={normalizeSignId(sun.sign)} size={16} />}
                  <span>
                    {sun ? `${sun.sign} ${sun.degree}°` : '—'}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="flex items-center gap-2 text-[#545A6E]">
                  <OriasAstrologyIcon id="moon" size={16} />
                  <span>Moon</span>
                </dt>
                <dd className="flex items-center gap-1.5 font-display font-bold tabular-nums text-[#0A549E]">
                  {moon && <OriasAstrologyIcon id={normalizeSignId(moon.sign)} size={16} />}
                  <span>
                    {moon ? `${moon.sign} ${moon.degree}°` : '—'}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2.5">
                <dt className="text-[#545A6E]">Ascendant</dt>
                <dd
                  className={`flex items-center gap-1.5 font-display font-bold tabular-nums ${
                    data.ascendant ? 'text-[#5227CC]' : 'text-[#B45309]'
                  }`}
                >
                  {data.ascendant && (
                    <OriasAstrologyIcon id={normalizeSignId(data.ascendant.sign)} size={16} />
                  )}
                  <span>
                    {data.ascendant
                      ? `${data.ascendant.sign} ${data.ascendant.degree}°`
                      : 'Jam tidak ada'}
                  </span>
                </dd>
              </div>
            </dl>
          </OriasCard>

          {/* Elements & Modalities Combined */}
          <OriasCard className="p-3.5 sm:p-5">
            <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
              Komposisi
            </h2>

            <div className="mt-3 grid grid-cols-4 divide-x divide-[#EEF1F6] text-center">
              {Object.entries(elementBalance).map(([element, count]) => (
                <div key={element} className="px-1">
                  <span
                    className={`block text-[11px] font-semibold ${
                      ELEMENT_DOT_COLOR[element] || 'text-[#545A6E]'
                    }`}
                  >
                    {element}
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-extrabold tabular-nums text-[#1A1429] sm:text-xl">
                    {count}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 divide-x divide-[#EEF1F6] border-t border-[#EEF1F6] pt-3 text-center">
              {Object.entries(modalityBalance).map(([mod, count]) => (
                <div key={mod} className="px-1">
                  <span className="block truncate text-[11px] font-medium text-[#7A8196]">
                    {mod}
                  </span>
                  <span className="mt-0.5 block font-display text-base font-bold tabular-nums text-[#1A1429] sm:text-lg">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </OriasCard>
        </div>
      </div>

      {/* Slidable Tabs + Tables */}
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
          <OriasTable
            title="Planetary Positions"
            columns={planetColumns}
            data={planets}
            rowKey={(p) => p.id}
            searchable
            searchPlaceholder="Cari planet atau zodiak..."
            searchFields={(p) => [p.name, p.sign, p.element, p.modality]}
            onRowClick={(p) => {
              const id = normalizePlanetId(p.id);
              if (id) setSelectedPlanetId(id);
            }}
          />
        )}

        {activeTab === 'houses' && data.hasExactTime && (
          <OriasTable
            title="House Cusps (1–12)"
            columns={houseColumns}
            data={houses}
            rowKey={(h) => String(h.house)}
          />
        )}

        {activeTab === 'aspects' && (
          <OriasTable
            title="Major Aspects"
            columns={aspectColumns}
            data={aspects}
            rowKey={(a, idx) => `${a.planet1}-${a.aspectType}-${a.planet2}-${idx}`}
            searchable
            searchPlaceholder="Cari planet atau aspek..."
            searchFields={(a) => [a.planet1, a.planet2, a.aspectType]}
            emptyTitle="Tidak Ada Aspek Mayor"
            emptyDescription="Belum ditemukan aspek utama dalam rentang orb standar."
          />
        )}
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
