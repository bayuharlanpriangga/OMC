import React, { useMemo, useRef, useState } from 'react';
import {
  OriasHumanDesignChart,
  OriasCard,
  OriasTabs,
  OriasBadge,
  OriasButton,
  type OriasHdActivation,
  type OriasHdCenterId,
  type OriasHdPlanetId,
  type OriasHdSelection,
  type OriasHdVariables,
} from '@bayuharlanpriangga/orias-ui';
import { HDCenterId, HDGateActivation, HumanDesignCalculationResult } from '../types';
import { summarizeActiveGates } from '../calculators/gate';
import { downloadSvgAsPng, findPrimaryChartSvg } from '../../shared/export-chart-png';
import { ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

const VALID_HD_PLANETS: ReadonlySet<OriasHdPlanetId> = new Set([
  'sun',
  'earth',
  'north-node',
  'south-node',
  'moon',
  'mercury',
  'venus',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
]);

function mapActivationsToOrias(rows: HDGateActivation[]): OriasHdActivation[] {
  const out: OriasHdActivation[] = [];
  for (const row of rows) {
    if (row.isExtra) continue;
    const planet = row.planetId.toLowerCase() as OriasHdPlanetId;
    if (!VALID_HD_PLANETS.has(planet)) continue;
    out.push({
      planet,
      gate: row.gate,
      line: row.line,
    });
  }
  return out;
}

function toAppCenterId(id: OriasHdCenterId): HDCenterId {
  return id === 'g' ? 'g-center' : id;
}

const DETAIL_TABS = [
  { id: 'cognition', label: 'Cognition' },
  { id: 'channel', label: 'Channel' },
  { id: 'gates', label: 'Gates' },
] as const;

type DetailTabId = (typeof DETAIL_TABS)[number]['id'];

export const HumanDesignResult: React.FC<SystemResultPageProps<HumanDesignCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const [selection, setSelection] = useState<OriasHdSelection>(null);
  const [detailTab, setDetailTab] = useState<DetailTabId>('cognition');

  const activeGates = useMemo(
    () =>
      data.activeGates && data.activeGates.length > 0
        ? data.activeGates
        : summarizeActiveGates(data.personalityGates, data.designGates, data.activeChannels),
    [data.activeGates, data.personalityGates, data.designGates, data.activeChannels]
  );

  const graphRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const designActivations = useMemo(() => mapActivationsToOrias(data.designGates), [data.designGates]);
  const personalityActivations = useMemo(
    () => mapActivationsToOrias(data.personalityGates),
    [data.personalityGates]
  );

  const oriasVariables = useMemo<OriasHdVariables>(
    () => ({
      digestion: data.variables.determination.direction,
      environment: data.variables.environment.direction,
      perspective: data.variables.perspective.direction,
      motivation: data.variables.motivation.direction,
    }),
    [data.variables]
  );

  const selectedCenterId: HDCenterId | null =
    selection?.kind === 'center' ? toAppCenterId(selection.centerId) : null;
  const selectedCenter = selectedCenterId ? data.centers[selectedCenterId] : null;

  const handleDownloadChart = async () => {
    const svg = findPrimaryChartSvg(graphRef.current);
    if (!svg || downloading) return;
    setDownloading(true);
    try {
      const name = (result.profiles[0]?.name || 'chart').replace(/\s+/g, '-').toLowerCase();
      await downloadSvgAsPng(svg, `metaphysica-human-design-${name}.png`);
    } catch (err) {
      console.error('Gagal mengunduh chart:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ResultLayout
      systemId="human-design"
      result={result}
      backdropSrc="/backgrounds/human-design-bg.webp"
      libraryTitle="Library Human Design"
      libraryDescription="Pelajari 9 Center, Tipe Aura, Otoritas, dan Strategi."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Full-Width BodyGraph Canvas */}
      <OriasCard className="w-full p-3.5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
            BodyGraph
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

        <div ref={graphRef} className="w-full">
          <OriasHumanDesignChart
            designActivations={designActivations}
            personalityActivations={personalityActivations}
            variables={oriasVariables}
            showPlanetColumns
            showInactiveGates
            showVariables
            showLegend
            selection={selection}
            onSelectionChange={setSelection}
          />
        </div>
      </OriasCard>

      {/* Core Blueprint / Selected Center Inspector (Full Width Below BodyGraph) */}
      <OriasCard className="w-full p-3.5 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-[#1A1429] sm:text-base">
            {selectedCenter ? selectedCenter.name : data.type}
          </h2>
          {selectedCenter && (
            <button
              type="button"
              onClick={() => setSelection(null)}
              className="text-xs font-semibold text-[#5227CC] hover:underline"
            >
              Ringkasan
            </button>
          )}
        </div>

        {selectedCenter ? (
          <div className="mt-3 space-y-2.5">
            <OriasBadge tone={selectedCenter.isDefined ? 'amethyst' : 'glass'} size="sm">
              {selectedCenter.isDefined ? 'Defined' : 'Undefined'}
            </OriasBadge>

            {selectedCenter.definedGates.length > 0 && (
              <p className="font-mono text-xs font-semibold tabular-nums text-[#0A549E]">
                Gates:{' '}
                {Array.from(new Set(selectedCenter.definedGates))
                  .sort((a, b) => a - b)
                  .join(' · ')}
              </p>
            )}

            <p className="text-xs leading-relaxed text-[#545A6E] sm:text-sm">
              {selectedCenter.isDefined
                ? 'Center ini memancarkan frekuensi internal yang stabil dan konsisten.'
                : 'Center ini terbuka dan peka menyerap energi dari lingkungan sekitar.'}
            </p>
          </div>
        ) : (
          <div className="mt-2.5">
            <dl className="grid grid-cols-1 gap-x-8 divide-y divide-[#EEF1F6] text-xs sm:text-sm md:grid-cols-2">
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Strategi</dt>
                <dd className="text-right font-semibold text-[#1A1429]">{data.strategy}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Otoritas</dt>
                <dd className="text-right font-semibold text-emerald-700">{data.authority}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Profil</dt>
                <dd className="text-right font-semibold tabular-nums text-[#0A549E]">
                  {data.profile}{' '}
                  <span className="font-normal text-[#7A8196]">
                    ({data.profileName.split('/')[0].trim()})
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Definisi</dt>
                <dd className="text-right font-semibold text-[#1A1429]">{data.definition}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Signature</dt>
                <dd className="text-right font-semibold text-emerald-700">{data.signature}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">Not-Self</dt>
                <dd className="text-right font-semibold text-rose-600">{data.notSelfTheme}</dd>
              </div>
            </dl>
            <div className="mt-2 flex flex-col gap-0.5 border-t border-[#EEF1F6] pt-2.5 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-[11px] text-[#7A8196] sm:text-xs">Incarnation Cross</span>
              <span className="font-display text-xs font-bold text-[#5227CC] sm:text-right sm:text-sm">
                {data.incarnationCross}
              </span>
            </div>
          </div>
        )}
      </OriasCard>

      {/* Cognition & Active Channels */}
      <section aria-label="Detail Human Design" className="space-y-3">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <OriasTabs
            tabs={DETAIL_TABS}
            value={detailTab}
            onChange={(next) => setDetailTab(next as DetailTabId)}
            size="sm"
            wrap={false}
            className="w-max"
          />
        </div>

        <OriasCard className="p-3.5 sm:p-5">
          {detailTab === 'cognition' && (
            <dl className="grid grid-cols-1 gap-x-8 divide-y divide-[#EEF1F6] text-xs sm:text-sm md:grid-cols-2">
            {(
              [
                ['Lingkungan', data.extendedVariables.environment],
                ['Motivasi', data.extendedVariables.motivation],
                ['Perspektif', data.extendedVariables.perspective],
                ['Pencernaan', data.extendedVariables.digestion],
                ['Kognisi', data.extendedVariables.cognition],
                ['Pikiran', data.extendedVariables.mindAction],
                ['Arketipe', data.extendedVariables.programmingArchetype],
                ['Tidur Ideal', data.extendedVariables.idealSleep],
              ] as const
            ).map(([label, v]) => (
              <div key={label} className="flex items-baseline justify-between gap-3 py-2">
                <dt className="shrink-0 text-[#7A8196]">{label}</dt>
                <dd className="min-w-0 text-right">
                  <span className="block font-semibold text-[#1A1429]">{v.label}</span>
                  <span className="block text-[11px] text-[#7A8196]">{v.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}

          {detailTab === 'channel' && (
            <div>
              {data.activeChannels.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#7A8196]">
                  Tidak ada channel terdefinisi.
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-x-8 divide-y divide-[#EEF1F6] md:grid-cols-2">
                  {data.activeChannels.map((ch) => (
                    <li
                      key={ch.id}
                      className="flex items-center justify-between gap-3 py-2 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#1A1429]">Channel {ch.id}</p>
                        <p className="truncate text-[11px] text-[#7A8196]">{ch.name}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#5227CC]">
                        {ch.gates[0]}-{ch.gates[1]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {detailTab === 'gates' && (
            <div>
              {activeGates.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#7A8196]">
                  Tidak ada gate aktif ditemukan.
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-x-8 divide-y divide-[#EEF1F6] md:grid-cols-2">
                  {activeGates.map((g) => (
                    <li
                      key={g.gate}
                      className="flex items-start justify-between gap-3 py-2.5 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-[#1A1429]">Gate {g.gate}</span>
                          <span className="text-[11px] text-[#7A8196]">· {g.centerName.split(' (')[0]}</span>
                        </div>
                        <p className="truncate text-[11px] text-[#545A6E]">{g.name}</p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {g.activations.map((act, i) => (
                            <span
                              key={`${g.gate}-${act.planetId}-${act.isConscious ? 'p' : 'd'}-${i}`}
                              className={`inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                                act.isConscious
                                  ? 'bg-[#1A1429]/8 text-[#1A1429]'
                                  : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {act.planet} {g.gate}.{act.line}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                          g.isHanging
                            ? 'bg-[#F4F5F8] text-[#545A6E]'
                            : 'bg-[#EFEAFE] text-[#5227CC]'
                        }`}
                      >
                        {g.isHanging ? 'Hanging' : `Ch ${g.channelIds.join(', ')}`}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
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
