import { TenGodGroup, TenGodId } from '../../../../types';

export interface TenGodProfile {
  id: TenGodId;
  group: TenGodGroup;
  summary: string;
  portrait: string;
  favorableExpression: string;
  unfavorableExpression: string;
  visibleStemNuance: string;
  hiddenOnlyNuance: string;
  absentNote: string;
  careerLens: string;
  strength: string;
  shadow: string;
  advice: string;
}

export const TEN_GOD_PROFILES: Record<TenGodId, TenGodProfile> = {
  'bi-jian': {
    id: 'bi-jian',
    group: 'Companion',
    summary:
      'Bintang kemandirian dan kesetaraan. Kamu paling nyaman berdiri di atas kaki sendiri, memegang prinsip, dan membangun kerja sama yang saling menghormati.',
    portrait:
      'Friend (Bi Jian · 比肩) mencerminkan rasa percaya diri yang tenang, konsistensi, serta keinginan kuat untuk menentukan jalanmu sendiri tanpa mudah didikte orang lain. Kamu loyal pada rekan seperjuangan dan lebih memilih membangun reputasi lewat ketekunan nyata daripada bergantung pada belas kasihan pihak lain.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Bi Jian menjadi sumber ketangguhan mental, kemandirian sehat, dan dukungan rekan setara yang benar-benar bisa diandalkan saat menghadapi tantangan.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dibatasi proporsinya, Bi Jian yang terlalu kuat bisa memunculkan keras kepala, kompetisi diam-diam dengan rekan, atau kebocoran hasil akibat terlalu sulit berbagi peran secara strategis.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat kemandirian dan keteguhan sikapmu langsung terbaca oleh orang lain sejak interaksi awal.',
    hiddenOnlyNuance:
      'Hanya tersimpan di Batang Tersembunyi berarti di permukaan kamu terlihat luwes, tetapi di dalam hati kamu tetap menyimpan pendirian kuat dan tidak mudah dikendalikan.',
    absentNote:
      'Bi Jian bernilai 0% di chart natalmu. Ini bukan berarti kamu tidak mandiri, melainkan kecenderungan alamimu lebih cepat bergerak lewat peran lain (seperti karya, sistem, atau dukungan) dibanding mengandalkan "otot sendiri" semata.',
    careerLens:
      'Cocok untuk peran independen, spesialis keahlian, kemitraan setara, atau membangun usaha sendiri dengan kendali penuh atas prinsip kerja.',
    strength: 'Kemandirian tinggi, keteguhan pendirian, loyalitas, dan daya tahan saat bekerja sendiri.',
    shadow: 'Bisa terlalu keras mempertahankan cara sendiri atau enggan mendelegasikan tugas.',
    advice:
      'Jaga kemandirianmu sambil tetap terbuka pada kolaborasi yang punya pembagian peran dan keuntungan yang transparan.',
  },
  'jie-cai': {
    id: 'jie-cai',
    group: 'Companion',
    summary:
      'Bintang karisma sosial, nyali kompetitif, dan daya gerak cepat. Kamu lihai membaca dinamika orang banyak dan berani merebut peluang di momen penentu.',
    portrait:
      'Rob Wealth (Jie Cai · 劫财) menghadirkan energi keberanian, daya tarik sosial, dan naluri penggerak massa. Kamu cepat menangkap peluang dari keramaian, tangkas membangun aliansi, dan punya nyali mengambil langkah besar yang sering membuat orang lain masih ragu.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Jie Cai mengubahmu menjadi penggalang jejaring yang kuat, pemberani di medan kompetitif, dan pemimpin yang sanggup menggerakkan tim dengan cepat.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Jie Cai yang terlalu dominan mudah memicu pengeluaran impulsif, keputusan gegabah demi gengsi, atau gesekan kepentingan finansial dengan rekan.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat karisma sosial, keberanian, dan sifat murah hatimu langsung menonjol di pergaulan publik.',
    hiddenOnlyNuance:
      'Berada di Batang Tersembunyi menandakan ambisi kompetitif dan keberanian mengambil risiko bekerja lebih senyap di balik pembawaanmu yang tampak tenang.',
    absentNote:
      'Jie Cai bernilai 0% di chart natalmu. Kamu cenderung tidak suka perebutan panggung yang agresif dan lebih nyaman membangun hasil secara terukur tanpa drama persaingan.',
    careerLens:
      'Kuat di bidang negosiasi, pengembangan bisnis, pemasaran komunitas, sales strategis, olahraga kompetitif, dan proyek kolaboratif berskala cepat.',
    strength: 'Keberanian mengambil inisiatif, keluwesan bergaul lintas kalangan, dan naluri cepat melihat momentum.',
    shadow:
      'Rentan boros demi relasi/gengsi, terlalu cepat percaya kerja sama tanpa kontrak jelas, atau kurang sabar pada proses lambat.',
    advice:
      'Selalu pisahkan urusan pertemanan dengan kontrak finansial yang rapi agar kecerdasan sosialmu menghasilkan pertumbuhan nyata.',
  },
  'shi-shen': {
    id: 'shi-shen',
    group: 'Output',
    summary:
      'Bintang kreativitas yang tenang, cita rasa halus, dan kegembiraan berkarya. Kamu menarik rezeki lewat kualitas karya, kehangatan, dan keahlian yang matang.',
    portrait:
      'Eating God (Shi Shen · 食神) adalah ekspresi diri yang mengalir natural tanpa perlu agresif. Kamu menghargai kualitas hidup, menikmati proses mencipta secara mendalam, pandai menyampaikan ide dengan bahasa yang menenangkan, serta memiliki daya tarik ramah yang membuat orang betah bekerja bersamamu.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Shi Shen menjadi magnet rezeki alami: bakat, hobi, dan kualitas karyamu mudah dihargai tinggi dan membuka aliran kesejahteraan yang berkelanjutan.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Shi Shen yang terlalu berat bisa membuat energi terlalu banyak terkuras pada kesempurnaan karya, kenyamanan zona aman, atau enggan menghadapi tekanan tegas.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat pembawaanmu terasa ramah, kreatif, artikulatif, dan mudah disukai sejak pertemuan pertama.',
    hiddenOnlyNuance:
      'Tersimpan di Batang Tersembunyi berarti kekayaan ide, selera estetika, dan bakat menciptamu berkembang paling kuat saat kamu punya ruang tenang sebelum dibagikan ke luar.',
    absentNote:
      'Shi Shen bernilai 0% di chart natalmu. Kamu mungkin lebih sering mengutamakan tanggung jawab atau hasil langsung daripada menikmati proses santai, jadi melatih ekspresi kreatif tanpa tekanan akan sangat menyegarkan energimu.',
    careerLens:
      'Bersinar di desain, penulisan, kuliner, edukasi, konsultasi, seni, produk kreatif, teknologi ramah pengguna, dan keahlian spesialis.',
    strength: 'Kreativitas organik, komunikasi hangat, selera kualitas tinggi, dan kemampuan menciptakan nilai yang dicintai pasar.',
    shadow: 'Bisa terlalu santai menunda eksekusi atau menguras energi pada proyek tanpa batas tenggat yang tegas.',
    advice:
      'Pasangkan kualitas karyamu dengan ritme produksi yang terjadwal agar bakat alamimu konsisten berubah menjadi aset nyata.',
  },
  'shang-guan': {
    id: 'shang-guan',
    group: 'Output',
    summary:
      'Bintang inovator, pemikir tajam, dan pendobrak pola lama. Kamu cepat melihat celah perbaikan dan punya dorongan kuat mengekspresikan orisinalitasmu.',
    portrait:
      'Hurting Officer (Shang Guan · 伤官) memberi kecerdasan verbal dan kreatif yang sangat tajam, berani tampil beda, serta enggan tunduk pada aturan kaku yang tidak masuk akal. Kamu cepat menguasai keahlian baru, piawai memikat audiens, dan unggul menciptakan solusi segar di luar cetakan umum.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Shang Guan berubah menjadi kejeniusan kreatif, keberanian berinovasi, dan daya persuasi luar biasa yang membuat namamu cepat menonjol.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Shang Guan yang terlalu tajam mudah memicu ucapan terlalu blak-blakan, cepat tidak sabar pada otoritas, atau konflik yang sebenarnya bisa dihindari.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat kecerdasan ekspresif, gaya bicara lugas, dan pesona orisinalmu langsung mencuri perhatian lingkungan.',
    hiddenOnlyNuance:
      'Hanya di Batang Tersembunyi menandakan daya kritis dan ide-ide brilianmu lebih sering bekerja di dalam kepala, lalu muncul tajam saat kamu benar-benar nyaman atau terpicu tantangan.',
    absentNote:
      'Shang Guan bernilai 0% di chart natalmu. Kamu cenderung lebih diplomatis dan jarang memberontak secara terbuka; melatih keberanian menyuarakan ide segar akan memperluas terobosanmu.',
    careerLens:
      'Sangat kuat di inovasi produk, kewirausahaan kreatif, media/konten, hukum/advokasi, seni pertunjukan, riset terapan, dan peran strategis non-birokratis.',
    strength: 'Kecerdasan ekspresif, keberanian mendobrak kebuntuan, daya tarik panggung, dan kecepatan belajar yang tinggi.',
    shadow: 'Lidah terlalu tajam saat kesal, mudah bosan pada birokrasi kaku, atau merasa standar sekitar terlalu lambat.',
    advice:
      'Arahkan ketajamanmu untuk memecahkan masalah dan membangun karya besar, bukan mengkritik orang. Diplomasi kecil akan melipatgandakan pengaruhmu.',
  },
  'pian-cai': {
    id: 'pian-cai',
    group: 'Wealth',
    summary:
      'Bintang peluang besar, naluri bisnis, dan keluwesan mengelola sumber daya. Kamu cepat menangkap nilai ekonomi di balik tren, relasi, dan momentum.',
    portrait:
      'Indirect Wealth (Pian Cai · 偏财) melambangkan kecerdasan melihat peluang yang belum dilihat orang lain, kemurahan hati, serta keberanian memutar sumber daya secara dinamis. Kamu praktis, luwes bergaul dengan berbagai lapisan, dan tidak suka terkungkung pada satu sumber hasil yang kaku.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Pian Cai membuka intuisi bisnis yang tajam, kemudahan menarik peluang lintas jalur, serta kemampuan membesarkan skala hasil dengan cepat.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Pian Cai yang terlalu berat bisa menarikmu mengejar peluang cepat yang berisiko tinggi, kurang fokus pada fondasi, atau kelelahan mengejar terlalu banyak target materi.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat sifat murah hati, keluwesan bisnis, dan aura penuh peluangmu mudah menarik mitra kerja.',
    hiddenOnlyNuance:
      'Tersimpan di Batang Tersembunyi berarti naluri finansial dan ketajaman membaca peluangmu bekerja lebih senyap, strategis, dan tidak mudah ditebak dari luar.',
    absentNote:
      'Pian Cai bernilai 0% di chart natalmu. Bukan berarti tidak bisa meraih kekayaan besar, melainkan rezekimu lebih stabil dibangun lewat keahlian mendalam, sistem terstruktur, atau kemitraan yang tepat daripada spekulasi cepat.',
    careerLens:
      'Unggul di kewirausahaan, investasi terukur, pengembangan bisnis, perdagangan, kemitraan strategis, dan manajemen proyek bernilai tinggi.',
    strength: 'Kepekaan membaca momentum pasar, kelincahan negosiasi, kemurahan hati, dan visi skala besar.',
    shadow: 'Rentan tergoda peluang instan, kurang teliti menjaga cadangan aman, atau fokus terpecah ke banyak proyek.',
    advice:
      'Seimbangkan keberanian menangkap peluang besar dengan manajemen risiko yang ketat agar keuntunganmu terus terakumulasi.',
  },
  'zheng-cai': {
    id: 'zheng-cai',
    group: 'Wealth',
    summary:
      'Bintang hasil nyata, keandalan, dan perencanaan terukur. Kamu membangun kemapanan langkah demi langkah lewat kerja jujur dan pengelolaan yang disiplin.',
    portrait:
      'Direct Wealth (Zheng Cai · 正财) mencerminkan sikap realistis, tanggung jawab praktis, dan penghormatan terhadap nilai usaha yang konsisten. Kamu lebih memercayai hasil yang jelas perhitungannya daripada janji muluk, serta sangat menghargai kestabilan hidup dan komitmen jangka panjang.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Zheng Cai menghadirkan fondasi finansial yang solid, kredibilitas tinggi di mata rekan/klien, serta pertumbuhan aset yang konsisten dari waktu ke waktu.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Zheng Cai yang terlalu menekan dapat membuatmu terlalu terbebani kekhawatiran materi, terlalu bermain aman, atau lelah mengurus detail rutin tanpa ruang napas.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat kesan jujur, realistis, dan dapat dipercaya dalam urusan kerja maupun komitmen langsung terasa.',
    hiddenOnlyNuance:
      'Hanya di Batang Tersembunyi menandakan kecermatan perhitungan dan naluri menjaga stabilitas finansialmu bekerja rapi di balik layar.',
    absentNote:
      'Zheng Cai bernilai 0% di chart natalmu. Kamu mungkin tidak terlalu digerakkan oleh angka rutin semata, sehingga membangun sistem keuangan otomatis dan bermitra dengan eksekutor detail akan sangat membantu stabilitasmu.',
    careerLens:
      'Sangat cocok di manajemen keuangan, operasional, perbankan, properti, manajemen proyek, bisnis berkelanjutan, dan peran profesional berbasis hasil terukur.',
    strength: 'Ketekunan, objektivitas finansial, rasa tanggung jawab tinggi, dan ketahanan membangun hasil jangka panjang.',
    shadow: 'Bisa terlalu berhitung hingga melewatkan peluang pertumbuhan, atau cemas berlebihan pada ketidakpastian.',
    advice:
      'Pertahankan kedisiplinan fondasimu, sambil menyisihkan porsi terukur untuk bertumbuh dan menikmati buah kerja kerasmu.',
  },
  'qi-sha': {
    id: 'qi-sha',
    group: 'Power',
    summary:
      'Bintang ketegasan, nyali di bawah tekanan, dan kepemimpinan krisis. Kamu paling tajam ketika situasi menuntut keputusan cepat dan keberanian penuh.',
    portrait:
      'Seven Killings (Qi Sha · 七杀) adalah energi otoritas yang dinamis, strategis, dan tidak takut menghadapi masalah besar secara langsung. Kamu memiliki dorongan pencapaian tinggi, cepat membaca dinamika kuasa, dan sanggup membalikkan tekanan berat menjadi lompatan prestasi.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Qi Sha menjadi karisma kepemimpinan yang disegani, keberanian mengeksekusi target ambisius, dan ketangguhan luar biasa di medan penuh tantangan.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Qi Sha yang terlalu kuat dapat terasa sebagai tekanan mental berat, kewaspadaan berlebihan, atau dorongan terlalu keras pada diri sendiri.',
    visibleStemNuance:
      'Tampil di Batang Langit memancarkan wibawa tegas, keseriusan, dan kehadiran yang langsung diperhitungkan di lingkungan kerja.',
    hiddenOnlyNuance:
      'Berada di Batang Tersembunyi memberi kamu ketangguhan diam-diam dan ketajaman strategi yang baru muncul penuh saat menghadapi situasi genting.',
    absentNote:
      'Qi Sha bernilai 0% di chart natalmu. Kamu cenderung memilih jalur yang lebih damai dan kolaboratif; saat dibutuhkan, kamu bisa melatih ketegasan keputusan tanpa harus membawa ketegangan konstan.',
    careerLens:
      'Menonjol di kepemimpinan eksekutif, manajemen krisis, strategi bisnis, hukum, keamanan, bedah/medis darurat, olahraga kompetitif, dan proyek berisiko tinggi.',
    strength: 'Keberanian ekstrem di situasi sulit, fokus strategis, ketegasan eksekusi, dan daya pengaruh kuat.',
    shadow: 'Mudah merasa tertekan oleh standar sendiri, sulit benar-benar rileks, atau terlalu defensif saat merasa ditantang.',
    advice:
      'Padukan nyalimu dengan kebijaksanaan belajar (Resource) atau kreativitas terarah (Output) agar kekuatanmu membangun otoritas yang dihormati, bukan kelelahan.',
  },
  'zheng-guan': {
    id: 'zheng-guan',
    group: 'Power',
    summary:
      'Bintang integritas, struktur, dan kepemimpinan terhormat. Kamu membangun pengaruh lewat keteladanan, keadilan, dan rasa tanggung jawab yang konsisten.',
    portrait:
      'Direct Officer (Zheng Guan · 正官) mencerminkan etika kerja tinggi, penghormatan pada keteraturan, serta dorongan menjaga nama baik dan kepercayaan publik. Kamu tidak perlu berteriak untuk didengar; ketenangan, kedisiplinan, dan keadilan sikapmu secara alami mengundang rasa hormat.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Zheng Guan membuka jalur reputasi terhormat, kepercayaan memimpin sistem besar, serta stabilitas karier dan relasi yang dewasa.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Zheng Guan yang terlalu menekan dapat memicu rasa takut berbuat salah, perfeksionisme sosial, atau terlalu kaku mengikuti ekspektasi luar.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat kewibawaan, kesantunan, dan sikap profesionalmu langsung menjadi kesan utama di mata orang lain.',
    hiddenOnlyNuance:
      'Tersimpan di Batang Tersembunyi berarti standar etika dan kompas tanggung jawabmu bekerja kuat dari dalam meski gayamu tampak santai.',
    absentNote:
      'Zheng Guan bernilai 0% di chart natalmu. Kamu cenderung kurang menyukai hierarki kaku atau birokrasi ketat, dan biasanya berkembang lebih optimal di jalur fleksibel yang menghargai hasil atau keahlian personal.',
    careerLens:
      'Ideal untuk manajemen korporat, tata kelola, hukum, pemerintahan, institusi pendidikan, audit, dan kepemimpinan organisasi terstruktur.',
    strength: 'Integritas tinggi, keadilan, keteraturan sistem, dan reputasi jangka panjang yang dipercaya.',
    shadow: 'Terlalu memikirkan penilaian luar, kaku pada prosedur, atau memikul rasa bersalah berlebihan saat ada kekurangan.',
    advice:
      'Ingat bahwa aturan ada untuk melayani tujuan yang lebih besar. Beri ruang fleksibilitas sehat agar integritasmu tetap selaras dengan perubahan zaman.',
  },
  'pian-yin': {
    id: 'pian-yin',
    group: 'Resource',
    summary:
      'Bintang intuisi tajam, pemikiran non-konvensional, dan kedalaman riset. Kamu cepat menangkap pola tersembunyi yang sering luput dari pandangan umum.',
    portrait:
      'Indirect Resource (Pian Yin · 偏印) memberi kecerdasan analitis-intuitif yang unik, rasa ingin tahu pada ilmu mendalam, serta kemampuan bekerja mandiri dengan sudut pandang berbeda. Kamu jarang puas dengan jawaban permukaan dan selalu tertarik membedah cara kerja sesuatu sampai ke akarnya.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Pian Yin menjadi sumber kejeniusan strategis, intuisi akurat, dan keahlian spesialis langka yang membuatmu sulit tergantikan.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Pian Yin yang terlalu dominan bisa memicu overthinking, kecenderungan menarik diri terlalu lama, atau terlalu skeptis hingga menunda eksekusi nyata.',
    visibleStemNuance:
      'Tampil di Batang Langit membuat aura tajam, pemikiran orisinal, dan sudut pandang unikmu langsung terasa dalam diskusi.',
    hiddenOnlyNuance:
      'Tersimpan di Batang Tersembunyi memberi kamu radar batin yang senyap; kamu sering sudah "tahu" arah situasi jauh sebelum orang lain menyadarinya.',
    absentNote:
      'Pian Yin bernilai 0% di chart natalmu. Pola pikirmu cenderung lebih langsung dan membumi; melatih rasa ingin tahu pada sudut pandang alternatif akan memperkaya kreativitas strategimu.',
    careerLens:
      'Sangat kuat di riset, teknologi mendalam, strategi, psikologi, konsultasi spesialis, analisis data, filsafat, dan industri berbasis keahlian langka.',
    strength: 'Ketajaman pola, kemandirian berpikir, keahlian mendalam, dan intuisi membaca situasi rumit.',
    shadow: 'Mudah terlalu banyak menganalisis sebelum melangkah, terlalu menjaga jarak sosial, atau cepat bosan pada topik dangkal.',
    advice:
      'Uji gagasan unikmu di dunia nyata lebih awal. Begitu intuisimu bertemu aksi praktis, nilainya melonjak jauh melampaui teori.',
  },
  'zheng-yin': {
    id: 'zheng-yin',
    group: 'Resource',
    summary:
      'Bintang kebijaksanaan, dukungan tulus, dan ketenangan batin. Kamu tumbuh lewat ilmu, integritas hati, dan kemampuan merawat serta menenangkan sekitar.',
    portrait:
      'Direct Resource (Zheng Yin · 正印) melambangkan daya serap belajar yang tinggi, empati hangat, serta perlindungan batin yang membuatmu tetap stabil di tengah gejolak. Kamu menghargai ketulusan, senang berbagi pengetahuan, dan sering menemukan jalan keluar atau dukungan tepat waktu saat dibutuhkan.',
    favorableExpression:
      'Karena berada pada elemen pendukungmu, Zheng Yin menjadi perisai keberuntungan batin, ketajaman belajar, dukungan mentor/keluarga, dan kedewasaan yang membuat hidupmu terasa lebih tenang.',
    unfavorableExpression:
      'Karena berada pada elemen yang perlu dikelola proporsinya, Zheng Yin yang terlalu berat dapat membuatmu terlalu nyaman di zona aman, terlalu banyak menyerap teori tanpa bertindak, atau menunda kemandirian penuh.',
    visibleStemNuance:
      'Tampil di Batang Langit memancarkan aura tenang, terpelajar, hangat, dan mudah dipercaya sebagai tempat bertukar pikiran.',
    hiddenOnlyNuance:
      'Tersimpan di Batang Tersembunyi berarti ketenangan batin, nilai moral, dan daya pulihmu bekerja kuat dari dalam sebagai jangkar pribadi.',
    absentNote:
      'Zheng Yin bernilai 0% di chart natalmu. Kamu cenderung belajar langsung lewat praktik dan pengalaman lapangan; tetap sisihkan waktu istirahat dan mentor yang tepat agar staminamu terjaga jangka panjang.',
    careerLens:
      'Bersinar di edukasi, mentoring, penulisan, riset, kesehatan/wellness, HR/pengembangan manusia, budaya, dan peran kepemimpinan berbasis kebijaksanaan.',
    strength: 'Daya belajar kuat, ketenangan batin, ketulusan empati, dan kemampuan meredam konflik dengan bijak.',
    shadow: 'Terlalu nyaman dalam teori/rencana, menghindari gesekan penting, atau kurang cepat mengeksekusi peluang nyata.',
    advice:
      'Ubah ilmu dan ketenanganmu menjadi karya nyata yang bisa dirasakan orang lain, karena di situlah kebijaksanaanmu benar-benar berbuah.',
  },
};
