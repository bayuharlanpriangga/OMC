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
import { downloadSvgAsPng } from '../../shared/export-chart-png';
import { ResultLayout, SystemResultPageProps } from '../../shared/ResultLayout';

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
] as const;

export const HumanDesignResult: React.FC<SystemResultPageProps<HumanDesignCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const [selection, setSelection] = useState<OriasHdSelection>(null);
  const [detailTab, setDetailTab] = useState<'cognition' | 'channel'>('cognition');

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
    const svg = graphRef.current?.querySelector('svg');
    if (!svg || downloading) return;
    setDownloading(true);
    try {
      const name = (result.profiles[0]?.name || 'chart').replace(/\s+/g, '-').toLowerCase();
      await downloadSvgAsPng(svg as SVGSVGElement, `metaphysica-human-design-${name}.png`);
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
      libraryTitle="Pelajari Lebih Lanjut di Library Human Design"
      libraryDescription="Pahami 9 Pusat Energi (Centers), Tipe Aura, Otoritas Batin, dan Strategi pengambilan keputusan Anda."
      libraryButtonLabel="Buka Codex Human Design"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Key Bioenergetic Metrics Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
            Energy Type
          </p>
          <p className="mt-1.5 font-display text-xl font-bold text-[#5227CC]">{data.type}</p>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">Profile</p>
          <p className="mt-1.5 font-display text-xl font-bold tabular-nums text-[#0A549E]">
            {data.profile}{' '}
            <span className="text-sm font-semibold text-[#545A6E]">
              ({data.profileName.split('/')[0].trim()})
            </span>
          </p>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">
            Inner Authority
          </p>
          <p className="mt-1.5 font-display text-xl font-bold text-emerald-700">{data.authority}</p>
        </OriasCard>

        <OriasCard className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#545A6E]">Strategy</p>
          <p className="mt-1.5 text-sm font-semibold leading-snug text-[#1A1429]">
            {data.strategy}
          </p>
        </OriasCard>
      </div>

      {/* Main Bodygraph & Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <OriasCard className="p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                Interactive BodyGraph
              </p>
              <h2 className="font-display text-lg font-bold text-[#1A1429]">
                The Nine-Center Bodygraph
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

          <p className="mt-3 text-center text-xs text-[#545A6E]">
            Klik center, channel, atau gate pada BodyGraph untuk melihat detailnya
          </p>
        </OriasCard>

        {/* Right Panel: Selected Center/Mechanics + Cognition/Channel Tabs */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <OriasCard className="p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                  {selectedCenter ? 'Center Inspector' : 'Architecture'}
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1429]">
                  {selectedCenter ? selectedCenter.name : 'Bio-Energetic Mechanics'}
                </h2>
              </div>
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
              <div className="mt-4 space-y-3">
                <OriasBadge tone={selectedCenter.isDefined ? 'amethyst' : 'glass'} size="sm">
                  {selectedCenter.isDefined
                    ? 'Defined (Consistent Transmission)'
                    : 'Undefined (Open / Receptor)'}
                </OriasBadge>

                {selectedCenter.definedGates.length > 0 && (
                  <p className="font-mono text-xs font-semibold text-[#0A549E] tabular-nums">
                    Active Gates:{' '}
                    {Array.from(new Set(selectedCenter.definedGates))
                      .sort((a, b) => a - b)
                      .join(' · ')}
                  </p>
                )}

                <p className="text-sm leading-relaxed text-[#545A6E]">
                  {selectedCenter.isDefined
                    ? 'This center produces a steady, reliable internal frequency that remains fixed regardless of environment.'
                    : 'This center is open and porous, picking up and amplifying the emotional or mental frequencies of the people around you.'}
                </p>
              </div>
            ) : (
              <dl className="mt-4 divide-y divide-[#E9ECF2] text-sm">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#545A6E]">Definition Architecture</dt>
                  <dd className="font-semibold text-[#1A1429]">{data.definition}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#545A6E]">Not-Self Theme</dt>
                  <dd className="font-semibold text-rose-600">{data.notSelfTheme}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#545A6E]">Aura Signature</dt>
                  <dd className="font-semibold text-emerald-700">{data.signature}</dd>
                </div>
                <div className="flex flex-col gap-1 pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#545A6E]">
                    Incarnation Cross
                  </dt>
                  <dd className="font-display text-sm font-bold text-[#5227CC]">
                    {data.incarnationCross}
                  </dd>
                </div>
              </dl>
            )}
          </OriasCard>

          {/* Cognition & Active Channels */}
          <OriasCard className="p-6">
            <OriasTabs
              tabs={DETAIL_TABS}
              value={detailTab}
              onChange={(next) => setDetailTab(next as 'cognition' | 'channel')}
              fullWidth
              size="sm"
            />

            {detailTab === 'cognition' && (
              <dl className="mt-4 divide-y divide-[#E9ECF2] text-sm">
                {(
                  [
                    ['Lingkungan', data.extendedVariables.environment],
                    ['Motivasi', data.extendedVariables.motivation],
                    ['Perspektif', data.extendedVariables.perspective],
                    ['Pencernaan', data.extendedVariables.digestion],
                    ['Kognisi Tubuh', data.extendedVariables.cognition],
                    ['Tindakan Pikiran', data.extendedVariables.mindAction],
                    ['Arketipe Pemrogram', data.extendedVariables.programmingArchetype],
                  ] as const
                ).map(([label, v]) => (
                  <div key={label} className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="shrink-0 text-xs font-medium text-[#545A6E]">{label}</dt>
                    <dd className="min-w-0 text-right">
                      <span className="block font-semibold text-[#1A1429]">{v.label}</span>
                      <span className="block text-xs text-[#545A6E]">{v.detail}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {detailTab === 'channel' && (
              <div className="mt-4">
                {data.activeChannels.length === 0 ? (
                  <p className="py-4 text-center text-sm text-[#545A6E]">
                    Tidak ada channel yang terdefinisi pada chart ini.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#E9ECF2]">
                    {data.activeChannels.map((ch) => (
                      <li
                        key={ch.id}
                        className="flex items-center justify-between gap-3 py-2.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1A1429]">Channel {ch.id}</p>
                          <p className="text-xs text-[#545A6E]">{ch.name}</p>
                        </div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#5227CC]">
                          Gates {ch.gates[0]}–{ch.gates[1]}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </OriasCard>
        </div>
      </div>

      {/* Interpretations */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1A1429]">
          Deconditioning &amp; Strategy Guidelines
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
