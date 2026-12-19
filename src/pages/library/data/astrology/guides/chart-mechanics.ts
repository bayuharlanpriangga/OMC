import { LibraryArticle } from '../../../../../types/library';

export const CHART_MECHANICS_ARTICLE: LibraryArticle = {
  id: 'astrology-chart-mechanics',
  category: 'astrology',
  categoryName: 'Astrology',
  topic: 'guides',
  title: 'Anatomi Natal Chart - Memahami Roda, Planet, Zodiak, dan House',
  subtitle: 'Panduan Dasar Membaca Peta Langit Kelahiran Secara Terstruktur',
  readTime: '7 min read',
  level: 'Beginner',
  tags: ['Panduan', 'Natal Chart', 'Planet', 'Zodiak', 'House', 'Aspek'],
  summary:
    'Panduan lengkap memahami cara kerja empat pilar utama natal chart (Planet, Zodiak, House, dan Aspek) agar kamu bisa membaca peta kelahiran dengan runtut dan mudah.',
  sections: [
    {
      heading: 'Apa Itu Natal Chart Sebenarnya?',
      body: 'Natal chart (atau birth chart) adalah potret dua dimensi dari posisi langit tepat pada tanggal, menit, dan koordinat geografis saat kamu lahir. Bayangkan kamu berdiri di titik kelahiranmu lalu memotret seluruh benda langit yang mengelilingi Bumi dalam lingkaran 360 derajat. Potret itulah yang diterjemahkan menjadi roda astrologi.\n\nNatal chart bukan ramalan nasib yang kaku dan tidak bisa diubah. Ia lebih tepat dipahami sebagai peta cuaca batin dan cetak biru potensi: menunjukkan kecenderungan alami, kekuatan bawaan, cara merespons emosi, serta area kehidupan yang paling banyak mengajakmu bertumbuh.',
      keyPoints: [
        'Dibentuk dari tiga data utama: tanggal lahir, jam lahir yang akurat, dan lokasi kelahiran',
        'Tanpa jam lahir, posisi planet dan zodiak tetap bisa dibaca, tetapi Ascendant dan pembagian 12 house tidak dapat dipastikan',
        'Berfungsi sebagai alat refleksi diri untuk memahami pola karakter, bukan vonis takdir',
      ],
    },
    {
      heading: 'Rumus Sederhana: Aktor, Gaya, Panggung, dan Dialog',
      body: 'Banyak pemula bingung karena melihat terlalu banyak simbol di roda chart sekaligus. Cara termudah memahaminya adalah dengan analogi pementasan teater yang terdiri dari empat unsur utama:\n\n1. Planet adalah Aktornya (APA dorongannya): Sun adalah identitas inti, Moon adalah perasaan, Mercury adalah cara berpikir, Venus adalah cinta dan nilai, Mars adalah tindakan.\n2. Zodiak adalah Kostum dan Gayanya (BAGAIMANA caranya): Aries tampil berani dan langsung, Taurus tampil tenang dan sabar, Gemini tampil luwes dan komunikatif.\n3. House adalah Panggungnya (DI MANA terjadinya): House 2 di keuangan, House 7 di relasi pasangan, House 10 di karier dan reputasi.\n4. Aspek adalah Dialog antar Aktor (BAGAIMANA mereka berinteraksi): apakah saling mendukung (Trine, Sextile), menyatu kuat (Conjunction), atau saling menguji (Square, Opposition).',
      keyPoints: [
        'Planet menjawab pertanyaan APA kebutuhan atau dorongan yang aktif',
        'Zodiak menjawab BAGAIMANA gaya dan warna ekspresinya',
        'House menjawab DI AREA HIDUP MANA energi itu paling nyata terasa',
        'Aspek menjawab BAGAIMANA hubungan kerja sama atau gesekan antar planet',
      ],
    },
    {
      heading: 'Empat Sudut Utama dan Pembagian Belahan Chart',
      body: 'Roda natal chart dibelah oleh dua garis poros penting yang membentuk empat sudut paling bertenaga (Angles). Garis mendatar menghubungkan Ascendant (kiri, puncak House 1) dengan Descendant (kanan, puncak House 7). Garis tegak menghubungkan Midheaven (atas, puncak House 10) dengan Imum Coeli (bawah, puncak House 4).\n\nPembagian ini juga membantu melihat kecenderungan besar chart hanya dalam sekali pandang. Jika mayoritas planet berkumpul di belahan atas (House 7 sampai 12), hidupmu cenderung banyak berhubungan dengan dunia luar, relasi, dan peran publik. Jika lebih banyak di belahan bawah (House 1 sampai 6), fokus utamamu lebih kuat pada pembangunan fondasi batin, kehidupan pribadi, dan pengembangan keterampilan personal.',
      keyPoints: [
        'Belahan kiri (House 10, 11, 12, 1, 2, 3) menekankan inisiatif pribadi dan kemandirian arah',
        'Belahan kanan (House 4, 5, 6, 7, 8, 9) menekankan pembelajaran lewat relasi, kolaborasi, dan respons terhadap lingkungan',
        'Planet yang jatuh dekat empat sudut utama (ASC, DSC, MC, IC) memiliki pengaruh sangat kuat dan mudah dikenali orang sekitar',
      ],
    },
    {
      heading: 'Urutan Praktis Membaca Chart untuk Pemula',
      body: 'Agar tidak kewalahan, biasakan membaca natal chart secara bertahap dari gambaran besar ke detail. Mulailah dari keseimbangan Elemen (Api, Tanah, Udara, Air) dan Modalitas (Cardinal, Fixed, Mutable) untuk menangkap suhu dasar kepribadian. Setelah itu, bedah Big Three (Sun, Moon, dan Ascendant) beserta planet penguasa Ascendant (Chart Ruler).\n\nBarulah kemudian lanjut ke planet personal lainnya (Mercury, Venus, Mars), cek house yang paling ramai terisi planet (Stellium bila ada), dan akhiri dengan melihat aspek-aspek mayor dengan orb paling rapat (di bawah 3 derajat) karena itulah dinamika yang paling terasa sepanjang hidup.',
      keyPoints: [
        'Mulai dari Big Three (Sun, Moon, Ascendant) dan Chart Ruler sebelum masuk ke detail kecil',
        'Perhatikan keseimbangan elemen dan modalitas untuk melihat energi dominan maupun yang kurang',
        'Prioritaskan aspek dengan selisih derajat (orb) paling kecil karena efeknya paling tajam',
      ],
    },
  ],
};
