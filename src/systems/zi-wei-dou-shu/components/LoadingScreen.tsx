import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { ZiWeiCalculationResult } from '../types';

export interface ZiWeiLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: ZiWeiCalculationResult;
}

const ZIWEI_PHASES = [
  'Mengonversi tanggal surya ke kalender Lunar & Shi Chen...',
  'Menetapkan Ming Gong (Istana Jiwa) & Wu Xing Ju...',
  'Menempatkan Bintang Kaisar Zi Wei & 14 Bintang Utama...',
  'Menghitung empat transformasi Si Hua (Lu, Quan, Ke, Ji)...',
  'Menyusun 12 Istana Ming Pan & garis San Fang Si Zheng...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];

// Authentic 28 Chinese Lunar Mansions (二十八宿)
const TWENTY_EIGHT_MANSIONS = [
  '角', '亢', '氐', '房', '心', '尾', '箕',
  '斗', '牛', '女', '虛', '危', '室', '壁',
  '奎', '婁', '胃', '昴', '畢', '觜', '參',
  '井', '鬼', '柳', '星', '張', '翼', '軫',
];

const PALACE_CELLS: Array<{ col: number; row: number; hanzi: string; branch: string; name: string }> = [
  { col: 0, row: 3, hanzi: '命', branch: '寅', name: 'Ming' },
  { col: 0, row: 2, hanzi: '兄', branch: '卯', name: 'Xiong' },
  { col: 0, row: 1, hanzi: '夫', branch: '辰', name: 'Fu' },
  { col: 0, row: 0, hanzi: '子', branch: '巳', name: 'Zi' },
  { col: 1, row: 0, hanzi: '財', branch: '午', name: 'Cai' },
  { col: 2, row: 0, hanzi: '疾', branch: '未', name: 'Ji' },
  { col: 3, row: 0, hanzi: '遷', branch: '申', name: 'Qian' },
  { col: 3, row: 1, hanzi: '僕', branch: '酉', name: 'Pu' },
  { col: 3, row: 2, hanzi: '官', branch: '戌', name: 'Guan' },
  { col: 3, row: 3, hanzi: '田', branch: '亥', name: 'Tian' },
  { col: 2, row: 3, hanzi: '福', branch: '子', name: 'Fu De' },
  { col: 1, row: 3, hanzi: '父', branch: '丑', name: 'Fu Mu' },
];

const SI_HUA_ORBIT = [
  { char: '祿', deg: -45, color: '#059669' },
  { char: '權', deg: 45, color: '#D97706' },
  { char: '科', deg: 135, color: '#2563EB' },
  { char: '忌', deg: 225, color: '#DC2626' },
];

// Big Dipper (北斗七星) relative to center (180, 180) inside the 2x2 Imperial Court
const BIG_DIPPER_STARS: Array<[number, number]> = [
  [146, 152],
  [162, 145],
  [178, 149],
  [192, 160],
  [210, 158],
  [214, 174],
  [196, 177],
];

const SI_HUA_TAGS = ['化祿 Lu', '化權 Quan', '化科 Ke', '化忌 Ji'];
const CX = 180;
const CY = 180;

function polar(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

export const ZiWeiLoadingScreen: React.FC<ZiWeiLoadingScreenProps> = ({
  systemName,
  profile,
  previewData,
}) => {
  const [completedCount, setCompletedCount] = useState(0);
  const [activePalace, setActivePalace] = useState(0);

  useEffect(() => {
    const timers = STAGE_TIMINGS_MS.map((ms, idx) =>
      setTimeout(() => setCompletedCount(idx + 1), ms),
    );
    const palaceTimer = setInterval(() => {
      setActivePalace((prev) => (prev + 1) % PALACE_CELLS.length);
    }, 260);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(palaceTimer);
    };
  }, []);

  const gridOrigin = 64;
  const cellSize = 58;

  const cellCenter = (idx: number) => {
    const c = PALACE_CELLS[idx % PALACE_CELLS.length];
    return {
      x: gridOrigin + c.col * cellSize + cellSize / 2,
      y: gridOrigin + c.row * cellSize + cellSize / 2,
    };
  };

  const p0 = cellCenter(activePalace);
  const pTrineA = cellCenter(activePalace + 4);
  const pTrineB = cellCenter(activePalace + 8);
  const pOpp = cellCenter(activePalace + 6);

  const lifePalace = previewData?.palaces.find((p) => p.isLifePalace);
  const travelPalace = previewData?.palaces.find((p) => p.name.includes('Travel'));
  const displayStars =
    lifePalace && lifePalace.majorStars.length > 0
      ? lifePalace.majorStars
      : travelPalace?.majorStars ?? [];
  const lifeStarsText =
    displayStars.length > 0
      ? `${displayStars.map((s) => s.name).join(', ')}${lifePalace?.majorStars.length === 0 ? ' (Pinjam)' : ''}`
      : 'Kong Gong (Istana Kosong)';

  const topSiHua = previewData?.transformationsSummary
    ?.slice(0, 2)
    .map((t) => `${t.type.split(' ')[1]}: ${t.star}`)
    .join(' · ');

  const spoilerSteps = [
    {
      label: 'Kalender Lunar',
      value: previewData?.lunarBirthDate ?? '—',
    },
    {
      label: 'Ming Gong & Biro',
      value: previewData
        ? `Cabang ${previewData.lifePalaceBranch} · ${previewData.elementBureau}`
        : '—',
    },
    {
      label: 'Bintang Ming Gong',
      value: previewData ? lifeStarsText : '—',
    },
    {
      label: 'Transformasi Si Hua',
      value: topSiHua || (previewData ? `${previewData.transformationsSummary.length} Transformasi` : '—'),
    },
    {
      label: 'Shen Gong & 12 Istana',
      value: previewData
        ? `Shen Gong di ${previewData.bodyPalaceBranch} · 12 Istana Siap`
        : '—',
    },
  ];

  const dipperPath = BIG_DIPPER_STARS.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');

  return (
    <OriasPageStage
      pageKey="loading-ziwei"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes zw-mansions-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes zw-dipper-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes zw-sihua-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes zw-star-pulse { 0%, 100% { opacity: 0.82; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1.06); } }
        .zw-mansions { animation: zw-mansions-cw 64s linear infinite; transform-origin: 180px 180px; }
        .zw-dipper { animation: zw-dipper-ccw 28s linear infinite; transform-origin: 180px 180px; }
        .zw-sihua { animation: zw-sihua-cw 20s linear infinite; transform-origin: 180px 180px; }
        .zw-emperor-glow { animation: zw-star-pulse 2.2s ease-in-out infinite; transform-origin: 180px 180px; }
        @media (prefers-reduced-motion: reduce) {
          .zw-mansions, .zw-dipper, .zw-sihua, .zw-emperor-glow { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Imperial 28-Mansion Celestial Astrolabe + 4x4 Ming Pan + Big Dipper Court */}
        <div className="relative mb-3 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-56 w-56 sm:h-64 sm:w-64 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="zw-imperial-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.16" />
                <stop offset="60%" stopColor="#D97706" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={CX} cy={CY} r="174" fill="url(#zw-imperial-aura)" />

            {/* Layer 1: Rotating 28 Lunar Mansions (二十八宿) Outer Celestial Wheel */}
            <g className="zw-mansions">
              <circle cx={CX} cy={CY} r="171" fill="none" stroke="#6D28D9" strokeOpacity="0.28" strokeWidth="1.1" />
              <circle cx={CX} cy={CY} r="151" fill="none" stroke="#D97706" strokeOpacity="0.3" strokeWidth="0.9" strokeDasharray="3 4" />
              {Array.from({ length: 112 }).map((_, i) => {
                const isMansion = i % 4 === 0;
                const deg = (i * 360) / 112;
                const p1 = polar(deg, isMansion ? 151 : 165);
                const p2 = polar(deg, 171);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isMansion ? '#6D28D9' : '#D97706'}
                    strokeOpacity={isMansion ? 0.36 : 0.24}
                    strokeWidth={isMansion ? 0.85 : 0.55}
                  />
                );
              })}
              {TWENTY_EIGHT_MANSIONS.map((mansion, idx) => {
                const deg = (idx * 360) / 28 - 90 + 360 / 56;
                const p = polar(deg, 160.5);
                return (
                  <text
                    key={`${mansion}-${idx}`}
                    x={p.x}
                    y={p.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#5B21B6"
                    fillOpacity="0.72"
                    transform={`rotate(${deg + 90} ${p.x} ${p.y})`}
                  >
                    {mansion}
                  </text>
                );
              })}
            </g>

            {/* Layer 2: Architectural 4x4 Imperial Ming Pan Palace Frame */}
            <rect
              x="58"
              y="58"
              width="244"
              height="244"
              rx="14"
              fill="#FFFFFF"
              fillOpacity="0.92"
              stroke="#6D28D9"
              strokeOpacity="0.35"
              strokeWidth="1.35"
            />
            <rect
              x="61"
              y="61"
              width="238"
              height="238"
              rx="11"
              fill="none"
              stroke="#D97706"
              strokeOpacity="0.3"
              strokeWidth="0.75"
            />

            {/* Central 2x2 Imperial Star Court */}
            <rect
              x="122"
              y="122"
              width="116"
              height="116"
              rx="8"
              fill="url(#zw-imperial-aura)"
              stroke="#D97706"
              strokeOpacity="0.38"
              strokeWidth="1"
            />

            {/* 12 Perimeter Ming Pan Palaces with Branch Corners */}
            {PALACE_CELLS.map((cell, idx) => {
              const x = gridOrigin + cell.col * cellSize;
              const y = gridOrigin + cell.row * cellSize;
              const isPrimary = idx === activePalace;
              const isHarmonic =
                idx === (activePalace + 4) % 12 ||
                idx === (activePalace + 8) % 12 ||
                idx === (activePalace + 6) % 12;

              return (
                <g key={cell.hanzi}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={cellSize - 4}
                    height={cellSize - 4}
                    rx="6"
                    fill={isPrimary ? '#F5F3FF' : isHarmonic ? '#FFFBEB' : '#FFFFFF'}
                    stroke={isPrimary ? '#6D28D9' : isHarmonic ? '#D97706' : '#E2E8F0'}
                    strokeWidth={isPrimary ? 1.55 : 0.95}
                  />
                  {/* Corner Earthly Branch Micro-Glyph */}
                  <text
                    x={x + 9}
                    y={y + 11}
                    fontSize="7"
                    fontWeight="600"
                    fill={isPrimary ? '#D97706' : '#94A3B8'}
                  >
                    {cell.branch}
                  </text>
                  <text
                    x={x + cellSize / 2}
                    y={y + 26}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="14"
                    fontWeight="700"
                    fill={isPrimary ? '#6D28D9' : isHarmonic ? '#B45309' : '#334155'}
                  >
                    {cell.hanzi}
                  </text>
                  <text
                    x={x + cellSize / 2}
                    y={y + 44}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="7.2"
                    fontWeight="500"
                    fill={isPrimary ? '#6D28D9' : '#94A3B8'}
                  >
                    {cell.name}
                  </text>
                </g>
              );
            })}

            {/* Layer 3: San Fang Si Zheng (三方四正) Imperial Sightlines */}
            <g opacity="0.62">
              <polygon
                points={`${p0.x},${p0.y} ${pTrineA.x},${pTrineA.y} ${pTrineB.x},${pTrineB.y}`}
                fill="#6D28D9"
                fillOpacity="0.04"
                stroke="#6D28D9"
                strokeWidth="1.1"
                strokeDasharray="4 3"
              />
              <line x1={p0.x} y1={p0.y} x2={pOpp.x} y2={pOpp.y} stroke="#D97706" strokeWidth="1.2" />
            </g>

            {/* Layer 4: Rotating Big Dipper (北斗七星) inside the Central Court */}
            <g className="zw-dipper">
              <path
                d={dipperPath}
                fill="none"
                stroke="#6D28D9"
                strokeOpacity="0.48"
                strokeWidth="1"
              />
              {BIG_DIPPER_STARS.map(([sx, sy], i) => (
                <g key={i}>
                  <circle cx={sx} cy={sy} r="3.8" fill="#D97706" fillOpacity="0.18" />
                  <circle cx={sx} cy={sy} r="1.8" fill="#6D28D9" />
                </g>
              ))}
            </g>

            {/* Layer 5: Orbiting Si Hua (祿 權 科 忌) Transformation Nodes */}
            <g className="zw-sihua">
              <circle cx={CX} cy={CY} r="44" fill="none" stroke="#6D28D9" strokeOpacity="0.22" strokeWidth="0.85" strokeDasharray="2 3" />
              {SI_HUA_ORBIT.map((node) => {
                const p = polar(node.deg, 44);
                return (
                  <g key={node.char}>
                    <circle cx={p.x} cy={p.y} r="8.5" fill="#FFFFFF" stroke={node.color} strokeWidth="1.15" />
                    <text
                      x={p.x}
                      y={p.y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="8.5"
                      fontWeight="700"
                      fill={node.color}
                    >
                      {node.char}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Layer 6: Blazing 16-Ray Purple Emperor Polar Star (紫微) */}
            <g className="zw-emperor-glow">
              {Array.from({ length: 16 }).map((_, i) => {
                const rOut = i % 4 === 0 ? 34 : i % 2 === 0 ? 27 : 22;
                const p = polar(i * 22.5, rOut);
                return (
                  <line
                    key={i}
                    x1={CX}
                    y1={CY}
                    x2={p.x}
                    y2={p.y}
                    stroke={i % 2 === 0 ? '#D97706' : '#6D28D9'}
                    strokeOpacity={i % 4 === 0 ? 0.65 : 0.35}
                    strokeWidth={i % 4 === 0 ? 1.2 : 0.75}
                  />
                );
              })}
              <circle cx={CX} cy={CY} r="22" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.5" />
              <circle cx={CX} cy={CY} r="18" fill="none" stroke="#D97706" strokeOpacity="0.5" strokeWidth="0.8" />
              <text
                x={CX}
                y={CY + 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="13"
                fontWeight="700"
                fill="#5B21B6"
              >
                紫微
              </text>
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#6D28D9]">
          {SI_HUA_TAGS.map((tag, idx) => (
            <React.Fragment key={tag}>
              {idx > 0 && <span className="text-[#CBD5E1]" aria-hidden="true">·</span>}
              <span className={idx === completedCount % 4 ? 'font-semibold text-[#B45309]' : 'opacity-65'}>
                {tag}
              </span>
            </React.Fragment>
          ))}
        </div>

        <h2
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Menata 12 Istana {systemName}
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
            <span className="truncate pr-3">{ZIWEI_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#6D28D9] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#6D28D9]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#D97706] to-[#7C3AED] transition-[width] duration-700 ease-out"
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
                        ? 'text-[#6D28D9]'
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
                          ? 'text-[#6D28D9]'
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
