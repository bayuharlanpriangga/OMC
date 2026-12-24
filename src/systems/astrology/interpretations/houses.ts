import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, HouseCusp, ZodiacSign } from '../types';
import {
  findPlanetByName,
  formatDegreeMinute,
  renderAstrologyModalIcon,
  toSignIconId,
} from './helpers';
import { HOUSE_PERSONAL_VOICE, SIGN_PERSONAL_VOICE } from './traits';
import { getPlanetSignReading } from './matrix';
import { buildHouseRulerAspectNote } from './synthesis';

const SIGN_HOUSE_LENS: Record<ZodiacSign, { climate: string; handle: string }> = {
  Aries: {
    climate: 'penuh inisiatif mandiri dan cepat bergerak tanpa menunggu dorongan luar',
    handle: 'kamu paling berkembang di bidang ini ketika diberi ruang memutuskan dan merintis sendiri',
  },
  Taurus: {
    climate: 'stabil, sabar, dan mengutamakan hasil konkret yang tahan lama',
    handle: 'kamu membangun bidang ini secara bertahap dengan fokus pada rasa aman dan kualitas nyata',
  },
  Gemini: {
    climate: 'dinamis, penuh rasa ingin tahu, dan berkembang lewat komunikasi serta variasi',
    handle: 'kamu mengelola bidang ini dengan ide segar, koneksi luas, dan fleksibilitas berpikir',
  },
  Cancer: {
    climate: 'hangat, penuh naluri menjaga, dan sangat dipengaruhi rasa aman emosional',
    handle: 'bidang ini baru benar-benar berkembang saat kamu merasa nyaman secara batin dan peduli sepenuh hati',
  },
  Leo: {
    climate: 'ekspresif, penuh kebanggaan personal, dan menonjolkan kepemimpinan kreatif',
    handle: 'kamu bersinar di bidang ini saat berani menaruh sentuhan autentik dan memimpin dari hati',
  },
  Virgo: {
    climate: 'teratur, teliti, dan berorientasi pada perbaikan kualitas serta manfaat nyata',
    handle: 'kamu menguasai bidang ini lewat ketekunan detail, sistem rapi, dan keandalan harian',
  },
  Libra: {
    climate: 'kolaboratif, mengutamakan keseimbangan, estetika, dan keadilan bersama',
    handle: 'bidang ini mengalir paling lancar ketika kamu bekerja sama dengan partner yang setara',
  },
  Scorpio: {
    climate: 'intens, strategis, dan tidak pernah puas pada hasil setengah-setengah',
    handle: 'kamu menjalani bidang ini dengan fokus total dan sering mengalami transformasi besar di dalamnya',
  },
  Sagittarius: {
    climate: 'terbuka, optimis, dan selalu mencari ruang belajar serta cakrawala baru',
    handle: 'bidang ini bertumbuh pesat saat kamu menjaga kebebasan berekspresi dan visi jangka panjang',
  },
  Capricorn: {
    climate: 'serius, disiplin, dan dibangun langkah demi langkah menuju standar tinggi',
    handle: 'kamu memandang bidang ini sebagai tanggung jawab jangka panjang yang hasilnya makin kokoh seiring waktu',
  },
  Aquarius: {
    climate: 'independen, modern, dan menolak pola kaku yang sudah usang',
    handle: 'kamu membawa pendekatan orisinal dan paling cocok mengelola bidang ini bersama orang berpikiran maju',
  },
  Pisces: {
    climate: 'intuitif, mengalir, kaya imajinasi, dan digerakkan oleh empati serta makna batin',
    handle: 'bidang ini terasa paling hidup saat kamu memercayai intuisi sambil tetap menjaga batas praktis',
  },
};

