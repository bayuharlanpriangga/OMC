import { BaseChartResult } from '../../../types/systems';
import {
  downloadCanvasAsPng,
  rasterizeSvgToImage,
} from '../../shared/export-chart-png';
import { PLANET_GLYPHS, SIGN_GLYPHS } from '../data/constants';
import {
  AspectType,
  AstrologicalElement,
  AstrologyCalculationResult,
  ChartAspect,
  PlanetPosition,
} from '../types';

const FONT_SANS =
  '"Plus Jakarta Sans", "Inter", "Segoe UI", "Segoe UI Symbol", "Apple Symbols", "Noto Sans Symbols 2", system-ui, sans-serif';
const FONT_MONO =
  '"JetBrains Mono", "Cascadia Mono", "Consolas", ui-monospace, monospace';

const COLORS = {
  bg: '#F4F5F8',
  cardBg: '#FFFFFF',
  cardBorder: '#DFDAEE',
  hairline: '#ECE8F7',
  rowAlt: '#FAF9FE',
  ink: '#1A1429',
  inkMuted: '#545A6E',
  inkSoft: '#7D8296',
  accent: '#5227CC',
  accentSoft: '#F3EEFF',
  accentBorder: '#D8CBF8',
  sky: '#0A549E',
  skySoft: '#EFF7FF',
  rose: '#E11D48',
  roseSoft: '#FFF1F5',
  gold: '#B45309',
  goldSoft: '#FFFBEB',
  emerald: '#0F766E',
  emeraldSoft: '#ECFDF5',
};

const ELEMENT_COLORS: Record<AstrologicalElement, { text: string; bg: string; border: string }> = {
  Fire: { text: '#C81E4E', bg: '#FFF1F5', border: '#FBCFE8' },
  Earth: { text: '#9A5B06', bg: '#FFFBEB', border: '#FDE68A' },
  Air: { text: '#0A549E', bg: '#EFF8FF', border: '#BFDBFE' },
  Water: { text: '#5227CC', bg: '#F4F0FF', border: '#DDD6FE' },
};

const ASPECT_STYLE: Record<
  AspectType,
  { symbol: string; short: string; color: string; bg: string; border: string }
> = {
  Conjunction: {
    symbol: '☌',
    short: 'Conj',
    color: '#5227CC',
    bg: '#F4F0FF',
    border: '#D8CBF8',
  },
  Trine: {
    symbol: '△',
    short: 'Trine',
    color: '#0A549E',
    bg: '#EFF8FF',
    border: '#BFDBFE',
  },
  Sextile: {
    symbol: '⚹',
    short: 'Sext',
    color: '#0F766E',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  Square: {
    symbol: '□',
    short: 'Sq',
    color: '#E11D48',
    bg: '#FFF1F5',
    border: '#FECDD3',
  },
  Opposition: {
    symbol: '☍',
    short: 'Opp',
    color: '#E11D48',
    bg: '#FFF1F5',
    border: '#FECDD3',
  },
};

const BODY_SHORT_CODE: Record<string, string> = {
  sun: 'SU',
  moon: 'MO',
  mercury: 'ME',
  venus: 'VE',
  mars: 'MA',
  jupiter: 'JU',
  saturn: 'SA',
  uranus: 'UR',
  neptune: 'NE',
  pluto: 'PL',
  'north-node': 'NN',
  'south-node': 'SN',
  chiron: 'CH',
  lilith: 'LI',
  fortune: 'PF',
  ascendant: 'AC',
  midheaven: 'MC',
};

const HOUSE_ANGLE_TAG: Record<number, string> = {
  1: 'ASC',
  4: 'IC',
  7: 'DSC',
  10: 'MC',
};

function normalizeBodyKey(raw: string): string {
  const slug = raw.toLowerCase().trim().replace(/[\s_]+/g, '-');
  if (slug === 'asc' || slug === 'ascendant') return 'ascendant';
  if (slug === 'mc' || slug === 'midheaven') return 'midheaven';
  if (slug.includes('north') && slug.includes('node')) return 'north-node';
  if (slug.includes('south') && slug.includes('node')) return 'south-node';
  if (slug.includes('fortune')) return 'fortune';
  if (slug.includes('lilith')) return 'lilith';
  if (slug.includes('chiron')) return 'chiron';
  return slug;
}

function compactBodyName(name: string): string {
  if (name === 'North Node') return 'N. Node';
  if (name === 'South Node') return 'S. Node';
  if (name === 'Part of Fortune') return 'Fortune';
  if (name === 'Ascendant') return 'ASC';
  if (name === 'Midheaven') return 'MC';
  return name;
}

function capitalizeWords(raw: string): string {
  return raw
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function formatDegMin(deg: number, min: number): string {
  return `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'`;
}

function formatCoord(lat: number, lon: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lon).toFixed(2)}°${lonDir}`;
}

function formatReturnMoment(iso?: string, timeZone?: string): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: timeZone || 'UTC',
      dateStyle: 'medium',
      timeStyle: 'short',
      hour12: false,
    }).format(date);
  } catch {
    return `${date.toISOString().replace('T', ' ').slice(0, 16)} UTC`;
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 16
) {
  ctx.save();
  ctx.shadowColor = 'rgba(26, 20, 41, 0.055)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 4;
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.fillStyle = COLORS.cardBg;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.strokeStyle = COLORS.cardBorder;
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  opts: {
    bg: string;
    border?: string;
    color: string;
    font?: string;
    px?: number;
    h?: number;
    alignRight?: boolean;
  }
): number {
  const font = opts.font || `700 11px ${FONT_SANS}`;
  const px = opts.px ?? 10;
  const h = opts.h ?? 22;
  ctx.font = font;
  const tw = ctx.measureText(text).width;
  const w = Math.ceil(tw + px * 2);
  const drawX = opts.alignRight ? x - w : x;

  drawRoundedRect(ctx, drawX, y, w, h, h / 2);
  ctx.fillStyle = opts.bg;
  ctx.fill();
  if (opts.border) {
    ctx.strokeStyle = opts.border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.fillStyle = opts.color;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(text, drawX + w / 2, y + h / 2 + 0.5);
  return w;
}

function drawSectionHeader(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  title: string,
  badge?: string
): number {
  const headerH = 44;
  ctx.fillStyle = COLORS.ink;
  ctx.font = `800 14px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + 20, y + headerH / 2);

  if (badge) {
    drawPill(ctx, x + w - 20, y + (headerH - 22) / 2, badge, {
      bg: COLORS.accentSoft,
      border: COLORS.accentBorder,
      color: COLORS.accent,
      font: `700 11px ${FONT_MONO}`,
      px: 10,
      h: 22,
      alignRight: true,
    });
  }

  ctx.beginPath();
  ctx.moveTo(x + 1, y + headerH);
  ctx.lineTo(x + w - 1, y + headerH);
  ctx.strokeStyle = COLORS.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  return y + headerH;
}

