import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
  OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import { getSignRuler } from '../data/constants';
import {
  AspectType,
  AstrologicalModality,
  AstrologyCalculationResult,
  ChartAspect,
  PlanetPosition,
  ZodiacSign,
} from '../types';
import {
  findPlanetByName,
  formatDegreeMinute,
  normalizeSlug,
  renderAstrologyModalIcon,
} from './helpers';
import { HOUSE_PERSONAL_VOICE, PLANET_PERSONAL_VOICE } from './traits';
import {
  MAJOR_ASPECT_PAIRS,
  POINT_ASPECT_PAIRS,
  type FiveWayAspectPortrait,
} from './matrix/aspects';

interface AspectToneSpec {
  tone: OriasInterpretationTone;
  natureLabel: string;
  symbol: string;
  strengthShadow: string;
  advice: string;
}

const ASPECT_TONE_SPEC: Record<AspectType, AspectToneSpec> = {
  Conjunction: {
    tone: 'prism',
    natureLabel: 'Menyatu Total (0°)',
    symbol: '☌',
    strengthShadow:
      'Kelebihanmu adalah intensitas fokus yang autentik dan sulit ditiru. Sisi rentannya adalah sulit mengambil jarak objektif karena kedua dorongan langsung menyala bersamaan.',
    advice:
      'Arahkan peleburan energi ini pada satu tujuan sadar agar kekuatannya membangun karya besar, bukan meledak tanpa arah.',
  },
  Square: {
    tone: 'rose',
    natureLabel: 'Gesekan Internal (90°)',
    symbol: '□',
    strengthShadow:
      'Kamu ditempa menjadi pribadi berdaya juang tinggi yang justru paling produktif saat menghadapi tantangan. Sisi rentannya adalah mudah frustrasi atau menekan diri sendiri terlalu keras.',
    advice:
      'Beri peran dan ruang yang jelas bagi kedua kebutuhan ini agar gesekan di dalam dirimu berubah menjadi mesin penggerak yang sehat.',
  },
  Opposition: {
    tone: 'rose',
    natureLabel: 'Dua Kutub (180°)',
    symbol: '☍',
    strengthShadow:
      'Kamu peka membaca dua sisi realitas secara tajam dan cepat belajar lewat cermin relasi. Sisi rentannya adalah mudah mengayun dari satu ekstrem ke ekstrem lain saat lelah.',
    advice:
      'Berdiri di tengah sumbu ini. Begitu kamu mengakui kedua kutub sama-sama bagian sah dari dirimu, tarik-menariknya berubah menjadi kedewasaan.',
  },
  Trine: {
    tone: 'sky',
    natureLabel: 'Bakat Alami (120°)',
    symbol: '△',
    strengthShadow:
      'Ini adalah bakat bawaan dan penyeimbang batin yang terasa ringan dijalani. Jebakan halusnya adalah terlalu nyaman hingga kamu kadang menyepelekan kekuatanmu sendiri.',
    advice:
      'Pasang target yang sedikit lebih menantang agar kemudahan alami ini berkembang menjadi keunggulan yang benar-benar menonjol.',
  },
  Sextile: {
    tone: 'emerald',
    natureLabel: 'Peluang Aktif (60°)',
    symbol: '⚹',
    strengthShadow:
      'Kamu lincah menangkap peluang dan kreatif merangkai jalan keluar saat mau bergerak. Tantangannya adalah potensi ini tetap diam kalau kamu hanya menunggu tanpa inisiatif awal.',
    advice:
      'Ambil satu langkah kecil begitu melihat momentumnya. Begitu kamu bergerak lebih dulu, kedua sisi dirimu langsung bekerja sama dengan mulus.',
  },
};

