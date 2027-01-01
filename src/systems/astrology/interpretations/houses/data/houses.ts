export interface HousePersonalVoice {
  /** Nama singkat panggung hidup */
  shortDomain: string;
  /** Frasa personal: "di area .." */
  inYourLife: string;
  /** Bagaimana zodiak di puncak house memengaruhi hidup user */
  howYouNavigate: string;
  /** Klasifikasi intensitas */
  kind: 'Angular' | 'Succedent' | 'Cadent';
  intensityNote: string;
}

export const HOUSE_PERSONAL_VOICE: Record<number, HousePersonalVoice> = {
  1: {
    shortDomain: 'Jati Diri & Kesan Pertama',
    inYourLife: 'cara kamu membawa diri, tampil di depan orang baru, dan memulai langkah hidup',
    howYouNavigate: 'Kamu menyapa dunia baru dan membentuk kesan pertama dengan gaya yang',
    kind: 'Angular',
    intensityNote:
      'House 1 adalah Angular House. Apa pun yang berada di sini sangat langsung terasa dan membentuk karakter permukaanmu.',
  },
  2: {
    shortDomain: 'Keuangan & Harga Diri',
    inYourLife: 'cara kamu mencari penghasilan, mengelola uang, dan membangun rasa aman materi',
    howYouNavigate: 'Dalam urusan finansial, aset, dan menghargai nilai diri sendiri, kamu cenderung',
    kind: 'Succedent',
    intensityNote:
      'House 2 adalah Succedent House, berfokus pada kestabilan, kepemilikan, dan rasa cukup jangka panjang.',
  },
  3: {
    shortDomain: 'Pikiran & Komunikasi',
    inYourLife:
      'cara kamu berpikir sehari-hari, berbicara, belajar, dan berinteraksi dengan lingkungan dekat',
    howYouNavigate: 'Saat bertukar ide, belajar hal baru, dan berkomunikasi harian, gayamu',
    kind: 'Cadent',
    intensityNote:
      'House 3 adalah Cadent House, bekerja lincah lewat pikiran, percakapan, dan rasa ingin tahu harianmu.',
  },
  4: {
    shortDomain: 'Rumah, Akar & Batin',
    inYourLife: 'kehidupan privat, keluarga, rasa pulang, dan fondasi emosionalmu di balik layar',
    howYouNavigate: 'Di ruang privat dan urusan keluarga tempat kamu memulihkan energi, hatimu',
    kind: 'Angular',
    intensityNote:
      'House 4 adalah Angular House (puncak IC), sangat memengaruhi ketenangan batin dan fondasi hidupmu.',
  },
  5: {
    shortDomain: 'Kreativitas & Romansa',
    inYourLife: 'cara kamu berkarya, menikmati hidup, mengekspresikan romansa, dan menyalurkan hobi',
    howYouNavigate: 'Saat jatuh cinta, bersenang-senang, atau melahirkan karya personal, kamu',
    kind: 'Succedent',
    intensityNote:
      'House 5 adalah Succedent House. Menguatkan rasa gembira, ekspresi hati, dan kebanggaan personalmu.',
  },
  6: {
    shortDomain: 'Rutinitas & Kesehatan',
    inYourLife:
      'pola kerja harian, kebiasaan hidup, pengelolaan stres, dan cara kamu menjaga kesehatan tubuh',
    howYouNavigate: 'Dalam ritme kerja sehari-hari, produktivitas, dan merawat tubuh, pendekatanmu',
    kind: 'Cadent',
    intensityNote:
      'House 6 adalah Cadent House, terlihat nyata lewat kebiasaan kecil yang kamu ulang setiap hari.',
  },
  7: {
    shortDomain: 'Pasangan & Kemitraan',
    inYourLife:
      'hubungan serius, pasangan hidup, kerja sama satu-lawan-satu, dan kualitas yang kamu cari dari orang lain',
    howYouNavigate:
      'Dalam hubungan jangka panjang dan kemitraan penting, kamu menginginkan dinamika yang',
    kind: 'Angular',
    intensityNote:
      'House 7 adalah Angular House (puncak Descendant). Menjadi cermin besar dalam cara kamu membangun relasi.',
  },
  8: {
    shortDomain: 'Transformasi & Kedalaman',
    inYourLife:
      'ikatan batin yang dalam, kepercayaan penuh, keuangan bersama, dan caramu menghadapi perubahan besar',
    howYouNavigate:
      'Saat berhadapan dengan krisis, keintiman emosional, atau urusan sumber daya bersama, sikapmu',
    kind: 'Succedent',
    intensityNote:
      'House 8 adalah Succedent House, bekerja di balik permukaan untuk memperkuat ketangguhan psikologismu.',
  },
  9: {
    shortDomain: 'Wawasan & Makna Hidup',
    inYourLife:
      'keyakinan hidup, filosofi pribadi, pendidikan tinggi, perjalanan jauh, dan pencarian makna',
    howYouNavigate:
      'Saat memperluas perspektif, mencari makna hidup, dan melangkah keluar dari zona sempit, kamu',
    kind: 'Cadent',
    intensityNote:
      'House 9 adalah Cadent House, membentuk cara pandang besarmu terhadap hidup dan masa depan.',
  },
  10: {
    shortDomain: 'Karier & Panggilan Publik',
    inYourLife:
      'jalur karier, ambisi profesional, reputasi di mata publik, dan warisan karya yang ingin kamu bangun',
    howYouNavigate:
      'Di panggung karier, kepemimpinan, dan cara kamu ingin dikenal dunia, doronganmu',
    kind: 'Angular',
    intensityNote:
      'House 10 adalah Angular House (puncak Midheaven), sangat menonjol dalam menentukan arah karier dan reputasimu.',
  },
  11: {
    shortDomain: 'Komunitas & Visi',
    inYourLife: 'lingkar pertemanan, komunitas sefrekuensi, kolaborasi, dan cita-cita jangka panjangmu',
    howYouNavigate:
      'Dalam pertemanan, jejaring sosial, dan merancang masa depan bersama, kamu cenderung',
    kind: 'Succedent',
    intensityNote:
      'House 11 adalah Succedent House. Menghubungkan harapan pribadimu dengan lingkungan sosial yang mendukung.',
  },
  12: {
    shortDomain: 'Bawah Sadar & Pemulihan',
    inYourLife:
      'ruang sunyi batin, intuisi mendalam, pola bawah sadar, dan cara kamu melepaskan beban lama',
    howYouNavigate:
      'Di sisi terdalam batin yang jarang terlihat orang lain, cara jiwamu memulihkan diri',
    kind: 'Cadent',
    intensityNote:
      'House 12 adalah Cadent House, bekerja halus lewat intuisi, refleksi sunyi, dan proses pelepasan batin.',
  },
};