function buildPlanetaryRows(calc: AstrologyCalculationResult): PlanetPosition[] {
  const rows: PlanetPosition[] = [...calc.planets];
  const existingKeys = new Set(rows.map((p) => normalizeBodyKey(p.name)));

  if (calc.hasExactTime && calc.ascendant && !existingKeys.has('ascendant')) {
    rows.push({
      ...calc.ascendant,
      id: 'ascendant',
      name: 'Ascendant',
      glyph: PLANET_GLYPHS.Ascendant || 'AC',
      house: 1,
    });
    existingKeys.add('ascendant');
  }
  if (calc.hasExactTime && calc.midheaven && !existingKeys.has('midheaven')) {
    rows.push({
      ...calc.midheaven,
      id: 'midheaven',
      name: 'Midheaven',
      glyph: PLANET_GLYPHS.Midheaven || 'MC',
      house: 10,
    });
  }
  return rows;
}

interface GridBody {
  key: string;
  name: string;
  glyph: string;
  code: string;
}

function buildAspectGridBodies(calc: AstrologyCalculationResult): GridBody[] {
  const out: GridBody[] = [];
  const seen = new Set<string>();

  const push = (name: string, fallbackGlyph?: string) => {
    const key = normalizeBodyKey(name);
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      key,
      name,
      glyph: PLANET_GLYPHS[name] || fallbackGlyph || name.slice(0, 2).toUpperCase(),
      code: BODY_SHORT_CODE[key] || name.slice(0, 2).toUpperCase(),
    });
  };

  for (const p of calc.planets) {
    push(p.name, p.glyph);
  }

  // Sertakan ASC/MC di matriks apabila memiliki aspek atau waktu eksak tersedia (maks 15 baris agar tetap tajam)
  const aspectBodies = new Set<string>();
  for (const a of calc.aspects) {
    aspectBodies.add(normalizeBodyKey(a.planet1));
    aspectBodies.add(normalizeBodyKey(a.planet2));
  }
  if (calc.hasExactTime && calc.ascendant && aspectBodies.has('ascendant')) {
    push('Ascendant', 'AC');
  }
  if (calc.hasExactTime && calc.midheaven && aspectBodies.has('midheaven')) {
    push('Midheaven', 'MC');
  }

  return out;
}

