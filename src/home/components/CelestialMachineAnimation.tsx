import React, { useState, useEffect } from 'react';

const PLANETS = [
  { symbol: '☉', name: 'Sun', angle: 0 },
  { symbol: '☽', name: 'Moon', angle: 30 },
  { symbol: '☿', name: 'Mercury', angle: 60 },
  { symbol: '♀', name: 'Venus', angle: 90 },
  { symbol: '♂', name: 'Mars', angle: 120 },
  { symbol: '♃', name: 'Jupiter', angle: 150 },
  { symbol: '♄', name: 'Saturn', angle: 180 },
  { symbol: '♅', name: 'Uranus', angle: 210 },
  { symbol: '♆', name: 'Neptune', angle: 240 },
  { symbol: '♇', name: 'Pluto', angle: 270 },
  { symbol: '☊', name: 'Node', angle: 300 },
  { symbol: '⚸', name: 'Lilith', angle: 330 },
];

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
  head: { x: 300, y: 220, label: 'Head', shape: 'triangle-up' },
  ajna: { x: 300, y: 248, label: 'Ajna', shape: 'triangle-down' },
  throat: { x: 300, y: 278, label: 'Throat', shape: 'square' },
  gCenter: { x: 300, y: 312, label: 'G', shape: 'diamond' },
  heart: { x: 334, y: 326, label: 'Heart', shape: 'triangle-small' },
  spleen: { x: 258, y: 345, label: 'Spleen', shape: 'triangle-left' },
  solarPlexus: { x: 342, y: 345, label: 'Solar', shape: 'triangle-right' },
  sacral: { x: 300, y: 350, label: 'Sacral', shape: 'square' },
  root: { x: 300, y: 382, label: 'Root', shape: 'square' },
};

