import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, PlanetPosition } from '../../types';
import { HOUSE_PERSONAL_VOICE } from '../houses';
import { getEssentialDignity, getPlanetSignReading } from '../planets';
import {
  ELEMENT_LABEL_ID,
  buildRulerChainSynthesis,
  findTightestAspectsForBody,
  formatAspectBrief,
  formatDegreeMinute,
  renderAstrologyModalIcon,
} from '../shared';

export function buildBigThreeInterpretation(
  role: 'sun' | 'moon',
  planet: PlanetPosition | undefined,
  calc: AstrologyCalculationResult
): OriasInterpretationItem | undefined {
  if (!planet) return undefined;

  const isSun = role === 'sun';
  const reading = getPlanetSignReading(role, planet.sign);
  const dignity = getEssentialDignity(role, planet.sign);
  const rulerChain = buildRulerChainSynthesis(planet, calc);
  const houseVoice =
    calc.hasExactTime && planet.house > 0 ? HOUSE_PERSONAL_VOICE[planet.house] : undefined;
  const degreeLabel = formatDegreeMinute(planet.degree, planet.minute);
  const tightAspects = findTightestAspectsForBody(planet.name, calc.aspects, 2);

  const sections: OriasInterpretationSection[] = [
    {
      label: isSun ? 'Potret Inti Dirimu' : 'Cara Hatimu Bekerja',
      content: `${reading.portrait}${
        houseVoice
          ? ` Di chart kamu, energi ini berpusat di House ${planet.house} (${houseVoice.shortDomain}), sehingga paling nyata terasa dalam ${houseVoice.inYourLife}.`
          : ''
      }`,
    },
    {
      label: rulerChain.sectionTitle,
      content: rulerChain.sectionContent,
    },
    {
      label: 'Kekuatan, Sisi Rentan & Saran',
      content: `Kekuatanmu: ${reading.strength} Perlu diwaspadai: ${reading.shadow} ${reading.advice}${
        dignity ? ` (${dignity.labelId}: ${dignity.meaning})` : ''
      }`,
    },
  ];

  const note =
    tightAspects.length > 0
      ? `Aspek langsung paling terasa menyentuh ${planet.name}-mu: ${tightAspects
          .map((a) => formatAspectBrief(a, planet.name))
          .join(' · ')}.`
      : undefined;

  return {
    id: `astrology-big-three-${role}`,
    eyebrow: isSun ? 'Big Three · Inti Dirimu' : 'Big Three · Emosimu',
    badge: dignity
      ? dignity.kind
      : houseVoice
        ? `House ${planet.house}`
        : planet.element,
    title: `${planet.name} di ${planet.sign}`,
    subtitle: `${degreeLabel}${houseVoice ? ` · House ${planet.house} (${houseVoice.shortDomain})` : ''} · ${ELEMENT_LABEL_ID[planet.element]}`,
    tone: isSun ? 'gold' : 'sky',
    icon: renderAstrologyModalIcon(role),
    keywords: [
      planet.sign,
      ...(dignity ? [dignity.kind] : [ELEMENT_LABEL_ID[planet.element]]),
      ...(houseVoice ? [`House ${planet.house}`] : [planet.modality]),
      ...(!rulerChain.isSelfRuled && rulerChain.rulerPos
        ? [`Ruler: ${rulerChain.rulerPos.name} ${rulerChain.rulerPos.sign}`]
        : []),
    ],
    summary: reading.summary,
    sections,
    note,
  };
}