function buildAspectLookup(aspects: readonly ChartAspect[]): Map<string, ChartAspect> {
  const map = new Map<string, ChartAspect>();
  const sorted = [...aspects].sort((a, b) => a.orb - b.orb);
  for (const asp of sorted) {
    const k1 = normalizeBodyKey(asp.planet1);
    const k2 = normalizeBodyKey(asp.planet2);
    const pairKey = [k1, k2].sort().join(':');
    if (!map.has(pairKey)) {
      map.set(pairKey, asp);
    }
  }
  return map;
}

/**
 * Mengekspor lembar chart Astrology menyeluruh (Natal Wheel + Identitas + Big Three + Komposisi +
 * Tabel Planet + House Cusps 1-12 + Matriks Aspek Segitiga + Daftar Major Aspects) ke PNG resolusi 2x.
 */
export async function downloadAstrologyChartSheetPng(
  wheelSvg: SVGSVGElement,
  result: BaseChartResult<AstrologyCalculationResult>,
  filename: string
): Promise<void> {
  const calc = result.data;
  const profile = result.profiles[0];

  const SCALE = 2;
  const W = 1440;
  const PAD = 36;
  const GAP = 20;
  const INNER_W = W - PAD * 2; // 1368
  const LEFT_W = 640;
  const RIGHT_W = INNER_W - LEFT_W - GAP; // 708

  const planetRows = buildPlanetaryRows(calc);
  const gridBodies = buildAspectGridBodies(calc);
  const aspectLookup = buildAspectLookup(calc.aspects);
  const sortedAspects = [...calc.aspects].sort((a, b) => a.orb - b.orb);

  // Rasterisasi Natal Wheel SVG lebih dulu di resolusi tinggi
  const wheelImg = await rasterizeSvgToImage(wheelSvg, SCALE);

  // --- Kalkulasi tinggi dinamis tiap zona ---
  const returnMoment =
    calc.chartType === 'solar-return' || calc.chartType === 'lunar-return'
      ? formatReturnMoment(calc.metadata.utcTimestamp, profile?.timezone)
      : null;

  const headerH = returnMoment ? 236 : 218;

  const PLANET_ROW_H = 26;
  const planetCardH = 44 + 28 + planetRows.length * PLANET_ROW_H + 16;

  const HOUSE_ROW_H = 30;
  const hasHouses = calc.hasExactTime && calc.houses.length === 12;
  const houseCardH = hasHouses ? 44 + 26 + 6 * HOUSE_ROW_H + 16 : 44 + 78;

  const rightMiddleH = planetCardH + 16 + houseCardH;
  const wheelMinH = 44 + 600 + 44; // header + wheel + legend
  const middleH = Math.max(wheelMinH, rightMiddleH);

  // Zona bawah: Matriks Aspek Segitiga (kiri) + Daftar Major Aspects (kanan)
  const gridCount = Math.max(gridBodies.length, 1);
  const gridPad = 18;
  const gridCell = Math.max(30, Math.min(42, Math.floor((LEFT_W - gridPad * 2) / gridCount)));
  const gridTotalSize = gridCell * gridCount;
  const aspectGridCardH = 44 + gridPad + gridTotalSize + 36;

  const aspectListCols = sortedAspects.length > 14 ? 2 : 1;
  const aspectRowsPerCol = Math.max(1, Math.ceil(sortedAspects.length / aspectListCols));
  const ASPECT_ROW_H = 27;
  const aspectListCardH =
    sortedAspects.length > 0
      ? 44 + 14 + aspectRowsPerCol * ASPECT_ROW_H + 34
      : 44 + 76;

  const bottomH = Math.max(aspectGridCardH, aspectListCardH);
  const footerH = 32;

  const totalH = PAD + headerH + GAP + middleH + GAP + bottomH + 16 + footerH + PAD;

  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = totalH * SCALE;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(SCALE, SCALE);

  // Background utama
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, totalH);

  // ============================================================
  // ZONA 1: HEADER IDENTITAS, BIG THREE & KOMPOSISI
  // ============================================================
  let curY = PAD;
  drawCard(ctx, PAD, curY, INNER_W, headerH, 18);

  // Accent top bar tipis di dalam header card
  ctx.save();
  drawRoundedRect(ctx, PAD, curY, INNER_W, headerH, 18);
  ctx.clip();
  const topGrad = ctx.createLinearGradient(PAD, curY, PAD + INNER_W, curY);
  topGrad.addColorStop(0, '#6A3EE6');
  topGrad.addColorStop(0.5, '#49A6F2');
  topGrad.addColorStop(1, '#F5B700');
  ctx.fillStyle = topGrad;
  ctx.fillRect(PAD, curY, INNER_W, 5);
  ctx.restore();

  const hx = PAD + 24;
  let hy = curY + 26;

  ctx.fillStyle = COLORS.accent;
  ctx.font = `800 11px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('ORIAS METAPHYSICA · ASTROLOGY CHART SHEET', hx, hy);

  const chartTypeLabel = result.chartTypeName || 'Natal Chart';
  drawPill(ctx, PAD + INNER_W - 24, curY + 18, chartTypeLabel, {
    bg: COLORS.accentSoft,
    border: COLORS.accentBorder,
    color: COLORS.accent,
    font: `800 12px ${FONT_SANS}`,
    px: 14,
    h: 26,
    alignRight: true,
  });

  hy += 26;
  ctx.fillStyle = COLORS.ink;
  ctx.font = `800 24px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.fillText(profile?.name || 'Profil Astrologi', hx, hy);

  const systemParts = [
    `${capitalizeWords(calc.houseSystem)} Houses`,
    capitalizeWords(calc.zodiacSystem),
    calc.metadata.nodeType ? `${capitalizeWords(calc.metadata.nodeType)} Node` : null,
    calc.zodiacSystem === 'sidereal' && typeof calc.metadata.ayanamsa === 'number'
      ? `Ayanamsa ${calc.metadata.ayanamsa.toFixed(2)}°`
      : null,
  ].filter(Boolean);

  ctx.fillStyle = COLORS.inkMuted;
  ctx.font = `600 12px ${FONT_MONO}`;
  ctx.textAlign = 'right';
  ctx.fillText(systemParts.join(' · '), PAD + INNER_W - 24, hy + 2);

  hy += 24;
  const birthTimeText =
    !profile || profile.isTimeUnknown || !profile.birthTime
      ? 'Jam lahir tidak diketahui'
      : `${profile.birthTime} (${profile.timezone || 'UTC'})`;
  const locationText = profile
    ? [profile.birthPlace, profile.country].filter(Boolean).join(', ')
    : '-';
  const coordText =
    profile && typeof profile.latitude === 'number' && typeof profile.longitude === 'number'
      ? ` · ${formatCoord(profile.latitude, profile.longitude)}`
      : '';

  ctx.fillStyle = COLORS.inkMuted;
  ctx.font = `600 12.5px ${FONT_SANS}`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `Lahir: ${profile?.birthDate || '-'}  ·  ${birthTimeText}  ·  ${locationText}${coordText}`,
    hx,
    hy
  );

  if (returnMoment) {
    hy += 18;
    ctx.fillStyle = COLORS.sky;
    ctx.font = `700 11.5px ${FONT_MONO}`;
    ctx.fillText(
      `Momen Return Eksak: ${returnMoment} (${profile?.timezone || 'UTC'})`,
      hx,
      hy
    );
  }

  // Hairline pembatas antara metadata dan Big Three / Komposisi
  const stripY = curY + (returnMoment ? 120 : 102);
  ctx.beginPath();
  ctx.moveTo(PAD + 20, stripY);
  ctx.lineTo(PAD + INNER_W - 20, stripY);
  ctx.strokeStyle = COLORS.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Strip Big Three + Midheaven (4 kotak) di sisi kiri
  const sun = calc.planets.find((p) => p.name === 'Sun');
  const moon = calc.planets.find((p) => p.name === 'Moon');
  const bigTiles = [
    {
      label: 'SUN',
      glyph: '☉',
      pos: sun,
      tint: COLORS.goldSoft,
      accent: COLORS.gold,
      fallback: '-',
    },
    {
      label: 'MOON',
      glyph: '☽',
      pos: moon,
      tint: COLORS.skySoft,
      accent: COLORS.sky,
      fallback: '-',
    },
    {
      label: 'ASCENDANT',
      glyph: 'AC',
      pos: calc.hasExactTime ? calc.ascendant : undefined,
      tint: COLORS.accentSoft,
      accent: COLORS.accent,
      fallback: 'Jam kosong',
    },
    {
      label: 'MIDHEAVEN',
      glyph: 'MC',
      pos: calc.hasExactTime ? calc.midheaven : undefined,
      tint: COLORS.emeraldSoft,
      accent: COLORS.emerald,
      fallback: 'Jam kosong',
    },
  ];

  const tileY = stripY + 14;
  const tileH = 84;
  const tileW = 186;
  const tileGap = 12;

  bigTiles.forEach((t, idx) => {
    const tx = hx + idx * (tileW + tileGap);
    drawRoundedRect(ctx, tx, tileY, tileW, tileH, 12);
    ctx.fillStyle = t.tint;
    ctx.fill();
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = t.accent;
    ctx.font = `800 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${t.glyph}  ${t.label}`, tx + 12, tileY + 19);

    if (t.pos) {
      ctx.fillStyle = COLORS.ink;
      ctx.font = `800 15px ${FONT_SANS}`;
      ctx.fillText(`${SIGN_GLYPHS[t.pos.sign]} ${t.pos.sign}`, tx + 12, tileY + 44);

      const houseLabel =
        t.label === 'ASCENDANT'
          ? 'House 1'
          : t.label === 'MIDHEAVEN'
            ? 'House 10'
            : t.pos.house > 0
              ? `House ${t.pos.house}`
              : t.pos.element;

      ctx.fillStyle = COLORS.inkMuted;
      ctx.font = `600 11.5px ${FONT_MONO}`;
      ctx.fillText(
        `${formatDegMin(t.pos.degree, t.pos.minute)} · ${houseLabel}`,
        tx + 12,
        tileY + 66
      );
    } else {
      ctx.fillStyle = COLORS.inkSoft;
      ctx.font = `700 13px ${FONT_SANS}`;
      ctx.fillText(t.fallback, tx + 12, tileY + 48);
    }
  });

  // Komposisi Elemen & Modalitas di sisi kanan strip
  const compX = hx + 4 * (tileW + tileGap) + 8;
  const compW = PAD + INNER_W - 24 - compX;
  drawRoundedRect(ctx, compX, tileY, compW, tileH, 12);
  ctx.fillStyle = COLORS.rowAlt;
  ctx.fill();
  ctx.strokeStyle = COLORS.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = `800 10px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.fillText('ELEMENTS', compX + 14, tileY + 21);

  const elementsOrder: AstrologicalElement[] = ['Fire', 'Earth', 'Air', 'Water'];
  let chipX = compX + 94;
  for (const el of elementsOrder) {
    const ec = ELEMENT_COLORS[el];
    const used = drawPill(ctx, chipX, tileY + 10, `${el} ${calc.elementBalance[el]}`, {
      bg: ec.bg,
      border: ec.border,
      color: ec.text,
      font: `700 11px ${FONT_MONO}`,
      px: 9,
      h: 22,
    });
    chipX += used + 8;
  }

  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = `800 10px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.fillText('MODALITIES', compX + 14, tileY + 59);

  const modalitiesOrder: Array<'Cardinal' | 'Fixed' | 'Mutable'> = [
    'Cardinal',
    'Fixed',
    'Mutable',
  ];
  chipX = compX + 94;
  for (const mod of modalitiesOrder) {
    const used = drawPill(ctx, chipX, tileY + 48, `${mod} ${calc.modalityBalance[mod]}`, {
      bg: '#FFFFFF',
      border: COLORS.cardBorder,
      color: COLORS.ink,
      font: `700 11px ${FONT_MONO}`,
      px: 10,
      h: 22,
    });
    chipX += used + 8;
  }

  // ============================================================
  // ZONA 2: NATAL WHEEL (KIRI) + PLANETARY POSITIONS & HOUSES (KANAN)
  // ============================================================
  curY += headerH + GAP;

  // --- KIRI: NATAL WHEEL CARD ---
  drawCard(ctx, PAD, curY, LEFT_W, middleH, 16);
  const wheelBodyTop = drawSectionHeader(
    ctx,
    PAD,
    curY,
    LEFT_W,
    'Natal Wheel',
    `${capitalizeWords(calc.houseSystem)} · ${capitalizeWords(calc.zodiacSystem)}`
  );

  const wheelFooterH = 38;
  const availW = LEFT_W - 28;
  const availH = middleH - (wheelBodyTop - curY) - wheelFooterH - 16;
  const ratio = Math.min(availW / wheelImg.baseWidth, availH / wheelImg.baseHeight);
  const renderW = wheelImg.baseWidth * ratio;
  const renderH = wheelImg.baseHeight * ratio;
  const renderX = PAD + (LEFT_W - renderW) / 2;
  const renderY = wheelBodyTop + 8 + (availH - renderH) / 2;
  ctx.drawImage(wheelImg.image, renderX, renderY, renderW, renderH);

  // Legend aspek di bagian bawah kartu Natal Wheel
  const legY = curY + middleH - wheelFooterH;
  ctx.beginPath();
  ctx.moveTo(PAD + 16, legY);
  ctx.lineTo(PAD + LEFT_W - 16, legY);
  ctx.strokeStyle = COLORS.hairline;
  ctx.lineWidth = 1;
  ctx.stroke();

  const legendItems: Array<{ label: string; color: string }> = [
    { label: '☌ Conj 0°', color: ASPECT_STYLE.Conjunction.color },
    { label: '△ Trine 120°', color: ASPECT_STYLE.Trine.color },
    { label: '⚹ Sext 60°', color: ASPECT_STYLE.Sextile.color },
    { label: '□ Square 90°', color: ASPECT_STYLE.Square.color },
    { label: '☍ Opp 180°', color: ASPECT_STYLE.Opposition.color },
  ];
  const legStep = (LEFT_W - 32) / legendItems.length;
  legendItems.forEach((item, idx) => {
    ctx.fillStyle = item.color;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.label, PAD + 16 + legStep * idx + legStep / 2, legY + wheelFooterH / 2);
  });

  // --- KANAN ATAS: PLANETARY POSITIONS CARD ---
  const rightX = PAD + LEFT_W + GAP;
  drawCard(ctx, rightX, curY, RIGHT_W, planetCardH, 16);
  let py = drawSectionHeader(
    ctx,
    rightX,
    curY,
    RIGHT_W,
    'Planetary Positions',
    `${planetRows.length} Bodies`
  );

  // Table header
  ctx.fillStyle = COLORS.rowAlt;
  ctx.fillRect(rightX + 1, py, RIGHT_W - 2, 28);
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = `800 10.5px ${FONT_MONO}`;
  ctx.textBaseline = 'middle';

  const colBody = rightX + 20;
  const colSign = rightX + 185;
  const colDeg = rightX + 340;
  const colHouse = rightX + 435;
  const colElem = rightX + 520;
  const colMotion = rightX + RIGHT_W - 20;

  ctx.textAlign = 'left';
  ctx.fillText('BODY', colBody, py + 14);
  ctx.fillText('SIGN', colSign, py + 14);
  ctx.fillText('DEGREE', colDeg, py + 14);
  ctx.fillText('HOUSE', colHouse, py + 14);
  ctx.fillText('ELEMENT', colElem, py + 14);
  ctx.textAlign = 'right';
  ctx.fillText('MOTION', colMotion, py + 14);

  py += 28;

  planetRows.forEach((p, idx) => {
    if (idx % 2 === 1) {
      ctx.fillStyle = COLORS.rowAlt;
      ctx.fillRect(rightX + 1, py, RIGHT_W - 2, PLANET_ROW_H);
    }

    const cy = py + PLANET_ROW_H / 2;
    const glyph = PLANET_GLYPHS[p.name] || p.glyph || '';
    const elStyle = ELEMENT_COLORS[p.element];

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    ctx.fillStyle = COLORS.accent;
    ctx.font = `700 13px ${FONT_SANS}`;
    ctx.fillText(glyph, colBody, cy);

    ctx.fillStyle = COLORS.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.fillText(p.name, colBody + 24, cy);

    ctx.fillStyle = elStyle.text;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.fillText(`${SIGN_GLYPHS[p.sign]} ${p.sign}`, colSign, cy);

    ctx.fillStyle = COLORS.ink;
    ctx.font = `600 12px ${FONT_MONO}`;
    ctx.fillText(formatDegMin(p.degree, p.minute), colDeg, cy);

    ctx.fillStyle = p.house > 0 ? COLORS.inkMuted : COLORS.inkSoft;
    ctx.font = `600 12px ${FONT_MONO}`;
    ctx.fillText(p.house > 0 ? `House ${p.house}` : '-', colHouse, cy);

    ctx.fillStyle = elStyle.text;
    ctx.font = `600 11.5px ${FONT_SANS}`;
    ctx.fillText(`${p.element} · ${p.modality.slice(0, 3)}`, colElem, cy);

    if (p.isRetrograde) {
      drawPill(ctx, colMotion, py + 4, 'Rx', {
        bg: COLORS.roseSoft,
        border: '#FECDD3',
        color: COLORS.rose,
        font: `800 10.5px ${FONT_MONO}`,
        px: 8,
        h: 18,
        alignRight: true,
      });
    } else {
      ctx.fillStyle = COLORS.inkSoft;
      ctx.font = `600 11px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.fillText('Direct', colMotion, cy);
    }

    py += PLANET_ROW_H;
  });

  // --- KANAN BAWAH: HOUSE CUSPS (1-12) CARD ---
  const houseCardY = curY + planetCardH + 16;
  const stretchedHouseCardH = Math.max(houseCardH, curY + middleH - houseCardY);
  drawCard(ctx, rightX, houseCardY, RIGHT_W, stretchedHouseCardH, 16);
  const hyBody = drawSectionHeader(
    ctx,
    rightX,
    houseCardY,
    RIGHT_W,
    'House Cusps (1-12)',
    hasHouses ? capitalizeWords(calc.houseSystem) : 'Jam Lahir Kosong'
  );

  if (hasHouses) {
    const halfW = (RIGHT_W - 2) / 2;

    // Header 2 sub-kolom
    ctx.fillStyle = COLORS.rowAlt;
    ctx.fillRect(rightX + 1, hyBody, RIGHT_W - 2, 26);

    [0, 1].forEach((colIdx) => {
      const baseX = rightX + 1 + colIdx * halfW;
      ctx.fillStyle = COLORS.inkSoft;
      ctx.font = `800 10px ${FONT_MONO}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText('HOUSE', baseX + 16, hyBody + 13);
      ctx.fillText('CUSP SIGN', baseX + 94, hyBody + 13);
      ctx.textAlign = 'right';
      ctx.fillText('RULER', baseX + halfW - 16, hyBody + 13);
    });

    // Garis pemisah vertikal di tengah
    ctx.beginPath();
    ctx.moveTo(rightX + 1 + halfW, hyBody);
    ctx.lineTo(rightX + 1 + halfW, hyBody + 26 + 6 * HOUSE_ROW_H);
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    calc.houses.forEach((h, idx) => {
      const colIdx = idx < 6 ? 0 : 1;
      const rowIdx = idx % 6;
      const baseX = rightX + 1 + colIdx * halfW;
      const ry = hyBody + 26 + rowIdx * HOUSE_ROW_H;

      if (rowIdx % 2 === 1) {
        ctx.fillStyle = COLORS.rowAlt;
        ctx.fillRect(baseX + 1, ry, halfW - 2, HOUSE_ROW_H);
      }

      const cy = ry + HOUSE_ROW_H / 2;
      const angleTag = HOUSE_ANGLE_TAG[h.house];

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = angleTag ? COLORS.accent : COLORS.ink;
      ctx.font = `800 12px ${FONT_MONO}`;
      ctx.fillText(angleTag ? `H${h.house} ${angleTag}` : `H${h.house}`, baseX + 16, cy);

      ctx.fillStyle = COLORS.ink;
      ctx.font = `700 12px ${FONT_SANS}`;
      ctx.fillText(
        `${SIGN_GLYPHS[h.sign]} ${h.sign} ${formatDegMin(h.degree, h.minute)}`,
        baseX + 94,
        cy
      );

      ctx.fillStyle = COLORS.inkMuted;
      ctx.font = `600 11.5px ${FONT_SANS}`;
      ctx.textAlign = 'right';
      ctx.fillText(h.ruler, baseX + halfW - 16, cy);
    });
  } else {
    ctx.fillStyle = COLORS.inkMuted;
    ctx.font = `600 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      'Jam lahir eksak tidak diisi, sehingga Ascendant dan pembagian House 1-12 tidak dihitung.',
      rightX + 20,
      hyBody + 36
    );
  }

  // ============================================================
  // ZONA 3: ASPECT GRID SEGITIGA (KIRI) + MAJOR ASPECTS LIST (KANAN)
  // ============================================================
  curY += middleH + GAP;

  // --- KIRI: CLASSIC TRIANGULAR ASPECTARIAN GRID ---
  drawCard(ctx, PAD, curY, LEFT_W, bottomH, 16);
  const gridBodyTop = drawSectionHeader(
    ctx,
    PAD,
    curY,
    LEFT_W,
    'Aspect Grid (Matriks Aspek)',
    `${gridBodies.length}×${gridBodies.length}`
  );

  const gridStartX = PAD + Math.floor((LEFT_W - gridTotalSize) / 2);
  const gridAvailH = bottomH - (gridBodyTop - curY) - 24;
  const gridStartY = gridBodyTop + Math.max(12, Math.floor((gridAvailH - gridTotalSize) / 2));

  for (let r = 0; r < gridBodies.length; r++) {
    for (let c = 0; c <= r; c++) {
      const cx = gridStartX + c * gridCell;
      const cy = gridStartY + r * gridCell;

      if (r === c) {
        // Sel diagonal: identitas planet/point
        drawRoundedRect(ctx, cx + 1, cy + 1, gridCell - 2, gridCell - 2, 6);
        ctx.fillStyle = COLORS.accentSoft;
        ctx.fill();
        ctx.strokeStyle = COLORS.accentBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = COLORS.accent;
        ctx.font = `700 ${gridCell >= 38 ? 14 : 12}px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(gridBodies[r].glyph, cx + gridCell / 2, cy + gridCell * 0.38);

        ctx.fillStyle = COLORS.inkMuted;
        ctx.font = `800 ${gridCell >= 38 ? 9 : 8}px ${FONT_MONO}`;
        ctx.fillText(gridBodies[r].code, cx + gridCell / 2, cy + gridCell * 0.74);
      } else {
        // Sel segitiga bawah: aspek antara bodies[r] dan bodies[c]
        const pairKey = [gridBodies[r].key, gridBodies[c].key].sort().join(':');
        const asp = aspectLookup.get(pairKey);

        drawRoundedRect(ctx, cx + 1, cy + 1, gridCell - 2, gridCell - 2, 5);
        if (asp) {
          const st = ASPECT_STYLE[asp.aspectType];
          ctx.fillStyle = st.bg;
          ctx.fill();
          ctx.strokeStyle = st.border;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = st.color;
          ctx.font = `800 ${gridCell >= 38 ? 15 : 13}px ${FONT_SANS}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(st.symbol, cx + gridCell / 2, cy + gridCell * 0.38);

          ctx.fillStyle = COLORS.inkMuted;
          ctx.font = `700 ${gridCell >= 38 ? 9 : 8}px ${FONT_MONO}`;
          ctx.fillText(`${asp.orb.toFixed(1)}°`, cx + gridCell / 2, cy + gridCell * 0.74);
        } else {
          ctx.fillStyle = '#FCFBFF';
          ctx.fill();
          ctx.strokeStyle = COLORS.hairline;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  // Keterangan kecil di bawah matriks
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = `600 10.5px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    'Baca pertemuan baris & kolom untuk simbol aspek dan besar orb (°)',
    PAD + LEFT_W / 2,
    curY + bottomH - 14
  );

  // --- KANAN: MAJOR ASPECTS LIST (DETAIL TEKS LENGKAP) ---
  drawCard(ctx, rightX, curY, RIGHT_W, bottomH, 16);
  const aspBodyTop = drawSectionHeader(
    ctx,
    rightX,
    curY,
    RIGHT_W,
    'Major Aspects (Detail)',
    `${sortedAspects.length} Aspects`
  );

  if (sortedAspects.length === 0) {
    ctx.fillStyle = COLORS.inkMuted;
    ctx.font = `600 13px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Tidak ada aspek mayor terdeteksi pada orb standar.', rightX + 20, aspBodyTop + 36);
  } else {
    const innerPad = 14;
    const colGap = 14;
    const subColW =
      aspectListCols === 2
        ? (RIGHT_W - innerPad * 2 - colGap) / 2
        : RIGHT_W - innerPad * 2;

    sortedAspects.forEach((asp, idx) => {
      const colIdx = aspectListCols === 2 ? Math.floor(idx / aspectRowsPerCol) : 0;
      const rowIdx = aspectListCols === 2 ? idx % aspectRowsPerCol : idx;
      const rx = rightX + innerPad + colIdx * (subColW + colGap);
      const ry = aspBodyTop + 12 + rowIdx * ASPECT_ROW_H;
      const st = ASPECT_STYLE[asp.aspectType];

      if (rowIdx % 2 === 1) {
        drawRoundedRect(ctx, rx, ry, subColW, ASPECT_ROW_H - 2, 6);
        ctx.fillStyle = COLORS.rowAlt;
        ctx.fill();
      }

      const cy = ry + (ASPECT_ROW_H - 2) / 2;

      // Badge simbol aspek
      drawRoundedRect(ctx, rx + 4, ry + 3, 22, 19, 5);
      ctx.fillStyle = st.bg;
      ctx.fill();
      ctx.strokeStyle = st.border;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.fillStyle = st.color;
      ctx.font = `800 12px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.symbol, rx + 15, cy);

      // Pasangan planet
      ctx.fillStyle = COLORS.ink;
      ctx.font = `700 11.5px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.fillText(
        `${compactBodyName(asp.planet1)} - ${compactBodyName(asp.planet2)}`,
        rx + 33,
        cy
      );

      // Detail aspek, orb, fase (rata kanan)
      ctx.fillStyle = st.color;
      ctx.font = `700 10.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      const phaseShort = asp.isApplying ? 'App' : 'Sep';
      ctx.fillText(
        `${st.short} · ${asp.orb.toFixed(1)}° · ${phaseShort}`,
        rx + subColW - 6,
        cy
      );
    });

    ctx.fillStyle = COLORS.inkSoft;
    ctx.font = `600 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      'Diurutkan dari orb terketat · App = Applying · Sep = Separating',
      rightX + 18,
      curY + bottomH - 14
    );
  }

  // ============================================================
  // FOOTER
  // ============================================================
  const footerY = curY + bottomH + 16 + footerH / 2;
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = `600 11px ${FONT_MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Orias Metaphysica · Comprehensive Astrology Chart Sheet', PAD + 4, footerY);

  const generatedDate = (result.generatedAt || new Date().toISOString()).slice(0, 10);
  ctx.textAlign = 'right';
  ctx.fillText(`Generated ${generatedDate} · ${systemParts.join(' · ')}`, PAD + INNER_W - 4, footerY);

  await downloadCanvasAsPng(canvas, filename);
}
