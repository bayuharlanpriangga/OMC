import { InteractionReading } from '../../types';

export const PUNISHMENT_READINGS: Record<string, InteractionReading> = {
  'uncivilized': {
    summary:
      'Hukuman Etika Zi–Mao (无礼之刑). Melatih kepekaan batas, kesantunan, dan kedewasaan emosional dalam hubungan dekat maupun sosial.',
    portrait:
      'Interaksi Zi dan Mao sering menyentuh dinamika rasa hormat dan batas pribadi: saat emosi sedang tinggi atau terlalu akrab, ucapan spontan bisa melukai tanpa disengaja, atau sebaliknya kamu mudah tersentuh oleh sikap kurang sopan dari sekitar.',
    strength: 'Menumbuhkan kesadaran etika tinggi, kepekaan sosial tajam, dan kemampuan menjaga wibawa dalam pergaulan.',
    caution: 'Hindari melanggar batas privasi, bereaksi defensif, atau membiarkan konflik kecil berubah jadi dingin berkepanjangan.',
    advice: 'Pegang prinsip saling menghormati bahkan saat marah, karena ketenangan tutur kata adalah pelindung terkuatmu.',
  },
  'self-chen': {
    summary:
      'Hukuman Diri Chen–Chen (辰辰自刑). Tekanan idealisme dan ambisi tinggi dari dalam diri sendiri yang menuntutmu selalu tampil besar.',
    portrait:
      'Pengulangan cabang Naga membuat standar batinmu sangat tinggi. Sering kali tantangan terbesar bukan datang dari luar, melainkan dari rasa tidak puas atau kritik keras terhadap pencapaianmu sendiri.',
    strength: 'Daya dorong pembaruan diri yang besar dan potensi membangun karya berskala tinggi.',
    caution: 'Rentan overthinking, merasa belum cukup baik, atau menanggung beban ekspektasi berlebihan.',
    advice: 'Rayakan kemajuan bertahap dan izinkan dirimu berkembang secara manusiawi tanpa terus menghakimi diri sendiri.',
  },
  'self-wu': {
    summary:
      'Hukuman Diri Wu–Wu (午午自刑). Intensitas semangat dan emosi berlipat ganda yang cepat menyala namun mudah menguras tenaga sendiri.',
    portrait:
      'Pengulangan cabang Kuda memperkuat gairah, kebanggaan diri, dan dorongan bergerak cepat. Saat seimbang, kamu sangat karismatik; saat lelah, kamu rentan memicu stres atau keputusan tergesa karena gengsi.',
    strength: 'Vitalitas tinggi, keberanian tampil, dan semangat kreatif yang menular.',
    caution: 'Waspadai kelelahan mental/fisik dan reaksi emosional yang terlalu cepat meluap.',
    advice: 'Bangun ritual jeda tenang setiap hari, karena mengelola tempo istirahat adalah kunci menjaga performa puncakmu.',
  },
  'self-you': {
    summary:
      'Hukuman Diri You–You (酉酉自刑). Perfeksionisme tajam yang terus mengaudit detail hingga kadang melelahkan pikiran sendiri.',
    portrait:
      'Pengulangan cabang Ayam menajamkan standar estetika, presisi, dan kepekaan terhadap kesalahan kecil. Kamu sangat unggul dalam mutu kerja, tetapi suara kritik internalmu bisa terlalu keras.',
    strength: 'Ketelitian luar biasa, kualitas karya premium, dan integritas profesional tinggi.',
    caution: 'Rentan menunda langkah karena takut belum sempurna atau terlalu keras menilai diri maupun pasangan.',
    advice: 'Terapkan standar tinggi pada hal yang benar-benar penting, dan beri ruang kelonggaran pada detail minor.',
  },
  'self-hai': {
    summary:
      'Hukuman Diri Hai–Hai (亥亥自刑). Arus pikiran dan perasaan yang terlalu dalam sehingga mudah larut dalam skenario batin sendiri.',
    portrait:
      'Pengulangan cabang Babi memberi empati, imajinasi, dan kedalaman batin besar. Tantangannya muncul saat kamu memikirkan terlalu banyak kemungkinan sekaligus atau memikul beban emosi orang lain sebagai bebanmu sendiri.',
    strength: 'Intuisi mendalam, kreativitas luas, dan kebijaksanaan empatik.',
    caution: 'Mudah cemas diam-diam, ragu mengambil keputusan tegas, atau kehilangan batas energi.',
    advice: 'Alihkan pusaran pikiran ke satu aksi nyata hari ini. Gerakan konkret langsung menjernihkan batinmu.',
  },
  'ungrateful': {
    summary:
      'Hukuman Kepercayaan Yin–Si–Shen (无恩之刑). Mengajarkan kematangan menetapkan batas, kontrak jelas, dan tidak menaruh ekspektasi sepihak.',
    portrait:
      'Kombinasi tiga cabang gerak (Macan–Ular–Monyet) melahirkan kecerdasan dan mobilitas tinggi, namun sering membawa pelajaran hidup tentang kepercayaan: niat baik yang tidak dibingkai kesepakatan jelas mudah berujung salah paham atau rasa kurang dihargai.',
    strength: 'Ketangguhan mental tinggi, kecerdasan strategis, dan keahlian membaca karakter orang secara tajam.',
    caution: 'Hindari kesepakatan lisan tanpa batas jelas, serta jaga keselamatan saat beraktivitas cepat/mobilitas tinggi.',
    advice: 'Berbuat baiklah dengan tulus tanpa menagih balasan tersirat, dan gunakan perjanjian tertulis pada urusan kerja atau uang.',
  },
  'bullying': {
    summary:
      'Hukuman Tekanan Tanah Chou–Xu–Wei (恃势之刑). Menguji keluwesan ego, beban tanggung jawab berlebih, dan seni mendelegasikan.',
    portrait:
      'Pertemuan tiga cabang Tanah menciptakan daya tahan luar biasa sekaligus risiko "memikul semua sendiri" atau adu keras kepala dengan figur otoritas/keluarga. Tekanan sering terasa berat karena kamu enggan terlihat lemah.',
    strength: 'Ketahanan jangka panjang yang sangat kokoh dan kapasitas memimpin tanggung jawab besar.',
    caution: 'Waspadai stres terpendam, kekakuan sikap, atau konflik karena sama-sama enggan mengalah.',
    advice: 'Latih komunikasi lembut, delegasikan sebagian beban, dan jaga keseimbangan kesehatan pencernaan serta istirahat.',
  },
};
