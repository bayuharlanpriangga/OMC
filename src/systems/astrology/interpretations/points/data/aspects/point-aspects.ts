import { FiveWayAspectPortrait } from '../../../shared/types';

/**
 * Pasangan spesifik untuk Chiron, North Node, South Node, Lilith, dan Part of Fortune
 * dengan planet-planet utama (5 arah aspek terpisah).
 */
export const POINT_ASPECT_PAIRS: Record<string, FiveWayAspectPortrait> = {
  // === CHIRON PAIRS ===
  'chiron:sun': {
    conjunction: 'Perjalanan jati dirimu sangat erat dengan proses memulihkan rasa percaya diri. Semakin jujur kamu memeluk sisi rentanmu, semakin besar daya inspirasi dan keteduhan yang kamu pancarkan.',
    square: 'Kamu kadang merasa harus membuktikan diri dua kali lebih keras agar diakui. Ketika berhenti meragukan nilaimu sendiri, pengalaman itu menjadikanmu pembimbing yang amat bijak.',
    opposition: 'Cermin penerimaan diri sering datang lewat reaksi orang lain; kamu belajar berdiri utuh tanpa menunggu validasi luar untuk merasa berharga.',
    trine: 'Keaslian dan empatimu mengalir alami. Orang sering merasa lebih percaya diri dan diterima hanya dengan berada di dekatmu.',
    sextile: 'Setiap kali kamu berani tampil jujur apa adanya, pengalaman rentanmu berubah menjadi kekuatan yang menyemangati orang lain.',
  },
  'chiron:moon': {
    conjunction: 'Hatimu sangat peka menangkap luka batin yang tak terucap. Kamu memiliki empati penyembuh yang dalam, asal juga rutin merawat rasa aman bagi dirimu sendiri.',
    square: 'Ada bagian lembut di hatimu yang cepat merasa kurang dipahami atau ditolak. Belajar menenangkan batin sendiri dengan kasih sayang membuka kedamaian besar.',
    opposition: 'Dalam kedekatan emosional, kamu sering menemui cermin kebutuhan untuk dirawat sekaligus merawat secara seimbang tanpa mengorbankan dirimu.',
    trine: 'Kelembutan emosimu menjadi obat alami bagi sekitar. Kamu peka hadir di saat orang lain paling butuh didengar tanpa dihakimi.',
    sextile: 'Berbagi cerita secara jujur dengan orang yang tepat cepat memulihkan hatimu dan mengasah kebijaksanaan emosionalmu.',
  },
  'chiron:mercury': {
    conjunction: 'Pikiran dan katamu menyimpan kepekaan mendalam. Kamu mungkin pernah ragu apakah suaramu didengar, namun justru dari sanalah lahir kemampuan berkomunikasi yang tajam sekaligus menyembuhkan.',
    square: 'Kamu terkadang terlalu keras menilai kata-katamu sendiri atau takut salah bicara di momen penting. Ketika berani berbicara jujur, ketajaman pikiranmu justru sangat mencerahkan.',
    opposition: 'Perbedaan cara pandang dengan orang lain sering menyentuh kepekaanmu agar tidak mengecilkan suaramu sendiri; dialog setara adalah ruang pemulihanmu.',
    trine: 'Kamu punya bakat alami merangkai kata yang jernih dan menenangkan. Orang mudah membuka isi hati dan merasa akhirnya dipahami saat berdiskusi denganmu.',
    sextile: 'Kamu mampu mengubah pengalaman merasa berbeda atau kepekaan batin menjadi gagasan tajam dan penjelasan jujur yang langsung mencerahkan serta menguatkan orang lain.',
  },
  'chiron:venus': {
    conjunction: 'Cara kamu mencintai sangat tulus dan peka terhadap luka relasi. Pengalaman hati yang pernah mengujimu menjadikanmu pribadi yang amat menghargai kasih sayang autentik.',
    square: 'Ada sisi sensitif yang membuatmu hati-hati membuka hati karena takut kecewa atau kurang dihargai. Belajar mencintai diri sendiri lebih dulu menyembuhkan pola relasimu.',
    opposition: 'Hubungan dekat sering memantulkan pelajaran tentang nilai diri dan keseimbangan memberi-menerima secara sehat.',
    trine: 'Kehangatan dan cita rasa halusmu membawa efek menenangkan. Orang merasa diterima apa adanya dalam kasih sayangmu.',
    sextile: 'Keberanianmu jujur tentang kebutuhan hati membuka relasi yang saling menyembuhkan dan jauh lebih dewasa.',
  },
  'chiron:mars': {
    conjunction: 'Keberanianmu ditempa lewat proses mengatasi rasa ragu. Kamu paling kuat saat membela orang yang rentan atau memperjuangkan pemulihan nyata.',
    square: 'Terkadang ada rasa tertahan saat ingin menegaskan batas atau amarah secara sehat. Melatih ketegasan yang tenang mengembalikan penuh kekuatan aksimu.',
    opposition: 'Konflik dengan orang lain sering menguji keberanianmu berdiri tegak tanpa harus menyerang balik secara berlebihan maupun mundur diam.',
    trine: 'Ketegasanmu terasa bijak dan melindungi. Kamu tahu cara mengambil tindakan berani tanpa menyakiti pihak lain secara sia-sia.',
    sextile: 'Begitu kamu mengambil satu langkah berani untuk dirimu sendiri, rasa ragu lama cepat luruh menjadi kepercayaan diri baru.',
  },
  'chiron:jupiter': {
    conjunction: 'Pengalaman hidup yang menantang justru meluaskan kebijaksanaanmu. Kamu punya bakat alami menjadi pengajar atau mentor yang membesarkan hati orang lain.',
    square: 'Terkadang keyakinanmu diuji oleh kekecewaan pada ekspektasi besar, dari situ lahir filosofi hidup yang jauh lebih jujur dan membumi.',
    opposition: 'Kamu menyeimbangkan antara pencarian jawaban besar di luar diri dengan kebijaksanaan yang lahir dari pengalaman pribadimu.',
    trine: 'Optimisme yang matang dan empati luas membuat nasihat serta cara pandangmu mudah menyembuhkan rasa putus asa orang lain.',
    sextile: 'Belajar hal baru atau berbagi pengalaman jujur cepat mengubah luka lama menjadi peluang pertumbuhan yang bermakna.',
  },
  'chiron:saturn': {
    conjunction: 'Kamu merasakan beban standar dan tanggung jawab secara mendalam, namun kedisiplinan yang lembut menjadikanmu figur pelindung yang sangat bijak dan matang.',
    square: 'Suara batin yang menuntut kesempurnaan sering menyentuh rasa "belum cukup". Saat kamu menghargai prosesmu dengan sabar, wibawamu tumbuh luar biasa kokoh.',
    opposition: 'Tuntutan otoritas atau batas dari luar melatihmu menemukan struktur hidup versimu sendiri yang sehat dan manusiawi.',
    trine: 'Kamu mampu membangun pemulihan secara nyata dan terstruktur. Orang memercayai ketenangan serta kebijaksanaan praktismu.',
    sextile: 'Langkah disiplin kecil yang konsisten perlahan menyembuhkan rasa ragu dan mengokohkan kepercayaan dirimu.',
  },
  'chiron:uranus': {
    conjunction: 'Keunikanmu yang dulu mungkin terasa membuatmu berbeda justru adalah hadiah penyembuhmu. Kamu berani mematahkan pola lama agar orang lain pun bebas menjadi dirinya.',
    square: 'Ada ketegangan antara ingin diterima apa adanya dan dorongan kuat tampil beda tanpa kompromi. Menerima keaslianmu sepenuhnya mengakhiri rasa terasing itu.',
    opposition: 'Peristiwa tak terduga atau orang-orang unik sering hadir membangunkan keberanianmu melepaskan cetakan lama yang menyakitkan.',
    trine: 'Cara berpikirmu yang segar dan merdeka mudah membuka jalan keluar baru bagi orang yang merasa terjebak.',
    sextile: 'Gagasan orisinalmu cepat menyembuhkan kebuntuan saat kamu berani membagikan perspektif unikmu secara terbuka.',
  },
  'chiron:neptune': {
    conjunction: 'Empatimu sangat dalam terhadap penderitaan halus di sekitar. Kreativitas, seni, dan ketenangan batin adalah saluran pemulihan terkuatmu.',
    square: 'Kamu mudah merasa lelah batin atau kecewa saat realitas terasa keras. Memasang batas yang penuh kasih menjaga ketulusanmu tetap utuh.',
    opposition: 'Kamu belajar membedakan antara menolong secara sehat dan menanggung beban emosional yang bukan tanggung jawabmu.',
    trine: 'Welas asih dan intuisimu mengalir sangat lembut, menghadirkan keteduhan bagi siapa saja yang berbicara denganmu.',
    sextile: 'Karya kreatif, musik, atau refleksi hening mudah mengubah kepekaan hatimu menjadi sumber ketenangan dan inspirasi.',
  },
  'chiron:pluto': {
    conjunction: 'Kamu memiliki daya pulih psikologis yang luar biasa. Pengalaman krisis terdalam tidak mematahkanmu, melainkan membentuk ketajaman empati yang amat kuat.',
    square: 'Proses melepaskan pola lama terasa intens di dalam diri, namun setiap lapisan yang kamu lepaskan melahirkan versi dirimu yang jauh lebih tangguh.',
    opposition: 'Dinamika intens dengan orang lain sering membuka kesadaran tentang batas dan kekuatan batinmu yang sesungguhnya.',
    trine: 'Ketangguhanmu melewati perubahan besar menjadi cahaya harapan nyata bagi orang lain yang sedang terpuruk.',
    sextile: 'Keberanianmu menatap akar persoalan secara jujur cepat mempercepat pemulihan dan kenaikan level hidupmu.',
  },

  // === NORTH NODE PAIRS ===
  'north-node:sun': {
    conjunction: 'Arah pertumbuhan hidupmu sangat sejalan dengan keberanian tampil sebagai dirimu sendiri. Semakin autentik kamu bersinar, semakin terasa kamu berada di jalur takdirmu.',
    square: 'Kamu kadang merasa berada di persimpangan antara kenyamanan lama dan panggilan untuk tampil lebih berani, memilih langkah yang membuatmu bertumbuh selalu membuka pintu baru.',
    opposition: 'Kamu terbiasa mengandalkan peran lama yang sudah sangat kamu kuasai; melangkah keluar dari sorotan kebiasaan lama membawamu pada kepuasan hidup yang lebih utuh.',
    trine: 'Jati dirimu secara alami mendukung jalur evolusimu. Kesempatan yang tepat sering hadir saat kamu melangkah dengan percaya diri.',
    sextile: 'Setiap kali kamu berani mengambil peran utama secara sadar, arah masa depanmu langsung terasa makin jelas.',
  },
  'moon:north-node': {
    conjunction: 'Insting emosionalmu adalah kompas takdirmu. Saat kamu jujur mendengarkan apa yang membuat hatimu merasa hidup dan selaras, kamu bergerak tepat di jalur pertumbuhanmu.',
    square: 'Kebiasaan emosional lama kadang menahanmu dari babak hidup baru. Mengenali pola rasa aman lama membebaskanmu untuk bertumbuh lebih jauh.',
    opposition: 'Kamu sangat nyaman dengan pola perasaan masa lalu, namun pertumbuhan terbesarmu terbuka saat kamu berani mencoba cara baru merawat diri dan menghadapi dunia.',
    trine: 'Firasat dan kebutuhan hatimu selaras dengan arah masa depanmu, membuatmu mudah merasa "klik" pada momentum penting.',
    sextile: 'Kepekaanmu membaca suasana cepat mempertemukanmu dengan orang dan ruang yang mendukung pertumbuhanmu.',
  },
  'mercury:north-node': {
    conjunction: 'Suara, tulisan, dan cara berpikirmu memegang peran kunci dalam panggilan hidupmu, berbagi gagasan adalah jembatan utamamu menuju masa depan.',
    square: 'Pola pikir lama kadang membuatmu ragu mengambil sudut pandang baru. Terus belajar dan membuka dialog segar mempercepat lompatanmu.',
    opposition: 'Kamu sudah mahir dengan cara berpikir bawaanmu, namun kini diajak menguji gagasanmu di panggung baru yang lebih luas.',
    trine: 'Gagasan dan cara komunikasimu mengalir selaras dengan tuntutan zaman serta arah perkembanganmu.',
    sextile: 'Setiap percakapan bermakna, belajar keterampilan baru, atau menulis ide langsung menggerakkan jalur pertumbuhanmu maju.',
  },
  'north-node:venus': {
    conjunction: 'Relasi yang tepat, nilai keindahan, dan keberanian mencintai secara sehat menjadi gerbang besar menuju pertumbuhan hidupmu.',
    square: 'Kamu diajak meninjau ulang pola cinta atau kenyamanan lama agar tidak menahan langkahmu menuju kualitas hidup yang lebih matang.',
    opposition: 'Ketertarikan lama terasa sangat akrab, tetapi kebahagiaan jangka panjangmu tumbuh saat kamu memilih nilai dan relasi yang benar-benar sejalan dengan masa depanmu.',
    trine: 'Pesona hangat dan relasi yang suportif datang secara alami mendukung langkah-langkah pentingmu.',
    sextile: 'Menjalin koneksi tulus dan menghargai karya estetis cepat membuka peluang baru yang selaras dengan arah hidupmu.',
  },
  'mars:north-node': {
    conjunction: 'Keberanian mengambil inisiatif adalah kunci jalur hidupmu. Saat kamu berani bergerak aktif daripada menunggu, momentum besar langsung berpihak padamu.',
    square: 'Dorongan aksi yang terburu-buru atau keraguan lama bisa membuat langkahmu melenceng, menyelaraskan tekad dengan visi jangka panjang membuat tenagamu tepat sasaran.',
    opposition: 'Naluri perjuangan lamamu sudah sangat terasah; kini saatnya mengarahkan keberanianmu pada tujuan baru yang lebih konstruktif.',
    trine: 'Energi dan keberanianmu mengalir selaras mendukung tujuan hidupmu, memudahkanmu menembus rintangan penting.',
    sextile: 'Begitu kamu mengambil langkah nyata sekecil apa pun, arah pertumbuhanmu langsung terbuka lebih lebar.',
  },
  'jupiter:north-node': {
    conjunction: 'Pertumbuhanmu sangat diberkahi lewat wawasan luas, pendidikan, perjalanan, dan kemurahan hati, berani bermimpi besar membuka jalan takdirmu.',
    square: 'Pastikan antusiasme besar tetap terarah pada pertumbuhan yang benar-benar penting bagimu, bukan sekadar mengejar terlalu banyak arah sekaligus.',
    opposition: 'Keyakinan lama yang sudah mapan mengajakmu untuk tidak berhenti belajar dan tetap membuka cakrawala baru.',
    trine: 'Peluang, mentor, dan keberuntungan alami sering hadir tepat waktu mendukung perkembangan hidupmu.',
    sextile: 'Memperluas ilmu dan jejaring secara aktif cepat mendatangkan kesempatan besar bagi masa depanmu.',
  },
  'north-node:saturn': {
    conjunction: 'Kedisiplinan, kesabaran, dan kesediaan memikul tanggung jawab dewasa adalah jalur utama yang mengantarkanmu pada pencapaian paling kokoh.',
    square: 'Terkadang rasa takut gagal atau aturan ketat terasa memperlambat langkahmu, justru dengan menata struktur pelan-pelan, kamu menaklukkan hambatan terbesar itu.',
    opposition: 'Kamu membawa kedewasaan bawaan yang kuat; kini saatnya menggunakan disiplinmu untuk membangun babak hidup baru yang lebih segar.',
    trine: 'Kesabaran dan konsistensimu mendukung penuh arah masa depanmu, membuat setiap pencapaianmu bertahan lama.',
    sextile: 'Komitmen kecil yang kamu jaga konsisten membuka kemajuan besar secara stabil.',
  },

  // === LILITH PAIRS ===
  'lilith:sun': {
    conjunction: 'Kamu punya aura autentik yang tajam dan tak bisa dibungkam. Orang langsung merasakan kemandirian kuat serta kejujuran tanpa topeng dalam dirimu.',
    square: 'Ada gesekan antara ingin diterima secara sosial dan dorongan kuat mempertahankan kejujuran dirimu yang liar. Menghormati keduanya membuat karismamu matang.',
    opposition: 'Kamu cepat mencium ketimpangan kuasa dalam interaksi dengan sekitar dan terdorong berdiri sejajar tanpa tunduk pada ekspektasi palsu.',
    trine: 'Kemandirian dan sisi autentikmu mengalir percaya diri, membuatmu tampak sangat memikat tanpa perlu berpura-pura.',
    sextile: 'Keberanianmu menjadi diri sendiri apa adanya cepat membuka rasa hormat dan ruang berkarya yang jujur.',
  },
  'lilith:moon': {
    conjunction: 'Insting batinmu sangat tajam, jujur, dan menolak manipulasi emosional. Kamu butuh kejujuran total dalam ruang privatmu.',
    square: 'Ada tarik-menarik antara kebutuhan rasa aman yang hangat dan sisi emosimu yang menolak dikekang. Memasang batas jujur menenangkan hatimu.',
    opposition: 'Relasi dekat mengasah kejujuranmu mengakui keinginan batin tanpa merasa bersalah atau menyembunyikannya.',
    trine: 'Intuisimu tajam sekaligus tenang. Kamu mudah memercayai suara hati aslimu dalam membaca situasi maupun orang.',
    sextile: 'Jujur menyuarakan batas emosimu dengan tenang cepat membuat hubunganmu jauh lebih sehat.',
  },
  'lilith:mercury': {
    conjunction: 'Pikiran dan ucapanmu berani menyentuh hal yang dihindari orang lain. Kamu jujur tanpa basa-basi dan tajam membongkar kepalsuan.',
    square: 'Kata-katamu bisa terasa terlalu tajam saat membela kebenaran atau merasa dibungkam. Menyampaikannya dengan jernih membuat pesanmu tak terbantahkan.',
    opposition: 'Perdebatan ide sering memicu sisi kritismu yang independen. Kamu tidak mudah menelan opini populer begitu saja.',
    trine: 'Kejujuran intelektualmu terdengar segar, memikat, dan cerdas tanpa perlu memicu permusuhan.',
    sextile: 'Keberanianmu melontarkan pertanyaan tajam cepat membuka sudut pandang baru yang sebelumnya tertutup.',
  },
  'lilith:venus': {
    conjunction: 'Daya tarikmu magnetis, autentik, dan menolak standar kepantasan yang kaku, dalam cinta kamu menginginkan gairah jujur dan kesetaraan penuh.',
    square: 'Tarik-menarik antara ingin menyenangkan pasangan dan menolak kehilangan kebebasan diri membuatmu belajar memilih relasi yang benar-benar setara.',
    opposition: 'Hubungan romantis sering memantulkan pentingnya kejujuran keinginan dan menolak kompromi yang mengecilkan dirimu.',
    trine: 'Pesonamu yang jujur dan apa adanya terasa sangat memikat serta menarik orang-orang yang menghargai keaslianmu.',
    sextile: 'Tampil dengan selera dan ketulusanmu sendiri cepat memperdalam daya tarik maupun kreativitasmu.',
  },
  'lilith:mars': {
    conjunction: 'Tekad dan keberanianmu mentah, mandiri, dan tak mudah ditundukkan. Saat batasmu dilanggar, respons tegasmu langsung menyala.',
    square: 'Energi kemandirianmu sangat intens dan cepat bereaksi pada pengekangan. Menyalurkannya ke tujuan produktif menghasilkan daya dobrak luar biasa.',
    opposition: 'Dinamika adu kuat dengan pihak luar melatihmu menjaga otoritas diri dengan ketenangan strategis.',
    trine: 'Ketegasan dan keberanian autentikmu mengalir percaya diri untuk membela dirimu maupun prinsip yang benar.',
    sextile: 'Mengambil tindakan tegas berdasarkan prinsip aslimu langsung membuka ruang gerak yang jauh lebih lega.',
  },

  // === PART OF FORTUNE PAIRS ===
  'fortune:sun': {
    conjunction: 'Rasa cukup dan kelancaran hidupmu paling terasa saat kamu tampil utuh sebagai dirimu sendiri. Keautentikanmu adalah magnet keberuntunganmu.',
    square: 'Aliran kemudahanmu kadang terasa tertunda saat kamu memaksakan cara orang lain; kembali pada gaya aslimu langsung melancarkan langkah.',
    opposition: 'Keberhasilanmu terasa paling penuh saat pencapaian pribadimu juga membawa manfaat seimbang bagi orang di sekitarmu.',
    trine: 'Identitas dan aliran rezekimu berjalan selaras. Ketika kamu menikmati prosesnya, hasil baik cenderung datang dengan ringan.',
    sextile: 'Mengambil inisiatif yang sesuai minat aslimu cepat membuka peluang yang menyenangkan.',
  },
  'fortune:moon': {
    conjunction: 'Intuisi dan rasa nyaman hatimu adalah kompas keberuntunganmu. Pilihan yang terasa damai di batin biasanya membawa hasil paling lancar.',
    square: 'Ketika suasana hati terganggu oleh tekanan sekitar, alur kemudahan ikut melambat, menjaga ketenangan batin mengembalikan keberuntunganmu.',
    opposition: 'Keseimbangan antara kebutuhan pribadi dan ritme lingkungan sekitar menjadi kunci rasa cukupmu.',
    trine: 'Instingmu sangat tepat membaca momentum. Kamu sering berada di tempat dan waktu yang pas secara alami.',
    sextile: 'Mendengarkan firasat tenangmu sebelum melangkah cepat membuka kemudahan tak terduga.',
  },
  'fortune:mercury': {
    conjunction: 'Ide, kata-kata, dan rasa ingin tahumu adalah jalur utama keberuntunganmu, berbicara, menulis, dan belajar terus membuka pintu rezeki.',
    square: 'Terlalu banyak overthinking bisa menghambat alur mudahmu. Sederhanakan pilihan lalu langsung eksekusi.',
    opposition: 'Berdiskusi dengan orang yang berbeda sudut pandang justru sering memberimu ide paling menguntungkan.',
    trine: 'Kecerdasan komunikasimu mengalir ringan membuka koneksi dan solusi praktis yang menguntungkan.',
    sextile: 'Berbagi gagasan dan aktif bertanya cepat mempertemukanmu dengan peluang berharga.',
  },
  'fortune:venus': {
    conjunction: 'Keindahan, relasi hangat, dan seni membawa rasa puas sekaligus kelancaran besar dalam hidupmu.',
    square: 'Menjaga keseimbangan antara menikmati hidup dan disiplin prioritas menjaga alur keberuntunganmu tetap lancar.',
    opposition: 'Kolaborasi yang adil dan saling menghargai melipatgandakan rasa cukup serta keberhasilanmu.',
    trine: 'Pesona ramah dan cita rasa halusmu secara alami menarik dukungan, kenyamanan, dan peluang manis.',
    sextile: 'Sentuhan estetika dan menjaga silaturahmi hangat cepat mendatangkan kabar baik.',
  },
  'fortune:mars': {
    conjunction: 'Keberuntunganmu berpihak pada tindakan cepat dan keberanian memulai. Semakin aktif kamu bergerak, semakin mulus jalannya.',
    square: 'Tahan diri dari langkah terburu-buru; menyalurkan semangatmu pada satu target fokus membuat usahamu jauh lebih berhasil.',
    opposition: 'Kerja sama taktis dengan orang yang ritmenya melengkapimu membawa hasil lebih besar daripada memaksa sendirian.',
    trine: 'Aksi dan timing-mu sering selaras dengan indah sehingga kerja kerasmu cepat terasa hasilnya.',
    sextile: 'Satu langkah konkret yang kamu ambil hari ini cepat memicu rangkaian momentum baik.',
  },
  'fortune:jupiter': {
    conjunction: 'Aliran pertumbuhan, wawasan, dan dukungan baik terasa sangat murah hati saat kamu melangkah dengan optimisme jujur.',
    square: 'Saring peluang terbaik agar energimu tidak tersebar terlalu tipis ke banyak arah sekaligus.',
    opposition: 'Memadukan visi besar dengan langkah sederhana sehari-hari menjaga kelimpahanmu tetap stabil.',
    trine: 'Optimisme dan kemurahan hatimu mengalir selaras menarik peluang ekspansi yang luas.',
    sextile: 'Terus belajar dan berbagi kebaikan secara aktif melipatgandakan pintu kesempatanmu.',
  },
};
