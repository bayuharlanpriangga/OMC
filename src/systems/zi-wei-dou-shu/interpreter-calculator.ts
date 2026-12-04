import { BaseChartResult, ChartInterpretationSection } from '../../types/systems';
import { BirthProfile } from '../../types/birth-data';
import { ZiWeiCalculationResult } from './types';

export function mapZiWeiDouShuResult(
  calc: ZiWeiCalculationResult,
  profile: BirthProfile
): BaseChartResult<ZiWeiCalculationResult> {
  const lifePalace = calc.palaces.find((p) => p.isLifePalace) || calc.palaces[0];
  const travelPalace = calc.palaces.find((p) => p.name.includes('Travel')) || calc.palaces[6];
  const careerPalace = calc.palaces.find((p) => p.name.includes('Career'));
  const wealthPalace = calc.palaces.find((p) => p.name.includes('Wealth'));

  const isLifeEmpty = lifePalace.majorStars.length === 0;
  const lifeDisplayStars = isLifeEmpty ? travelPalace.majorStars : lifePalace.majorStars;
  const lifeStarsLabel = lifeDisplayStars.length
    ? lifeDisplayStars.map((s) => `${s.name} [${s.brightness}]`).join(', ')
    : 'Pure Empty Resonance';

  const interpretations: ChartInterpretationSection[] = [
    {
      title: `Life Palace (Ming Gong): Root Destiny & Archetype`,
      category: 'Imperial Life Matrix',
      summary: `The central nexus governing character, innate destiny, and lifelong tendencies.`,
      content: isLifeEmpty
        ? `Anchored in the earthly branch ${lifePalace.earthlyBranch}, your Life Palace is an Empty Palace (Kong Gong) that draws its primary stellar expression from the opposite Travel Palace (${travelPalace.earthlyBranch}): ${lifeStarsLabel}. This imparts remarkable adaptability and outward-facing strategic fluidity.`
        : `Anchored in the earthly branch ${lifePalace.earthlyBranch}, your Life Palace hosts ${lifeStarsLabel}. This planetary signature gives you noble poise, strategic long-range focus, and inherent resilience.`,
      keywords: [lifePalace.earthlyBranch, ...lifeDisplayStars.map((s) => s.name)],
      highlights: [
        { label: 'Life Palace Branch', value: calc.lifePalaceBranch },
        { label: 'Element Bureau', value: calc.elementBureau },
        { label: 'Core Stars', value: lifeDisplayStars.map((s) => s.name).join(', ') || 'Borrowed from Travel Palace' },
      ],
    },
    {
      title: `The San Fang Si Zheng (Three Harmonious Triads)`,
      category: 'Destiny Triad Convergence',
      summary: `The interconnected resonance between Life Palace, Career Palace, Wealth Palace, and Travel Palace.`,
      content: `In Zi Wei Dou Shu, no palace exists in isolation. Your Life Palace resonates directly with Career (${careerPalace?.majorStars.map((s) => s.name).join(', ') || 'Empty / Borrowed'}) and Wealth (${wealthPalace?.majorStars.map((s) => s.name).join(', ') || 'Empty / Borrowed'}), generating an integrated destiny triangle.`,
      keywords: ['San Fang Si Zheng', 'Wealth Palace', 'Career Palace'],
    },
  ];

  return {
    systemId: 'zi-wei-dou-shu',
    systemName: 'Zi Wei Dou Shu',
    generatedAt: new Date().toISOString(),
    profiles: [profile],
    data: calc,
    interpretations,
  };
}
