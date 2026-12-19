import { LibraryArticle } from '../../../../../types/library';

export type TzolkinColor = 'Red' | 'White' | 'Blue' | 'Yellow';

export interface TzolkinSealMeta {
  number: number; // 1..20
  slug: string;
  name: string;
  mayaName: string;
  indonesianName: string;
  color: TzolkinColor;
  colorIndonesian: string;
  direction: string;
  colorVerb: string;
  action: string;
  actionId: string;
  power: string;
  powerId: string;
  essence: string;
  essenceId: string;
  earthFamily: string;
  chakra: string;
}

export interface TzolkinToneMeta {
  number: number; // 1..13
  name: string;
  indonesianName: string;
  creativePower: string;
  creativePowerId: string;
  action: string;
  actionId: string;
  ray: string;
  question: string;
  wavespellRole: string;
}

export const TZOLKIN_SEALS_META: readonly TzolkinSealMeta[] = [
  { number: 1, slug: 'dragon', name: 'Dragon', mayaName: 'Imix', indonesianName: 'Naga Merah', color: 'Red', colorIndonesian: 'Merah', direction: 'Timur', colorVerb: 'Menginisiasi', action: 'Nurturing', actionId: 'Merawat & Memelihara', power: 'Birth', powerId: 'Kelahiran & Awal Baru', essence: 'Being', essenceId: 'Keberadaan Murni', earthFamily: 'Cardinal Family', chakra: 'Throat' },
  { number: 2, slug: 'wind', name: 'Wind', mayaName: 'Ik', indonesianName: 'Angin Putih', color: 'White', colorIndonesian: 'Putih', direction: 'Utara', colorVerb: 'Memurnikan', action: 'Communicating', actionId: 'Mengomunikasikan', power: 'Spirit', powerId: 'Roh & Inspirasi', essence: 'Breath', essenceId: 'Napas Kehidupan', earthFamily: 'Core Family', chakra: 'Heart' },
  { number: 3, slug: 'night', name: 'Night', mayaName: 'Akbal', indonesianName: 'Malam Biru', color: 'Blue', colorIndonesian: 'Biru', direction: 'Barat', colorVerb: 'Mentransformasi', action: 'Dreaming', actionId: 'Bermimpi & Membayangkan', power: 'Abundance', powerId: 'Kelimpahan Batin', essence: 'Intuition', essenceId: 'Intuisi Mendalam', earthFamily: 'Signal Family', chakra: 'Solar Plexus' },
  { number: 4, slug: 'seed', name: 'Seed', mayaName: 'Kan', indonesianName: 'Benih Kuning', color: 'Yellow', colorIndonesian: 'Kuning', direction: 'Selatan', colorVerb: 'Mematangkan', action: 'Targeting', actionId: 'Membidik Potensi', power: 'Flowering', powerId: 'Mekar & Bertumbuh', essence: 'Awareness', essenceId: 'Kesadaran Penuh', earthFamily: 'Gateway Family', chakra: 'Root' },
  { number: 5, slug: 'serpent', name: 'Serpent', mayaName: 'Chicchan', indonesianName: 'Ular Merah', color: 'Red', colorIndonesian: 'Merah', direction: 'Timur', colorVerb: 'Menginisiasi', action: 'Surviving', actionId: 'Bertahan & Menjaga Vitalitas', power: 'Life Force', powerId: 'Daya Hidup', essence: 'Instinct', essenceId: 'Naluri Tubuh', earthFamily: 'Polar Family', chakra: 'Crown' },
  { number: 6, slug: 'worldbridger', name: 'Worldbridger', mayaName: 'Cimi', indonesianName: 'Penghubung Dunia Putih', color: 'White', colorIndonesian: 'Putih', direction: 'Utara', colorVerb: 'Memurnikan', action: 'Equalizing', actionId: 'Menyeimbangkan & Menjembatani', power: 'Death & Rebirth', powerId: 'Pelepasan & Pembaruan', essence: 'Opportunity', essenceId: 'Peluang Baru', earthFamily: 'Cardinal Family', chakra: 'Throat' },
  { number: 7, slug: 'hand', name: 'Hand', mayaName: 'Manik', indonesianName: 'Tangan Biru', color: 'Blue', colorIndonesian: 'Biru', direction: 'Barat', colorVerb: 'Mentransformasi', action: 'Knowing', actionId: 'Mengetahui Lewat Karya', power: 'Accomplishment', powerId: 'Pencapaian Nyata', essence: 'Healing', essenceId: 'Penyembuhan', earthFamily: 'Core Family', chakra: 'Heart' },
  { number: 8, slug: 'star', name: 'Star', mayaName: 'Lamat', indonesianName: 'Bintang Kuning', color: 'Yellow', colorIndonesian: 'Kuning', direction: 'Selatan', colorVerb: 'Mematangkan', action: 'Beautifying', actionId: 'Memperindah', power: 'Elegance', powerId: 'Keanggunan & Harmoni', essence: 'Art', essenceId: 'Seni Kehidupan', earthFamily: 'Signal Family', chakra: 'Solar Plexus' },
  { number: 9, slug: 'moon', name: 'Moon', mayaName: 'Muluc', indonesianName: 'Bulan Merah', color: 'Red', colorIndonesian: 'Merah', direction: 'Timur', colorVerb: 'Menginisiasi', action: 'Purifying', actionId: 'Memurnikan Emosi', power: 'Universal Water', powerId: 'Air Semesta', essence: 'Flow', essenceId: 'Aliran Rasa', earthFamily: 'Gateway Family', chakra: 'Root' },
  { number: 10, slug: 'dog', name: 'Dog', mayaName: 'Oc', indonesianName: 'Anjing Putih', color: 'White', colorIndonesian: 'Putih', direction: 'Utara', colorVerb: 'Memurnikan', action: 'Loving', actionId: 'Mencintai dengan Tulus', power: 'Heart', powerId: 'Hati & Kasih', essence: 'Loyalty', essenceId: 'Kesetiaan', earthFamily: 'Polar Family', chakra: 'Crown' },
  { number: 11, slug: 'monkey', name: 'Monkey', mayaName: 'Chuen', indonesianName: 'Monyet Biru', color: 'Blue', colorIndonesian: 'Biru', direction: 'Barat', colorVerb: 'Mentransformasi', action: 'Playing', actionId: 'Bermain & Berkreasi', power: 'Magic', powerId: 'Keajaiban Spontan', essence: 'Illusion', essenceId: 'Keluwesan Perspektif', earthFamily: 'Cardinal Family', chakra: 'Throat' },
  { number: 12, slug: 'human', name: 'Human', mayaName: 'Eb', indonesianName: 'Manusia Kuning', color: 'Yellow', colorIndonesian: 'Kuning', direction: 'Selatan', colorVerb: 'Mematangkan', action: 'Influencing', actionId: 'Memengaruhi dengan Bijak', power: 'Free Will', powerId: 'Kehendak Bebas', essence: 'Wisdom', essenceId: 'Kebijaksanaan', earthFamily: 'Core Family', chakra: 'Heart' },
  { number: 13, slug: 'skywalker', name: 'Skywalker', mayaName: 'Ben', indonesianName: 'Penjelajah Langit Merah', color: 'Red', colorIndonesian: 'Merah', direction: 'Timur', colorVerb: 'Menginisiasi', action: 'Exploring', actionId: 'Menjelajah Batas Baru', power: 'Space', powerId: 'Ruang & Kebebasan', essence: 'Wakefulness', essenceId: 'Kewaspadaan Sadar', earthFamily: 'Signal Family', chakra: 'Solar Plexus' },
  { number: 14, slug: 'wizard', name: 'Wizard', mayaName: 'Ix', indonesianName: 'Penyihir Putih', color: 'White', colorIndonesian: 'Putih', direction: 'Utara', colorVerb: 'Memurnikan', action: 'Enchanting', actionId: 'Memikat Lewat Kehadiran', power: 'Timelessness', powerId: 'Keabadian Saat Ini', essence: 'Receptivity', essenceId: 'Keterbukaan Batin', earthFamily: 'Gateway Family', chakra: 'Root' },
  { number: 15, slug: 'eagle', name: 'Eagle', mayaName: 'Men', indonesianName: 'Elang Biru', color: 'Blue', colorIndonesian: 'Biru', direction: 'Barat', colorVerb: 'Mentransformasi', action: 'Creating', actionId: 'Mencipta dari Visi Luas', power: 'Vision', powerId: 'Visi Global', essence: 'Mind', essenceId: 'Kejernihan Pikiran', earthFamily: 'Polar Family', chakra: 'Crown' },
  { number: 16, slug: 'warrior', name: 'Warrior', mayaName: 'Cib', indonesianName: 'Pejuang Kuning', color: 'Yellow', colorIndonesian: 'Kuning', direction: 'Selatan', colorVerb: 'Mematangkan', action: 'Questioning', actionId: 'Mempertanyakan dengan Berani', power: 'Intelligence', powerId: 'Kecerdasan Strategis', essence: 'Fearlessness', essenceId: 'Keberanian Hati', earthFamily: 'Cardinal Family', chakra: 'Throat' },
  { number: 17, slug: 'earth', name: 'Earth', mayaName: 'Caban', indonesianName: 'Bumi Merah', color: 'Red', colorIndonesian: 'Merah', direction: 'Timur', colorVerb: 'Menginisiasi', action: 'Evolving', actionId: 'Berevolusi Selaras Alam', power: 'Navigation', powerId: 'Navigasi Hidup', essence: 'Synchronicity', essenceId: 'Sinkronisitas', earthFamily: 'Core Family', chakra: 'Heart' },
  { number: 18, slug: 'mirror', name: 'Mirror', mayaName: 'Etznab', indonesianName: 'Cermin Putih', color: 'White', colorIndonesian: 'Putih', direction: 'Utara', colorVerb: 'Memurnikan', action: 'Reflecting', actionId: 'Merefleksikan Kebenaran', power: 'Endlessness', powerId: 'Kejernihan Tanpa Batas', essence: 'Order', essenceId: 'Keteraturan', earthFamily: 'Signal Family', chakra: 'Solar Plexus' },
  { number: 19, slug: 'storm', name: 'Storm', mayaName: 'Cauac', indonesianName: 'Badai Biru', color: 'Blue', colorIndonesian: 'Biru', direction: 'Barat', colorVerb: 'Mentransformasi', action: 'Catalyzing', actionId: 'Mengatalisasi Perubahan', power: 'Self-Generation', powerId: 'Regenerasi Mandiri', essence: 'Energy', essenceId: 'Energi Pembaruan', earthFamily: 'Gateway Family', chakra: 'Root' },
  { number: 20, slug: 'sun', name: 'Sun', mayaName: 'Ahau', indonesianName: 'Matahari Kuning', color: 'Yellow', colorIndonesian: 'Kuning', direction: 'Selatan', colorVerb: 'Mematangkan', action: 'Enlightening', actionId: 'Menerangi & Menginspirasi', power: 'Universal Fire', powerId: 'Api Semesta', essence: 'Life', essenceId: 'Kehidupan Utuh', earthFamily: 'Polar Family', chakra: 'Crown' },
];

