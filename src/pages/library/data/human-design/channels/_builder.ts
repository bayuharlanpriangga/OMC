import { LibraryArticle } from '../../../../../types/library';

export interface ChannelArticleSpec {
  id: string; // e.g. '61-24'
  name: string; // e.g. 'Awareness (A Thinker)'
  indonesianTitle: string; // e.g. 'Saluran Kesadaran & Pemikir Mendalam'
  circuit: string; // e.g. 'Individual' | 'Integration' | 'Collective · Logic' | 'Collective · Abstract' | 'Tribal'
  channelType: 'Projected' | 'Generated' | 'Manifested' | 'Manifesting Generated';
  centers: [string, string];
  gates: [number, number];
  gateRoles: [string, string]; // Clear Indonesian paragraph for Gate A and Gate B
  summary: string;
  essence: string;
  strengths: string;
  strengthPoints: string[];
  shadowAndAlignment: string;
  alignmentPoints: string[];
}

export function buildChannelArticle(spec: ChannelArticleSpec): LibraryArticle {
  const [gA, gB] = spec.gates;
  const [cA, cB] = spec.centers;
  const [roleA, roleB] = spec.gateRoles;

  return {
    id: `hd-channel-${spec.id}`,
    category: 'human-design',
    categoryName: 'Human Design',
    topic: 'channels',
    subGroup: spec.circuit,
    title: `Channel ${spec.id} - ${spec.name}`,
    subtitle: `${spec.indonesianTitle} (${cA} ke ${cB})`,
    readTime: '5 min read',
    level: 'Intermediate',
    tags: [
      'Channel',
      `Channel ${spec.id}`,
      `Gate ${gA}`,
      `Gate ${gB}`,
      spec.circuit,
      spec.channelType,
      cA,
      cB,
    ],
    summary: spec.summary,
    sections: [
      {
        heading: 'Makna Inti & Jembatan Energi',
        body: spec.essence,
        keyPoints: [
          `Menghubungkan ${cA} (Gate ${gA}) dengan ${cB} (Gate ${gB})`,
          `Sirkuit: ${spec.circuit}`,
          `Tipe Saluran: ${spec.channelType} Channel`,
        ],
      },
      {
        heading: `Peran Dua Gerbang Pembentuk (Gate ${gA} & Gate ${gB})`,
        body: `Gate ${gA} (${cA}): ${roleA}\n\nGate ${gB} (${cB}): ${roleB}`,
        keyPoints: [
          `Saat keduanya aktif bersamaan, energi mengalir bolak-balik secara konsisten dan menyalakan ${cA} serta ${cB}`,
          'Perpaduan dua gerbang ini melahirkan kualitas utuh yang lebih kuat daripada sekadar satu gerbang berdiri sendiri',
        ],
      },
      {
        heading: 'Kekuatan Alami & Potensi Terbaik',
        body: spec.strengths,
        keyPoints: spec.strengthPoints,
      },
      {
        heading: 'Tantangan & Cara Menyelaraskan',
        body: spec.shadowAndAlignment,
        keyPoints: spec.alignmentPoints,
      },
    ],
  };
}
