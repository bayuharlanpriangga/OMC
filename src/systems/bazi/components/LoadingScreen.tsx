import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { BaZiCalculationResult } from '../types';

export interface BaZiLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: BaZiCalculationResult;
}

const BAZI_PHASES = [
  'Mengkalibrasi True Solar Time & transisi Jie Qi...',
  'Menyusun Empat Pilar (Si Zhu) & menentukan Day Master...',
  'Menghitung keseimbangan Wu Xing & kekuatan Qi...',
  'Memetakan distribusi Ten Gods (Shi Shen)...',
  'Mendeteksi Shen Sha & interaksi antar pilar...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];

// Authentic 24 Mountains (二十四山) on Imperial Luo Pan
const TWENTY_FOUR_MOUNTAINS = [
  '子', '癸', '丑', '艮', '寅', '甲',
  '卯', '乙', '辰', '巽', '巳', '丙',
  '午', '丁', '未', '坤', '申', '庚',
  '酉', '辛', '戌', '乾', '亥', '壬',
];

const TEN_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// Early Heaven Bagua Trigrams as pure vector bars (1 = Yang solid, 0 = Yin broken, top -> bottom)
const BAGUA_TRIGRAMS: Array<{ deg: number; lines: [number, number, number] }> = [
  { deg: -90, lines: [1, 1, 1] }, // Qian
  { deg: -45, lines: [0, 1, 1] }, // Dui
  { deg: 0, lines: [1, 0, 1] },   // Li
  { deg: 45, lines: [0, 0, 1] },  // Zhen
  { deg: 90, lines: [1, 1, 0] },  // Xun
  { deg: 135, lines: [0, 1, 0] }, // Kan
  { deg: 180, lines: [1, 0, 0] }, // Gen
  { deg: 225, lines: [0, 0, 0] }, // Kun
];

const WU_XING_NODES = [
  { char: '木', angle: -90, color: '#15803D', bg: '#F0FDF4' },
  { char: '火', angle: -18, color: '#C2410C', bg: '#FFF7ED' },
  { char: '土', angle: 54, color: '#B45309', bg: '#FFFBEB' },
  { char: '金', angle: 126, color: '#475569', bg: '#F8FAFC' },
  { char: '水', angle: 198, color: '#1D4ED8', bg: '#EFF6FF' },
];

const CX = 180;
const CY = 180;

function polar(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

export const BaZiLoadingScreen: React.FC<BaZiLoadingScreenProps> = ({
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

  const pillarTiles = [
    {
      fallback: '年',
      label: 'Tahun',
      value:
        previewData?.pillars.year.heavenlyStem && previewData.pillars.year.earthlyBranch
          ? `${previewData.pillars.year.heavenlyStem.chinese}${previewData.pillars.year.earthlyBranch.chinese}`
          : '年',
    },
    {
      fallback: '月',
      label: 'Bulan',
      value:
        previewData?.pillars.month.heavenlyStem && previewData.pillars.month.earthlyBranch
          ? `${previewData.pillars.month.heavenlyStem.chinese}${previewData.pillars.month.earthlyBranch.chinese}`
          : '月',
    },
    {
      fallback: '日',
      label: 'Hari',
      value:
        previewData?.pillars.day.heavenlyStem && previewData.pillars.day.earthlyBranch
          ? `${previewData.pillars.day.heavenlyStem.chinese}${previewData.pillars.day.earthlyBranch.chinese}`
          : '日',
    },
    {
      fallback: '時',
      label: 'Jam',
      value:
        previewData?.pillars.hour.heavenlyStem && previewData.pillars.hour.earthlyBranch
          ? `${previewData.pillars.hour.heavenlyStem.chinese}${previewData.pillars.hour.earthlyBranch.chinese}`
          : previewData && !previewData.hasHourPillar
            ? '—'
            : '時',
    },
  ];

  const dm = previewData?.dayMaster;
  const meta = previewData?.calculationMeta;
  const domTenGod = previewData?.dominantTenGod;

  const spoilerSteps = [
    {
      label: 'Solar Time & Jie Qi',
      value: meta
        ? `${meta.trueSolarTimeFormatted || meta.civilTimeFormatted} · ${meta.solarTermName} (${meta.solarTermChinese})`
        : 'Terkalibrasi',
    },
    {
      label: 'Day Master',
      value: dm ? `${dm.name} (${dm.chinese}) · ${dm.yinYang} ${dm.element}` : '—',
    },
    {
      label: 'Wu Xing & Kekuatan',
      value: previewData
        ? `${previewData.dayMasterStrength} (${meta?.supportRatioPercent ?? 0}%) · ${previewData.favorableElements.join(', ')}`
        : '—',
    },
    {
      label: 'Ten Gods',
      value: domTenGod
        ? `${domTenGod.name} (${domTenGod.chinese}) · ${domTenGod.percentage}%`
        : 'Distribusi 10 Dewa siap',
    },
    {
      label: 'Shen Sha & Interaksi',
      value: previewData
        ? `${previewData.shenSha.length} Bintang · ${previewData.interactions.length} Interaksi`
        : '—',
    },
  ];

  const shengPentagon = WU_XING_NODES.map((n) => {
    const p = polar(n.angle, 64);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  // Ke (Controlling) Star: Wood->Earth->Water->Fire->Metal->Wood (indices 0,2,4,1,3)
  const kePentagram = [0, 2, 4, 1, 3]
    .map((idx) => {
      const p = polar(WU_XING_NODES[idx].angle, 64);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const baguaOctagon = Array.from({ length: 8 })
    .map((_, i) => {
      const p = polar(i * 45 - 67.5, 114);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <OriasPageStage
      pageKey="loading-bazi"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes bazi-cw-outer { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes bazi-ccw-mid { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes bazi-cw-inner { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes bazi-needle {
          0%, 100% { transform: rotate(-16deg); }
          50% { transform: rotate(19deg); }
        }
        @keyframes bazi-ke-flow {
          0% { stroke-dashoffset: 380; opacity: 0.35; }
          50% { stroke-dashoffset: 0; opacity: 0.9; }
          100% { stroke-dashoffset: -380; opacity: 0.35; }
        }
        .bazi-ring-24 { animation: bazi-cw-outer 52s linear infinite; transform-origin: 180px 180px; }
        .bazi-ring-stems { animation: bazi-ccw-mid 34s linear infinite; transform-origin: 180px 180px; }
        .bazi-ring-wuxing { animation: bazi-cw-inner 22s linear infinite; transform-origin: 180px 180px; }
        .bazi-needle-osc { animation: bazi-needle 4.8s ease-in-out infinite; transform-origin: 180px 180px; }
        .bazi-ke-star { stroke-dasharray: 380; animation: bazi-ke-flow 4.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .bazi-ring-24, .bazi-ring-stems, .bazi-ring-wuxing, .bazi-needle-osc, .bazi-ke-star {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Imperial Master Luo Pan Geomantic Compass */}
        <div className="relative mb-3 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-52 w-52 sm:h-60 sm:w-60 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="bazi-grand-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.18" />
                <stop offset="58%" stopColor="#C2410C" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={CX} cy={CY} r="172" fill="url(#bazi-grand-glow)" />

            {/* Layer 1: Outer 72-Division Feng Shui Degree Dial + 24 Mountains (二十四山) */}
            <g className="bazi-ring-24">
              <circle cx={CX} cy={CY} r="168" fill="#FFFFFF" fillOpacity="0.55" stroke="#92400E" strokeOpacity="0.38" strokeWidth="1.3" />
              <circle cx={CX} cy={CY} r="162" fill="none" stroke="#B45309" strokeOpacity="0.24" strokeWidth="0.7" />
              <circle cx={CX} cy={CY} r="141" fill="none" stroke="#92400E" strokeOpacity="0.32" strokeWidth="1" />
              {Array.from({ length: 72 }).map((_, i) => {
                const isMountain = i % 3 === 0;
                const p1 = polar(i * 5, isMountain ? 141 : 162);
                const p2 = polar(i * 5, 168);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#92400E"
                    strokeOpacity={isMountain ? 0.42 : 0.22}
                    strokeWidth={isMountain ? 0.9 : 0.55}
                  />
                );
              })}
              {TWENTY_FOUR_MOUNTAINS.map((char, idx) => {
                const deg = idx * 15 - 90 + 7.5;
                const p = polar(deg, 151.5);
                return (
                  <text
                    key={`${char}-${idx}`}
                    x={p.x}
                    y={p.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={idx % 2 === 0 ? '#78350F' : '#C2410C'}
                    fillOpacity="0.86"
                    transform={`rotate(${deg + 90} ${p.x} ${p.y})`}
                  >
                    {char}
                  </text>
                );
              })}
            </g>

            {/* Layer 2: Counter-Rotating 10 Heavenly Stems (十天干) Ring */}
            <g className="bazi-ring-stems">
              <circle cx={CX} cy={CY} r="137" fill="none" stroke="#D97706" strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx={CX} cy={CY} r="118" fill="none" stroke="#B45309" strokeOpacity="0.3" strokeWidth="1" />
              {TEN_STEMS.map((stem, idx) => {
                const deg = idx * 36 - 90;
                const p = polar(deg, 127.5);
                return (
                  <g key={stem}>
                    <circle cx={p.x} cy={p.y} r="7.5" fill="#FFFBEB" stroke="#D97706" strokeOpacity="0.45" strokeWidth="0.8" />
                    <text
                      x={p.x}
                      y={p.y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9"
                      fontWeight="700"
                      fill="#92400E"
                    >
                      {stem}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Layer 3: Fixed Authentic Early-Heaven Bagua Octagon (Pure Vector Trigrams!) */}
            <g>
              <polygon
                points={baguaOctagon}
                fill="#FFFFFF"
                fillOpacity="0.82"
                stroke="#B45309"
                strokeOpacity="0.42"
                strokeWidth="1.2"
              />
              {BAGUA_TRIGRAMS.map((tri) => {
                const center = polar(tri.deg, 96);
                return (
                  <g
                    key={tri.deg}
                    transform={`translate(${center.x} ${center.y}) rotate(${tri.deg + 90})`}
                  >
                    {tri.lines.map((isYang, lineIdx) => {
                      const y = (lineIdx - 1) * 4.2;
                      return isYang ? (
                        <rect
                          key={lineIdx}
                          x="-9"
                          y={y - 1.1}
                          width="18"
                          height="2.2"
                          rx="0.6"
                          fill="#78350F"
                          fillOpacity="0.82"
                        />
                      ) : (
                        <g key={lineIdx}>
                          <rect x="-9" y={y - 1.1} width="7.4" height="2.2" rx="0.6" fill="#C2410C" fillOpacity="0.8" />
                          <rect x="1.6" y={y - 1.1} width="7.4" height="2.2" rx="0.6" fill="#C2410C" fillOpacity="0.8" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </g>

            {/* Layer 4: Wu Xing Generating Pentagon (Sheng) + Controlling Pentagram (Ke) */}
            <g className="bazi-ring-wuxing">
              <circle cx={CX} cy={CY} r="79" fill="none" stroke="#C2410C" strokeOpacity="0.22" strokeWidth="0.9" />
              <polygon points={shengPentagon} fill="#FFF7ED" fillOpacity="0.32" stroke="#D97706" strokeOpacity="0.52" strokeWidth="1.15" />
              <polygon
                points={kePentagram}
                fill="none"
                stroke="#C2410C"
                strokeOpacity="0.58"
                strokeWidth="1"
                className="bazi-ke-star"
              />
              {WU_XING_NODES.map((node) => {
                const p = polar(node.angle, 64);
                return (
                  <g key={node.char}>
                    <circle cx={p.x} cy={p.y} r="13.5" fill={node.bg} stroke={node.color} strokeWidth="1.4" />
                    <text
                      x={p.x}
                      y={p.y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="11.5"
                      fontWeight="700"
                      fill={node.color}
                    >
                      {node.char}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Layer 5: Tian Xin Shi Dao (Red Heaven-Thread Crosshair) */}
            <g stroke="#DC2626" strokeOpacity="0.4" strokeWidth="0.85">
              <line x1={CX} y1="6" x2={CX} y2="354" />
              <line x1="6" y1={CY} x2="354" y2={CY} />
            </g>

            {/* Layer 6: Taiji Core + Oscillating Brass Magnetic Needle */}
            <g>
              <circle cx={CX} cy={CY} r="27" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.5" />
              <circle cx={CX} cy={CY} r="23" fill="none" stroke="#D97706" strokeOpacity="0.45" strokeWidth="0.8" />
              <path
                d={`M${CX} ${CY - 20} A20 20 0 0 1 ${CX} ${CY + 20} A10 10 0 0 1 ${CX} ${CY} A10 10 0 0 0 ${CX} ${CY - 20} Z`}
                fill="#1A1429"
              />
              <circle cx={CX} cy={CY - 10} r="3" fill="#FFFFFF" />
              <circle cx={CX} cy={CY + 10} r="3" fill="#1A1429" />
            </g>
            <g className="bazi-needle-osc">
              <polygon points={`${CX},${CY - 38} ${CX + 3.2},${CY} ${CX - 3.2},${CY}`} fill="#DC2626" fillOpacity="0.88" />
              <polygon points={`${CX},${CY + 38} ${CX + 3.2},${CY} ${CX - 3.2},${CY}`} fill="#475569" fillOpacity="0.72" />
              <circle cx={CX} cy={CY} r="3.2" fill="#D97706" stroke="#FFFFFF" strokeWidth="1" />
            </g>
          </svg>
        </div>

        <p className="text-xs font-medium tracking-widest text-[#B45309]">
          四柱推命 · Si Zhu BaZi
        </p>
        <h2
          className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Menyusun Empat Pilar {systemName}
        </h2>

        {profile && (
          <p className="mt-2 text-sm text-[#545A6E]">
            <strong className="font-semibold text-[#1A1429]">{profile.name}</strong>
            <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">·</span>
            <span>{profile.birthPlace}, {profile.country}</span>
          </p>
        )}

        {/* 4 Sequential Real-Hanzi Pillar Tiles */}
        <div className="mt-4 grid grid-cols-4 gap-2 w-full max-w-md">
          {pillarTiles.map((pillar, idx) => {
            const isRevealed = completedCount > idx && !!previewData;
            const isCalculating = completedCount === idx;
            return (
              <div
                key={pillar.label}
                className={`flex flex-col items-center justify-center rounded-xl border py-2 transition-all duration-300 ${
                  isRevealed
                    ? 'border-[#C2410C]/45 bg-[#FFF7ED]/90'
                    : isCalculating
                      ? 'border-[#D97706]/40 bg-white'
                      : 'border-[#E2E8F0] bg-white/60 opacity-60'
                }`}
              >
                <span
                  className={`text-base font-bold leading-none ${
                    isRevealed ? 'text-[#C2410C]' : 'text-[#1A1429]'
                  }`}
                >
                  {isRevealed ? pillar.value : pillar.fallback}
                </span>
                <span className="mt-1 text-[11px] font-medium text-[#545A6E]">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Synchronized Progress Hairline */}
        <div className="mt-5 w-full max-w-md">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#545A6E] mb-1.5">
            <span className="truncate pr-3">{BAZI_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#C2410C] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#B45309]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D97706] via-[#C2410C] to-[#F59E0B] transition-[width] duration-700 ease-out"
              style={{ width: `${PROGRESS_PCT[completedCount]}%` }}
            />
          </div>
        </div>

        {/* Live Progressive Spoiler Ledger */}
        <div className="mt-4 w-full max-w-md divide-y divide-[#E2E8F0]/80 border-y border-[#E2E8F0]/80 text-left">
          {spoilerSteps.map((step, idx) => {
            const isDone = idx < completedCount;
            const isActive = idx === completedCount;
            return (
              <div
                key={step.label}
                className="flex items-center justify-between gap-3 py-2 text-xs transition-opacity duration-300"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isDone
                        ? 'text-[#C2410C]'
                        : isActive
                          ? 'text-[#D97706]'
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
                          ? 'text-[#B45309]'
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
                        ? 'text-[#B45309] opacity-85'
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
