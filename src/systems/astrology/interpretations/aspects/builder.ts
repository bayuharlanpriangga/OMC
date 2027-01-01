import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { getSignRuler } from '../../data/constants';
import {
  AstrologyCalculationResult,
  ChartAspect,
  PlanetPosition,
  ZodiacSign,
} from '../../types';
import { HOUSE_PERSONAL_VOICE } from '../houses';
import {
  PLANET_PERSONAL_VOICE,
  findPlanetByName,
  formatDegreeMinute,
  renderAstrologyModalIcon,
} from '../shared';
import {
  ASPECT_TONE_SPEC,
  OPPOSITION_AXIS_INSIGHT,
  PLANET_BEHAVIOR_PHRASE,
  SIGN_CONJUNCTION_TONE,
  SIGN_MANNER_CLAUSE,
  SQUARE_MODALITY_FRICTION,
} from './data/aspect-rules';
import { lookupPairPortrait, resolveBodyKey } from './lookup';

function buildFusedClause(
  rawName: string,
  pos: PlanetPosition | undefined,
  hasExactTime: boolean
): string {
  const key = resolveBodyKey(rawName);
  const verb = PLANET_BEHAVIOR_PHRASE[key] || `mengekspresikan ${rawName}`;
  if (!pos) return `caramu ${verb}`;

  const manner = SIGN_MANNER_CLAUSE[pos.sign];
  const houseVoice = hasExactTime && pos.house > 0 ? HOUSE_PERSONAL_VOICE[pos.house] : undefined;
  const houseTag = houseVoice
    ? ` di ranah ${houseVoice.shortDomain.toLowerCase()} (House ${pos.house})`
    : '';

  return `caramu ${verb} ${manner}${houseTag}`;
}

function buildFusedHumanPortrait(
  aspect: ChartAspect,
  posA: PlanetPosition | undefined,
  posB: PlanetPosition | undefined,
  calc: AstrologyCalculationResult
): string {
  const clauseA = buildFusedClause(aspect.planet1, posA, calc.hasExactTime);
  const clauseB = buildFusedClause(aspect.planet2, posB, calc.hasExactTime);

  switch (aspect.aspectType) {
    case 'Conjunction':
      return `Dalam keseharian, ${clauseA} melebur langsung dengan ${clauseB}. Keduanya berjalan sebagai satu paket karakter yang langsung terasa begitu kamu hadir atau mengambil sikap.`;
    case 'Square':
      return `Di dalam dirimu, ${clauseA} sering bergesekan langsung dengan ${clauseB}. Kamu bukan tipe yang betah diam saat dua dorongan ini beradu, melainkan terdorong terus mencari solusi nyata hingga mentalmu makin tangguh.`;
    case 'Opposition':
      return `Kamu sering merasakan tarikan dua arah antara ${clauseA} dan ${clauseB}. Ketika satu sisi terlalu dominan, sisi satunya muncul menarikmu kembali (sering kali lewat cermin orang dekat atau situasi di sekitarmu).`;
    case 'Trine':
      return `Dalam dirimu, ${clauseA} mengalir sangat mulus mendukung ${clauseB}. Kamu melakukannya dengan luwes dan percaya diri sehingga menjadi salah satu kelebihan alami yang terasa ringan bagimu.`;
    case 'Sextile':
      return `Begitu kamu aktif menggerakkan ${clauseA}, hal itu langsung menyambung dan menghidupkan ${clauseB}, membuatmu cakap mengubah inisiatif kecil menjadi hasil kreatif atau pencerahan nyata.`;
  }
}

