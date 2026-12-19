import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { TzolkinCalculationResult } from '../types';

export interface TzolkinLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: TzolkinCalculationResult;
}

const TZOLKIN_PHASES = [
  'Menghitung resonansi kalender suci siklus 260 Kin...',
  'Menyelaraskan roda 13 Galactic Tones & 20 Solar Seals...',
  'Memetakan Oracle Cross (Guide, Analog, Antipode, Occult)...',
  'Menentukan Wavespell 13-hari & posisi galaktik...',
  'Mengidentifikasi Castle & arah mata angin Maya...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];

const SEAL_DIRECTIONS = [
  { color: '#DC2626', label: 'Timur' },
  { color: '#64748B', label: 'Utara' },
  { color: '#2563EB', label: 'Barat' },
  { color: '#D97706', label: 'Selatan' },
];

function buildGearPath(
  cx: number,
  cy: number,
  teeth: number,
  innerR: number,
  outerR: number,
): string {
  const step = (Math.PI * 2) / teeth;
  const parts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.8;
    const p = (r: number, a: number) =>
      `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`;
    parts.push(`${i === 0 ? 'M' : 'L'}${p(innerR, a0)}`);
    parts.push(`L${p(innerR, a1)}`);
    parts.push(`L${p(outerR, a2)}`);
    parts.push(`L${p(outerR, a3)}`);
    parts.push(`L${p(innerR, a4)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

// Geometrically meshed 3-gear coordinates in 360x270 canvas:
// Left 13-Tooth Gear: center (104, 146), pitchR = 60 -> outer 68, inner 54
// Right 20-Tooth Gear: center (244, 146), pitchR = 80 -> outer 88, inner 74 (distance = 140 = 60 + 80!)
// Top 7-Tooth Harmonic Escapement Pinion: center (149, 61), pitchR = 36 -> outer 42, inner 31 (meshes cleanly above bridge!)
const TONE_GEAR_PATH = buildGearPath(104, 146, 13, 54, 67);
const SEAL_GEAR_PATH = buildGearPath(244, 146, 20, 74, 86);
const PINION_GEAR_PATH = buildGearPath(154, 58, 9, 25, 34);

/** Pure SVG Mayan Bar-and-Dot numeral (1..13): bar = 5, dot = 1 */
const MayaBarDot: React.FC<{ value: number; color: string }> = ({ value, color }) => {
  const bars = Math.floor(value / 5);
  const dots = value % 5;
  return (
    <g fill={color}>
      {Array.from({ length: dots }).map((_, i) => {
        const x = (i - (dots - 1) / 2) * 3.1;
        return <circle key={`d-${i}`} cx={x} cy={-3.2} r="1.15" />;
      })}
      {Array.from({ length: bars }).map((_, b) => (
        <rect
          key={`b-${b}`}
          x="-5.2"
          y={-0.6 + b * 2.7}
          width="10.4"
          height="1.6"
          rx="0.7"
        />
      ))}
    </g>
  );
};

export const TzolkinLoadingScreen: React.FC<TzolkinLoadingScreenProps> = ({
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

  const kin = previewData?.destinyKin;
  const oracle = previewData?.oracle;

  const spoilerSteps = [
    {
      label: 'Destiny Kin',
      value: kin
        ? `Kin ${kin.kinNumber} · ${kin.seal.color} ${kin.tone.name} ${kin.seal.name}`
        : '—',
    },
    {
      label: 'Seal & Tone',
      value: kin
        ? `${kin.seal.mayaName} · Tone ${kin.tone.number} (${kin.tone.creativePower})`
        : '—',
    },
    {
      label: 'Oracle Cross',
      value: oracle
        ? `Guide ${oracle.guide.name} · Analog ${oracle.analog.name}`
        : '—',
    },
    {
      label: 'Wavespell',
      value: previewData
        ? `${previewData.wavespellSeal.name} · Hari ${previewData.wavespellDay}/13`
        : '—',
    },
    {
      label: 'Castle & Arah',
      value: previewData ? `${previewData.castle} · ${previewData.colorDirection}` : '—',
    },
  ];

  const toneHubText = completedCount >= 2 && kin ? String(kin.tone.number) : '13';
  const sealHubText = completedCount >= 2 && kin ? String(kin.seal.number) : '20';

  return (
    <OriasPageStage
      pageKey="loading-tzolkin"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes tz-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes tz-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes tz-lock { 0%, 100% { opacity: 0.65; transform: scale(0.92); } 50% { opacity: 1; transform: scale(1.16); } }
        @keyframes tz-pendulum {
          0%, 100% { transform: rotate(-18deg); }
          50% { transform: rotate(18deg); }
        }
        /* Synchronized mechanical gear ratios: 13s CW, 20s CCW, 9s CCW */
        .tz-gear-13 { animation: tz-cw 13s linear infinite; transform-origin: 104px 146px; }
        .tz-gear-20 { animation: tz-ccw 20s linear infinite; transform-origin: 244px 146px; }
        .tz-gear-pinion { animation: tz-ccw 9s linear infinite; transform-origin: 154px 58px; }
        .tz-outer-52 { animation: tz-cw 72s linear infinite; transform-origin: 180px 146px; }
        .tz-mesh-spark { animation: tz-lock 1.4s ease-in-out infinite; transform-origin: 164px 146px; }
        .tz-solar-arm { animation: tz-pendulum 4.2s ease-in-out infinite; transform-origin: 154px 58px; }
        @media (prefers-reduced-motion: reduce) {
          .tz-gear-13, .tz-gear-20, .tz-gear-pinion, .tz-outer-52, .tz-mesh-spark, .tz-solar-arm {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Grand 3-Gear Interlocking Mayan Calendar Clockwork (13 x 20 x 9 Escapement) */}
        <div className="relative mb-3 flex items-center justify-center">
          <svg
            viewBox="0 0 360 264"
            className="h-48 w-64 sm:h-56 sm:w-76 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="tz-grand-aura" cx="50%" cy="54%" r="50%">
                <stop offset="0%" stopColor="#0F766E" stopOpacity="0.15" />
                <stop offset="58%" stopColor="#D97706" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="180" cy="144" rx="168" ry="116" fill="url(#tz-grand-aura)" />

            {/* Layer 1: Subtle 52-Division Calendar-Round Architectural Backdrop Ring */}
            <g className="tz-outer-52" opacity="0.52">
              <circle cx="180" cy="146" r="112" fill="none" stroke="#0F766E" strokeOpacity="0.22" strokeWidth="0.9" strokeDasharray="3 4" />
              {Array.from({ length: 52 }).map((_, i) => {
                const rad = ((i * 360) / 52 * Math.PI) / 180;
                const isMajor = i % 13 === 0;
                const r1 = isMajor ? 104 : 109;
                return (
                  <line
                    key={i}
                    x1={180 + Math.cos(rad) * r1}
                    y1={146 + Math.sin(rad) * r1}
                    x2={180 + Math.cos(rad) * 116}
                    y2={146 + Math.sin(rad) * 116}
                    stroke={isMajor ? '#D97706' : '#0F766E'}
                    strokeWidth={isMajor ? 1.4 : 0.65}
                  />
                );
              })}
            </g>

            {/* Connecting Horological Brass Bridge Plate */}
            <path
              d="M104 146 L154 58 L244 146 Z"
              fill="none"
              stroke="#B45309"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="5 3"
            />
            <line x1="104" y1="146" x2="244" y2="146" stroke="#0F766E" strokeOpacity="0.22" strokeWidth="1" />

            {/* Layer 2: Top Auxiliary 9-Tooth Escapement Pinion + Oscillating Solar Alignment Needle */}
            <g className="tz-gear-pinion">
              <path
                d={PINION_GEAR_PATH}
                fill="#FFFFFF"
                fillOpacity="0.94"
                stroke="#0F766E"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <circle cx="154" cy="58" r="18" fill="none" stroke="#D97706" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="2 3" />
              {[0, 120, 240].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={154 + Math.cos(rad) * 7}
                    y1={58 + Math.sin(rad) * 7}
                    x2={154 + Math.cos(rad) * 23}
                    y2={58 + Math.sin(rad) * 23}
                    stroke="#0F766E"
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                  />
                );
              })}
              <circle cx="154" cy="58" r="7" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.1" />
            </g>
            <g className="tz-solar-arm">
              <line x1="154" y1="58" x2="154" y2="96" stroke="#D97706" strokeOpacity="0.7" strokeWidth="1.2" />
              <polygon points="154,99 151,92 157,92" fill="#D97706" />
              <circle cx="154" cy="58" r="2.8" fill="#B45309" />
            </g>

            {/* Layer 3: Left 13-Tooth Galactic Tone Wheel with Genuine Maya Bar-and-Dot Numerals */}
            <g className="tz-gear-13">
              <path
                d={TONE_GEAR_PATH}
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke="#0F766E"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <circle cx="104" cy="146" r="50" fill="none" stroke="#0F766E" strokeOpacity="0.22" strokeWidth="0.8" />
              <circle cx="104" cy="146" r="34" fill="none" stroke="#D97706" strokeOpacity="0.3" strokeWidth="0.9" strokeDasharray="2.5 2.5" />
              {/* 13 Lattice Spokes */}
              {Array.from({ length: 13 }).map((_, idx) => {
                const deg = (idx * 360) / 13;
                const rad = (deg * Math.PI) / 180;
                const numX = 104 + Math.cos(rad) * 42.5;
                const numY = 146 + Math.sin(rad) * 42.5;
                return (
                  <g key={idx}>
                    <line
                      x1={104 + Math.cos(rad) * 19}
                      y1={146 + Math.sin(rad) * 19}
                      x2={104 + Math.cos(rad) * 34}
                      y2={146 + Math.sin(rad) * 34}
                      stroke="#0F766E"
                      strokeOpacity="0.24"
                      strokeWidth="0.9"
                    />
                    <g transform={`translate(${numX} ${numY}) rotate(${deg + 90})`}>
                      <MayaBarDot value={idx + 1} color="#0F766E" />
                    </g>
                  </g>
                );
              })}
              <circle cx="104" cy="146" r="19" fill="#F0FDFA" stroke="#0F766E" strokeWidth="1.35" />
              <circle cx="104" cy="146" r="15" fill="none" stroke="#D97706" strokeOpacity="0.4" strokeWidth="0.7" />
            </g>
            {/* Fixed Upright Tone Hub */}
            <text
              x="104"
              y="146.5"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="13"
              fontWeight="700"
              fill="#0F766E"
              className="font-mono"
            >
              {toneHubText}
            </text>

            {/* Layer 4: Right 20-Tooth Solar Seal Wheel with 4-Direction Oracle Cross Filigree */}
            <g className="tz-gear-20">
              <path
                d={SEAL_GEAR_PATH}
                fill="#FFFFFF"
                fillOpacity="0.96"
                stroke="#B45309"
                strokeOpacity="0.68"
                strokeWidth="1.45"
              />
              <circle cx="244" cy="146" r="70" fill="none" stroke="#B45309" strokeOpacity="0.22" strokeWidth="0.85" />
              <circle cx="244" cy="146" r="52" fill="none" stroke="#0F766E" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="244" cy="146" r="46" fill="none" stroke="#B45309" strokeOpacity="0.24" strokeWidth="0.75" strokeDasharray="4 2" />

              {/* 20 Solar Seal Directional Chambers */}
              {Array.from({ length: 20 }).map((_, idx) => {
                const deg = idx * 18;
                const rad = (deg * Math.PI) / 180;
                const dir = SEAL_DIRECTIONS[idx % 4];
                const nx = 244 + Math.cos(rad) * 61;
                const ny = 146 + Math.sin(rad) * 61;
                return (
                  <g key={idx}>
                    <line
                      x1={244 + Math.cos(rad) * 52}
                      y1={146 + Math.sin(rad) * 52}
                      x2={244 + Math.cos(rad) * 70}
                      y2={146 + Math.sin(rad) * 70}
                      stroke={dir.color}
                      strokeOpacity="0.25"
                      strokeWidth="0.8"
                    />
                    <circle
                      cx={nx}
                      cy={ny}
                      r="5.2"
                      fill="#FFFFFF"
                      stroke={dir.color}
                      strokeWidth="1.2"
                    />
                    <circle cx={nx} cy={ny} r="2.2" fill={dir.color} />
                  </g>
                );
              })}

              {/* Internal 4-Direction Mayan Oracle Cross & Diamond Lattice */}
              <polygon
                points="244,100 290,146 244,192 198,146"
                fill="#FFFBEB"
                fillOpacity="0.38"
                stroke="#D97706"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              {[0, 90, 180, 270].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={244 + Math.cos(rad) * 24}
                    y1={146 + Math.sin(rad) * 24}
                    x2={244 + Math.cos(rad) * 52}
                    y2={146 + Math.sin(rad) * 52}
                    stroke={SEAL_DIRECTIONS[idx].color}
                    strokeOpacity="0.58"
                    strokeWidth="2"
                  />
                );
              })}
              <circle cx="244" cy="146" r="24" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.4" />
              <circle cx="244" cy="146" r="19" fill="none" stroke="#0F766E" strokeOpacity="0.35" strokeWidth="0.8" />
            </g>
            {/* Fixed Upright Seal Hub */}
            <text
              x="244"
              y="146.5"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="14"
              fontWeight="700"
              fill="#92400E"
              className="font-mono"
            >
              {sealHubText}
            </text>

            {/* Layer 5: Crystalline Kin Convergence Reticle at Gear Meshing Point */}
            <g className="tz-mesh-spark">
              <circle cx="164" cy="146" r="13" fill="none" stroke="#D97706" strokeOpacity="0.35" strokeWidth="0.9" />
              <circle cx="164" cy="146" r="8.5" fill="#FEF3C7" fillOpacity="0.9" stroke="#D97706" strokeWidth="1.3" />
              <polygon points="164,139.5 168.5,146 164,152.5 159.5,146" fill="#D97706" />
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-medium">
          {SEAL_DIRECTIONS.map((dir, idx) => (
            <React.Fragment key={dir.label}>
              {idx > 0 && <span className="text-[#CBD5E1]" aria-hidden="true">·</span>}
              <span style={{ color: dir.color }} className={idx === completedCount % 4 ? 'font-semibold' : 'opacity-65'}>
                {dir.label}
              </span>
            </React.Fragment>
          ))}
          <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#0F766E]">
            {completedCount >= 1 && kin ? `Kin ${kin.kinNumber}` : '260 Kin'}
          </span>
        </div>

        <h2
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Menyelaraskan Roda {systemName}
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
            <span className="truncate pr-3">{TZOLKIN_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#0F766E] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#0F766E]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#DC2626] via-[#0F766E] to-[#D97706] transition-[width] duration-700 ease-out"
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
                        ? 'text-[#0F766E]'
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
                          ? 'text-[#0F766E]'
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