export function buildHouseInterpretation(
  house: HouseCusp,
  rulerId: OriasAstrologyPlanetId,
  calc: AstrologyCalculationResult
): OriasInterpretationItem {
  const houseVoice = HOUSE_PERSONAL_VOICE[house.house];
  const signVoice = SIGN_PERSONAL_VOICE[house.sign];
  const cuspLens = SIGN_HOUSE_LENS[house.sign];
  const degreeLabel = formatDegreeMinute(house.degree, house.minute);

  const residents = calc.planets.filter((p) => p.house === house.house);
  const rulerPlacement = findPlanetByName(house.ruler, calc);
  const rulerReading = rulerPlacement
    ? getPlanetSignReading(rulerId, rulerPlacement.sign)
    : null;
  const rulerHouseVoice =
    rulerPlacement && rulerPlacement.house > 0
      ? HOUSE_PERSONAL_VOICE[rulerPlacement.house]
      : undefined;
  const rulerAspectEffect = buildHouseRulerAspectNote(
    rulerPlacement,
    `House ${house.house}`,
    calc
  );

  const summary = `Di area ${houseVoice.shortDomain.toLowerCase()}, pendekatanmu ${cuspLens.climate}, ${cuspLens.handle}.`;

  const rulerFlowLines: string[] = [];
  if (residents.length > 0) {
    rulerFlowLines.push(
      `Area ini menjadi panggung aktif dalam hidupmu karena ditempati oleh ${residents
        .map((p) => `${p.name} di ${p.sign}${p.isRetrograde ? ' (Rx)' : ''}`)
        .join(', ')}.`
    );
  }
  if (rulerPlacement && rulerReading) {
    rulerFlowLines.push(
      `Penguasa House ${house.house} adalah ${house.ruler} di ${rulerPlacement.sign}${
        rulerHouseVoice
          ? ` pada House ${rulerPlacement.house} (${rulerHouseVoice.shortDomain})`
          : ''
      }, sehingga perkembangan ${houseVoice.inYourLife} terhubung langsung dengan ${
        rulerHouseVoice ? rulerHouseVoice.inYourLife : `energi ${rulerPlacement.sign}`
      }. ${residents.length === 0 ? rulerReading.summary : ''}`.trim()
    );
  }
  if (rulerAspectEffect) {
    rulerFlowLines.push(rulerAspectEffect);
  }

  const sections: OriasInterpretationSection[] = [
    {
      label: `Dinamika ${houseVoice.shortDomain} Kamu`,
      content: `Dalam ${houseVoice.inYourLife}, ${cuspLens.handle}. Kekuatan alamimu di sini adalah ${signVoice.strength}.`,
    },
    {
      label:
        residents.length > 0
          ? `Penghuni & Rantai Penguasa (${house.ruler})`
          : `Penggerak Utama via ${house.ruler}`,
      content:
        rulerFlowLines.join(' ') ||
        `Area ini berjalan bersih mengikuti warna ${house.sign} dan diarahkan oleh planet ${house.ruler}.`,
    },
    {
      label: 'Tantangan & Kuncimu',
      content: `Hal yang sering mengujimu di area ini adalah ketika kamu ${signVoice.shadow}. ${signVoice.advice}`,
    },
  ];

  return {
    id: `astrology-house-${house.house}`,
    eyebrow: `Area Hidup · House ${house.house}`,
    badge: `Ruler: ${house.ruler}`,
    title: `${houseVoice.shortDomain} di ${house.sign}`,
    subtitle: `House ${house.house} · ${degreeLabel} ${house.sign} · ${houseVoice.kind}`,
    tone: houseVoice.kind === 'Angular' ? 'gold' : 'indigo',
    icon: renderAstrologyModalIcon(toSignIconId(house.sign)),
    keywords: [
      `House ${house.house}`,
      house.sign,
      houseVoice.kind,
      ...(rulerPlacement
        ? [`Via ${house.ruler} H${rulerPlacement.house}`]
        : [`Via ${house.ruler}`]),
    ],
    summary,
    sections,
    note: houseVoice.intensityNote,
  };
}
