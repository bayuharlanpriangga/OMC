import React, { useEffect, useState } from 'react';
import { OriasPageStage } from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../../../types/birth-data';
import { AstrologyCalculationResult } from '../types';
import { AstroGlyph } from './astroGlyphs';

export interface AstrologyLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
  previewData?: AstrologyCalculationResult;
}

const ASTROLOGY_PHASES = [
  'Mengakses efemeris posisi Matahari, Bulan & planet...',
  'Menghitung sudut Ascendant, Midheaven & sumbu horison...',
  'Membagi 12 House Cusps berdasarkan lintang geografis...',
  'Mendeteksi aspek mayor, minor & toleransi orb...',
  'Menganalisis keseimbangan elemen & modalitas zodiak...',
  'Kalkulasi selesai — membuka hasil chart...',
];

const STAGE_TIMINGS_MS = [760, 1520, 2280, 3040, 3850];
const PROGRESS_PCT = [14, 32, 52, 72, 90, 100];

const ZODIAC_SIGNS: Array<{ id: string; color: string }> = [
  { id: 'aries', color: '#C2410C' },
  { id: 'taurus', color: '#15803D' },
  { id: 'gemini', color: '#0284C7' },
  { id: 'cancer', color: '#4338CA' },
  { id: 'leo', color: '#D97706' },
  { id: 'virgo', color: '#0F766E' },
  { id: 'libra', color: '#0369A1' },
  { id: 'scorpio', color: '#6D28D9' },
  { id: 'sagittarius', color: '#EA580C' },
  { id: 'capricorn', color: '#334155' },
  { id: 'aquarius', color: '#2563EB' },
  { id: 'pisces', color: '#5B21B6' },
];

const HOUSE_ROMANS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

const PLANET_NODES: Array<{ id: string; angle: number; track: number; color: string }> = [
  { id: 'sun', angle: 24, track: 102, color: '#D97706' },
  { id: 'moon', angle: 144, track: 102, color: '#4338CA' },
  { id: 'mercury', angle: 54, track: 102, color: '#0284C7' },
  { id: 'venus', angle: 264, track: 102, color: '#7C3AED' },
  { id: 'mars', angle: 204, track: 102, color: '#DC2626' },
  { id: 'jupiter', angle: 324, track: 102, color: '#2563EB' },
  { id: 'saturn', angle: 92, track: 84, color: '#475569' },
  { id: 'uranus', angle: 238, track: 84, color: '#0891B2' },
  { id: 'neptune', angle: 352, track: 84, color: '#4F46E5' },
  { id: 'pluto', angle: 174, track: 84, color: '#7E22CE' },
];

const CX = 180;
const CY = 180;

function polar(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(rad) * r, y: CY + Math.sin(rad) * r };
}

