import { BranchProfile } from '../types';

export const BRANCH_PROFILES: Record<string, BranchProfile> = {
  Zi: {
    animalId: 'Tikus',
    season: 'Puncak Musim Dingin (Air Murni)',
    climate: 'jernih, gesit, strategis, dan tajam membaca celah di balik permukaan',
    spousePalace:
      'Kamu menghargai pasangan yang cerdas, punya daya tarik ramah, dan nyambung diajak bertukar gagasan; suasana relasi sangat peka terhadap kejujuran emosional.',
    strength: 'Kelincahan berpikir, insting bertahan yang tajam, dan daya tarik sosial yang cair.',
    shadow: 'Pikiran mudah terlalu aktif di malam hari atau menyimpan kecemasan diam-diam.',
  },
  Chou: {
    animalId: 'Kerbau',
    season: 'Akhir Musim Dingin (Tanah Lembap · Gudang Logam)',
    climate: 'sabar, tekun, tertutup di permukaan namun menyimpan ketahanan dan aset jangka panjang',
    spousePalace:
      'Kamu mencari pasangan yang setia, bertanggung jawab, dan dapat diandalkan secara nyata, meski ekspresi kasih sayangnya cenderung tenang dan tidak banyak drama.',
    strength: 'Ketekunan maraton, kesetiaan, dan kemampuan mengelola sumber daya secara diam-diam rapi.',
    shadow: 'Cenderung memendam perasaan terlalu lama atau lambat membuka diri terhadap perubahan.',
  },
  Yin: {
    animalId: 'Macan',
    season: 'Awal Musim Semi (Kayu Tumbuh · Bintang Gerak)',
    climate: 'berani, penuh inisiatif, idealis, dan selalu terdorong membuka babak baru',
    spousePalace:
      'Kamu tertarik pada pasangan yang mandiri, bersemangat, dan punya visi hidup jelas; relasi terasa paling hidup saat kalian saling mendukung ruang bertumbuh.',
    strength: 'Keberanian merintis, optimisme tinggi, dan daya dorong aksi yang cepat.',
    shadow: 'Mudah gelisah bila terlalu dikekang atau terburu-buru sebelum rencana matang.',
  },
  Mao: {
    animalId: 'Kelinci',
    season: 'Puncak Musim Semi (Kayu Murni · Bintang Pesona)',
    climate: 'ramah, diplomatis, peka estetika, dan mengutamakan keharmonisan suasana',
    spousePalace:
      'Kamu mendambakan pasangan yang lembut, perhatian pada hal-hal estetis, dan pandai menjaga kehangatan komunikasi; relasi butuh batas sosial yang jelas.',
    strength: 'Diplomasi halus, pesona alami, dan kepekaan terhadap keindahan serta kebutuhan orang.',
    shadow: 'Mudah menghindari konflik penting demi menjaga suasana tetap tampak tenang.',
  },
  Chen: {
    animalId: 'Naga',
    season: 'Akhir Musim Semi (Tanah Luas · Gudang Air)',
    climate: 'visioner, berwibawa, berlapis, dan menyimpan potensi besar yang matang bertahap',
    spousePalace:
      'Kamu menghargai pasangan yang punya wawasan luas, berkarakter kuat, dan bisa diajak membangun mimpi besar bersama, walau sesekali perlu melunakkan ego.',
    strength: 'Daya tampung gagasan besar, ketangguhan karakter, dan kepekaan membaca tren jangka panjang.',
    shadow: 'Bisa terasa rumit ditebak atau menuntut standar ideal yang terlalu tinggi.',
  },
  Si: {
    animalId: 'Ular',
    season: 'Awal Musim Panas (Api Aktif · Bintang Gerak)',
    climate: 'cerdik, analitis, hangat sekaligus waspada, dan cepat menangkap peluang strategis',
    spousePalace:
      'Kamu terpikat oleh pasangan yang pintar, elegan, dan punya ketajaman membaca situasi; kunci keharmonisanmu adalah keterbukaan tanpa terlalu banyak saling menebak.',
    strength: 'Kecerdasan strategis, daya tarik misterius, dan ketangkasan mengubah ide menjadi aksi.',
    shadow: 'Mudah over-analisis niat orang lain atau cepat berpindah fokus saat bosan.',
  },
  Wu: {
    animalId: 'Kuda',
    season: 'Puncak Musim Panas (Api Murni · Bintang Pesona)',
    climate: 'ekspresif, penuh semangat, mandiri, dan menonjolkan kehangatan serta kecepatan',
    spousePalace:
      'Kamu menyukai hubungan yang hangat, jujur, dan penuh gairah hidup; penting menjaga ruang kebebasan sehat agar api semangat tidak berubah jadi adu gengsi.',
    strength: 'Vitalitas tinggi, pesona hangat yang menular, dan keberanian tampil di depan.',
    shadow: 'Cepat terpancing emosi sesaat atau mudah lelah bila terlalu memaksakan ritme cepat.',
  },
  Wei: {
    animalId: 'Kambing',
    season: 'Akhir Musim Panas (Tanah Hangat · Gudang Kayu)',
    climate: 'lembut, kreatif, penuh kepedulian, namun diam-diam teguh pada nilai pribadi',
    spousePalace:
      'Kamu mencari kehangatan emosional, kesetiaan, dan perhatian tulus pada detail keseharian; kamu sangat protektif terhadap kenyamanan rumah tangga.',
    strength: 'Empati hangat, selera seni/kreativitas, dan keteguhan lembut dalam merawat komitmen.',
    shadow: 'Mudah memikirkan penilaian orang terlalu dalam atau keras kepala diam-diam saat tersinggung.',
  },
  Shen: {
    animalId: 'Monyet',
    season: 'Awal Musim Gugur (Logam Dinamis · Bintang Gerak)',
    climate: 'tangkas, problem-solver, cepat belajar, dan menyukai tantangan yang mengasah akal',
    spousePalace:
      'Kamu cocok dengan pasangan yang lincah berpikir, humoris, dan siap bergerak dinamis; relasi perlu komunikasi jernih agar kelugasan tidak terasa terlalu tajam.',
    strength: 'Kecerdasan praktis, kecepatan adaptasi, dan ketangkasan mengeksekusi solusi rumit.',
    shadow: 'Mudah bosan pada rutinitas datar atau terlalu cepat menilai sesuatu secara kritis.',
  },
  You: {
    animalId: 'Ayam',
    season: 'Puncak Musim Gugur (Logam Murni · Bintang Pesona)',
    climate: 'presisi, terstruktur, peka detail, dan sangat menghargai kualitas serta kerapian',
    spousePalace:
      'Kamu menghargai pasangan yang rapi, jujur, punya standar diri yang baik, dan saling menjaga komitmen; hati-hati agar perfeksionisme tidak berubah jadi kritik kecil berulang.',
    strength: 'Ketelitian tinggi, selera elegan, dan konsistensi menjaga standar kerja maupun janji.',
    shadow: 'Bisa terlalu kritis pada kekurangan kecil atau sulit santai saat hal tidak sesuai rencana.',
  },
  Xu: {
    animalId: 'Anjing',
    season: 'Akhir Musim Gugur (Tanah Kering · Gudang Api)',
    climate: 'loyal, protektif, menjunjung prinsip, dan punya kepekaan batin serta integritas kuat',
    spousePalace:
      'Kesetiaan, kejujuran, dan rasa saling menjaga adalah harga mati bagimu; sekali percaya, kamu akan berdiri paling depan melindungi pasanganmu.',
    strength: 'Loyalitas kokoh, rasa keadilan, dan intuisi tajam terhadap bahaya atau ketulusan orang.',
    shadow: 'Cenderung terlalu waspada di awal atau sulit melepas kekecewaan bila kepercayaan dilanggar.',
  },
  Hai: {
    animalId: 'Babi',
    season: 'Awal Musim Dingin (Air Mengalir · Bintang Gerak)',
    climate: 'terbuka, intuitif, murah hati, dan kaya imajinasi serta dorongan menjelajah makna',
    spousePalace:
      'Kamu mencari pasangan yang tulus, lapang hati, dan memberi ruang batin yang hangat; kamu sangat menghargai ketulusan niat di atas formalitas kaku.',
    strength: 'Kelapangan hati, kecerdasan intuitif, dan kemudahan menarik dukungan tulus dari sekitar.',
    shadow: 'Kadang terlalu mudah percaya atau terlalu lama terbawa arus pikiran sebelum bertindak tegas.',
  },
};
