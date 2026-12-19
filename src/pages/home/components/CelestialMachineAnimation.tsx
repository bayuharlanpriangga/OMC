import React, { useEffect, useMemo, useRef, useState } from 'react';

const CX = 360;
const CY = 360;

const PLANETS = [
  { symbol: '☉', name: 'Sun', angle: 0, tone: '#B58900' },
  { symbol: '☽', name: 'Moon', angle: 30, tone: '#5227CC' },
  { symbol: '☿', name: 'Mercury', angle: 60, tone: '#0A549E' },
  { symbol: '♀', name: 'Venus', angle: 90, tone: '#B58900' },
  { symbol: '♂', name: 'Mars', angle: 120, tone: '#5227CC' },
  { symbol: '♃', name: 'Jupiter', angle: 150, tone: '#0A549E' },
  { symbol: '♄', name: 'Saturn', angle: 180, tone: '#5227CC' },
  { symbol: '♅', name: 'Uranus', angle: 210, tone: '#0A549E' },
  { symbol: '♆', name: 'Neptune', angle: 240, tone: '#5227CC' },
  { symbol: '♇', name: 'Pluto', angle: 270, tone: '#1A1429' },
  { symbol: '☊', name: 'Node', angle: 300, tone: '#0A549E' },
  { symbol: '⚸', name: 'Lilith', angle: 330, tone: '#B58900' },
];

const ZODIAC_GLYPHS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

// 12 Earthly Branches (BaZi & Zi Wei Dou Shu)
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 10 Heavenly Stems (BaZi)
const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

// 20 Mayan Tzolkin Directional Seal Colors (Red -> White -> Blue -> Yellow x 5)
const TZOLKIN_COLORS = ['#F43F5E', '#94A3B8', '#3B82F6', '#EAB308'];

const NUMEROLOGY_NUMBERS = [
  { num: '1', angle: 0 },
  { num: '2', angle: 30 },
  { num: '3', angle: 60 },
  { num: '4', angle: 90 },
  { num: '5', angle: 120 },
  { num: '6', angle: 150 },
  { num: '7', angle: 180 },
  { num: '8', angle: 210 },
  { num: '9', angle: 240 },
  { num: '11', angle: 270 },
  { num: '22', angle: 300 },
  { num: '33', angle: 330 },
];

const HD_CENTERS = {
  head: { x: 360, y: 280, shape: 'triangle-up' },
  ajna: { x: 360, y: 307, shape: 'triangle-down' },
  throat: { x: 360, y: 336, shape: 'square' },
  gCenter: { x: 360, y: 368, shape: 'diamond' },
  heart: { x: 393, y: 382, shape: 'triangle-small' },
  spleen: { x: 318, y: 400, shape: 'triangle-left' },
  solarPlexus: { x: 402, y: 400, shape: 'triangle-right' },
  sacral: { x: 360, y: 406, shape: 'square' },
  root: { x: 360, y: 438, shape: 'square' },
} as const;

type CenterKey = keyof typeof HD_CENTERS;

const HD_CHANNELS: Array<{ id: string; from: CenterKey; to: CenterKey }> = [
  { id: 'head-ajna', from: 'head', to: 'ajna' },
  { id: 'ajna-throat', from: 'ajna', to: 'throat' },
  { id: 'throat-g', from: 'throat', to: 'gCenter' },
  { id: 'throat-heart', from: 'throat', to: 'heart' },
  { id: 'throat-spleen', from: 'throat', to: 'spleen' },
  { id: 'g-heart', from: 'gCenter', to: 'heart' },
  { id: 'g-spleen', from: 'gCenter', to: 'spleen' },
  { id: 'g-sacral', from: 'gCenter', to: 'sacral' },
  { id: 'heart-solar', from: 'heart', to: 'solarPlexus' },
  { id: 'spleen-sacral', from: 'spleen', to: 'sacral' },
  { id: 'spleen-root', from: 'spleen', to: 'root' },
  { id: 'sacral-solar', from: 'sacral', to: 'solarPlexus' },
  { id: 'sacral-root', from: 'sacral', to: 'root' },
  { id: 'solar-root', from: 'solarPlexus', to: 'root' },
];

// King Wen-inspired 6-bit Yin/Yang line patterns for the 64 I Ching / Human Design gates
function getHexagramBits(index: number): number[] {
  // Gray-code-like smooth permutation across all 64 unique 6-bit patterns
  const val = index ^ (index >> 1);
  return [
    (val >> 0) & 1,
    (val >> 1) & 1,
    (val >> 2) & 1,
    (val >> 3) & 1,
    (val >> 4) & 1,
    (val >> 5) & 1,
  ];
}

