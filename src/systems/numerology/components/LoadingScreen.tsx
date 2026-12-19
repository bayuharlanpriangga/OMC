import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { NumerologyCalculationResult } from '../types';

export interface NumerologyLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: NumerologyCalculationResult;
}

const NUMEROLOGY_PHASES = [
  'Mereduksi tanggal lahir, Pinnacles & Period Cycles...',
  'Mengonversi huruf nama melalui tabel Pythagorean 1–9...',
  'Menghitung empat bidang Planes of Expression...',
  'Menyelaraskan Maturity, Bridge & Rational Thought...',
  'Mengompilasi distribusi persentase angka 1–9...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];
const MASTER_CYCLE = ['9', '11', '22', '33', '7', '1', '3', '6'];

const CX = 180;
const CY = 180;

function digitPos(digit: number, r: number) {
  const stepIndex = digit === 9 ? 0 : digit;
  const deg = stepIndex * 40 - 90;
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

function polar(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

// 3-6-9 Sacred Triad
const TRIAD_POINTS = [9, 3, 6]
  .map((d) => {
    const p = digitPos(d, 118);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

// 1-4-2-8-5-7 Vortex Hexad
const HEXAD_POINTS = [1, 4, 2, 8, 5, 7, 1]
  .map((d) => {
    const p = digitPos(d, 118);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

// Nonagram {9/2} Star Lattice
const NONAGRAM_9_2 = [9, 2, 4, 6, 8, 1, 3, 5, 7]
  .map((d) => {
    const p = digitPos(d, 118);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

// Nonagram {9/4} Deep Interference Star
const NONAGRAM_9_4 = [9, 4, 8, 3, 7, 2, 6, 1, 5]
  .map((d) => {
    const p = digitPos(d, 118);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

// Merkaba (Dual Opposing Triangles) inside core
const MERKABA_UP = [270, 30, 150]
  .map((deg) => {
    const p = polar(deg, 58);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

const MERKABA_DOWN = [90, 210, 330]
  .map((deg) => {
    const p = polar(deg, 58);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

export const NumerologyLoadingScreen: React.FC<NumerologyLoadingScreenProps> = ({
  systemName,
  profile,
  previewData,
}) => {
  const [completedCount, setCompletedCount] = useState(0);
  const [digitTick, setDigitTick] = useState(0);

  useEffect(() => {
    const timers = STAGE_TIMINGS_MS.map((ms, idx) =>
      setTimeout(() => setCompletedCount(idx + 1), ms),
    );
    const digitTimer = setInterval(() => {
      setDigitTick((prev) => (prev + 1) % MASTER_CYCLE.length);
    }, 260);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(digitTimer);
    };
  }, []);

  const topDist = previewData?.numberDistribution
    ? [...previewData.numberDistribution].sort((a, b) => b.percent - a.percent)[0]
    : undefined;

  const spoilerSteps = [
    {
      label: 'Date of Birth',
      value: previewData
        ? `Life Path ${previewData.lifePathNumber.display} · Birth Day ${previewData.birthdayNumber.display}`
        : 'Terkalkulasi',
    },
    {
      label: 'Name',
      value: previewData?.name
        ? `Expr ${previewData.name.expression.display} · Soul ${previewData.name.heartsDesire.display} · Pers ${previewData.name.personality.display}`
        : 'Tanpa huruf nama',
    },
    {
      label: 'Planes of Expression',
      value: previewData?.planesOfExpression
        ? `P ${previewData.planesOfExpression.physical.figure.display} · M ${previewData.planesOfExpression.mental.figure.display} · E ${previewData.planesOfExpression.emotional.figure.display} · I ${previewData.planesOfExpression.intuitive.figure.display}`
        : '—',
    },
    {
      label: 'Hybrid',
      value: previewData?.hybrid
        ? `Maturity ${previewData.hybrid.maturity.display} · Bridge ${previewData.hybrid.lifePathExpressionBridge} · Rational ${previewData.hybrid.rationalThought.display}`
        : '—',
    },
    {
      label: 'Persentation',
      value:
        previewData && previewData.dominantNumbers.length > 0
          ? `Dominan ${previewData.dominantNumbers.join(', ')}${topDist ? ` (${topDist.percent}%)` : ''}`
          : 'Distribusi 1–9 siap',
    },
  ];

  const prismNumber =
    completedCount >= 1 && previewData
      ? String(previewData.lifePathNumber.value)
      : MASTER_CYCLE[digitTick];

  const activeOuterDigit =
    completedCount >= 5 && previewData
      ? previewData.lifePathNumber.base
      : (digitTick % 9) + 1;

  return (
    <OriasPageStage
      pageKey="loading-numerology"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes num-cw-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes num-ccw-med { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes num-trace {
          0% { stroke-dashoffset: 960; opacity: 0.35; }
          50% { stroke-dashoffset: 0; opacity: 0.95; }
          100% { stroke-dashoffset: -960; opacity: 0.35; }
        }
        @keyframes num-prism-breathe { 0%, 100% { transform: scale(0.96); } 50% { transform: scale(1.04); } }
        .num-outer-dial { animation: num-cw-slow 62s linear infinite; transform-origin: 180px 180px; }
        .num-flower-ring { animation: num-ccw-med 44s linear infinite; transform-origin: 180px 180px; }
        .num-merkaba { animation: num-cw-slow 26s linear infinite; transform-origin: 180px 180px; }
        .num-hexad { stroke-dasharray: 960; animation: num-trace 3.6s ease-in-out infinite; }
        .num-triad { stroke-dasharray: 640; animation: num-trace 2.8s ease-in-out infinite; }
        .num-prism-core { animation: num-prism-breathe 2.6s ease-in-out infinite; transform-origin: 180px 180px; }
        @media (prefers-reduced-motion: reduce) {
          .num-outer-dial, .num-flower-ring, .num-merkaba, .num-hexad, .num-triad, .num-prism-core {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Pythagorean Metatron-Enneagram Sacred Geometry Harmonium */}
        <div className="relative mb-4 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-56 w-56 sm:h-64 sm:w-64 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="num-grand-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.16" />
                <stop offset="58%" stopColor="#CA8A04" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={CX} cy={CY} r="174" fill="url(#num-grand-aura)" />

            {/* Layer 1: Outer 72-Division Harmonic Protractor */}
            <g className="num-outer-dial">
              <circle cx={CX} cy={CY} r="170" fill="none" stroke="#4F46E5" strokeOpacity="0.28" strokeWidth="1.1" />
              <circle cx={CX} cy={CY} r="158" fill="none" stroke="#CA8A04" strokeOpacity="0.26" strokeWidth="0.75" strokeDasharray="2 5" />
              {Array.from({ length: 72 }).map((_, i) => {
                const isNinth = i % 8 === 0;
                const p1 = polar(i * 5, isNinth ? 156 : 165);
                const p2 = polar(i * 5, 170);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isNinth ? '#4F46E5' : '#94A3B8'}
                    strokeOpacity={isNinth ? 0.6 : 0.25}
                    strokeWidth={isNinth ? 1.2 : 0.6}
                  />
                );
              })}
            </g>

            {/* Layer 2: Counter-Rotating 9-Fold Sacred Flower-of-Life Harmonic Petals */}
            <g className="num-flower-ring">
              {Array.from({ length: 9 }).map((_, idx) => {
                const p = polar(idx * 40 - 90, 74);
                return (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r="74"
                    fill="none"
                    stroke={idx % 3 === 0 ? '#CA8A04' : '#4F46E5'}
                    strokeOpacity={idx % 3 === 0 ? 0.2 : 0.14}
                    strokeWidth="0.85"
                  />
                );
              })}
            </g>

            {/* Primary Sacred Enneagram Circle */}
            <circle cx={CX} cy={CY} r="118" fill="#FFFFFF" fillOpacity="0.76" stroke="#4F46E5" strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx={CX} cy={CY} r="112" fill="none" stroke="#CA8A04" strokeOpacity="0.22" strokeWidth="0.7" strokeDasharray="3 3" />

            {/* Layer 3: Complete Nonagram {9/2} & {9/4} Interference Star Web */}
            <polygon points={NONAGRAM_9_2} fill="none" stroke="#6366F1" strokeOpacity="0.22" strokeWidth="0.85" />
            <polygon points={NONAGRAM_9_4} fill="none" stroke="#CA8A04" strokeOpacity="0.22" strokeWidth="0.8" />

            {/* Layer 4: 1-4-2-8-5-7 Vortex Hexad + 3-6-9 Golden Triad */}
            <polyline
              points={HEXAD_POINTS}
              fill="none"
              stroke="#4F46E5"
              strokeOpacity="0.74"
              strokeWidth="1.45"
              strokeLinejoin="round"
              className="num-hexad"
            />
            <polygon
              points={TRIAD_POINTS}
              fill="#FEF9C3"
              fillOpacity="0.22"
              stroke="#CA8A04"
              strokeWidth="1.6"
              strokeLinejoin="round"
              className="num-triad"
            />

            {/* Layer 5: Rotating Central Merkaba Star Tetrahedron */}
            <g className="num-merkaba">
              <circle cx={CX} cy={CY} r="62" fill="none" stroke="#4F46E5" strokeOpacity="0.26" strokeWidth="0.9" />
              <polygon points={MERKABA_UP} fill="#EEF2FF" fillOpacity="0.28" stroke="#4F46E5" strokeOpacity="0.52" strokeWidth="1.15" />
              <polygon points={MERKABA_DOWN} fill="#FEF9C3" fillOpacity="0.2" stroke="#CA8A04" strokeOpacity="0.58" strokeWidth="1.15" />
            </g>

            {/* 1 through 9 Precision Vertex Medallions */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
              const p = digitPos(digit, 118);
              const isTriad = digit % 3 === 0;
              const isLit = digit === activeOuterDigit;
              return (
                <g key={digit}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isLit ? 15.5 : 13}
                    fill={isLit ? '#EEF2FF' : '#FFFFFF'}
                    stroke={isLit ? '#4F46E5' : isTriad ? '#CA8A04' : '#CBD5E1'}
                    strokeWidth={isLit ? 1.8 : 1.15}
                  />
                  {isTriad && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="10"
                      fill="none"
                      stroke="#CA8A04"
                      strokeOpacity="0.35"
                      strokeWidth="0.7"
                    />
                  )}
                  <text
                    x={p.x}
                    y={p.y + 0.5}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="12"
                    fontWeight="700"
                    fill={isLit ? '#4338CA' : isTriad ? '#A16207' : '#475569'}
                    className="font-mono"
                  >
                    {digit}
                  </text>
                </g>
              );
            })}

            {/* Layer 6: Central Crystalline Master-Number Diamond Prism */}
            <g className="num-prism-core">
              <polygon
                points={`${CX},${CY - 36} ${CX + 34},${CY} ${CX},${CY + 36} ${CX - 34},${CY}`}
                fill="#FFFFFF"
                stroke="#4F46E5"
                strokeWidth="1.6"
              />
              <polygon
                points={`${CX},${CY - 29} ${CX + 27},${CY} ${CX},${CY + 29} ${CX - 27},${CY}`}
                fill="#EEF2FF"
                fillOpacity="0.82"
                stroke="#CA8A04"
                strokeOpacity="0.6"
                strokeWidth="0.95"
              />
              <text
                x={CX}
                y={CY + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="22"
                fontWeight="700"
                fill="#312E81"
                className="font-mono"
              >
                {prismNumber}
              </text>
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-mono tabular-nums text-[#4F46E5]">
          <span>Pythagorean 1–9</span>
          <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
          <span className="text-[#A16207]">Master 11 · 22 · 33</span>
        </div>

        <h2
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Mereduksi Vibrasi {systemName}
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
            <span className="truncate pr-3">{NUMEROLOGY_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#4F46E5] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#4F46E5]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-[#CA8A04] to-[#6366F1] transition-[width] duration-700 ease-out"
              style={{ width: `${PROGRESS_PCT[completedCount]}%` }}
            />
          </div>
        </div>

        {/* Live Progressive Spoiler Ledger (Date of Birth -> Name -> Planes -> Hybrid -> Persentation) */}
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
                        ? 'text-[#4F46E5]'
                        : isActive
                          ? 'text-[#CA8A04]'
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
                          ? 'text-[#4F46E5]'
                          : 'text-[#94A3B8]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                <span
                  className={`truncate text-right font-mono tabular-nums transition-all duration-500 ${
                    isDone
                      ? 'font-semibold text-[#1A1429] opacity-100 translate-y-0'
                      : isActive
                        ? 'text-[#A16207] opacity-85'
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
