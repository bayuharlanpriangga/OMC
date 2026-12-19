import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { HumanDesignCalculationResult } from '../types';

export interface HumanDesignLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: HumanDesignCalculationResult;
}

const HD_PHASES = [
  'Menghitung gerbang Personality & menarik 88° Solar Arc...',
  'Menentukan Inner Authority & tipe definisi aura...',
  'Memetakan Profile & tema Signature energi...',
  'Mengaktifkan 9 Center & seluruh Channel terdefinisi...',
  'Merangkai empat gerbang Incarnation Cross...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];

// Full circuit pathways mapped inside a 360x360 Rave Mandala coordinate space (center 180,180)
const BODYGRAPH_CHANNELS = [
  // Central Spine: Head -> Ajna -> Throat -> G -> Sacral -> Root
  { x1: 180, y1: 86, x2: 180, y2: 108, stream: 'personality' as const },
  { x1: 175, y1: 86, x2: 175, y2: 108, stream: 'design' as const },
  { x1: 185, y1: 86, x2: 185, y2: 108, stream: 'personality' as const },
  { x1: 180, y1: 128, x2: 180, y2: 148, stream: 'design' as const },
  { x1: 174, y1: 126, x2: 174, y2: 148, stream: 'personality' as const },
  { x1: 186, y1: 126, x2: 186, y2: 148, stream: 'design' as const },
  { x1: 180, y1: 170, x2: 180, y2: 186, stream: 'personality' as const },
  { x1: 180, y1: 214, x2: 180, y2: 226, stream: 'design' as const },
  { x1: 180, y1: 248, x2: 180, y2: 262, stream: 'personality' as const },
  { x1: 174, y1: 248, x2: 174, y2: 262, stream: 'design' as const },
  { x1: 186, y1: 248, x2: 186, y2: 262, stream: 'personality' as const },
  // Integration & Lateral Throat -> Spleen / Solar Plexus
  { x1: 168, y1: 162, x2: 126, y2: 226, stream: 'design' as const },
  { x1: 192, y1: 162, x2: 234, y2: 226, stream: 'personality' as const },
  // G -> Spleen & G -> Heart
  { x1: 168, y1: 204, x2: 132, y2: 228, stream: 'personality' as const },
  { x1: 192, y1: 202, x2: 206, y2: 209, stream: 'design' as const },
  // Heart -> Throat, Spleen & Solar Plexus
  { x1: 206, y1: 202, x2: 192, y2: 168, stream: 'design' as const },
  { x1: 214, y1: 214, x2: 232, y2: 226, stream: 'personality' as const },
  // Sacral <-> Spleen & Sacral <-> Solar Plexus
  { x1: 136, y1: 236, x2: 168, y2: 236, stream: 'design' as const },
  { x1: 192, y1: 236, x2: 224, y2: 236, stream: 'personality' as const },
  // Root <-> Spleen & Root <-> Solar Plexus
  { x1: 130, y1: 246, x2: 168, y2: 270, stream: 'personality' as const },
  { x1: 230, y1: 246, x2: 192, y2: 270, stream: 'design' as const },
  { x1: 134, y1: 242, x2: 168, y2: 265, stream: 'design' as const },
  { x1: 226, y1: 242, x2: 192, y2: 265, stream: 'personality' as const },
];

const CX = 180;
const CY = 180;

function polar(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

export const HumanDesignLoadingScreen: React.FC<HumanDesignLoadingScreenProps> = ({
  systemName,
  profile,
  previewData,
}) => {
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const timers = STAGE_TIMINGS_MS.map((ms, idx) =>
      setTimeout(() => setCompletedCount(idx + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const definedCenterCount = previewData
    ? Object.values(previewData.centers).filter((c) => c.isDefined).length
    : 0;

  const isCenterLit = (id: keyof HumanDesignCalculationResult['centers'], fallbackStep: number) => {
    if (completedCount >= 3 && previewData) {
      return previewData.centers[id]?.isDefined ?? false;
    }
    return completedCount >= fallbackStep;
  };

  const cg = previewData?.crossGates;

  const spoilerSteps = [
    {
      label: 'Type & Strategy',
      value: previewData ? `${previewData.type} · ${previewData.strategy}` : '—',
    },
    {
      label: 'Authority & Definition',
      value: previewData ? `${previewData.authority} · ${previewData.definition}` : '—',
    },
    {
      label: 'Profile & Signature',
      value: previewData ? `${previewData.profile} (${previewData.profileName})` : '—',
    },
    {
      label: 'Centers & Channels',
      value: previewData
        ? `${definedCenterCount}/9 Center · ${previewData.activeChannels.length} Channel Aktif`
        : '—',
    },
    {
      label: 'Incarnation Cross',
      value:
        previewData && cg
          ? `${previewData.crossAngle} · ${cg.personalitySun}/${cg.personalityEarth} | ${cg.designSun}/${cg.designEarth}`
          : '—',
    },
  ];

  return (
    <OriasPageStage
      pageKey="loading-human-design"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes hd-mandala-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes hd-mandala-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes hd-scan {
          0% { transform: translateY(62px); opacity: 0; }
          10% { opacity: 0.95; }
          90% { opacity: 0.95; }
          100% { transform: translateY(292px); opacity: 0; }
        }
        @keyframes hd-flow {
          0% { stroke-dashoffset: 52; }
          100% { stroke-dashoffset: 0; }
        }
        .hd-rave-wheel { animation: hd-mandala-cw 64s linear infinite; transform-origin: 180px 180px; }
        .hd-solar-arc { animation: hd-mandala-ccw 24s linear infinite; transform-origin: 180px 180px; }
        .hd-scan-beam { animation: hd-scan 2.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
        .hd-channel-flow { stroke-dasharray: 6 4; animation: hd-flow 1.3s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hd-rave-wheel, .hd-solar-arc, .hd-scan-beam, .hd-channel-flow { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Rave Mandala 64-Hexagram Wheel + Precision 9-Center BodyGraph */}
        <div className="relative mb-3 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-56 w-56 sm:h-64 sm:w-64 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hd-mandala-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#5227CC" stopOpacity="0.12" />
                <stop offset="60%" stopColor="#DC2626" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hd-laser" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0" />
                <stop offset="25%" stopColor="#DC2626" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="75%" stopColor="#5227CC" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#5227CC" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hd-laser-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#5227CC" stopOpacity="0" />
                <stop offset="50%" stopColor="#5227CC" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle cx={CX} cy={CY} r="174" fill="url(#hd-mandala-glow)" />

            {/* Layer 1: Rotating 64-Gate Rave Mandala with Genuine Micro-Rendered 6-Line Vector Hexagrams */}
            <g className="hd-rave-wheel">
              <circle cx={CX} cy={CY} r="170" fill="none" stroke="#5227CC" strokeOpacity="0.3" strokeWidth="1.1" />
              <circle cx={CX} cy={CY} r="144" fill="none" stroke="#5227CC" strokeOpacity="0.24" strokeWidth="0.9" />
              <circle cx={CX} cy={CY} r="132" fill="none" stroke="#DC2626" strokeOpacity="0.22" strokeWidth="0.7" strokeDasharray="3 3" />

              {Array.from({ length: 64 }).map((_, gateIdx) => {
                const deg = gateIdx * 5.625;
                const isQuarter = gateIdx % 16 === 0;
                const p1 = polar(deg, isQuarter ? 132 : 144);
                const p2 = polar(deg, 170);
                const hexCenter = polar(deg + 2.8125, 157);
                return (
                  <g key={gateIdx}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isQuarter ? '#DC2626' : '#5227CC'}
                      strokeOpacity={isQuarter ? 0.65 : 0.2}
                      strokeWidth={isQuarter ? 1.25 : 0.55}
                    />
                    {/* Authentic 6-bit binary I Ching Hexagram bars (0..63) */}
                    <g transform={`translate(${hexCenter.x} ${hexCenter.y}) rotate(${deg + 2.8125 + 90})`}>
                      {[0, 1, 2, 3, 4, 5].map((bit) => {
                        const isSolid = ((gateIdx >> bit) & 1) === 1;
                        const y = (bit - 2.5) * 1.9;
                        return isSolid ? (
                          <line
                            key={bit}
                            x1="-3.4"
                            y1={y}
                            x2="3.4"
                            y2={y}
                            stroke="#5227CC"
                            strokeOpacity="0.62"
                            strokeWidth="0.85"
                          />
                        ) : (
                          <g key={bit} stroke="#DC2626" strokeOpacity="0.56" strokeWidth="0.85">
                            <line x1="-3.4" y1={y} x2="-0.8" y2={y} />
                            <line x1="0.8" y1={y} x2="3.4" y2={y} />
                          </g>
                        );
                      })}
                    </g>
                  </g>
                );
              })}
            </g>

            {/* Layer 2: Counter-Rotating 88° Solar Arc Orbital Pair (Design Red vs Personality Violet) */}
            <g className="hd-solar-arc">
              <circle cx={CX} cy={CY} r="126" fill="none" stroke="#94A3B8" strokeOpacity="0.28" strokeWidth="0.8" />
              {/* 88-degree Arc Highlight between Design (-88°) and Personality (0°) */}
              <path
                d={`M ${polar(-88, 126).x} ${polar(-88, 126).y} A 126 126 0 0 1 ${polar(0, 126).x} ${polar(0, 126).y}`}
                fill="none"
                stroke="#DC2626"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
              {/* Personality Node (Violet) */}
              <circle cx={polar(0, 126).x} cy={polar(0, 126).y} r="6.5" fill="#FFFFFF" stroke="#5227CC" strokeWidth="1.6" />
              <circle cx={polar(0, 126).x} cy={polar(0, 126).y} r="2.5" fill="#5227CC" />
              <line x1={polar(0, 126).x} y1={polar(0, 126).y} x2={CX} y2={CY} stroke="#5227CC" strokeOpacity="0.22" strokeWidth="0.8" strokeDasharray="3 3" />

              {/* Design Node (-88° Crimson) */}
              <circle cx={polar(-88, 126).x} cy={polar(-88, 126).y} r="6.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" />
              <circle cx={polar(-88, 126).x} cy={polar(-88, 126).y} r="2.5" fill="#DC2626" />
              <line x1={polar(-88, 126).x} y1={polar(-88, 126).y} x2={CX} y2={CY} stroke="#DC2626" strokeOpacity="0.22" strokeWidth="0.8" strokeDasharray="3 3" />
            </g>

            {/* Layer 3: Inner Sacred Aura Vessel & BodyGraph Frame */}
            <circle cx={CX} cy={CY} r="118" fill="#FFFFFF" fillOpacity="0.86" stroke="#5227CC" strokeOpacity="0.18" strokeWidth="1" />
            <path
              d="M180 62 L248 232 L212 292 L148 292 L112 232 Z"
              fill="#F8FAFC"
              fillOpacity="0.72"
              stroke="#CBD5E1"
              strokeWidth="1"
            />

            {/* Layer 4: Multi-Circuit BodyGraph Channels */}
            {BODYGRAPH_CHANNELS.map((ch, idx) => {
              const isLit = (idx + completedCount) % 2 === 0;
              const color = ch.stream === 'design' ? '#DC2626' : '#5227CC';
              return (
                <g key={idx}>
                  <line
                    x1={ch.x1}
                    y1={ch.y1}
                    x2={ch.x2}
                    y2={ch.y2}
                    stroke="#CBD5E1"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  {isLit && (
                    <line
                      x1={ch.x1}
                      y1={ch.y1}
                      x2={ch.x2}
                      y2={ch.y2}
                      stroke={color}
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      className="hd-channel-flow"
                    />
                  )}
                </g>
              );
            })}

            {/* Layer 5: 9 Architectural Centers with Live Real-Chart Definition Reveal */}
            {/* Head */}
            <polygon
              points="180,68 165,91 195,91"
              fill={isCenterLit('head', 1) ? '#FEF3C7' : '#FFFFFF'}
              stroke={isCenterLit('head', 1) ? '#D97706' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* Ajna */}
            <polygon
              points="165,107 195,107 180,130"
              fill={isCenterLit('ajna', 1) ? '#ECFDF5' : '#FFFFFF'}
              stroke={isCenterLit('ajna', 1) ? '#059669' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* Throat */}
            <rect
              x="167"
              y="147"
              width="26"
              height="24"
              rx="3"
              fill={isCenterLit('throat', 2) ? '#FEF3C7' : '#FFFFFF'}
              stroke={isCenterLit('throat', 2) ? '#B45309' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* G Center */}
            <polygon
              points="180,183 196,199 180,215 164,199"
              fill={isCenterLit('g-center', 2) ? '#FEF9C3' : '#FFFFFF'}
              stroke={isCenterLit('g-center', 2) ? '#CA8A04' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* Heart / Ego */}
            <polygon
              points="210,198 200,216 220,216"
              fill={isCenterLit('heart', 3) ? '#FEE2E2' : '#FFFFFF'}
              stroke={isCenterLit('heart', 3) ? '#DC2626' : '#94A3B8'}
              strokeWidth="1.4"
            />
            {/* Spleen */}
            <polygon
              points="116,222 140,236 116,250"
              fill={isCenterLit('spleen', 2) ? '#EDE9FE' : '#FFFFFF'}
              stroke={isCenterLit('spleen', 2) ? '#5227CC' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* Sacral */}
            <rect
              x="167"
              y="224"
              width="26"
              height="24"
              rx="3"
              fill={isCenterLit('sacral', 1) ? '#FEE2E2' : '#FFFFFF'}
              stroke={isCenterLit('sacral', 1) ? '#DC2626' : '#94A3B8'}
              strokeWidth="1.7"
            />
            {/* Solar Plexus */}
            <polygon
              points="244,222 220,236 244,250"
              fill={isCenterLit('solar-plexus', 3) ? '#FFEDD5' : '#FFFFFF'}
              stroke={isCenterLit('solar-plexus', 3) ? '#C2410C' : '#94A3B8'}
              strokeWidth="1.5"
            />
            {/* Root */}
            <rect
              x="167"
              y="261"
              width="26"
              height="23"
              rx="3"
              fill={isCenterLit('root', 4) ? '#EDE9FE' : '#FFFFFF'}
              stroke={isCenterLit('root', 4) ? '#5227CC' : '#94A3B8'}
              strokeWidth="1.5"
            />

            {/* Layer 6: Dual-Spectrum Vertical Neutrino Scanner */}
            <g className="hd-scan-beam">
              <rect x="82" y="-12" width="196" height="24" fill="url(#hd-laser-glow)" />
              <line x1="82" y1="0" x2="278" y2="0" stroke="url(#hd-laser)" strokeWidth="2.2" />
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-3 text-xs font-medium">
          <span className="text-[#DC2626]">Design · 88° Pra-Lahir</span>
          <span className="text-[#CBD5E1]" aria-hidden="true">/</span>
          <span className="text-[#5227CC]">Personality · Saat Lahir</span>
        </div>

        <h2
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Memindai Sirkuit {systemName}
        </h2>

        {profile && (
          <p className="mt-2 text-sm text-[#545A6E]">
            <strong className="font-semibold text-[#1A1429]">{profile.name}</strong>
            <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
            <span>{profile.birthPlace}, {profile.country}</span>
          </p>
        )}

        {/* Synchronized Progress Hairline */}
        <div className="mt-5 w-full max-w-md">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#545A6E] mb-1.5">
            <span className="truncate pr-3">{HD_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#5227CC] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#1A1429]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#DC2626] via-[#7C3AED] to-[#5227CC] transition-[width] duration-700 ease-out"
              style={{ width: `${PROGRESS_PCT[completedCount]}%` }}
            />
          </div>
        </div>

        {/* Live Progressive Spoiler Ledger */}
        <div className="mt-5 w-full max-w-md divide-y divide-[#E2E8F0]/80 border-y border-[#E2E8F0]/80 text-left">
          {spoilerSteps.map((step, idx) => {
            const isDone = idx < completedCount;
            const isActive = idx === completedCount;
            return (
              <div
                key={step.label}
                className="flex items-center justify-between gap-3 py-2.5 text-xs transition-opacity duration-300"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isDone
                        ? 'text-[#5227CC]'
                        : isActive
                          ? 'text-[#DC2626]'
                          : 'text-[#CBD5E1]'
                    }`}
                  >
                    {isDone ? '✓' : isActive ? '◌' : '·'}
                  </span>
                  <span
                    className={`font-medium ${
                      isDone
                        ? 'text-[#1A1429]'
                        : isActive
                          ? 'text-[#5227CC]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                <span
                  className={`truncate text-right font-mono tabular-nums transition-all duration-500 ${
                    isDone
                      ? 'font-semibold text-[#1A1429] opacity-100'
                      : isActive
                        ? 'text-[#DC2626] opacity-85'
                        : 'text-[#CBD5E1] opacity-60'
                  }`}
                >
                  {isDone ? step.value : isActive ? 'Menghitung...' : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </OriasPageStage>
  );
};