const HD_CHANNELS = [
  { id: 'head-ajna', from: 'head', to: 'ajna' },
  { id: 'ajna-throat', from: 'ajna', to: 'throat' },
  { id: 'throat-g', from: 'throat', to: 'gCenter' },
  { id: 'throat-heart', from: 'throat', to: 'heart' },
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

export const CelestialMachineAnimation: React.FC = () => {
  const [activeChannelIndex, setActiveChannelIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChannelIndex((prev) => (prev + 1) % HD_CHANNELS.length);
    }, 750);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto select-none pointer-events-none">
      <svg viewBox="0 0 600 600" width="100%" height="100%" className="overflow-visible">
        <defs>
          <linearGradient id="orias-astrolabe-prism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5227CC" />
            <stop offset="50%" stopColor="#49A6F2" />
            <stop offset="100%" stopColor="#FFD426" />
          </linearGradient>
          <radialGradient id="orias-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EFEAFE" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#E5F4FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <style>
            {`
              @keyframes oriasRotateCW {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
              @keyframes oriasRotateCCW {
                from { transform: rotate(360deg); }
                to { transform: rotate(0deg); }
              }
              .orias-planet-ring {
                transform-origin: 300px 300px;
                animation: oriasRotateCW 48s linear infinite;
              }
              .orias-num-ring {
                transform-origin: 300px 300px;
                animation: oriasRotateCCW 36s linear infinite;
              }
            `}
          </style>
        </defs>

        {/* Soft Crystal Halo */}
        <circle cx="300" cy="300" r="275" fill="url(#orias-core-glow)" />

        {/* Astrolabe Framework Circles */}
        <circle cx="300" cy="300" r="280" fill="none" stroke="#93D2FF" strokeWidth="1.2" strokeDasharray="4 6" opacity="0.7" />
        <circle cx="300" cy="300" r="230" fill="none" stroke="url(#orias-astrolabe-prism)" strokeWidth="1.6" opacity="0.65" />
        <circle cx="300" cy="300" r="165" fill="none" stroke="#93D2FF" strokeWidth="1.2" opacity="0.75" />
        <circle cx="300" cy="300" r="112" fill="#FFFFFF" fillOpacity="0.88" stroke="#D4DBE6" strokeWidth="1.5" />

        {/* Axial Hairlines */}
        <line x1="300" y1="20" x2="300" y2="580" stroke="#D4DBE6" strokeWidth="1" opacity="0.65" />
        <line x1="20" y1="300" x2="580" y2="300" stroke="#D4DBE6" strokeWidth="1" opacity="0.65" />
        <line x1="102" y1="102" x2="498" y2="498" stroke="#D4DBE6" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
        <line x1="102" y1="498" x2="498" y2="102" stroke="#D4DBE6" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />

        {/* Outer Ring: 12 Planets */}
        <g className="orias-planet-ring">
          {Array.from({ length: 36 }).map((_, i) => {
            const rad = (i * 10 * Math.PI) / 180;
            const x1 = 300 + 225 * Math.cos(rad);
            const y1 = 300 + 225 * Math.sin(rad);
            const x2 = 300 + 235 * Math.cos(rad);
            const y2 = 300 + 235 * Math.sin(rad);
            return (
              <line
                key={`tick-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? '#5227CC' : '#93D2FF'}
                strokeWidth={i % 3 === 0 ? '1.8' : '1'}
                opacity={i % 3 === 0 ? '0.8' : '0.5'}
              />
            );
          })}

          {PLANETS.map((planet, idx) => {
            const rad = (planet.angle * Math.PI) / 180;
            const cx = 300 + 230 * Math.cos(rad);
            const cy = 300 + 230 * Math.sin(rad);
            return (
              <g key={`planet-${idx}`}>
                <circle cx={cx} cy={cy} r="13" fill="#FFFFFF" stroke="#93D2FF" strokeWidth="1.4" />
                <text
                  x={cx}
                  y={cy + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={idx % 3 === 0 ? '#5227CC' : idx % 3 === 1 ? '#0A549E' : '#B58900'}
                  fontSize="13"
                  fontWeight="700"
                >
                  {planet.symbol}
                </text>
              </g>
            );
          })}
        </g>

        {/* Inner Ring: Numerology Numbers */}
        <g className="orias-num-ring">
          <circle cx="300" cy="300" r="165" fill="none" stroke="#49A6F2" strokeWidth="1" opacity="0.45" strokeDasharray="3 5" />
          {NUMEROLOGY_NUMBERS.map((item, idx) => {
            const rad = (item.angle * Math.PI) / 180;
            const nx = 300 + 165 * Math.cos(rad);
            const ny = 300 + 165 * Math.sin(rad);
            const isMaster = item.num.length > 1;
            return (
              <g key={`num-${idx}`}>
                <circle
                  cx={nx}
                  cy={ny}
                  r="11"
                  fill={isMaster ? '#FFF8D4' : '#F4F5F8'}
                  stroke={isMaster ? '#E5B800' : '#D4DBE6'}
                  strokeWidth="1.2"
                />
                <text
                  x={nx}
                  y={ny + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isMaster ? '#1A1429' : '#5227CC'}
                  fontSize={isMaster ? '10' : '11'}
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                >
                  {item.num}
                </text>
              </g>
            );
          })}
        </g>

        {/* Center: Human Design Bodygraph */}
        <g>
          {HD_CHANNELS.map((ch, idx) => {
            const p1 = (HD_CENTERS as Record<string, { x: number; y: number }>)[ch.from];
            const p2 = (HD_CENTERS as Record<string, { x: number; y: number }>)[ch.to];
            const isActive = idx === activeChannelIndex;
            return (
              <line
                key={`channel-${ch.id}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={isActive ? '#5227CC' : '#D4DBE6'}
                strokeWidth={isActive ? '2.8' : '1.4'}
                strokeDasharray={isActive ? 'none' : '2 3'}
                style={{ transition: 'stroke 0.25s ease, stroke-width 0.25s ease' }}
              />
            );
          })}

          {Object.entries(HD_CENTERS).map(([key, center]) => {
            const currentChannel = HD_CHANNELS[activeChannelIndex];
            const isCenterActive = currentChannel.from === key || currentChannel.to === key;
            const strokeColor = isCenterActive ? '#5227CC' : '#49A6F2';
            const fillColor = isCenterActive ? '#FFD426' : '#FFFFFF';

            if (center.shape === 'triangle-up') {
              const points = `${center.x},${center.y - 10} ${center.x - 10},${center.y + 7} ${center.x + 10},${center.y + 7}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.6" />;
            }
            if (center.shape === 'triangle-down') {
              const points = `${center.x - 10},${center.y - 7} ${center.x + 10},${center.y - 7} ${center.x},${center.y + 10}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.6" />;
            }
            if (center.shape === 'diamond') {
              const s = 10;
              const points = `${center.x},${center.y - s} ${center.x + s},${center.y} ${center.x},${center.y + s} ${center.x - s},${center.y}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.6" />;
            }
            if (center.shape === 'triangle-small') {
              const points = `${center.x},${center.y - 7} ${center.x + 8},${center.y + 6} ${center.x - 8},${center.y + 6}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />;
            }
            if (center.shape === 'triangle-left') {
              const points = `${center.x + 7},${center.y - 8} ${center.x + 7},${center.y + 8} ${center.x - 8},${center.y}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />;
            }
            if (center.shape === 'triangle-right') {
              const points = `${center.x - 7},${center.y - 8} ${center.x - 7},${center.y + 8} ${center.x + 8},${center.y}`;
              return <polygon key={key} points={points} fill={fillColor} stroke={strokeColor} strokeWidth="1.5" />;
            }
            return (
              <rect
                key={key}
                x={center.x - 9}
                y={center.y - 9}
                width="18"
                height="18"
                rx="3"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth="1.6"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};