export const TZOLKIN_TONES_META: readonly TzolkinToneMeta[] = [
  { number: 1, name: 'Magnetic', indonesianName: 'Magnetik', creativePower: 'Unify', creativePowerId: 'Menyatukan', action: 'Attracting Purpose', actionId: 'Menarik Tujuan', ray: '1st Ray of Unity', question: 'Apa tujuan utamaku?', wavespellRole: 'Hari ke-1 (Pembuka & Pusat Tarikan Wavespell)' },
  { number: 2, name: 'Lunar', indonesianName: 'Lunar', creativePower: 'Polarize', creativePowerId: 'Mempolarisasi', action: 'Stabilizing Challenge', actionId: 'Menstabilkan Tantangan', ray: '2nd Ray of Duality', question: 'Apa tantangan yang mengasahku?', wavespellRole: 'Hari ke-2 (Penguji Dualitas & Ketangguhan)' },
  { number: 3, name: 'Electric', indonesianName: 'Elektrik', creativePower: 'Activate', creativePowerId: 'Mengaktifkan', action: 'Bonding Service', actionId: 'Mengikat Pelayanan', ray: '3rd Ray of Movement', question: 'Bagaimana aku dapat melayani paling optimal?', wavespellRole: 'Hari ke-3 (Penggerak Aksi & Pelayanan Nyata)' },
  { number: 4, name: 'Self-Existing', indonesianName: 'Mandiri / Terstruktur', creativePower: 'Define', creativePowerId: 'Mendefinisikan', action: 'Measuring Form', actionId: 'Mengukur Bentuk', ray: '4th Ray of Order', question: 'Bentuk dan struktur apa yang paling tepat?', wavespellRole: 'Hari ke-4 (Perancang Bentuk, Sistem & Fondasi)' },
  { number: 5, name: 'Overtone', indonesianName: 'Overtone', creativePower: 'Empower', creativePowerId: 'Memberdayakan', action: 'Commanding Radiance', actionId: 'Memancarkan Daya', ray: '5th Ray of Radiance', question: 'Bagaimana aku memberdayakan diri dan sekitar?', wavespellRole: 'Hari ke-5 (Pemberdaya Sumber Daya & Kepemimpinan)' },
  { number: 6, name: 'Rhythmic', indonesianName: 'Ritmik', creativePower: 'Organize', creativePowerId: 'Mengorganisasi', action: 'Balancing Equality', actionId: 'Menyeimbangkan Kesetaraan', ray: '6th Ray of Organic Balance', question: 'Bagaimana aku membawa keseimbangan ke hidup?', wavespellRole: 'Hari ke-6 (Penyelaras Ritme & Keseimbangan Harian)' },
  { number: 7, name: 'Resonant', indonesianName: 'Resonan', creativePower: 'Channel', creativePowerId: 'Menyalurkan', action: 'Inspiring Attunement', actionId: 'Menginspirasi Keselarasan', ray: '7th Ray of Mystical Center', question: 'Bagaimana aku menyelaraskan diri dengan intuisi?', wavespellRole: 'Hari ke-7 (Poros Tengah & Kanal Inspirasi Wavespell)' },
  { number: 8, name: 'Galactic', indonesianName: 'Galaktik', creativePower: 'Harmonize', creativePowerId: 'Mengharmoniskan', action: 'Modeling Integrity', actionId: 'Meneladankan Integritas', ray: '8th Ray of Living Harmony', question: 'Apakah aku hidup selaras dengan yang kuyakini?', wavespellRole: 'Hari ke-8 (Penjaga Integritas & Keteladanan)' },
  { number: 9, name: 'Solar', indonesianName: 'Surya / Solar', creativePower: 'Pulse', creativePowerId: 'Memulsakan', action: 'Realizing Intention', actionId: 'Mewujudkan Niat', ray: '9th Ray of Realization', question: 'Bagaimana aku mencapai tujuan dengan niat utuh?', wavespellRole: 'Hari ke-9 (Pendorong Niat Menuju Perwujudan)' },
  { number: 10, name: 'Planetary', indonesianName: 'Planeter', creativePower: 'Perfect', creativePowerId: 'Menyempurnakan', action: 'Producing Manifestation', actionId: 'Menghasilkan Manifestasi', ray: '10th Ray of Manifestation', question: 'Bagaimana aku menyempurnakan karya nyataku?', wavespellRole: 'Hari ke-10 (Puncak Manifestasi & Hasil Konkret)' },
  { number: 11, name: 'Spectral', indonesianName: 'Spektral', creativePower: 'Dissolve', creativePowerId: 'Melarutkan', action: 'Releasing Liberation', actionId: 'Melepaskan Pembebasan', ray: '11th Ray of Liberation', question: 'Apa yang perlu kulepaskan agar lebih bebas?', wavespellRole: 'Hari ke-11 (Pembebas Beban & Penyederhanaan)' },
  { number: 12, name: 'Crystal', indonesianName: 'Kristal', creativePower: 'Dedicate', creativePowerId: 'Mendedikasikan', action: 'Universalizing Cooperation', actionId: 'Menguniversalkan Kerja Sama', ray: '12th Ray of Complex Synergy', question: 'Bagaimana aku berkolaborasi demi kebaikan bersama?', wavespellRole: 'Hari ke-12 (Penghubung Komunitas & Sinergi)' },
  { number: 13, name: 'Cosmic', indonesianName: 'Kosmik', creativePower: 'Endure', creativePowerId: 'Bertahan & Melampaui', action: 'Transcending Presence', actionId: 'Melampaui Kehadiran', ray: '13th Ray of Universal Cosmic Return', question: 'Bagaimana aku memperluas sukacita dan kehadiran?', wavespellRole: 'Hari ke-13 (Puncak Transendensi & Jembatan Siklus Baru)' },
];