/** Gaya perilaku tiap zodiak (frasa adverbial untuk dilebur langsung ke dalam kalimat karakter) */
const SIGN_MANNER_CLAUSE: Record<ZodiacSign, string> = {
  Aries: 'secara lugas, cepat, berani, dan tanpa basa-basi',
  Taurus: 'secara tenang, membumi, sabar, dan mengejar hasil konkret',
  Gemini: 'lewat kelincahan pikiran, kata-kata cerdas, dan rasa ingin tahu tinggi',
  Cancer: 'lewat intuisi tajam, empati mendalam, dan naluri melindungi',
  Leo: 'dengan percaya diri, hangat, ekspresif, dan berani tampil menonjol',
  Virgo: 'dengan teliti, sistematis, analitis, dan fokus pada solusi nyata',
  Libra: 'secara diplomatis, halus, adil, dan penuh pertimbangan relasional',
  Scorpio: 'secara intens, mendalam, strategis, dan tidak mau setengah-setengah',
  Sagittarius: 'dengan jujur apa adanya, optimis, dan berpandangan luas',
  Capricorn: 'secara disiplin, dewasa, terukur, dan berorientasi target jangka panjang',
  Aquarius: 'dengan sudut pandang orisinal, objektif, dan berani berbeda dari arus umum',
  Pisces: 'lewat kepekaan rasa, imajinasi halus, dan empati yang luas',
};

/** Frasa kerja tiap planet untuk kalimat karakter langsung ("caramu ...") */
const PLANET_BEHAVIOR_PHRASE: Record<string, string> = {
  sun: 'membawa jati diri dan mengambil peran utama',
  moon: 'merasakan emosi dan menjaga ketenangan hati',
  mercury: 'berpikir, menyusun argumen, dan berbicara',
  venus: 'mencintai, membangun kedekatan, dan menghargai keindahan',
  mars: 'bertindak, berjuang, dan mempertahankan batas diri',
  jupiter: 'mengambil peluang besar dan memperluas wawasan',
  saturn: 'memikul tanggung jawab, menjaga standar tinggi, dan membangun ketangguhan',
  uranus: 'mengekspresikan keunikan diri dan mendobrak batasan kaku',
  neptune: 'berimajinasi, mendengar intuisi, dan mengejar idealisme batin',
  pluto: 'menyelam dalam, memegang kendali, dan bangkit dari perubahan besar',
  'north-node': 'melangkah keluar dari zona nyaman lama menuju pertumbuhan hidup',
  'south-node': 'mengandalkan naluri bawaan dan kebiasaan lama',
  chiron: 'mengolah luka kepekaan batin menjadi kebijaksanaan penyembuh',
  lilith: 'menjaga sisi autentik yang jujur dan menolak dikekang',
  fortune: 'menemukan alur kemudahan dan rasa cukup dalam hidup',
  ascendant: 'membawa diri dan memberi kesan pertama pada dunia',
  midheaven: 'membangun karier, reputasi, dan kontribusi publik',
};

const SIGN_CONJUNCTION_TONE: Record<ZodiacSign, string> = {
  Aries: 'keduanya menyala spontan dalam api perintis Aries, cepat bertindak, lugas, dan tidak betah menunggu lama',
  Taurus: 'keduanya berakar kuat dalam keteguhan Taurus, tenang, konsisten, dan fokus pada sesuatu yang nyata serta tahan lama',
  Gemini: 'keduanya melaju cepat dalam kelincahan Gemini, hidup lewat ide, kata-kata, dan rasa ingin tahu lintas topik',
  Cancer: 'keduanya berdenyut dalam kedalaman Cancer, sangat personal, protektif, intuitif, dan digerakkan rasa aman hati',
  Leo: 'keduanya bersinar dalam kehangatan Leo, ekspresif, penuh kebanggaan kreatif, dan ingin memberi jejak berkesan',
  Virgo: 'keduanya bekerja rapi dalam ketelitian Virgo, analitis, praktis, dan berstandar kualitas tinggi',
  Libra: 'keduanya hadir dalam kehalusan Libra, estetis, diplomatis, dan sangat terasa dalam relasi setara',
  Scorpio: 'keduanya menyelam dalam intensitas Scorpio, magnetis, strategis di balik layar, dan tidak pernah setengah hati',
  Sagittarius: 'keduanya melesat dalam cakrawala Sagittarius, visioner, blak-blakan jujur, dan haus kebebasan makna',
  Capricorn: 'keduanya berdiri kokoh dalam struktur Capricorn, dewasa, disiplin, dan berambisi membangun prestasi jangka panjang',
  Aquarius: 'keduanya menyatu dalam kemandirian Aquarius, orisinal, objektif, anti-mainstream, dan bervisi masa depan',
  Pisces: 'keduanya mengalir dalam samudra Pisces, sangat imajinatif, empatik, dan peka terhadap inspirasi batin',
};

