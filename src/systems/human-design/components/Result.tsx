import React, { useMemo, useRef, useState } from 'react';
import {
  OriasBadge,
  OriasButton,
  OriasHumanDesignBlueprintCard,
  OriasHumanDesignBodyGraphFrame,
  OriasHumanDesignChannelsBoard,
  OriasHumanDesignChart,
  OriasHumanDesignGatesPanel,
  OriasHumanDesignProfileBanner,
  OriasHumanDesignVariablesCard,
  OriasTabs,
  type OriasAstrologyPlanetId,
  type OriasHdActivation,
  type OriasHdCenterId,
  type OriasHdPlanetId,
  type OriasHdSelection,
  type OriasHdVariables,
  type OriasHumanDesignChannelRow,
  type OriasHumanDesignGateRow,
  type OriasHumanDesignVariableEntry,
} from '@bayuharlanpriangga/orias-ui';
import { HDCenterId, HDGateActivation, HumanDesignCalculationResult } from '../types';
import { summarizeActiveGates } from '../calculators/gate';
import { downloadSvgAsPng, findPrimaryChartSvg } from '../../shared/export-chart-png';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultInterpretations, ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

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

const VALID_ASTRO_PLANETS: ReadonlySet<OriasAstrologyPlanetId> = new Set([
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

const CENTER_SHORT_NAME: Record<HDCenterId, string> = {
  head: 'Head',
  ajna: 'Ajna',
  throat: 'Throat',
  'g-center': 'G Center',
  heart: 'Heart',
  'solar-plexus': 'Solar Plexus',
  sacral: 'Sacral',
  spleen: 'Spleen',
  root: 'Root',
};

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

  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);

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

  const variableCode = useMemo(() => {
    const dirChar = (dir: 'left' | 'right') => (dir === 'left' ? 'L' : 'R');
    const pCode = `P${dirChar(data.variables.perspective.direction)}${dirChar(data.variables.motivation.direction)}`;
    const dCode = `D${dirChar(data.variables.determination.direction)}${dirChar(data.variables.environment.direction)}`;
    return `${pCode} · ${dCode}`;
  }, [data.variables]);

  const variableEntries = useMemo<OriasHumanDesignVariableEntry[]>(
    () => [
      {
        id: 'digestion',
        label: 'Pencernaan',
        value: data.extendedVariables.digestion.label,
        meta: data.extendedVariables.digestion.detail,
        direction: data.variables.determination.direction,
        stream: 'design',
      },
      {
        id: 'environment',
        label: 'Lingkungan',
        value: data.extendedVariables.environment.label,
        meta: data.extendedVariables.environment.detail,
        direction: data.variables.environment.direction,
        stream: 'design',
      },
      {
        id: 'perspective',
        label: 'Perspektif',
        value: data.extendedVariables.perspective.label,
        meta: data.extendedVariables.perspective.detail,
        direction: data.variables.perspective.direction,
        stream: 'personality',
      },
      {
        id: 'motivation',
        label: 'Motivasi',
        value: data.extendedVariables.motivation.label,
        meta: data.extendedVariables.motivation.detail,
        direction: data.variables.motivation.direction,
        stream: 'personality',
      },
      {
        id: 'cognition',
        label: 'Kognisi',
        value: data.extendedVariables.cognition.label,
        meta: data.extendedVariables.cognition.detail,
        stream: 'design',
      },
      {
        id: 'mindAction',
        label: 'Pikiran',
        value: data.extendedVariables.mindAction.label,
        meta: data.extendedVariables.mindAction.detail,
        stream: 'personality',
      },
      {
        id: 'archetype',
        label: 'Arketipe',
        value: data.extendedVariables.programmingArchetype.label,
        meta: data.extendedVariables.programmingArchetype.detail,
        stream: 'both',
      },
      {
        id: 'idealSleep',
        label: 'Tidur Ideal',
        value: data.extendedVariables.idealSleep.label,
        meta: data.extendedVariables.idealSleep.detail,
        stream: 'design',
      },
    ],
    [data.extendedVariables, data.variables]
  );

  const channelRows = useMemo<OriasHumanDesignChannelRow[]>(() => {
    const designGateSet = new Set(data.designGates.filter((g) => !g.isExtra).map((g) => g.gate));
    const personalityGateSet = new Set(data.personalityGates.filter((g) => !g.isExtra).map((g) => g.gate));

    return data.activeChannels.map((ch) => {
      const [gA, gB] = ch.gates;
      const hasDesign = designGateSet.has(gA) || designGateSet.has(gB);
      const hasPersonality = personalityGateSet.has(gA) || personalityGateSet.has(gB);
      const stream: NonNullable<OriasHumanDesignChannelRow['stream']> =
        hasDesign && hasPersonality ? 'both' : hasDesign ? 'design' : 'personality';

      return {
        id: ch.id,
        gateA: gA,
        gateB: gB,
        name: ch.name,
        centers: `${CENTER_SHORT_NAME[ch.centers[0]]} ↔ ${CENTER_SHORT_NAME[ch.centers[1]]}`,
        stream,
      };
    });
  }, [data.activeChannels, data.designGates, data.personalityGates]);

  const gateRows = useMemo<OriasHumanDesignGateRow[]>(
    () =>
      activeGates.map((g) => ({
        gate: g.gate,
        center: g.centerName.split(' (')[0],
        theme: g.name,
        channelBadge: g.isHanging ? undefined : `Ch ${g.channelIds.join(', ')}`,
        activations: g.activations.map((act) => {
          const normalizedPlanet = act.planetId.toLowerCase() as OriasAstrologyPlanetId;
          return {
            planetLabel: act.planet,
            planetId: VALID_ASTRO_PLANETS.has(normalizedPlanet) ? normalizedPlanet : undefined,
            code: `${g.gate}.${act.line}`,
            stream: act.isConscious ? 'personality' : 'design',
          };
        }),
      })),
    [activeGates]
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

  const banner = (
    <OriasHumanDesignProfileBanner
      title={result.systemName}
      badgeLabel={data.type}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      blueprintNote={`${data.profile} · ${data.authority}`}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="human-design"
      result={result}
      backdropSrc="/backgrounds/human-design-bg.webp"
      banner={banner}
      libraryTitle="Library Human Design"
      libraryDescription="Pelajari 9 Center, Tipe Aura, Otoritas, dan Strategi."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Full-Width Dedicated BodyGraph Frame */}
      <OriasHumanDesignBodyGraphFrame
        title="BodyGraph"
        badgeLabel={data.type}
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
          selectedCenter ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DFD4FC] bg-white/90 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display font-bold text-[#1A1429]">
                  {selectedCenter.name}
                </span>
                <OriasBadge tone={selectedCenter.isDefined ? 'amethyst' : 'glass'} size="sm">
                  {selectedCenter.isDefined ? 'Defined' : 'Undefined'}
                </OriasBadge>
                {selectedCenter.definedGates.length > 0 && (
                  <span className="font-mono font-semibold tabular-nums text-[#0A549E]">
                    Gates:{' '}
                    {Array.from(new Set(selectedCenter.definedGates))
                      .sort((a, b) => a - b)
                      .join(' · ')}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelection(null)}
                className="font-semibold text-[#5227CC] hover:underline"
              >
                Tutup
              </button>
            </div>
          ) : undefined
        }
      >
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
      </OriasHumanDesignBodyGraphFrame>

      {/* Core Blueprint Card */}
      <OriasHumanDesignBlueprintCard
        typeName={data.type}
        strategy={{ value: data.strategy }}
        authority={{ value: data.authority }}
        profile={{ value: data.profile, caption: data.profileName }}
        definition={{ value: data.definition }}
        signature={{ value: data.signature }}
        notSelf={{ value: data.notSelfTheme }}
        incarnationCross={{
          value: data.incarnationCross,
          gatesCode: `${data.crossGates.personalitySun}/${data.crossGates.personalityEarth} | ${data.crossGates.designSun}/${data.crossGates.designEarth}`,
        }}
      />

      {/* Cognition, Channels & Gates Dedicated Panels */}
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

        {detailTab === 'cognition' && (
          <OriasHumanDesignVariablesCard
            title="Cognition & Variables"
            variableCode={variableCode}
            entries={variableEntries}
          />
        )}

        {detailTab === 'channel' && (
          <OriasHumanDesignChannelsBoard
            title="Channel Aktif"
            channels={channelRows}
            filterable
          />
        )}

        {detailTab === 'gates' && (
          <OriasHumanDesignGatesPanel
            title="Gates Aktif"
            gates={gateRows}
            searchable
            filterable
          />
        )}
      </section>

      {/* Interpretations */}
      <ResultInterpretations interpretations={result.interpretations} idPrefix="hd" />
    </ResultLayout>
  );
};
