import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, PlanetPosition } from '../types';
import {
  ELEMENT_LABEL_ID,
  findTightestAspectsForBody,
  formatAspectBrief,
  formatDegreeMinute,
  renderAstrologyModalIcon,
} from './helpers';
import { HOUSE_PERSONAL_VOICE, PLANET_PERSONAL_VOICE } from './traits';
import { getEssentialDignity, getPlanetSignReading } from './matrix';
import { buildRulerChainSynthesis } from './synthesis';

export function buildPlanetInterpretation(
  planet: PlanetPosition,
  planetId: OriasAstrologyPlanetId,
  calc: AstrologyCalculationResult
): OriasInterpretationItem {
  const reading = getPlanetSignReading(planetId, planet.sign);
  const dignity = getEssentialDignity(planetId, planet.sign);
  const rulerChain = buildRulerChainSynthesis(planet, calc);
  const planetVoice = PLANET_PERSONAL_VOICE[planetId];
  const houseVoice =
    calc.hasExactTime && planet.house > 0 ? HOUSE_PERSONAL_VOICE[planet.house] : undefined;
  const degreeLabel = formatDegreeMinute(planet.degree, planet.minute);
  const tightAspects = findTightestAspectsForBody(planet.name, calc.aspects, 2);

  const sections: OriasInterpretationSection[] = [
    {
      label: `Dirimu di ${planet.name} ${planet.sign}`,
      content: `${reading.portrait}${
        houseVoice
          ? ` Karena berada di House ${planet.house} (${houseVoice.shortDomain}), pola ini paling sering terwujud dalam ${houseVoice.inYourLife}.`
          : ''
      }`,
    },
    {
      label: rulerChain.sectionTitle,
      content: rulerChain.sectionContent,
    },
    {
      label: planet.isRetrograde ? 'Kekuatan, Retrograde & Saran' : 'Kekuatan, Tantangan & Saran',
      content: [
        `Kelebihanmu: ${reading.strength}`,
        `Perlu diwaspadai: ${reading.shadow}`,
        dignity ? `${dignity.labelId}: ${dignity.meaning}` : null,
        planet.isRetrograde ? planetVoice.retrogradeNote : null,
        reading.advice,
      ]
        .filter(Boolean)
        .join(' '),
    },
  ];

  const note =
    tightAspects.length > 0
      ? `Aspek langsung pada ${planet.name}: ${tightAspects
          .map((a) => formatAspectBrief(a, planet.name))
          .join(' · ')}.`
      : undefined;

  return {
    id: `astrology-planet-${planetId}`,
    eyebrow: `${planet.name} · ${planet.isRetrograde ? 'Retrograde (Rx)' : 'Direct'}`,
    badge: dignity
      ? dignity.kind
      : houseVoice
        ? `House ${planet.house}`
        : `${planet.sign} ${planet.degree}°`,
    title: `${planet.name} di ${planet.sign}`,
    subtitle: `${degreeLabel}${houseVoice ? ` · ${houseVoice.shortDomain}` : ''} · ${ELEMENT_LABEL_ID[planet.element]}`,
    tone:
      planet.isRetrograde || dignity?.kind === 'Detriment' || dignity?.kind === 'Fall'
        ? 'rose'
        : dignity?.kind === 'Domicile' || dignity?.kind === 'Exaltation'
          ? 'gold'
          : 'prism',
    icon: renderAstrologyModalIcon(planetId),
    keywords: [
      planet.sign,
      ...(dignity ? [dignity.kind] : [ELEMENT_LABEL_ID[planet.element]]),
      ...(!rulerChain.isSelfRuled && rulerChain.rulerPos
        ? [`Ruler: ${rulerChain.rulerPos.name} ${rulerChain.rulerPos.sign}`]
        : [planet.modality]),
      ...(planet.isRetrograde ? ['Retrograde (Rx)'] : []),
    ],
    summary: reading.summary,
    sections,
    note,
  };
}
