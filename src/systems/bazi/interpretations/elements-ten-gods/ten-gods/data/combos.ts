import { TenGodId } from '../../../../types';

export interface TenGodComboRule {
  partnerIds: readonly TenGodId[];
  title: string;
  description: string;
}

export const TEN_GOD_COMBO_RULES: Record<TenGodId, readonly TenGodComboRule[]> = {
  'zheng-guan': [
    {
      partnerIds: ['zheng-yin', 'pian-yin'],
      title: 'Sinergi Otoritas × Kebijaksanaan (Guan Yin Xiang Sheng)',
      description:
        'Kehadiran Resource melunakkan dan melindungi Direct Officer-mu: tanggung jawab dan wibawamu terasa bijak, menenangkan, dan jauh lebih mudah mendapat kepercayaan jangka panjang.',
    },
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Alur Hasil → Reputasi (Cai Sheng Guan)',
      description:
        'Energi Wealth menopang Direct Officer-mu: hasil nyata dan konsistensi kerjamu langsung memperkuat kredibilitas, jabatan, serta otoritasmu.',
    },
    {
      partnerIds: ['shang-guan'],
      title: 'Dinamika Aturan vs Kebebasan (Shang Guan Jian Guan)',
      description:
        'Kehadiran Hurting Officer bersama Direct Officer memunculkan tarik-menarik antara ingin taat struktur dan dorongan mendobrak pola lama. Kuncinya adalah diplomasi agar idemu diterima tanpa benturan ego.',
    },
  ],
  'qi-sha': [
    {
      partnerIds: ['shi-shen'],
      title: 'Keahlian Menjinakkan Tekanan (Shi Shen Zhi Sha)',
      description:
        'Eating God menjadi penyeimbang klasik bagi Seven Killings-mu: alih-alih bereaksi keras, kecerdasan dan kreativitasmu mampu mengubah situasi penuh tekanan menjadi solusi elegan yang dihormati.',
    },
    {
      partnerIds: ['zheng-yin', 'pian-yin'],
      title: 'Transformasi Tekanan → Wibawa (Sha Yin Xiang Sheng)',
      description:
        'Resource mengubah intensitas Seven Killings menjadi ketajaman strategi dan otoritas matang, membuat ujian berat justru menaikkan kelas kepemimpinanmu.',
    },
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Ambisi & Skala Besar',
      description:
        'Wealth ikut memacu Seven Killings-mu: dorongan mengejar hasil besar sangat kuat, pastikan stamina dan dukungan batinmu ikut terjaga agar tidak kelelahan.',
    },
  ],
  'shi-shen': [
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Alur Karya → Kesejahteraan (Shi Shang Sheng Cai)',
      description:
        'Kombinasi klasik pembawa rezeki dari bakat: kreativitas, keahlian, dan kualitas karyamu punya jalur alami untuk dikonversi menjadi nilai ekonomi nyata.',
    },
    {
      partnerIds: ['qi-sha'],
      title: 'Kreativitas Penakluk Krisis (Shi Shen Zhi Sha)',
      description:
        'Eating God-mu berfungsi menenangkan ketajaman Seven Killings, membuatmu piawai menyelesaikan masalah pelik dengan kepala dingin.',
    },
    {
      partnerIds: ['pian-yin'],
      title: 'Tarik-Menarik Intuisi Kritis vs Aliran Karya (Xiao Shen Duo Shi)',
      description:
        'Indirect Resource yang kuat bersama Eating God kadang membuat kritikus batin terlalu cepat menahan karyamu. Fokus pada eksekusi nyata (Wealth) akan langsung mencairkan hambatan ini.',
    },
  ],
  'shang-guan': [
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Inovasi → Nilai Ekonomi (Shang Guan Sheng Cai)',
      description:
        'Ide orisinal dan keberanian tampil bedamu langsung tersalurkan ke Wealth, sehingga kreativitasmu bukan sekadar idealis, tetapi punya daya jual dan dampak finansial tajam.',
    },
    {
      partnerIds: ['zheng-yin', 'pian-yin'],
      title: 'Kecerdasan Tajam × Kedalaman Ilmu (Shang Guan Pei Yin)',
      description:
        'Resource memoles ketajaman Hurting Officer-mu menjadi wibawa intelektual yang elegan: berani berbeda, namun tetap matang dan berbobot.',
    },
    {
      partnerIds: ['zheng-guan'],
      title: 'Gesekan Inovator vs Struktur (Shang Guan Jian Guan)',
      description:
        'Bersama Direct Officer, kamu sering merasakan konflik batin antara menjaga aturan dan ingin merombaknya. Salurkan kritikmu lewat solusi konkret yang saling menguntungkan.',
    },
  ],
  'zheng-cai': [
    {
      partnerIds: ['zheng-guan', 'qi-sha'],
      title: 'Stabilitas Menopang Otoritas (Cai Sheng Guan)',
      description:
        'Kerja terukur dari Direct Wealth-mu langsung memperkuat posisi dan reputasimu di ranah Power, membuka jalan menuju peran tanggung jawab lebih tinggi.',
    },
    {
      partnerIds: ['shi-shen', 'shang-guan'],
      title: 'Hasil Berakar dari Karya (Shi Shang Sheng Cai)',
      description:
        'Output yang hadir di chart-mu memberi suplai ide dan keahlian terus-menerus sehingga kemapanan finansialmu tumbuh secara organik, bukan semata kerja keras monoton.',
    },
    {
      partnerIds: ['bi-jian', 'jie-cai'],
      title: 'Dinamika Berbagi Sumber Daya',
      description:
        'Kehadiran Companion bersama Direct Wealth mengingatkanmu untuk menjaga pembukuan rapi dan kesepakatan transparan saat bekerja sama dengan rekan atau keluarga.',
    },
  ],
  'pian-cai': [
    {
      partnerIds: ['shi-shen', 'shang-guan'],
      title: 'Kreativitas × Peluang Bisnis (Shi Shang Sheng Cai)',
      description:
        'Kombinasi Output + Indirect Wealth sangat kuat untuk kewirausahaan: gagasan kreatifmu cepat menemukan celah pasar dan momentum pertumbuhan.',
    },
    {
      partnerIds: ['zheng-guan', 'qi-sha'],
      title: 'Peluang Besar → Pengaruh Luas',
      description:
        'Indirect Wealth yang mengalir ke Power memberi naluri membangun skala bisnis atau proyek besar yang mengangkat reputasi dan daya pengaruhmu.',
    },
    {
      partnerIds: ['jie-cai', 'bi-jian'],
      title: 'Kemitraan & Manajemen Risiko',
      description:
        'Kehadiran Companion bersama Indirect Wealth memperluas jejaring peluang, tetapi menuntut batas risiko dan perjanjian tertulis agar keuntungan tidak mudah bocor.',
    },
  ],
  'zheng-yin': [
    {
      partnerIds: ['zheng-guan', 'qi-sha'],
      title: 'Perlindungan & Kewibawaan (Guan Yin Xiang Sheng)',
      description:
        'Power yang mengalir ke Direct Resource mengubah tanggung jawab dan tekanan menjadi kedewasaan, dukungan mentor, serta reputasi yang dihormati.',
    },
    {
      partnerIds: ['shang-guan'],
      title: 'Kebijaksanaan Menyeimbangkan Ketajaman',
      description:
        'Direct Resource-mu memberi rem ketenangan bagi Hurting Officer sehingga kecerdasan ekspresifmu tetap elegan dan terarah.',
    },
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Keseimbangan Ilmu vs Aksi Praktis',
      description:
        'Wealth bersama Direct Resource melatihmu memadukan ruang belajar/refleksi dengan target konkret di lapangan agar teori selalu berbuah hasil nyata.',
    },
  ],
  'pian-yin': [
    {
      partnerIds: ['qi-sha', 'zheng-guan'],
      title: 'Strategi Tajam di Bawah Tekanan (Sha Yin Xiang Sheng)',
      description:
        'Power yang mengalir ke Indirect Resource melahirkan kecerdasan strategis luar biasa, membuatmu justru berpikir paling jernih saat menghadapi persoalan rumit.',
    },
    {
      partnerIds: ['shi-shen'],
      title: 'Skeptisisme vs Spontanitas Karya (Xiao Shen Duo Shi)',
      description:
        'Indirect Resource bisa terlalu kritis menilai hasil Eating God-mu sendiri. Beri izin bagi karya yang "cukup baik untuk dirilis" agar bakat kreatifmu tidak tertahan analisis berulang.',
    },
    {
      partnerIds: ['pian-cai', 'zheng-cai'],
      title: 'Intuisi × Realitas Lapangan',
      description:
        'Wealth menjadi penyeimbang sehat yang menarik gagasan non-konvensional dari Indirect Resource-mu agar mendarat menjadi nilai praktis.',
    },
  ],
  'bi-jian': [
    {
      partnerIds: ['shi-shen', 'shang-guan'],
      title: 'Kemandirian → Karya Mandiri',
      description:
        'Output menyalurkan keteguhan Friend-mu menjadi karya orisinal: kamu paling efektif saat dipercaya membangun sesuatu dari nol dengan gayamu sendiri.',
    },
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Kemandirian & Pengelolaan Aset',
      description:
        'Bersama Wealth, Friend melatihmu membedakan kapan harus bergerak sendiri dan kapan berbagi hasil lewat struktur kemitraan yang jelas.',
    },
  ],
  'jie-cai': [
    {
      partnerIds: ['shi-shen', 'shang-guan'],
      title: 'Daya Gerak Sosial → Terobosan Kreatif',
      description:
        'Output mengarahkan energi kompetitif Rob Wealth-mu ke inovasi dan karya publik, membuat karisma sosialmu menghasilkan reputasi nyata.',
    },
    {
      partnerIds: ['zheng-cai', 'pian-cai'],
      title: 'Peluang Besar & Disiplin Kas',
      description:
        'Rob Wealth bersama Wealth membawa perputaran peluang yang cepat. Kunci mengamankan hasilmu adalah anggaran terstruktur dan kontrak kerja sama yang jernih.',
    },
  ],
};