function buildFallbackSummary(
  aspect: ChartAspect,
  posA: PlanetPosition | undefined,
  posB: PlanetPosition | undefined
): string {
  const keyA = resolveBodyKey(aspect.planet1) as OriasAstrologyPlanetId;
  const keyB = resolveBodyKey(aspect.planet2) as OriasAstrologyPlanetId;
  const shortA = PLANET_PERSONAL_VOICE[keyA]?.shortSelf || aspect.planet1;
  const shortB = PLANET_PERSONAL_VOICE[keyB]?.shortSelf || aspect.planet2;
  const signA = posA ? ` (${posA.sign})` : '';
  const signB = posB ? ` (${posB.sign})` : '';

  switch (aspect.aspectType) {
    case 'Conjunction':
      return `Kamu adalah tipe orang yang menyatukan ${shortA}${signA} langsung dengan ${shortB}${signB}. Keduanya selalu bergerak serempak sebagai satu ciri khas kuat.`;
    case 'Square':
      return `Kamu membawa gesekan produktif antara ${shortA}${signA} dan ${shortB}${signB}, yang terus mendorongmu bertindak nyata dan tumbuh tangguh lewat tantangan.`;
    case 'Opposition':
      return `Kamu terus melatih keseimbangan antara dua kutub kuat: ${shortA}${signA} di satu sisi dan ${shortB}${signB} di sisi seberangnya.`;
    case 'Trine':
      return `Kamu punya bakat alami yang mengalir mulus saat ${shortA}${signA} berjalan seirama dengan ${shortB}${signB}.`;
    case 'Sextile':
      return `Kamu cepat membuka peluang nyata setiap kali berani menggerakkan ${shortA}${signA} untuk menghidupkan ${shortB}${signB}.`;
  }
}

function getOppositionAxis(
  signA?: ZodiacSign,
  signB?: ZodiacSign
): { axisName: string; desc: string } | null {
  if (!signA || !signB || signA === signB) return null;
  const key = [signA, signB].sort().join(':');
  return OPPOSITION_AXIS_INSIGHT[key] || null;
}

function describeOrbPersonal(orb: number, isApplying: boolean): string {
  const intensity =
    orb <= 1.5
      ? `Dengan orb sangat ketat (${orb}°), karakter ini berdiri di garis depan dan terasa sangat kuat dalam keseharianmu.`
      : orb <= 4
        ? `Dengan orb ${orb}°, pola ini cukup konsisten mewarnai cara responmu.`
        : `Dengan orb ${orb}°, pola ini bekerja lebih halus sebagai warna latar yang menguat saat terpicu momen relevan.`;

  const phase = isApplying
    ? 'Fase Applying membuat dinamika ini aktif menguat ke depan.'
    : 'Fase Separating menandakan polanya sudah lebih matang dan terintegrasi alami.';

  return `${intensity} ${phase}`;
}

