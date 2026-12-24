import React, { useMemo, useState } from 'react';
import {
  OriasEmptyState,
  OriasNumerologyCoreBoard,
  OriasNumerologyCyclesTimeline,
  OriasNumerologyHybridCard,
  OriasNumerologyNameBlueprint,
  OriasNumerologyPlanesCard,
  OriasNumerologyProfileBanner,
  OriasNumerologyResonanceGrid,
  OriasTabs,
  type OriasNumerologyBirthCoreStat,
  type OriasNumerologyCoreItem,
  type OriasNumerologyHybridEntry,
  type OriasNumerologyId,
  type OriasNumerologyLifeCycle,
  type OriasNumerologyNamePair,
  type OriasNumerologyNameSigil,
  type OriasNumerologyPinnacleChallengePair,
  type OriasNumerologyPlaneEntry,
  type OriasNumerologyResonanceEntry,
} from '@bayuharlanpriangga/orias-ui';
import {
  NumerologyCalculationResult,
  NumerologyNumber,
  NumerologyPeriod,
} from '../types';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultInterpretations, ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

const VALID_NUMEROLOGY_IDS = new Set<string>([
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '11',
  '22',
  '33',
]);

function toNumerologyArtworkId(num: NumerologyNumber): OriasNumerologyId | undefined {
  const key = String(num.value);
  return VALID_NUMEROLOGY_IDS.has(key) ? (key as OriasNumerologyId) : undefined;
}

function toCoreItem(
  id: string,
  role: string,
  num: NumerologyNumber | null,
  includeMotto = false
): OriasNumerologyCoreItem {
  if (!num) {
    return {
      id,
      role,
      notation: '—',
      archetype: 'Membutuhkan nama A–Z',
      keywords: [],
    };
  }
  return {
    id,
    role,
    notation: num.display,
    artworkNumber: toNumerologyArtworkId(num),
    archetype: num.name,
    motto: includeMotto ? num.tagline : undefined,
    keywords: num.keywords,
  };
}

const ageRange = (p: NumerologyPeriod) =>
  p.endAge === null ? `Age ${p.startAge}+` : `Age ${p.startAge}–${p.endAge}`;

const isCurrentPeriod = (p: NumerologyPeriod, age: number) =>
  age >= p.startAge && (p.endAge === null || age <= p.endAge);

const REPORT_TABS = [
  { id: 'birth', label: 'Date of Birth' },
  { id: 'name', label: 'Name' },
  { id: 'planes', label: 'Planes of Expression' },
  { id: 'hybrid', label: 'Hybrid' },
  { id: 'dominant', label: 'Persentation' },
] as const;

type ReportTabId = (typeof REPORT_TABS)[number]['id'];

