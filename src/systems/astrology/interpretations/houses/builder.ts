import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, HouseCusp } from '../../types';
import { getPlanetSignReading } from '../planets';
import {
  SIGN_PERSONAL_VOICE,
  buildHouseRulerAspectNote,
  findPlanetByName,
  formatDegreeMinute,
  renderAstrologyModalIcon,
  toSignIconId,
} from '../shared';
import { HOUSE_PERSONAL_VOICE, SIGN_HOUSE_LENS } from './data';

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