function polar(cx: number, cy: number, r: number, deg: number): { x: number; y: number } {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Generates a precision horological spur gear SVG path. */
function buildGearPath(
  cx: number,
  cy: number,
  teeth: number,
  outerR: number,
  rootR: number
): string {
  const step = 360 / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;
    const p0 = polar(cx, cy, rootR, a0);
    const p1 = polar(cx, cy, rootR, a1);
    const p2 = polar(cx, cy, outerR, a2);
    const p3 = polar(cx, cy, outerR, a3);
    const p4 = polar(cx, cy, rootR, a4);
    pts.push(
      `${i === 0 ? 'M' : 'L'} ${round2(p0.x)} ${round2(p0.y)} ` +
        `L ${round2(p1.x)} ${round2(p1.y)} ` +
        `L ${round2(p2.x)} ${round2(p2.y)} ` +
        `L ${round2(p3.x)} ${round2(p3.y)} ` +
        `L ${round2(p4.x)} ${round2(p4.y)}`
    );
  }
  return `${pts.join(' ')} Z`;
}

/** Builds a small spoked satellite gear around a given center. */
function buildSatelliteSpokes(cx: number, cy: number, rInner: number, rOuter: number, count: number) {
  return Array.from({ length: count }, (_, i) => {
    const deg = (i * 360) / count;
    const p1 = polar(cx, cy, rInner, deg);
    const p2 = polar(cx, cy, rOuter, deg);
    return { x1: round2(p1.x), y1: round2(p1.y), x2: round2(p2.x), y2: round2(p2.y) };
  });
}