export const NumerologyResult: React.FC<SystemResultPageProps<NumerologyCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const {
    lifePathNumber,
    destinyNumber,
    soulUrgeNumber,
    personalityNumber,
    birthdayNumber,
    maturityNumber,
  } = data;

  const [reportTab, setReportTab] = useState<ReportTabId>('birth');
  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);

  const lifePathItem = useMemo(
    () => toCoreItem('life-path', 'Life Path', lifePathNumber, true),
    [lifePathNumber]
  );

  const nameTriad = useMemo<
    readonly [OriasNumerologyCoreItem, OriasNumerologyCoreItem, OriasNumerologyCoreItem]
  >(
    () => [
      toCoreItem('expression', 'Expression', destinyNumber),
      toCoreItem('soul-urge', 'Soul Urge', soulUrgeNumber),
      toCoreItem('personality', 'Personality', personalityNumber),
    ],
    [destinyNumber, personalityNumber, soulUrgeNumber]
  );

  const birthAnchors = useMemo<
    readonly [OriasNumerologyCoreItem, OriasNumerologyCoreItem]
  >(
    () => [
      toCoreItem('birthday', 'Birthday', birthdayNumber),
      toCoreItem('maturity', 'Maturity', maturityNumber),
    ],
    [birthdayNumber, maturityNumber]
  );

  const birthCoreStats = useMemo<OriasNumerologyBirthCoreStat[]>(
    () => [
      { id: 'birth-lp', label: 'Life Path', value: data.birth.lifePath.display },
      { id: 'birth-day', label: 'Birth Day', value: data.birth.birthDay.display },
      {
        id: 'birth-karmic',
        label: 'Karmic Debt',
        value: data.birth.karmicDebts.length === 0 ? '0' : data.birth.karmicDebts.join(', '),
      },
      {
        id: 'birth-py',
        label: 'Personal Year',
        value: data.personalYearNumber,
        caption: String(data.currentYear),
      },
    ],
    [data.birth.birthDay.display, data.birth.karmicDebts, data.birth.lifePath.display, data.currentYear, data.personalYearNumber]
  );

  const lifeCycles = useMemo<OriasNumerologyLifeCycle[]>(
    () =>
      data.birth.cycles.map((p, i) => ({
        id: `cycle-${i}`,
        label: `${['First', 'Second', 'Third'][i] || `Cycle ${i + 1}`} Cycle`,
        ageRange: ageRange(p),
        number: p.value,
        isCurrent: isCurrentPeriod(p, data.currentAge),
      })),
    [data.birth.cycles, data.currentAge]
  );

  const pinnacleChallenges = useMemo<OriasNumerologyPinnacleChallengePair[]>(
    () =>
      data.birth.pinnacles.map((p, i) => {
        const challenge = data.birth.challenges?.[i];
        return {
          id: `stage-${i}`,
          stageLabel: `${['First', 'Second', 'Third', 'Fourth'][i] || `Stage ${i + 1}`} Stage`,
          ageRange: ageRange(p),
          pinnacle: p.value,
          challenge: challenge ? challenge.value : '—',
          isCurrent: isCurrentPeriod(p, data.currentAge),
        };
      }),
    [data.birth.challenges, data.birth.pinnacles, data.currentAge]
  );

  const namePairs = useMemo<OriasNumerologyNamePair[]>(() => {
    if (!data.name) return [];
    return [
      {
        id: 'pair-expression',
        primaryLabel: 'Expression',
        primaryValue: data.name.expression.display,
        secondaryLabel: 'Minor Expression',
        secondaryValue: data.name.minorExpression.display,
        note: 'Bakat bawaan nama lengkap vs nama panggilan',
      },
      {
        id: 'pair-hearts-desire',
        primaryLabel: "Heart's Desire",
        primaryValue: data.name.heartsDesire.display,
        secondaryLabel: "Minor Heart's Desire",
        secondaryValue: data.name.minorHeartsDesire.display,
        note: 'Motivasi batin dari huruf vokal',
      },
      {
        id: 'pair-personality',
        primaryLabel: 'Personality',
        primaryValue: data.name.personality.display,
        secondaryLabel: 'Heart / Personality Bridge',
        secondaryValue: data.name.heartPersonalityBridge,
        note: 'Jembatan keselarasan batin & citra luar',
      },
    ];
  }, [data.name]);

  const nameSigils = useMemo<OriasNumerologyNameSigil[]>(() => {
    if (!data.name) return [];
    return [
      {
        id: 'sigil-balance',
        label: 'Balance',
        value: data.name.balance.display,
        kind: 'number',
        caption: 'Stabilisator saat menghadapi tekanan',
      },
      {
        id: 'sigil-cornerstone',
        label: 'Cornerstone',
        value: data.name.cornerstone,
        kind: 'letter',
        caption: 'Huruf pembuka cara menghadapi tantangan',
      },
      {
        id: 'sigil-subconscious',
        label: 'Subconscious Self',
        value: data.name.subconsciousSelf,
        kind: 'number',
        caption: 'Kepercayaan diri & ketangguhan refleks',
      },
      {
        id: 'sigil-karmic-lessons',
        label: 'Karmic Lessons',
        value:
          data.name.karmicLessons.length === 0
            ? 'Lengkap'
            : data.name.karmicLessons.join(', '),
        kind: 'chips',
        chips: data.name.karmicLessons,
        caption:
          data.name.karmicLessons.length === 0
            ? 'Semua angka 1–9 hadir dalam nama'
            : 'Angka yang absen untuk dilatih',
      },
    ];
  }, [data.name]);

  const nameKarmicDebtNote = useMemo(() => {
    if (!data.name || data.name.nameKarmicDebts.length === 0) return undefined;
    return data.name.nameKarmicDebts.map((k) => `${k.source} ${k.display}`).join(' · ');
  }, [data.name]);

  const planeEntries = useMemo<OriasNumerologyPlaneEntry[]>(() => {
    if (!data.planesOfExpression) return [];
    return [
      {
        plane: 'physical',
        label: 'Physical',
        notation: data.planesOfExpression.physical.figure.display,
        letters: data.planesOfExpression.physical.letters,
      },
      {
        plane: 'mental',
        label: 'Mental',
        notation: data.planesOfExpression.mental.figure.display,
        letters: data.planesOfExpression.mental.letters,
      },
      {
        plane: 'emotional',
        label: 'Emotional',
        notation: data.planesOfExpression.emotional.figure.display,
        letters: data.planesOfExpression.emotional.letters,
      },
      {
        plane: 'intuitive',
        label: 'Intuitive',
        notation: data.planesOfExpression.intuitive.figure.display,
        letters: data.planesOfExpression.intuitive.letters,
      },
    ];
  }, [data.planesOfExpression]);

  const hybridItems = useMemo<OriasNumerologyHybridEntry[]>(() => {
    if (!data.hybrid) return [];
    return [
      {
        id: 'hybrid-maturity',
        title: 'Maturity',
        notation: data.hybrid.maturity.display,
        formula: 'Life Path + Expression',
        description:
          'Arah kematangan sejati yang mulai menguat pada paruh kedua kehidupan.',
      },
      {
        id: 'hybrid-bridge',
        title: 'Life Path / Expression Bridge',
        notation: String(data.hybrid.lifePathExpressionBridge),
        formula: '|Life Path − Expression|',
        description:
          'Kunci penghubung agar bakat alami selaras penuh dengan panggilan takdir.',
      },
      {
        id: 'hybrid-rational',
        title: 'Rational Thought',
        notation: data.hybrid.rationalThought.display,
        formula: 'First Name + Birth Day',
        description:
          'Pola logika, struktur berpikir, dan cara memproses keputusan penting.',
      },
    ];
  }, [data.hybrid]);

  const resonanceEntries = useMemo<OriasNumerologyResonanceEntry[]>(
    () =>
      data.numberDistribution
        .filter((e) => e.number >= 1 && e.number <= 9)
        .map((e) => ({
          number: String(e.number) as OriasNumerologyResonanceEntry['number'],
          percentage: e.percent,
          count: e.count,
        })),
    [data.numberDistribution]
  );

  const dominantNumberId = useMemo<OriasNumerologyId | undefined>(() => {
    const first = data.dominantNumbers[0];
    if (!first) return undefined;
    const key = String(first);
    return VALID_NUMEROLOGY_IDS.has(key) ? (key as OriasNumerologyId) : undefined;
  }, [data.dominantNumbers]);

  const banner = (
    <OriasNumerologyProfileBanner
      title={result.systemName}
      badgeLabel={`Life Path ${lifePathNumber.display}`}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      systemNote={`${data.calculationMethod} · Year ${data.personalYearNumber}`}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="numerology"
      result={result}
      backdropSrc="/backgrounds/numerology-bg.webp"
      banner={banner}
      libraryTitle="Library Numerologi"
      libraryDescription="Pelajari Life Path, Master Number 11/22/33, dan siklus angka."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Dedicated 3-Tier Pythagorean Core Board */}
      <OriasNumerologyCoreBoard
        lifePath={lifePathItem}
        personalYear={{
          year: data.currentYear,
          number: data.personalYearNumber,
          label: `Personal Year ${data.personalYearNumber}`,
        }}
        nameTriad={nameTriad}
        birthAnchors={birthAnchors}
      />

      {/* Full Report — Horizontally Slidable Tabs with Dedicated Numerology Components */}
      <section aria-label="Laporan Numerologi" className="space-y-3">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <OriasTabs
            tabs={REPORT_TABS}
            value={reportTab}
            onChange={(next) => setReportTab(next as ReportTabId)}
            size="sm"
            wrap={false}
            className="w-max"
          />
        </div>

        {reportTab === 'birth' && (
          <OriasNumerologyCyclesTimeline
            title="Date of Birth · Cycles, Pinnacles & Challenges"
            coreStats={birthCoreStats}
            lifeCycles={lifeCycles}
            pinnacleChallenges={pinnacleChallenges}
          />
        )}

        {reportTab === 'name' &&
          (data.name ? (
            <OriasNumerologyNameBlueprint
              title="Name Alchemy Blueprint"
              pairs={namePairs}
              sigils={nameSigils}
              karmicDebtNote={nameKarmicDebtNote}
            />
          ) : (
            <OriasEmptyState
              illustration="search"
              title="Data Nama Tidak Tersedia"
              description="Nama profil tidak mengandung huruf alfabet A–Z."
            />
          ))}

        {reportTab === 'planes' &&
          (planeEntries.length > 0 ? (
            <OriasNumerologyPlanesCard
              title="Planes of Expression"
              planes={planeEntries}
            />
          ) : (
            <OriasEmptyState
              illustration="search"
              title="Planes of Expression Tidak Tersedia"
              description="Nama profil tidak mengandung huruf alfabet A–Z."
            />
          ))}

        {reportTab === 'hybrid' &&
          (hybridItems.length > 0 ? (
            <OriasNumerologyHybridCard
              title="Alchemical Synthesis (Hybrid)"
              items={hybridItems}
            />
          ) : (
            <OriasEmptyState
              illustration="search"
              title="Analisis Hybrid Tidak Tersedia"
              description="Nama profil tidak mengandung huruf alfabet A–Z."
            />
          ))}

        {reportTab === 'dominant' && (
          <OriasNumerologyResonanceGrid
            title="Number Resonance Matrix (1–9)"
            entries={resonanceEntries}
            dominantNumber={dominantNumberId}
          />
        )}
      </section>

      {/* Interpretations */}
      <ResultInterpretations interpretations={result.interpretations} idPrefix="numerology" />
    </ResultLayout>
  );
};
