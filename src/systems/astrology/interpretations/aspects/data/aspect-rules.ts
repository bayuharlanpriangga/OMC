import type { OriasInterpretationTone } from '@bayuharlanpriangga/orias-ui';
import { AspectType, AstrologicalModality, ZodiacSign } from '../../../types';

export interface AspectToneSpec {
  tone: OriasInterpretationTone;
  natureLabel: string;
  symbol: string;
  strengthShadow: string;
  advice: string;
}

export const ASPECT_TONE_SPEC: Record<AspectType, AspectToneSpec> = {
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

export const SIGN_MANNER_CLAUSE: Record<ZodiacSign, string> = {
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

export const PLANET_BEHAVIOR_PHRASE: Record<string, string> = {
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

export const SIGN_CONJUNCTION_TONE: Record<ZodiacSign, string> = {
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

export const SQUARE_MODALITY_FRICTION: Record<AstrologicalModality, string> = {
  Cardinal:
    'Di sini terjadi adu inisiatif (Cardinal Square): dua sisi dirimu sama-sama ingin memegang kemudi dan melaju cepat ke arah berbeda, membuatmu penuh gerak sekaligus tertantang menentukan prioritas.',
  Fixed:
    'Di sini terjadi adu keteguhan (Fixed Square): dua prinsip kuat dalam dirimu sama-sama keras menolak mengalah, melahirkan daya tahan luar biasa sekaligus latihan besar dalam keluwesan.',
  Mutable:
    'Di sini terjadi tarik-menarik arah pikiran (Mutable Square): fokusmu mudah bercabang ke banyak opsi sekaligus, melatihmu menyaring kebisingan menjadi satu komitmen jelas.',
};

export const OPPOSITION_AXIS_INSIGHT: Record<string, { axisName: string; desc: string }> = {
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