const CASTLES_META = [
  { name: 'Red Castle of Turning', idName: 'Kastil Merah Pembalikan (Court of Birth · Kin 1–52)' },
  { name: 'White Castle of Crossing', idName: 'Kastil Putih Penyeberangan (Court of Death · Kin 53–104)' },
  { name: 'Blue Castle of Burning', idName: 'Kastil Biru Pembakaran (Court of Magic · Kin 105–156)' },
  { name: 'Yellow Castle of Giving', idName: 'Kastil Kuning Pemberian (Court of Intelligence · Kin 157–208)' },
  { name: 'Green Central Castle of Enchantment', idName: 'Kastil Hijau Pusat Pesona (Court of Synchronization · Kin 209–260)' },
];

export const GAP_KINS = new Set<number>([
  1, 20, 22, 39, 43, 50, 51, 58, 64, 69, 72, 77, 85, 88, 93, 96,
  106, 107, 108, 109, 110, 111, 112, 113, 114, 115,
  146, 147, 148, 149, 150, 151, 152, 153, 154, 155,
  165, 168, 173, 176, 184, 189, 192, 197, 203, 210, 211, 218, 222, 239, 241, 260,
]);

function sealByNum(n: number): TzolkinSealMeta {
  return TZOLKIN_SEALS_META[((n - 1) % 20 + 20) % 20];
}