export function buildAspectInterpretation(
  aspect: ChartAspect,
  bodyAIcon: OriasAstrologyPlanetId | 'ascendant' | 'midheaven',
  calc: AstrologyCalculationResult
): OriasInterpretationItem {
  const posA = findPlanetByName(aspect.planet1, calc);
  const posB = findPlanetByName(aspect.planet2, calc);
  const spec = ASPECT_TONE_SPEC[aspect.aspectType];

  const pairPortrait = lookupPairPortrait(aspect.planet1, aspect.planet2, aspect.aspectType);
  const summary = pairPortrait || buildFallbackSummary(aspect, posA, posB);

  const sameSign = Boolean(posA && posB && posA.sign === posB.sign);
  const sameHouse = Boolean(
    calc.hasExactTime && posA && posB && posA.house > 0 && posA.house === posB.house
  );

  let geometryTag: string | null = null;
  let geometryNuance: string | null = null;

  if (aspect.aspectType === 'Conjunction' && posA && posB) {
    if (sameSign) {
      const sharedSign = posA.sign;
      const sharedRuler = getSignRuler(sharedSign);
      const sharedRulerPos = findPlanetByName(sharedRuler, calc);
      const houseNote = sameHouse
        ? ` di House ${posA.house} (${HOUSE_PERSONAL_VOICE[posA.house]?.shortDomain})`
        : '';
      const rulerNote =
        sharedRulerPos &&
        sharedRulerPos.name.toLowerCase() !== aspect.planet1.toLowerCase() &&
        sharedRulerPos.name.toLowerCase() !== aspect.planet2.toLowerCase()
          ? ` Seluruh peleburan ini ikut diarahkan oleh penguasanya, ${sharedRulerPos.name} di ${sharedRulerPos.sign}${
              calc.hasExactTime && sharedRulerPos.house > 0 ? ` (House ${sharedRulerPos.house})` : ''
            }.`
          : '';

      geometryTag = `Se-Zodiak · ${sharedSign}`;
      geometryNuance = `Karena menyatu di zodiak yang sama (${sharedSign}${houseNote}), ${SIGN_CONJUNCTION_TONE[sharedSign]}.${rulerNote}`;
    } else {
      geometryTag = `Lintas Zodiak · ${posA.sign}/${posB.sign}`;
      geometryNuance = `Karena melintasi batas ${posA.sign} dan ${posB.sign}, peleburan ini memadukan dua rasa elemen berbeda menjadi gaya pribadi yang unik dan berlapis.`;
    }
  } else if (aspect.aspectType === 'Square' && posA && posB && posA.modality === posB.modality) {
    geometryTag = `${posA.modality} Square`;
    geometryNuance = SQUARE_MODALITY_FRICTION[posA.modality];
  } else if (aspect.aspectType === 'Opposition' && posA && posB) {
    const axis = getOppositionAxis(posA.sign, posB.sign);
    if (axis) {
      geometryTag = axis.axisName.split(' (')[0];
      geometryNuance = `${axis.axisName}: ${axis.desc}`;
    }
  }

  const fusedPortrait = [
    buildFusedHumanPortrait(aspect, posA, posB, calc),
    geometryNuance,
  ]
    .filter(Boolean)
    .join(' ');

  const placementLine =
    posA && posB
      ? `${aspect.planet1} (${posA.sign} ${formatDegreeMinute(posA.degree, posA.minute)}${
          calc.hasExactTime && posA.house > 0 ? ` · H${posA.house}` : ''
        }) ↔ ${aspect.planet2} (${posB.sign} ${formatDegreeMinute(posB.degree, posB.minute)}${
          calc.hasExactTime && posB.house > 0 ? ` · H${posB.house}` : ''
        })`
      : `Sudut ${aspect.angle}° · Orb ${aspect.orb}°`;

  const sections: OriasInterpretationSection[] = [
    {
      label:
        aspect.aspectType === 'Conjunction' && sameSign && posA
          ? `Karaktermu di Peleburan ${posA.sign}`
          : 'Bagaimana Kombinasi Ini Membentuk Dirimu',
      content: fusedPortrait,
    },
    {
      label: 'Sisi Kuat & Tantanganmu',
      content: `${spec.strengthShadow} ${describeOrbPersonal(aspect.orb, aspect.isApplying)}`,
    },
    {
      label: 'Langkah Praktis Untukmu',
      content: spec.advice,
    },
  ];

  const iconId: OriasAstrologyPlanetId =
    bodyAIcon === 'ascendant' || bodyAIcon === 'midheaven' ? 'sun' : bodyAIcon;

  const phaseLabel = aspect.isApplying ? 'Applying' : 'Separating';

  return {
    id: `astrology-aspect-${aspect.planet1}-${aspect.aspectType}-${aspect.planet2}`
      .toLowerCase()
      .replace(/\s+/g, '-'),
    eyebrow: `Karakter Aspek · ${spec.natureLabel}`,
    badge: `Orb ${aspect.orb}°`,
    title: `${aspect.planet1} ${spec.symbol} ${aspect.aspectType} ${aspect.planet2}`,
    subtitle: `${placementLine} · ${phaseLabel}`,
    tone: spec.tone,
    icon: renderAstrologyModalIcon(iconId),
    keywords: [
      aspect.aspectType,
      ...(geometryTag ? [geometryTag] : [spec.natureLabel]),
      `Orb ${aspect.orb}°`,
      phaseLabel,
    ],
    summary,
    sections,
    note:
      aspect.orb <= 1.5
        ? 'Termasuk salah satu aspek paling kuat di chart-mu. Karakternya langsung terasa dalam keseharian.'
        : undefined,
  };
}
