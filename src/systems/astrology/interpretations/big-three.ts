import type {
  OriasAstrologyPlanetId,
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { AstrologyCalculationResult, PlanetPosition } from '../types';
import {
  ELEMENT_LABEL_ID,
  findPlanetByName,
  findTightestAspectsForBody,
  formatAspectBrief,
  formatDegreeMinute,
  normalizeSlug,
  renderAstrologyModalIcon,
  toSignIconId,
} from './helpers';
import { HOUSE_PERSONAL_VOICE } from './traits';
import {
  getAscendantSignReading,
  getEssentialDignity,
  getPlanetSignReading,
} from './matrix';
import { buildHouseRulerAspectNote, buildRulerChainSynthesis } from './synthesis';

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

export function buildAscendantInterpretation(
  asc: PlanetPosition | undefined,
  calc: AstrologyCalculationResult
): OriasInterpretationItem {
  if (!asc || !calc.hasExactTime) {
    return {
      id: 'astrology-big-three-ascendant-missing',
      eyebrow: 'Big Three · Kesan Pertamamu',
      badge: 'Butuh Jam Lahir',
      title: 'Ascendant Belum Terbaca',
      subtitle: 'Tambahkan jam lahir eksak untuk melihat pembawaan lahiriahmu',
      tone: 'indigo',
      icon: renderAstrologyModalIcon('sun'),
      keywords: ['Ascendant', 'Rising Sign', 'Jam Lahir'],
      summary:
        'Pembawaan spontan, aura kesan pertama, dan pemetaan 12 area hidupmu membutuhkan jam lahir eksak karena sudut terbit bergeser setiap ~4 menit.',
      sections: [
        {
          label: 'Apa yang Terbuka Jika Jam Lahir Diisi?',
          content:
            'Kamu akan melihat bagaimana orang pertama kali menangkap energimu (Rising Sign), planet pemandu hidupmu (Chart Ruler), serta area hidup spesifik tempat tiap planetmu paling kuat bekerja.',
        },
      ],
      note: 'Perbarui jam lahir di menu Profil Lahir lalu hitung ulang chart untuk membuka bagian ini.',
    };
  }

  const reading = getAscendantSignReading(asc.sign);
  const degreeLabel = formatDegreeMinute(asc.degree, asc.minute);
  const house1 = calc.houses.find((h) => h.house === 1);
  const chartRulerName = house1?.ruler;
  const chartRulerPos = chartRulerName ? findPlanetByName(chartRulerName, calc) : undefined;
  const rulerId = chartRulerPos
    ? (normalizeSlug(chartRulerPos.id) as OriasAstrologyPlanetId)
    : null;
  const rulerReading =
    chartRulerPos && rulerId ? getPlanetSignReading(rulerId, chartRulerPos.sign) : null;
  const rulerHouseVoice =
    chartRulerPos && chartRulerPos.house > 0
      ? HOUSE_PERSONAL_VOICE[chartRulerPos.house]
      : undefined;
  const rulerAspectEffect = buildHouseRulerAspectNote(chartRulerPos, 'Ascendant-mu', calc);

  const sections: OriasInterpretationSection[] = [
    {
      label: 'Kesan Pertama yang Orang Tangkap Darimu',
      content: reading.portrait,
    },
  ];

  if (chartRulerName && chartRulerPos && rulerReading) {
    sections.push({
      label: `Kompas Chart Ruler · ${chartRulerName} di ${chartRulerPos.sign}`,
      content: [
        `Planet pemandu utama chart-mu adalah ${chartRulerName} di ${chartRulerPos.sign}${
          rulerHouseVoice ? ` pada House ${chartRulerPos.house} (${rulerHouseVoice.shortDomain})` : ''
        }. ${rulerReading.summary}`,
        rulerAspectEffect,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  sections.push({
    label: 'Kekuatan & Keseimbangan Pembawaanmu',
    content: `Kekuatanmu: ${reading.strength} Perlu dijaga: ${reading.shadow} ${reading.advice}`,
  });

  return {
    id: 'astrology-big-three-ascendant',
    eyebrow: 'Big Three · Pembawaanmu',
    badge: `${asc.sign} Rising`,
    title: `Ascendant di ${asc.sign}`,
    subtitle: `${degreeLabel} · ${ELEMENT_LABEL_ID[asc.element]} · ${asc.modality}`,
    tone: 'prism',
    icon: renderAstrologyModalIcon(toSignIconId(asc.sign)),
    keywords: [
      `${asc.sign} Rising`,
      ELEMENT_LABEL_ID[asc.element],
      asc.modality,
      ...(chartRulerName ? [`Ruler: ${chartRulerName}`] : []),
    ],
    summary: reading.summary,
    sections,
    note: chartRulerName
      ? `Chart Ruler kamu: ${chartRulerName}${
          chartRulerPos ? ` di ${chartRulerPos.sign}` : ''
        }${rulerHouseVoice ? ` (House ${chartRulerPos?.house} · ${rulerHouseVoice.shortDomain})` : ''}.`
      : undefined,
  };
}