function guideSealNum(sealNumber: number, toneNumber: number): number {
  const group = toneNumber % 5;
  let offset = 0;
  if (group === 2) offset = 12;
  else if (group === 3) offset = 4;
  else if (group === 4) offset = 16;
  else if (group === 0) offset = 8;
  return ((sealNumber - 1 + offset) % 20) + 1;
}

export interface KinArticleSpec {
  kinNumber: number;
  subtitle: string;
  summary: string;
  essence: string;
  wavespellAndCastle: string;
  oracleInsight: string;
  lifeExpression: string;
  shadowAndAlignment: string;
  strengthPoints: string[];
  alignmentPoints: string[];
}

export function buildTzolkinKinArticle(spec: KinArticleSpec): LibraryArticle {
  const kin = spec.kinNumber;
  const tone = TZOLKIN_TONES_META[(kin - 1) % 13];
  const seal = sealByNum(kin % 20 === 0 ? 20 : kin % 20);

  const guide = sealByNum(guideSealNum(seal.number, tone.number));
  const analog = sealByNum(seal.number <= 18 ? 19 - seal.number : 39 - seal.number);
  const antipode = sealByNum(((seal.number - 1 + 10) % 20) + 1);
  const occult = sealByNum(21 - seal.number);

  const wavespellDay = tone.number;
  const wavespellOriginKin = ((kin - wavespellDay) % 260 + 260) % 260 + 1;
  const wavespellSeal = sealByNum(wavespellOriginKin % 20 === 0 ? 20 : wavespellOriginKin % 20);
  const castle = CASTLES_META[Math.floor((kin - 1) / 52)];

  const isGap = GAP_KINS.has(kin);
  const isMystic = kin >= 121 && kin <= 140;

  const fullTitleEn = `${seal.color} ${tone.name} ${seal.name}`;
  const subGroup = `${seal.color} · ${seal.color} ${seal.name}`;
  const specialBadge = isGap
    ? ' · Galactic Activation Portal (GAP)'
    : isMystic
      ? ' · Mystic Column'
      : '';

  const tags = [
    `Kin ${kin}`,
    fullTitleEn,
    `${seal.color} ${seal.name}`,
    seal.mayaName,
    `${tone.name} Tone`,
    `Tone ${tone.number}`,
    `${wavespellSeal.color} ${wavespellSeal.name} Wavespell`,
    castle.name,
    seal.earthFamily,
    ...(isGap ? ['GAP Day', 'Galactic Activation Portal'] : []),
    ...(isMystic ? ['Mystic Column'] : []),
  ];

  const portalContext = isGap
    ? `\n\nKeistimewaan penting: Kin ${kin} termasuk dalam 52 Galactic Activation Portal (GAP Day) di matriks Loom of Maya. Hari dan tanda kelahiran portal membawa intensitas energi yang lebih tinggi — intuisi lebih tajam, sinkronisitas terasa lebih rapat, dan potensi terobosan hidup terbuka lebar ketika pemiliknya menjaga keseimbangan emosi serta kehadiran sadar.`
    : isMystic
      ? `\n\nKeistimewaan penting: Kin ${kin} berada di Kolom Mistik (Mystic Column · Kolom ke-7, Kin 121–140), yaitu poros tengah matriks Tzolkin yang mencerminkan ketenangan pusat, kejernihan reflektif, dan kemampuan menyelaraskan dua sisi matriks waktu.`
      : '';

  return {
    id: `tzolkin-kin-${kin}`,
    category: 'tzolkin',
    categoryName: 'Tzolkin',
    topic: 'solar-seals',
    subGroup,
    cardTitle: `Kin ${kin} · ${fullTitleEn}`,
    title: `Kin ${kin} — ${fullTitleEn} (${seal.mayaName})`,
    subtitle: `${spec.subtitle}${specialBadge}`,
    readTime: '6 min read',
    level: 'Intermediate',
    tags,
    summary: spec.summary,
    sections: [
      {
        heading: `Tanda Galaktik Kin ${kin}: ${seal.color} ${seal.name} × Nada ${tone.number} (${tone.name})`,
        body: `${spec.essence}${portalContext}`,
        keyPoints: [
          `Segel Surya: ${seal.color} ${seal.name} (${seal.mayaName} · ${seal.indonesianName}) — Aksi: ${seal.actionId}, Daya: ${seal.powerId}, Esensi: ${seal.essenceId}`,
          `Nada Galaktik: Tone ${tone.number} · ${tone.name} (${tone.ray}) — ${tone.creativePowerId} & ${tone.actionId}`,
          `Pertanyaan Inti Nada ${tone.number}: "${tone.question}"`,
          `Keluarga Warna & Bumi: ${seal.color} (${seal.direction} · ${seal.colorVerb}) · ${seal.earthFamily}`,
        ],
      },
      {
        heading: `Wavespell ${wavespellSeal.color} ${wavespellSeal.name} & ${castle.name}`,
        body: spec.wavespellAndCastle,
        keyPoints: [
          `Wavespell: ${wavespellSeal.color} ${wavespellSeal.name} (${wavespellSeal.mayaName}) — kamu berada di Hari ke-${wavespellDay} dari 13 hari gelombang`,
          `Peran Hari ke-${wavespellDay}: ${tone.wavespellRole}`,
          `Kastil Galaktik: ${castle.idName}`,
          ...(isGap
            ? ['Status Khusus: Galactic Activation Portal (GAP Day) — intensitas energi & sinkronisitas tinggi']
            : isMystic
              ? ['Status Khusus: Kolom Mistik (Mystic Column · Kolom 7) — poros keseimbangan matriks Tzolkin']
              : [`Arah Harmonik: Kuadran ${seal.color} (${seal.direction}) yang berfokus pada ${seal.colorVerb.toLowerCase()}`]),
        ],
      },
      {
        heading: 'Salib Orakel 5-Bagian (5-Part Destiny Oracle Cross)',
        body: spec.oracleInsight,
        keyPoints: [
          `Higher Guide (Pemandu Atas): ${guide.color} ${guide.name} (${guide.mayaName}) — ${guide.powerId}${guide.number === seal.number ? ' (dipandu langsung oleh kekuatan segelnya sendiri / Double Power)' : ''}`,
          `Analog (Pendukung Kanan): ${analog.color} ${analog.name} (${analog.mayaName}) — ${analog.actionId}`,
          `Antipode (Penantang & Penguat Kiri): ${antipode.color} ${antipode.name} (${antipode.mayaName}) — ${antipode.powerId}`,
          `Occult (Kekuatan Tersembunyi Bawah): ${occult.color} ${occult.name} (${occult.mayaName}) — ${occult.essenceId}`,
        ],
      },
      {
        heading: 'Karakter, Bakat Karier & Gaya Relasi Sehari-hari',
        body: spec.lifeExpression,
        keyPoints: spec.strengthPoints,
      },
      {
        heading: 'Sisi Bayangan & Panduan Praktis Menyelaraskan Kin Ini',
        body: spec.shadowAndAlignment,
        keyPoints: spec.alignmentPoints,
      },
    ],
  };
}