const SQUARE_MODALITY_FRICTION: Record<AstrologicalModality, string> = {
  Cardinal:
    'Di sini terjadi adu inisiatif (Cardinal Square): dua sisi dirimu sama-sama ingin memegang kemudi dan melaju cepat ke arah berbeda, membuatmu penuh gerak sekaligus tertantang menentukan prioritas.',
  Fixed:
    'Di sini terjadi adu keteguhan (Fixed Square): dua prinsip kuat dalam dirimu sama-sama keras menolak mengalah, melahirkan daya tahan luar biasa sekaligus latihan besar dalam keluwesan.',
  Mutable:
    'Di sini terjadi tarik-menarik arah pikiran (Mutable Square): fokusmu mudah bercabang ke banyak opsi sekaligus, melatihmu menyaring kebisingan menjadi satu komitmen jelas.',
};

const OPPOSITION_AXIS_INSIGHT: Record<string, { axisName: string; desc: string }> = {
  'Aries:Libra': {
    axisName: 'Sumbu Diri vs Relasi (Aries–Libra)',
    desc: 'Kamu terus menimbang keseimbangan antara melangkah mandiri mengikuti keinginan sendiri dan menjaga harmoni setara dengan orang lain.',
  },
  'Scorpio:Taurus': {
    axisName: 'Sumbu Kestabilan vs Transformasi (Taurus–Scorpio)',
    desc: 'Kamu menyeimbangkan antara mempertahankan rasa aman yang tenang dan berani menyelami perubahan radikal serta kedalaman emosional.',
  },
  'Gemini:Sagittarius': {
    axisName: 'Sumbu Fakta Dekat vs Visi Besar (Gemini–Sagittarius)',
    desc: 'Kamu menjembatani ketangkasan membaca fakta harian dengan keyakinan besar serta filosofi hidup yang luas.',
  },
  'Cancer:Capricorn': {
    axisName: 'Sumbu Akar Batin vs Karier Publik (Cancer–Capricorn)',
    desc: 'Kamu terus merawat keseimbangan antara kehangatan rumah/perasaan privat dan tuntutan disiplin serta pencapaian di dunia publik.',
  },
  'Aquarius:Leo': {
    axisName: 'Sumbu Ekspresi Diri vs Komunitas (Leo–Aquarius)',
    desc: 'Kamu menyelaraskan dorongan berkarya penuh kehangatan personal dengan objektivitas, kebebasan berpikir, dan kontribusi bersama.',
  },
  'Pisces:Virgo': {
    axisName: 'Sumbu Kerapian Praktis vs Intuisi & Pelepasan (Virgo–Pisces)',
    desc: 'Kamu menyeimbangkan ketelitian teknis yang membumi dengan kelapangan empati, imajinasi, dan keberanian berserah.',
  },
};

function resolveBodyKey(rawName: string): string {
  const slug = normalizeSlug(rawName);
  if (slug.includes('north') && slug.includes('node')) return 'north-node';
  if (slug.includes('south') && slug.includes('node')) return 'south-node';
  if (slug.includes('fortune')) return 'fortune';
  if (slug.includes('lilith')) return 'lilith';
  if (slug.includes('chiron')) return 'chiron';
  if (slug === 'asc' || slug === 'ascendant') return 'ascendant';
  if (slug === 'mc' || slug === 'midheaven') return 'midheaven';
  return slug;
}

function lookupPairPortrait(
  p1: string,
  p2: string,
  aspectType: AspectType
): string | null {
  const k1 = resolveBodyKey(p1);
  const k2 = resolveBodyKey(p2);

  // For South Node, mirror North Node with opposite polarity if not explicitly defined
  const pairKey = [k1, k2].sort().join(':');
  const hit = MAJOR_ASPECT_PAIRS[pairKey] || POINT_ASPECT_PAIRS[pairKey];
  if (!hit) return null;

  const aspectKey = aspectType.toLowerCase() as keyof FiveWayAspectPortrait;
  return hit[aspectKey] || null;
}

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
