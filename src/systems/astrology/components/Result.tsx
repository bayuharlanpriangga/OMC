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
  type OriasBirthChartPlacement,
  type OriasTableColumn,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, ChartAspect, HouseCusp, PlanetPosition } from '../types';
import { downloadSvgAsPng, findPrimaryChartSvg } from '../../shared/export-chart-png';
import { ResultLayout, SystemResultPageProps } from '../../shared/ResultLayout';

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

const ELEMENT_STYLES: Record<string, { bg: string; border: string; label: string; value: string }> = {
  Fire: {
    bg: 'bg-rose-50/90',
    border: 'border-rose-200/80',
    label: 'text-rose-700',
    value: 'text-rose-950',
  },
  Earth: {
    bg: 'bg-emerald-50/90',
    border: 'border-emerald-200/80',
    label: 'text-emerald-700',
    value: 'text-emerald-950',
  },
  Air: {
    bg: 'bg-[#E5F4FF]/90',
    border: 'border-[#93D2FF]/80',
    label: 'text-[#0A549E]',
    value: 'text-[#1A1429]',
  },
  Water: {
    bg: 'bg-[#EFEAFE]/90',
    border: 'border-[#C5B3FF]/80',
    label: 'text-[#5227CC]',
    value: 'text-[#1A1429]',
  },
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
    ],
    []
  );

  return (
    <ResultLayout
      systemId="astrology"
      result={result}
      backdropSrc="/backgrounds/astrology-bg.webp"
      libraryTitle="Pelajari Lebih Lanjut di Library Astrologi"
      libraryDescription="Pahami arti rumah (houses), planet tanda zodiak, dan interaksi aspek kosmik secara mendalam."
      libraryButtonLabel="Buka Library Astrologi"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Overview Metric Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">Sun Sign</p>
          <div className="mt-2 flex items-center gap-2">
            {sun && <OriasAstrologyIcon id={normalizeSignId(sun.sign)} size={20} />}
            <p className="font-display text-xl font-bold tabular-nums text-[#1A1429]">
              {sun?.sign} {sun?.degree}°
            </p>
          </div>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">Moon Sign</p>
          <div className="mt-2 flex items-center gap-2">
            {moon && <OriasAstrologyIcon id={normalizeSignId(moon.sign)} size={20} />}
            <p className="font-display text-xl font-bold tabular-nums text-[#0A549E]">
              {moon?.sign} {moon?.degree}°
            </p>
          </div>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
            Ascendant (Rising)
          </p>
          <div className="mt-2 flex items-center gap-2">
            {data.ascendant && (
              <OriasAstrologyIcon id={normalizeSignId(data.ascendant.sign)} size={20} />
            )}
            <p
              className={`font-display text-xl font-bold tabular-nums ${
                data.ascendant ? 'text-[#5227CC]' : 'text-[#B45309]'
              }`}
            >
              {data.ascendant ? `${data.ascendant.sign} ${data.ascendant.degree}°` : 'Time Unknown'}
            </p>
          </div>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
            House System
          </p>
          <p className="mt-2 font-display text-xl font-bold capitalize text-[#1A1429]">
            {data.houseSystem}
          </p>
          <p className="mt-0.5 text-xs capitalize text-[#545A6E]">{data.zodiacSystem} Zodiac</p>
        </OriasCard>
      </div>

      {/* Main Wheel & Elemental/Modality Composition */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <OriasCard className="flex flex-col items-center p-6 lg:col-span-7">
          <div className="mb-4 flex w-full items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                Interactive Astrolabe
              </p>
              <h2 className="font-display text-lg font-bold text-[#1A1429]">
                Celestial Wheel Projection
              </h2>
            </div>
            <OriasButton
              variant="outline"
              size="sm"
              iconId="download"
              className="no-print"
              onClick={handleDownloadChart}
              disabled={downloading}
            >
              {downloading ? 'Menyiapkan...' : 'Unduh PNG'}
            </OriasButton>
          </div>

          <div ref={wheelRef} className="flex w-full justify-center">
            <OriasBirthChart
              placements={oriasPlacements}
              ascendant={data.ascendant?.absoluteDegree ?? 0}
              midheaven={data.midheaven?.absoluteDegree}
              houseCusps={houseCuspsDegrees}
              showHouses={data.hasExactTime}
              showAspects
              showDegreeTicks
              showLegend
              selectedPlanetId={selectedPlanetId}
              onSelectPlanet={(placement) => setSelectedPlanetId(placement?.id ?? null)}
              size={500}
            />
          </div>

          <div className="mt-3 min-h-[24px] text-center text-sm">
            {selectedPlanet ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#5227CC] tabular-nums">
                {selectedPlanet.name} in {selectedPlanet.sign} at {selectedPlanet.degree}°
                {String(selectedPlanet.minute).padStart(2, '0')}′
                {selectedPlanet.house ? ` · House ${selectedPlanet.house}` : ''}
                {selectedPlanet.isRetrograde ? ' · Retrograde (Rx)' : ''}
              </span>
            ) : (
              <span className="text-xs text-[#545A6E]">
                Klik ikon planet pada roda untuk melihat garis aspek dan posisi presisi
              </span>
            )}
          </div>
        </OriasCard>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Elemental Composition */}
          <OriasCard className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
              Balance
            </p>
            <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
              Elemental Composition
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {Object.entries(elementBalance).map(([element, count]) => {
                const st = ELEMENT_STYLES[element] || ELEMENT_STYLES.Fire;
                return (
                  <div
                    key={element}
                    className={`rounded-2xl border p-4 text-center ${st.bg} ${st.border}`}
                  >
                    <span className={`block text-xs font-bold uppercase tracking-wider ${st.label}`}>
                      {element}
                    </span>
                    <span className={`mt-1 block font-display text-3xl font-extrabold tabular-nums ${st.value}`}>
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </OriasCard>

          {/* Modality Distribution */}
          <OriasCard className="p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0A549E]">
              Dynamics
            </p>
            <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
              Modality Distribution
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {Object.entries(modalityBalance).map(([mod, count]) => (
                <div
                  key={mod}
                  className="rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/80 p-4 text-center"
                >
                  <span className="block text-xs font-semibold text-[#545A6E]">{mod}</span>
                  <span className="mt-1 block font-display text-2xl font-extrabold tabular-nums text-[#1A1429]">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </OriasCard>
        </div>
      </div>

      {/* Tabular Planetary / Houses / Aspects Data */}
      <div className="space-y-4">
        <OriasTabs
          tabs={tabs}
          value={activeTab}
          onChange={(next) => setActiveTab(next as 'planets' | 'houses' | 'aspects')}
          size="md"
        />

        {activeTab === 'planets' && (
          <OriasTable
            title="Planetary Positions"
            subtitle="Koordinat ekliptika planet, rasi zodiak, rumah, dan gerak semu"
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
            subtitle={`Batas 12 rumah astrologi menggunakan sistem ${data.houseSystem}`}
            columns={houseColumns}
            data={houses}
            rowKey={(h) => String(h.house)}
          />
        )}

        {activeTab === 'aspects' && (
          <OriasTable
            title="Major Planetary Aspects"
            subtitle="Interaksi sudut Ptolemaic utama beserta orb"
            columns={aspectColumns}
            data={aspects}
            rowKey={(a, idx) => `${a.planet1}-${a.aspectType}-${a.planet2}-${idx}`}
            searchable
            searchPlaceholder="Cari planet atau aspek..."
            searchFields={(a) => [a.planet1, a.planet2, a.aspectType]}
            emptyTitle="Tidak Ada Aspek Mayor"
            emptyDescription="Belum ditemukan aspek Ptolemaic dalam rentang orb standar."
          />
        )}
      </div>

      {/* Archetypal Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">
          Archetypal Interpretations
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {result.interpretations.map((sec, idx) => (
            <OriasCard key={idx} className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                  {sec.category}
                </span>
                {sec.keywords && sec.keywords.length > 0 && (
                  <span className="text-xs font-medium text-[#545A6E]">
                    {sec.keywords.join(' · ')}
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#1A1429]">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#545A6E]">{sec.content}</p>
              {sec.highlights && sec.highlights.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-[#E9ECF2] pt-3.5 text-xs">
                  {sec.highlights.map((hl) => (
                    <span key={hl.label} className="text-[#545A6E]">
                      {hl.label}:{' '}
                      <strong className="font-semibold text-[#1A1429]">{hl.value}</strong>
                    </span>
                  ))}
                </div>
              )}
            </OriasCard>
          ))}
        </div>
      </div>
    </ResultLayout>
  );
};