export const CelestialMachineAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseStep((prev) => (prev + 1) % HD_CHANNELS.length);
    }, 950);
    return () => clearInterval(interval);
  }, []);

  // Precompute all intricate geometric paths once
  const geometry = useMemo(() => {
    const outerCrownGear = buildGearPath(CX, CY, 72, 324, 317);
    const midEscapementGear = buildGearPath(CX, CY, 48, 179, 173);
    const innerCoreGear = buildGearPath(CX, CY, 36, 129, 123);

    // 3 meshed satellite clockwork gears at 120° intervals
    const satellites = [30, 150, 270].map((deg, idx) => {
      const pos = polar(CX, CY, 212, deg);
      return {
        id: `sat-${idx}`,
        cx: round2(pos.x),
        cy: round2(pos.y),
        path: buildGearPath(pos.x, pos.y, 18, 25, 20.5),
        spokes: buildSatelliteSpokes(pos.x, pos.y, 5, 17, 6),
      };
    });

    // 64 I Ching / Human Design hexagram radial micro-segments (r = 286..307)
    const hexagramSegments: Array<{
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      isYang: boolean;
      gateIdx: number;
      lineIdx: number;
    }> = [];
    for (let g = 0; g < 64; g++) {
      const baseAngle = g * (360 / 64);
      const bits = getHexagramBits(g);
      const halfSpan = 1.75; // degrees half-width of each hexagram bar
      for (let l = 0; l < 6; l++) {
        const r = 287 + l * 3.6;
        const isYang = bits[l] === 1;
        if (isYang) {
          const p1 = polar(CX, CY, r, baseAngle - halfSpan);
          const p2 = polar(CX, CY, r, baseAngle + halfSpan);
          hexagramSegments.push({
            x1: round2(p1.x),
            y1: round2(p1.y),
            x2: round2(p2.x),
            y2: round2(p2.y),
            isYang: true,
            gateIdx: g,
            lineIdx: l,
          });
        } else {
          // Split Yin bar with clean central gap
          const p1 = polar(CX, CY, r, baseAngle - halfSpan);
          const p2 = polar(CX, CY, r, baseAngle - 0.35);
          const p3 = polar(CX, CY, r, baseAngle + 0.35);
          const p4 = polar(CX, CY, r, baseAngle + halfSpan);
          hexagramSegments.push(
            {
              x1: round2(p1.x),
              y1: round2(p1.y),
              x2: round2(p2.x),
              y2: round2(p2.y),
              isYang: false,
              gateIdx: g,
              lineIdx: l,
            },
            {
              x1: round2(p3.x),
              y1: round2(p3.y),
              x2: round2(p4.x),
              y2: round2(p4.y),
              isYang: false,
              gateIdx: g,
              lineIdx: l,
            }
          );
        }
      }
    }

    // 120 precision Vernier degree ticks (every 3°)
    const degreeTicks = Array.from({ length: 120 }, (_, i) => {
      const deg = i * 3;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0 && !isMajor;
      const r1 = isMajor ? 326 : isMid ? 329 : 332;
      const r2 = 338;
      const p1 = polar(CX, CY, r1, deg);
      const p2 = polar(CX, CY, r2, deg);
      return {
        deg,
        isMajor,
        isMid,
        x1: round2(p1.x),
        y1: round2(p1.y),
        x2: round2(p2.x),
        y2: round2(p2.y),
      };
    });

    // 20 Mayan Tzolkin wheel nodes (r = 196)
    const tzolkinNodes = Array.from({ length: 20 }, (_, i) => {
      const deg = i * 18;
      const color = TZOLKIN_COLORS[i % 4];
      const p = polar(CX, CY, 196, deg);
      const pTick1 = polar(CX, CY, 189, deg);
      const pTick2 = polar(CX, CY, 203, deg);
      return {
        idx: i,
        deg,
        color,
        x: round2(p.x),
        y: round2(p.y),
        x1: round2(pTick1.x),
        y1: round2(pTick1.y),
        x2: round2(pTick2.x),
        y2: round2(pTick2.y),
      };
    });

    // 13 Galactic Tone pips on inner epicycle ring (r = 183)
    const tonePips = Array.from({ length: 13 }, (_, i) => {
      const deg = i * (360 / 13);
      const p = polar(CX, CY, 183, deg);
      return { idx: i, x: round2(p.x), y: round2(p.y), isBar: (i + 1) % 5 === 0 };
    });

    // Sacred Aspect Web vertices (Grand Trine + Sextile Star + Square at r = 232)
    const trinePts = [0, 120, 240]
      .map((d) => polar(CX, CY, 232, d))
      .map((p) => `${round2(p.x)},${round2(p.y)}`)
      .join(' ');
    const invTrinePts = [60, 180, 300]
      .map((d) => polar(CX, CY, 232, d))
      .map((p) => `${round2(p.x)},${round2(p.y)}`)
      .join(' ');
    const squarePts = [45, 135, 225, 315]
      .map((d) => polar(CX, CY, 150, d))
      .map((p) => `${round2(p.x)},${round2(p.y)}`)
      .join(' ');

    // Subtle Flower-of-Life 6 petals inside central medallion (r = 38 around center)
    const sacredPetals = [0, 60, 120, 180, 240, 300].map((deg) => {
      const p = polar(CX, CY, 38, deg);
      return { cx: round2(p.x), cy: round2(p.y) };
    });

    return {
      outerCrownGear,
      midEscapementGear,
      innerCoreGear,
      satellites,
      hexagramSegments,
      degreeTicks,
      tzolkinNodes,
      tonePips,
      trinePts,
      invTrinePts,
      squarePts,
      sacredPetals,
    };
  }, []);

  // Zero-rerender GPU parallax via CSS variables
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    el.style.setProperty('--px', `${round2(nx * 6)}px`);
    el.style.setProperty('--py', `${round2(ny * 6)}px`);
  };

  const handleMouseLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  };

  // Dual simultaneous active channels for richer neural energy flow inside BodyGraph
  const activeChannelA = pulseStep;
  const activeChannelB = (pulseStep + 6) % HD_CHANNELS.length;
  const activeCenters = new Set<CenterKey>([
    HD_CHANNELS[activeChannelA].from,
    HD_CHANNELS[activeChannelA].to,
    HD_CHANNELS[activeChannelB].from,
    HD_CHANNELS[activeChannelB].to,
  ]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ['--px' as string]: '0px', ['--py' as string]: '0px' }}
      className="group relative mx-auto aspect-square w-full max-w-[480px] select-none"
      aria-label="Orias Celestial Astrolabe — 6 Sistem Metafisika"
    >
      <svg viewBox="0 0 720 720" width="100%" height="100%" className="overflow-visible">
        <defs>
          <linearGradient id="cm-prism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5227CC" />
            <stop offset="48%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#E5B800" />
          </linearGradient>

          <linearGradient id="cm-prism-rev" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD426" />
            <stop offset="52%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#5227CC" />
          </linearGradient>

          <linearGradient id="cm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE47A" />
            <stop offset="50%" stopColor="#E5B800" />
            <stop offset="100%" stopColor="#B58900" />
          </linearGradient>

          <radialGradient id="cm-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#E5F4FF" stopOpacity="0.52" />
            <stop offset="82%" stopColor="#FFF8D4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cm-core-plate" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="72%" stopColor="#F8FAFF" stopOpacity="0.93" />
            <stop offset="100%" stopColor="#EFEAFE" stopOpacity="0.88" />
          </radialGradient>

          <filter id="cm-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <style>{`
            @keyframes cmRotCW {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes cmRotCCW {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
            }
            @keyframes cmDashFlow {
              from { stroke-dashoffset: 28; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes cmPulseBreath {
              0%, 100% { opacity: 0.45; }
              50% { opacity: 0.95; }
            }
            .cm-spin-160-cw { transform-origin: 360px 360px; animation: cmRotCW 160s linear infinite; }
            .cm-spin-140-cw { transform-origin: 360px 360px; animation: cmRotCW 140s linear infinite; }
            .cm-spin-96-ccw { transform-origin: 360px 360px; animation: cmRotCCW 96s linear infinite; }
            .cm-spin-72-cw  { transform-origin: 360px 360px; animation: cmRotCW 72s linear infinite; }
            .cm-spin-64-cw  { transform-origin: 360px 360px; animation: cmRotCW 64s linear infinite; }
            .cm-spin-54-cw  { transform-origin: 360px 360px; animation: cmRotCW 54s linear infinite; }
            .cm-spin-52-ccw { transform-origin: 360px 360px; animation: cmRotCCW 52s linear infinite; }
            .cm-spin-44-ccw { transform-origin: 360px 360px; animation: cmRotCCW 44s linear infinite; }
            .cm-spin-42-ccw { transform-origin: 360px 360px; animation: cmRotCCW 42s linear infinite; }
            .cm-spin-34-cw  { transform-origin: 360px 360px; animation: cmRotCW 34s linear infinite; }
            .cm-spin-80-ccw { transform-origin: 360px 360px; animation: cmRotCCW 80s linear infinite; }

            /* Counter-rotation for upright glyphs */
            .cm-counter-54-ccw { animation: cmRotCCW 54s linear infinite; }
            .cm-counter-42-cw  { animation: cmRotCW 42s linear infinite; }

            .cm-energy-flow {
              stroke-dasharray: 7 7;
              animation: cmDashFlow 0.9s linear infinite;
            }
            .cm-aspect-pulse {
              animation: cmPulseBreath 6s ease-in-out infinite;
            }

            /* Smooth GPU parallax depths */
            .cm-parallax-far  { transform: translate(calc(var(--px) * -0.45), calc(var(--py) * -0.45)); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
            .cm-parallax-mid  { transform: translate(calc(var(--px) * 0.35), calc(var(--py) * 0.35)); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
            .cm-parallax-near { transform: translate(calc(var(--px) * 0.9), calc(var(--py) * 0.9)); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }

            @media (prefers-reduced-motion: reduce) {
              [class*="cm-spin-"], .cm-counter-54-ccw, .cm-counter-42-cw, .cm-energy-flow, .cm-aspect-pulse {
                animation: none !important;
              }
            }
          `}</style>
        </defs>

        {/* ================================================================= */}
        {/* LAYER 0: Luminous Halo & Astrolabe Stereographic Tympan Grid      */}
        {/* ================================================================= */}
        <g className="cm-parallax-far">
          <circle cx={CX} cy={CY} r="350" fill="url(#cm-halo)" />

          {/* Stereographic astrolabe projection arcs (almucantar & ecliptic tilt) */}
          <circle
            cx={CX}
            cy={CY - 34}
            r="262"
            fill="none"
            stroke="#93D2FF"
            strokeWidth="0.6"
            strokeDasharray="2 5"
            opacity="0.38"
          />
          <circle
            cx={CX}
            cy={CY + 34}
            r="262"
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="0.6"
            strokeDasharray="2 5"
            opacity="0.35"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="316"
            ry="198"
            transform="rotate(-23.4 360 360)"
            fill="none"
            stroke="url(#cm-prism)"
            strokeWidth="0.7"
            strokeDasharray="3 6"
            opacity="0.32"
          />
          <ellipse
            cx={CX}
            cy={CY}
            rx="316"
            ry="198"
            transform="rotate(23.4 360 360)"
            fill="none"
            stroke="#93D2FF"
            strokeWidth="0.6"
            strokeDasharray="2 7"
            opacity="0.28"
          />

          {/* Cardinal & Diagonal Crosshairs */}
          <line x1={CX} y1="10" x2={CX} y2="710" stroke="#CBD5E1" strokeWidth="0.75" opacity="0.6" />
          <line x1="10" y1={CY} x2="710" y2={CY} stroke="#CBD5E1" strokeWidth="0.75" opacity="0.6" />
          <line x1="112" y1="112" x2="608" y2="608" stroke="#CBD5E1" strokeWidth="0.6" strokeDasharray="3 6" opacity="0.45" />
          <line x1="112" y1="608" x2="608" y2="112" stroke="#CBD5E1" strokeWidth="0.6" strokeDasharray="3 6" opacity="0.45" />

          {/* Outer Vernier Degree Dial (360° precision ticks + 30° degree labels) */}
          <circle cx={CX} cy={CY} r="338" fill="none" stroke="#93D2FF" strokeWidth="0.9" opacity="0.65" />
          <circle cx={CX} cy={CY} r="326" fill="none" stroke="url(#cm-prism)" strokeWidth="1.2" opacity="0.55" />
          {geometry.degreeTicks.map((t) => (
            <line
              key={`deg-${t.deg}`}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? '#5227CC' : t.isMid ? '#49A6F2' : '#94A3B8'}
              strokeWidth={t.isMajor ? '1.35' : t.isMid ? '0.9' : '0.55'}
              opacity={t.isMajor ? '0.8' : t.isMid ? '0.6' : '0.42'}
            />
          ))}

          {/* Degree numerals every 30° */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const p = polar(CX, CY, 349, deg);
            const isCardinal = deg % 90 === 0;
            return (
              <text
                key={`deg-lbl-${deg}`}
                x={round2(p.x)}
                y={round2(p.y)}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isCardinal ? '#5227CC' : '#7A8196'}
                fontSize={isCardinal ? '8.5' : '7'}
                fontFamily="var(--font-mono)"
                fontWeight={isCardinal ? '700' : '600'}
                opacity={isCardinal ? '0.9' : '0.68'}
              >
                {deg}°
              </text>
            );
          })}

          {/* 4 Ornate Cardinal Solstice Pointers */}
          {[0, 90, 180, 270].map((deg) => {
            const tip = polar(CX, CY, 326, deg);
            const left = polar(CX, CY, 337, deg - 1.6);
            const right = polar(CX, CY, 337, deg + 1.6);
            return (
              <polygon
                key={`card-${deg}`}
                points={`${round2(tip.x)},${round2(tip.y)} ${round2(left.x)},${round2(left.y)} ${round2(right.x)},${round2(right.y)}`}
                fill="url(#cm-gold)"
                stroke="#5227CC"
                strokeWidth="0.6"
              />
            );
          })}
        </g>

        {/* ================================================================= */}
        {/* LAYER 1: Mechanical Clockwork Gears (Outer Crown + 3 Satellites)  */}
        {/* ================================================================= */}
        <g className="cm-parallax-far">
          {/* Outer 72-Tooth Crown Gear */}
          <g className="cm-spin-160-cw" opacity="0.48">
            <path
              d={geometry.outerCrownGear}
              fill="none"
              stroke="url(#cm-prism)"
              strokeWidth="0.9"
            />
          </g>

          {/* 3 Meshed Satellite Clockwork Gears orbiting slowly */}
          <g className="cm-spin-80-ccw" opacity="0.52">
            {geometry.satellites.map((sat) => (
              <g key={sat.id}>
                <g
                  style={{
                    transformOrigin: `${sat.cx}px ${sat.cy}px`,
                    animation: 'cmRotCW 22s linear infinite',
                  }}
                >
                  <path
                    d={sat.path}
                    fill="#FFFFFF"
                    fillOpacity="0.45"
                    stroke="#93D2FF"
                    strokeWidth="0.9"
                  />
                  <circle cx={sat.cx} cy={sat.cy} r="17" fill="none" stroke="#C4B5FD" strokeWidth="0.7" />
                  {sat.spokes.map((sp, i) => (
                    <line
                      key={i}
                      x1={sp.x1}
                      y1={sp.y1}
                      x2={sp.x2}
                      y2={sp.y2}
                      stroke="#93D2FF"
                      strokeWidth="0.8"
                    />
                  ))}
                  <circle cx={sat.cx} cy={sat.cy} r="4.5" fill="#FFF8D4" stroke="#E5B800" strokeWidth="1" />
                  <circle cx={sat.cx} cy={sat.cy} r="1.6" fill="#5227CC" />
                </g>
              </g>
            ))}
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 2: 64 I Ching / Human Design Hexagram Mandala Ring          */}
        {/* ================================================================= */}
        <g className="cm-parallax-mid">
          <circle cx={CX} cy={CY} r="311" fill="none" stroke="#D4DBE6" strokeWidth="0.75" opacity="0.7" />
          <circle cx={CX} cy={CY} r="283" fill="none" stroke="#D4DBE6" strokeWidth="0.85" opacity="0.75" />

          <g className="cm-spin-140-cw">
            {/* Subtle 64 gate dividers */}
            {Array.from({ length: 64 }, (_, i) => {
              const deg = i * (360 / 64) + 360 / 128;
              const p1 = polar(CX, CY, 284, deg);
              const p2 = polar(CX, CY, 310, deg);
              return (
                <line
                  key={`gdiv-${i}`}
                  x1={round2(p1.x)}
                  y1={round2(p1.y)}
                  x2={round2(p2.x)}
                  y2={round2(p2.y)}
                  stroke="#E2E8F0"
                  strokeWidth="0.45"
                  opacity="0.75"
                />
              );
            })}

            {/* 64 Authentic 6-Line Yin/Yang Hexagram Bars */}
            {geometry.hexagramSegments.map((seg, idx) => (
              <line
                key={`hex-${idx}`}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke={seg.isYang ? '#5227CC' : '#49A6F2'}
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity={seg.isYang ? '0.48' : '0.42'}
              />
            ))}
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 3: 12 Earthly Branches (BaZi/Zi Wei) + 12 Zodiac Houses     */}
        {/* ================================================================= */}
        <g className="cm-parallax-mid">
          <g className="cm-spin-96-ccw">
            <circle cx={CX} cy={CY} r="256" fill="none" stroke="#93D2FF" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.6" />

            {/* 12 Sector Dividers (30° each) */}
            {Array.from({ length: 12 }, (_, i) => {
              const deg = i * 30;
              const p1 = polar(CX, CY, 232, deg);
              const p2 = polar(CX, CY, 283, deg);
              return (
                <line
                  key={`sec12-${i}`}
                  x1={round2(p1.x)}
                  y1={round2(p1.y)}
                  x2={round2(p2.x)}
                  y2={round2(p2.y)}
                  stroke="#CBD5E1"
                  strokeWidth="0.8"
                  opacity="0.75"
                />
              );
            })}

            {/* 12 Earthly Branches (BaZi & Zi Wei) + 12 Zodiac Symbols */}
            {EARTHLY_BRANCHES.map((hanzi, i) => {
              const midDeg = i * 30 + 15;
              const pBranch = polar(CX, CY, 269.5, midDeg);
              const pZodiac = polar(CX, CY, 245, midDeg);
              return (
                <g key={`bz-${i}`}>
                  <text
                    x={round2(pBranch.x)}
                    y={round2(pBranch.y)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={i % 3 === 0 ? '#5227CC' : i % 3 === 1 ? '#0A549E' : '#9A7200'}
                    fontSize="11.5"
                    fontWeight="700"
                    opacity="0.85"
                    transform={`rotate(${midDeg} ${round2(pBranch.x)} ${round2(pBranch.y)})`}
                  >
                    {hanzi}
                  </text>
                  <text
                    x={round2(pZodiac.x)}
                    y={round2(pZodiac.y)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#545A6E"
                    fontSize="10"
                    fontWeight="600"
                    opacity="0.72"
                    transform={`rotate(${midDeg} ${round2(pZodiac.x)} ${round2(pZodiac.y)})`}
                  >
                    {ZODIAC_GLYPHS[i]}
                  </text>
                </g>
              );
            })}
          </g>

          {/* 10 Heavenly Stems Sub-Ring (Counter-rotating against 12 Branches -> 60 Jia-Zi Cycle) */}
          <g className="cm-spin-72-cw">
            <circle cx={CX} cy={CY} r="214" fill="none" stroke="#C4B5FD" strokeWidth="0.65" strokeDasharray="2 5" opacity="0.55" />
            {HEAVENLY_STEMS.map((stem, i) => {
              const deg = i * 36;
              const p = polar(CX, CY, 214, deg);
              return (
                <g key={`stem-${i}`}>
                  <circle
                    cx={round2(p.x)}
                    cy={round2(p.y)}
                    r="8.5"
                    fill="#FFFFFF"
                    fillOpacity="0.92"
                    stroke="#DDD6FE"
                    strokeWidth="0.9"
                  />
                  <text
                    x={round2(p.x)}
                    y={round2(p.y) + 0.5}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={i % 2 === 0 ? '#5227CC' : '#0A549E'}
                    fontSize="9.5"
                    fontWeight="700"
                    transform={`rotate(${deg} ${round2(p.x)} ${round2(p.y)})`}
                  >
                    {stem}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 4: 20 Mayan Tzolkin Wheel + 13 Galactic Tone Epicycle       */}
        {/* ================================================================= */}
        <g className="cm-parallax-mid">
          <circle cx={CX} cy={CY} r="203" fill="none" stroke="#E2E8F0" strokeWidth="0.65" opacity="0.75" />
          <circle cx={CX} cy={CY} r="189" fill="none" stroke="#E2E8F0" strokeWidth="0.65" opacity="0.75" />

          {/* 20 Solar Seal Directional Markers */}
          <g className="cm-spin-64-cw">
            {geometry.tzolkinNodes.map((n) => (
              <g key={`tz-${n.idx}`}>
                <line
                  x1={n.x1}
                  y1={n.y1}
                  x2={n.x2}
                  y2={n.y2}
                  stroke={n.color}
                  strokeWidth="1.2"
                  opacity="0.45"
                />
                <rect
                  x={n.x - 3}
                  y={n.y - 3}
                  width="6"
                  height="6"
                  rx="1"
                  fill={n.color}
                  fillOpacity="0.82"
                  stroke="#FFFFFF"
                  strokeWidth="0.75"
                  transform={`rotate(${n.deg + 45} ${n.x} ${n.y})`}
                />
              </g>
            ))}
          </g>

          {/* 13 Galactic Tone Pips + Mid Escapement Gear */}
          <g className="cm-spin-52-ccw">
            <path
              d={geometry.midEscapementGear}
              fill="none"
              stroke="#93D2FF"
              strokeWidth="0.75"
              opacity="0.55"
            />
            {geometry.tonePips.map((tp) => (
              <circle
                key={`tone-${tp.idx}`}
                cx={tp.x}
                cy={tp.y}
                r={tp.isBar ? '2.6' : '1.6'}
                fill={tp.isBar ? '#E5B800' : '#5227CC'}
                opacity={tp.isBar ? '0.88' : '0.58'}
              />
            ))}
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 5: Planetary Orbit, Dynamic Aspect Web & Alidade Needle     */}
        {/* ================================================================= */}
        <g className="cm-parallax-near">
          {/* Primary Prism Orbital Track */}
          <circle cx={CX} cy={CY} r="232" fill="none" stroke="url(#cm-prism)" strokeWidth="1.8" opacity="0.72" />

          {/* Dynamic Sacred Aspect Geometry Web (Grand Trine, Hexagram, Square) */}
          <g className="cm-spin-54-cw">
            <g className="cm-aspect-pulse">
              <polygon
                points={geometry.trinePts}
                fill="none"
                stroke="#5227CC"
                strokeWidth="0.9"
                strokeDasharray="4 4"
                opacity="0.42"
              />
              <polygon
                points={geometry.invTrinePts}
                fill="none"
                stroke="#49A6F2"
                strokeWidth="0.8"
                strokeDasharray="3 5"
                opacity="0.38"
              />
            </g>

            {/* 12 Planetary Medallions with counter-rotated upright symbols */}
            {PLANETS.map((planet, idx) => {
              const p = polar(CX, CY, 232, planet.angle);
              const cx = round2(p.x);
              const cy = round2(p.y);
              const isLuminary = idx === 0 || idx === 1;
              return (
                <g key={`planet-${planet.name}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isLuminary ? '14' : '12'}
                    fill="#FFFFFF"
                    stroke={isLuminary ? '#E5B800' : '#93D2FF'}
                    strokeWidth={isLuminary ? '1.6' : '1.25'}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isLuminary ? '11' : '9.2'}
                    fill={isLuminary ? '#FFFDF0' : '#F8FAFF'}
                    stroke={isLuminary ? '#FFE47A' : '#E2E8F0'}
                    strokeWidth="0.65"
                  />
                  <g
                    className="cm-counter-54-ccw"
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  >
                    <text
                      x={cx}
                      y={cy + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={planet.tone}
                      fontSize={isLuminary ? '13.5' : '12'}
                      fontWeight="700"
                    >
                      {planet.symbol}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>

          {/* Sweeping Astrolabe Alidade (Astronomical Sighting Rule + Lunar Phase Disc) */}
          <g className="cm-spin-34-cw" opacity="0.78">
            <line
              x1={CX}
              y1="42"
              x2={CX}
              y2="678"
              stroke="url(#cm-prism-rev)"
              strokeWidth="1"
              strokeDasharray="10 5 2 5"
              opacity="0.55"
            />
            {/* North Sighting Pointer & Diamond Finial */}
            <polygon
              points="360,34 355.5,52 360,47 364.5,52"
              fill="#5227CC"
              stroke="#FFFFFF"
              strokeWidth="0.6"
            />
            {/* South Counterweight Crescent / Lunar Phase Indicator */}
            <g transform="translate(360, 672)">
              <circle cx="0" cy="0" r="7.5" fill="#1A1429" stroke="#E5B800" strokeWidth="1.1" />
              <path d="M 0 -6.5 A 6.5 6.5 0 0 1 0 6.5 A 4 6.5 0 0 0 0 -6.5 Z" fill="#FFE47A" />
            </g>
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 6: Inner Numerology Ring (1–9, 11, 22, 33) + Core Gear      */}
        {/* ================================================================= */}
        <g className="cm-parallax-near">
          <circle cx={CX} cy={CY} r="150" fill="none" stroke="#49A6F2" strokeWidth="1.05" opacity="0.6" />

          {/* Rotating Square Aspect Chord */}
          <g className="cm-spin-44-ccw">
            <polygon
              points={geometry.squarePts}
              fill="none"
              stroke="#E5B800"
              strokeWidth="0.7"
              strokeDasharray="2 4"
              opacity="0.35"
            />
            {/* Inner 36-Tooth Escapement Gear hugging Central Medallion */}
            <path
              d={geometry.innerCoreGear}
              fill="#FFFFFF"
              fillOpacity="0.45"
              stroke="url(#cm-prism)"
              strokeWidth="1"
              opacity="0.72"
            />
          </g>

          {/* 12 Numerology Medallions */}
          <g className="cm-spin-42-ccw">
            {NUMEROLOGY_NUMBERS.map((item) => {
              const p = polar(CX, CY, 150, item.angle);
              const nx = round2(p.x);
              const ny = round2(p.y);
              const isMaster = item.num.length > 1;
              return (
                <g key={`num-${item.num}`}>
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isMaster ? '11.5' : '10'}
                    fill={isMaster ? '#FFF8D4' : '#FFFFFF'}
                    stroke={isMaster ? '#E5B800' : '#CBD5E1'}
                    strokeWidth={isMaster ? '1.35' : '1'}
                  />
                  <g
                    className="cm-counter-42-cw"
                    style={{ transformOrigin: `${nx}px ${ny}px` }}
                  >
                    <text
                      x={nx}
                      y={ny + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isMaster ? '#1A1429' : '#5227CC'}
                      fontSize={isMaster ? '9.5' : '10.5'}
                      fontFamily="var(--font-mono)"
                      fontWeight="700"
                    >
                      {item.num}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        </g>

        {/* ================================================================= */}
        {/* LAYER 7: Central Crystal Medallion & Pulsing Human Design Core    */}
        {/* ================================================================= */}
        <g className="cm-parallax-near">
          {/* Central Medallion Plate with Double Horological Bezel */}
          <circle
            cx={CX}
            cy={CY}
            r="116"
            fill="url(#cm-core-plate)"
            stroke="url(#cm-prism)"
            strokeWidth="1.6"
          />
          <circle
            cx={CX}
            cy={CY}
            r="110"
            fill="none"
            stroke="#D4DBE6"
            strokeWidth="0.75"
            strokeDasharray="2 3"
          />

          {/* Ultra-faint Sacred Geometry Flower-of-Life Backing */}
          <g opacity="0.16">
            <circle cx={CX} cy={CY} r="38" fill="none" stroke="#5227CC" strokeWidth="0.7" />
            {geometry.sacredPetals.map((pt, i) => (
              <circle
                key={`petal-${i}`}
                cx={pt.cx}
                cy={pt.cy}
                r="38"
                fill="none"
                stroke={i % 2 === 0 ? '#5227CC' : '#49A6F2'}
                strokeWidth="0.65"
              />
            ))}
          </g>

          {/* Human Design Channels with Flowing Energy Pulses */}
          <g>
            {HD_CHANNELS.map((ch, idx) => {
              const p1 = HD_CENTERS[ch.from];
              const p2 = HD_CENTERS[ch.to];
              const isPrimary = idx === activeChannelA;
              const isSecondary = idx === activeChannelB;
              const isActive = isPrimary || isSecondary;
              return (
                <g key={`ch-${ch.id}`}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isPrimary ? '#5227CC' : isSecondary ? '#49A6F2' : '#CBD5E1'}
                    strokeWidth={isActive ? '2.4' : '1.15'}
                    strokeDasharray={isActive ? 'none' : '2 3'}
                    opacity={isActive ? '0.92' : '0.72'}
                    style={{ transition: 'stroke 0.35s ease, stroke-width 0.35s ease' }}
                  />
                  {isActive && (
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isPrimary ? '#FFE47A' : '#FFFFFF'}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      className="cm-energy-flow"
                      filter="url(#cm-soft-glow)"
                    />
                  )}
                </g>
              );
            })}

            {/* 9 Human Design Centers */}
            {(Object.entries(HD_CENTERS) as Array<[CenterKey, (typeof HD_CENTERS)[CenterKey]]>).map(
              ([key, center]) => {
                const isLit = activeCenters.has(key);
                const strokeColor = isLit ? '#5227CC' : '#49A6F2';
                const fillColor = isLit ? '#FFD426' : '#FFFFFF';
                const glowAttr = isLit ? 'url(#cm-soft-glow)' : undefined;

                if (center.shape === 'triangle-up') {
                  const points = `${center.x},${center.y - 10} ${center.x - 10.5},${center.y + 7.5} ${center.x + 10.5},${center.y + 7.5}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.6"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                if (center.shape === 'triangle-down') {
                  const points = `${center.x - 10.5},${center.y - 7.5} ${center.x + 10.5},${center.y - 7.5} ${center.x},${center.y + 10}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.6"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                if (center.shape === 'diamond') {
                  const s = 10.5;
                  const points = `${center.x},${center.y - s} ${center.x + s},${center.y} ${center.x},${center.y + s} ${center.x - s},${center.y}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.6"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                if (center.shape === 'triangle-small') {
                  const points = `${center.x},${center.y - 7.5} ${center.x + 8.5},${center.y + 6.5} ${center.x - 8.5},${center.y + 6.5}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.5"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                if (center.shape === 'triangle-left') {
                  const points = `${center.x + 7.5},${center.y - 8.5} ${center.x + 7.5},${center.y + 8.5} ${center.x - 8.5},${center.y}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.5"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                if (center.shape === 'triangle-right') {
                  const points = `${center.x - 7.5},${center.y - 8.5} ${center.x - 7.5},${center.y + 8.5} ${center.x + 8.5},${center.y}`;
                  return (
                    <polygon
                      key={key}
                      points={points}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth="1.5"
                      filter={glowAttr}
                      style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                    />
                  );
                }
                return (
                  <rect
                    key={key}
                    x={center.x - 9.5}
                    y={center.y - 9.5}
                    width="19"
                    height="19"
                    rx="3.2"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth="1.6"
                    filter={glowAttr}
                    style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
                  />
                );
              }
            )}
          </g>
        </g>
      </svg>
    </div>
  );
};