export const AstrologyLoadingScreen: React.FC<AstrologyLoadingScreenProps> = ({
  systemName,
  chartTypeName,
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

  const grandTrine = [24, 144, 264]
    .map((a) => {
      const p = polar(a, 72);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const grandCross = [54, 144, 234, 324]
    .map((a) => {
      const p = polar(a, 72);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const mysticRect = [24, 92, 204, 272]
    .map((a) => {
      const p = polar(a, 72);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const oppA = polar(24, 72);
  const oppB = polar(204, 72);
  const oppC = polar(92, 72);
  const oppD = polar(272, 72);

  const sun = previewData?.planets.find((p) => p.name === 'Sun');
  const moon = previewData?.planets.find((p) => p.name === 'Moon');
  const asc = previewData?.ascendant;
  const mc = previewData?.midheaven;
  const topAspect = previewData?.aspects[0];

  const dominantElement = previewData?.elementBalance
    ? Object.entries(previewData.elementBalance).sort((a, b) => b[1] - a[1])[0]
    : undefined;
  const dominantModality = previewData?.modalityBalance
    ? Object.entries(previewData.modalityBalance).sort((a, b) => b[1] - a[1])[0]
    : undefined;

  const spoilerSteps = [
    {
      label: 'Sun & Moon',
      value:
        sun && moon
          ? `Sun ${sun.sign} ${Math.floor(sun.degree)}° · Moon ${moon.sign} ${Math.floor(moon.degree)}°`
          : previewData
            ? `${previewData.planets.length} Planet Terpetakan`
            : '—',
    },
    {
      label: 'Ascendant & MC',
      value: asc
        ? `ASC ${asc.sign} ${Math.floor(asc.degree)}°${mc ? ` · MC ${mc.sign}` : ''}`
        : previewData && !previewData.hasExactTime
          ? 'Waktu lahir tidak presisi'
          : '—',
    },
    {
      label: 'House System',
      value: previewData
        ? `${previewData.houses.length} Rumah · ${previewData.houseSystem} (${previewData.zodiacSystem})`
        : '—',
    },
    {
      label: 'Aspek Planet',
      value: previewData
        ? `${previewData.aspects.length} Aspek${topAspect ? ` · ${topAspect.planet1} ${topAspect.aspectType} ${topAspect.planet2}` : ''}`
        : '—',
    },
    {
      label: 'Elemen & Modalitas',
      value:
        dominantElement && dominantModality
          ? `Dominan ${dominantElement[0]} · ${dominantModality[0]}`
          : '—',
    },
  ];

  return (
    <OriasPageStage
      pageKey="loading-astrology"
      className="min-h-[82vh] flex items-center justify-center px-4 py-10"
    >
      <style>{`
        @keyframes astro-cw-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes astro-ccw-med { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes astro-rete-drift { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes astro-alidade {
          0% { transform: rotate(-28deg); }
          50% { transform: rotate(42deg); }
          100% { transform: rotate(-28deg); }
        }
        @keyframes astro-draw-long {
          0% { stroke-dashoffset: 480; opacity: 0.25; }
          50% { stroke-dashoffset: 0; opacity: 0.95; }
          100% { stroke-dashoffset: -480; opacity: 0.25; }
        }
        @keyframes astro-armillary { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        .astro-bezel { animation: astro-cw-slow 68s linear infinite; transform-origin: 180px 180px; }
        .astro-zodiac { animation: astro-ccw-med 44s linear infinite; transform-origin: 180px 180px; }
        .astro-rete { animation: astro-rete-drift 28s linear infinite; transform-origin: 180px 180px; }
        .astro-planets { animation: astro-cw-slow 24s linear infinite; transform-origin: 180px 180px; }
        .astro-alidade-arm { animation: astro-alidade 7.2s ease-in-out infinite; transform-origin: 180px 180px; }
        .astro-web-trine { stroke-dasharray: 480; animation: astro-draw-long 3.8s ease-in-out infinite; }
        .astro-web-cross { stroke-dasharray: 420; animation: astro-draw-long 4.6s ease-in-out infinite; }
        .astro-core-armillary { animation: astro-armillary 18s linear infinite; transform-origin: 180px 180px; }
        @media (prefers-reduced-motion: reduce) {
          .astro-bezel, .astro-zodiac, .astro-rete, .astro-planets, .astro-alidade-arm, .astro-web-trine, .astro-web-cross, .astro-core-armillary {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        {/* Grand Astronomical Planisphere & Armillary Astrolabe (100% Vector, Zero Emoji) */}
        <div className="relative mb-4 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-56 w-56 sm:h-64 sm:w-64 select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="astro-grand-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4338CA" stopOpacity="0.14" />
                <stop offset="52%" stopColor="#0284C7" stopOpacity="0.06" />
                <stop offset="82%" stopColor="#D97706" stopOpacity="0.03" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="astro-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="50%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>

            <circle cx={CX} cy={CY} r="174" fill="url(#astro-grand-aura)" />

            {/* Layer 1: Outer Horological Vernier Bezel (180 precision ticks every 2°) */}
            <g className="astro-bezel">
              <circle cx={CX} cy={CY} r="170" fill="none" stroke="#4338CA" strokeOpacity="0.34" strokeWidth="1.2" />
              <circle cx={CX} cy={CY} r="165" fill="none" stroke="#D97706" strokeOpacity="0.28" strokeWidth="0.7" />
              <circle cx={CX} cy={CY} r="154" fill="none" stroke="#4338CA" strokeOpacity="0.25" strokeWidth="0.9" />
              {Array.from({ length: 180 }).map((_, i) => {
                const isMajor = i % 15 === 0;
                const isMid = i % 5 === 0;
                const r1 = isMajor ? 154 : isMid ? 160 : 164;
                const p1 = polar(i * 2, r1);
                const p2 = polar(i * 2, 170);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isMajor ? '#4338CA' : isMid ? '#0284C7' : '#64748B'}
                    strokeOpacity={isMajor ? 0.72 : isMid ? 0.42 : 0.22}
                    strokeWidth={isMajor ? 1.25 : 0.6}
                  />
                );
              })}
              {/* Fine Degree Cardinal Markers */}
              {[0, 90, 180, 270].map((deg) => {
                const p = polar(deg, 161);
                return (
                  <polygon
                    key={deg}
                    points={`${p.x},${p.y - 3} ${p.x + 3},${p.y} ${p.x},${p.y + 3} ${p.x - 3},${p.y}`}
                    fill="#D97706"
                    fillOpacity="0.85"
                  />
                );
              })}
            </g>

            {/* Layer 2: Counter-Rotating 12-Sign Vector Zodiac Ring + 36 Decanates */}
            <g className="astro-zodiac">
              <circle cx={CX} cy={CY} r="150" fill="#FFFFFF" fillOpacity="0.6" stroke="#4338CA" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx={CX} cy={CY} r="126" fill="none" stroke="#4338CA" strokeOpacity="0.3" strokeWidth="1" />
              <circle cx={CX} cy={CY} r="122" fill="none" stroke="#D97706" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="2 4" />
              {/* 36 Decanate Subdivisions */}
              {Array.from({ length: 36 }).map((_, i) => {
                const isSignBoundary = i % 3 === 0;
                const p1 = polar(i * 10, isSignBoundary ? 126 : 144);
                const p2 = polar(i * 10, 150);
                return (
                  <line
                    key={i}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isSignBoundary ? '#4338CA' : '#94A3B8'}
                    strokeOpacity={isSignBoundary ? 0.48 : 0.35}
                    strokeWidth={isSignBoundary ? 1.1 : 0.65}
                  />
                );
              })}
              {/* 12 Crisp Vector Zodiac Glyphs (Zero OS Emoji!) */}
              {ZODIAC_SIGNS.map((sign, idx) => {
                const deg = idx * 30 + 15;
                const p = polar(deg, 138);
                return (
                  <g key={sign.id}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="9.5"
                      fill="#FFFFFF"
                      fillOpacity="0.9"
                      stroke={sign.color}
                      strokeOpacity="0.28"
                      strokeWidth="0.8"
                    />
                    <AstroGlyph
                      name={sign.id}
                      x={p.x}
                      y={p.y}
                      size={12}
                      color={sign.color}
                      strokeWidth={1.75}
                    />
                  </g>
                );
              })}
            </g>

            {/* Layer 3: Eccentric Offset Astrolabe Rete (Ptolemaic Ecliptic Arc & Star Pointers) */}
            <g className="astro-rete">
              <circle
                cx={CX + 14}
                cy={CY - 10}
                r="104"
                fill="none"
                stroke="url(#astro-gold-stroke)"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="6 3"
              />
              <circle
                cx={CX + 14}
                cy={CY - 10}
                r="98"
                fill="none"
                stroke="#D97706"
                strokeOpacity="0.28"
                strokeWidth="0.7"
              />
              {/* Star Pointer Thorns */}
              {[32, 118, 212, 304].map((deg) => {
                const base = polar(deg, 118);
                const tip = polar(deg + 8, 92);
                const side = polar(deg + 4, 115);
                return (
                  <polygon
                    key={deg}
                    points={`${base.x},${base.y} ${tip.x},${tip.y} ${side.x},${side.y}`}
                    fill="#D97706"
                    fillOpacity="0.45"
                  />
                );
              })}
            </g>

            {/* Layer 4: Fixed 12 House Cusps + Roman Numerals + Cardinal Horizon/Meridian Arrows */}
            <g>
              <circle cx={CX} cy={CY} r="118" fill="none" stroke="#312E81" strokeOpacity="0.2" strokeWidth="0.8" />
              {Array.from({ length: 12 }).map((_, i) => {
                const isAxis = i % 3 === 0;
                const p1 = polar(i * 30, 72);
                const p2 = polar(i * 30, 122);
                const lbl = polar(i * 30 + 15, 113);
                return (
                  <g key={i}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isAxis ? '#4338CA' : '#64748B'}
                      strokeOpacity={isAxis ? 0.65 : 0.22}
                      strokeWidth={isAxis ? 1.35 : 0.7}
                    />
                    <text
                      x={lbl.x}
                      y={lbl.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="7"
                      fontWeight="600"
                      fill="#4338CA"
                      fillOpacity="0.58"
                      className="font-mono"
                    >
                      {HOUSE_ROMANS[i]}
                    </text>
                  </g>
                );
              })}
              {/* ASC / DSC / MC / IC Precision Crosshair Spears */}
              <line x1="2" y1={CY} x2="30" y2={CY} stroke="#4338CA" strokeWidth="1.6" />
              <polygon points={`26,${CY - 3.5} 34,${CY} 26,${CY + 3.5}`} fill="#4338CA" />
              <line x1="330" y1={CY} x2="358" y2={CY} stroke="#4338CA" strokeOpacity="0.55" strokeWidth="1.3" />
              <line x1={CX} y1="2" x2={CX} y2="30" stroke="#0284C7" strokeWidth="1.6" />
              <polygon points={`${CX - 3.5},26 ${CX},34 ${CX + 3.5},26`} fill="#0284C7" />
              <line x1={CX} y1="330" x2={CX} y2="358" stroke="#0284C7" strokeOpacity="0.55" strokeWidth="1.3" />
            </g>

            {/* Inner Crystal Aspect Chamber */}
            <circle cx={CX} cy={CY} r="72" fill="#FFFFFF" fillOpacity="0.9" stroke="#4338CA" strokeOpacity="0.3" strokeWidth="1.1" />
            <circle cx={CX} cy={CY} r="68" fill="none" stroke="#0284C7" strokeOpacity="0.18" strokeWidth="0.7" strokeDasharray="1.5 3.5" />

            {/* Layer 5: Sweeping Precision Alidade Sightline Arm */}
            <g className="astro-alidade-arm" opacity="0.65">
              <line x1={CX - 150} y1={CY} x2={CX + 150} y2={CY} stroke="#D97706" strokeWidth="0.85" strokeDasharray="10 4 2 4" />
              <circle cx={CX + 138} cy={CY} r="4.5" fill="none" stroke="#D97706" strokeWidth="1" />
              <circle cx={CX - 138} cy={CY} r="4.5" fill="none" stroke="#D97706" strokeWidth="1" />
            </g>

            {/* Layer 6: 10 Orbiting Vector Planets + Multi-Harmonic Aspect Lattice */}
            <g className="astro-planets">
              {/* Grand Trine (120°) */}
              <polygon
                points={grandTrine}
                fill="#0284C7"
                fillOpacity="0.06"
                stroke="#0284C7"
                strokeWidth="1.35"
                className="astro-web-trine"
              />
              {/* Grand Cross (90°) */}
              <polygon
                points={grandCross}
                fill="none"
                stroke="#DC2626"
                strokeOpacity="0.6"
                strokeWidth="1.05"
                className="astro-web-cross"
              />
              {/* Mystic Rectangle */}
              <polygon
                points={mysticRect}
                fill="none"
                stroke="#7C3AED"
                strokeOpacity="0.45"
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              {/* Primary Opposition Chords */}
              <line x1={oppA.x} y1={oppA.y} x2={oppB.x} y2={oppB.y} stroke="#D97706" strokeOpacity="0.72" strokeWidth="1.15" />
              <line x1={oppC.x} y1={oppC.y} x2={oppD.x} y2={oppD.y} stroke="#4338CA" strokeOpacity="0.42" strokeWidth="0.9" strokeDasharray="4 3" />

              {/* All 10 Vector Planets via AstroGlyph */}
              {PLANET_NODES.map((planet) => {
                const pos = polar(planet.angle, planet.track);
                const anchor = polar(planet.angle, 72);
                const isOuter = planet.track === 102;
                return (
                  <g key={planet.id}>
                    <line
                      x1={anchor.x}
                      y1={anchor.y}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={planet.color}
                      strokeOpacity="0.28"
                      strokeWidth="0.7"
                    />
                    <circle cx={anchor.x} cy={anchor.y} r="2.2" fill={planet.color} />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isOuter ? 10.5 : 8.5}
                      fill="#FFFFFF"
                      stroke={planet.color}
                      strokeOpacity="0.65"
                      strokeWidth="1.15"
                    />
                    <AstroGlyph
                      name={planet.id}
                      x={pos.x}
                      y={pos.y}
                      size={isOuter ? 11.5 : 9.5}
                      color={planet.color}
                      strokeWidth={1.75}
                    />
                  </g>
                );
              })}
            </g>

            {/* Layer 7: Central Armillary Meridian Sphere & 16-Ray Astronomical Star Rose */}
            <g className="astro-core-armillary">
              <circle cx={CX} cy={CY} r="28" fill="#FFFFFF" fillOpacity="0.92" stroke="#4338CA" strokeOpacity="0.42" strokeWidth="1" />
              <ellipse cx={CX} cy={CY} rx="28" ry="12" fill="none" stroke="#0284C7" strokeOpacity="0.45" strokeWidth="0.85" />
              <ellipse cx={CX} cy={CY} rx="12" ry="28" fill="none" stroke="#4338CA" strokeOpacity="0.45" strokeWidth="0.85" />
              <ellipse
                cx={CX}
                cy={CY}
                rx="26"
                ry="11"
                fill="none"
                stroke="#D97706"
                strokeOpacity="0.42"
                strokeWidth="0.75"
                transform={`rotate(45 ${CX} ${CY})`}
              />
              {Array.from({ length: 16 }).map((_, i) => {
                const rOut = i % 4 === 0 ? 19 : i % 2 === 0 ? 13 : 8;
                const p = polar(i * 22.5, rOut);
                return (
                  <line
                    key={i}
                    x1={CX}
                    y1={CY}
                    x2={p.x}
                    y2={p.y}
                    stroke={i % 4 === 0 ? '#4338CA' : '#D97706'}
                    strokeOpacity={i % 4 === 0 ? 0.85 : 0.45}
                    strokeWidth={i % 4 === 0 ? 1.2 : 0.75}
                  />
                );
              })}
              <circle cx={CX} cy={CY} r="4.5" fill="#4338CA" />
              <circle cx={CX} cy={CY} r="2" fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-mono tabular-nums text-[#4338CA]">
          <span>
            JD {previewData ? previewData.metadata.julianDay.toFixed(1) : '2451545.0'}
          </span>
          {chartTypeName && (
            <>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <span className="font-sans font-medium text-[#0284C7]">{chartTypeName}</span>
            </>
          )}
        </div>

        <h2
          className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Memetakan Peta Langit {systemName}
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
            <span className="truncate pr-3">{ASTROLOGY_PHASES[completedCount]}</span>
            <span className="font-mono tabular-nums text-[#4338CA] shrink-0">
              {PROGRESS_PCT[completedCount]}%
            </span>
          </div>
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#4338CA]/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4338CA] via-[#0284C7] to-[#6366F1] transition-[width] duration-700 ease-out"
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
                        ? 'text-[#4338CA]'
                        : isActive
                          ? 'text-[#0284C7]'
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
                          ? 'text-[#4338CA]'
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
                        ? 'text-[#0284C7] opacity-85'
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
