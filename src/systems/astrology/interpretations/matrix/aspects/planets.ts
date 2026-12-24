export interface FiveWayAspectPortrait {
  conjunction: string;
  square: string;
  opposition: string;
  trine: string;
  sextile: string;
}

/**
 * Seluruh 45 pasangan 10 planet utama × 5 jenis aspek terpisah (Conjunction, Square, Opposition, Trine, Sextile).
 * Key selalu diurutkan alfabetis lowercase: "planetA:planetB".
 */
export const MAJOR_ASPECT_PAIRS: Record<string, FiveWayAspectPortrait> = {
  // === SUN PAIRS (9) ===
  'moon:sun': {
    conjunction: 'Kamu tipe orang yang luar-dalamnya selaras. Keinginan sadar dan kata hatimu bergerak searah, sehingga saat mantap pada sesuatu kamu melangkah total tanpa banyak ragu.',
    square: 'Kamu sering merasakan gesekan batin antara ambisi yang ingin kamu kejar dan apa yang sebenarnya membuat hatimu tenang. Ketegangan ini terus mendewasakanmu agar hidupmu tidak hanya sukses di luar tapi juga damai di dalam.',
    opposition: 'Kamu mudah mengayun antara fokus mengejar target pribadi dan memenuhi kebutuhan emosional orang dekat; kamu tumbuh paling utuh saat berani memberi ruang adil bagi keduanya.',
    trine: 'Kamu punya ketenangan karakter yang langsung terasa. Kepribadian sadar dan kestabilan emosimu mengalir selaras sehingga orang melihatmu autentik dan nyaman didekati.',
    sextile: 'Kamu punya kepekaan praktis menyelaraskan ambisi dengan kesehatan batin. Begitu meluangkan jeda refleksi singkat, keputusanmu biasanya langsung pas bagi kepala dan hati.',
  },
  'mercury:sun': {
    conjunction: 'Kamu pemikir yang sangat ekspresif dan aktif. Identitasmu menyatu erat dengan isi kepalamu, membuatmu selalu terdorong berdialog, menganalisis, dan menyampaikan gagasan dengan cepat.',
    square: 'Pikiran dan egomu mudah terpancing saat berdebat. Kamu punya kecerdasan tajam, namun perlu sadar agar kritik terhadap idemu tidak langsung terasa seperti serangan terhadap harga dirimu.',
    opposition: 'Cara berpikirmu banyak terasah lewat adu argumen atau cermin pendapat orang lain. Kamu paling jernih saat membandingkan dua sudut pandang berseberangan.',
    trine: 'Kamu tipe komunikator yang jernih dan meyakinkan, mudah menerjemahkan siapa dirimu serta visimu ke dalam kata-kata yang enak dicerna.',
    sextile: 'Gagasanmu cepat membuka pintu peluang. Kamu tangkas menangkap informasi penting dan memakainya untuk memperkuat posisimu.',
  },
  'sun:venus': {
    conjunction: 'Kamu memancarkan kehangatan, selera estetika, dan pesona ramah secara alami. Orang mudah merasa diterima dan menikmati kehadiranmu tanpa kamu harus memaksakan diri.',
    square: 'Kamu kadang tarik-ulur antara ingin bersikap tegas sebagai diri sendiri dan dorongan kuat untuk disukai semua orang; belajar jujur pada batas diri membuat pesonamu jauh lebih sehat.',
    opposition: 'Kamu banyak belajar mengenal dirimu sendiri lewat cermin pasangan dan relasi. Tantangannya adalah tidak melebur terlalu jauh demi menyenangkan orang lain.',
    trine: 'Kamu tipe yang mudah menjalin hubungan baik dan membawa keteduhan sosial. Pesonamu hadir ringan tanpa dibuat-buat.',
    sextile: 'Koneksi baik, karya indah, dan simpati orang mudah mengalir setiap kali kamu berinisiatif menyapa dan berkolaborasi.',
  },
  'mars:sun': {
    conjunction: 'Kamu tipe penggerak yang berani, mandiri, dan langsung bertindak. Vitalitasmu tinggi dan kamu paling hidup saat memimpin di garis depan menaklukkan tantangan.',
    square: 'Semangat juang dan egomu menyala keras di dalam diri. Kamu penuh nyali menembus rintangan, tetapi mudah terpancing emosi atau terburu-buru saat langkahmu terasa dihambat.',
    opposition: 'Ketegasanmu sering teruji lewat kompetisi atau benturan kehendak dengan orang lain; saat kamu tetap tenang tanpa terjebak adu gengsi, wibawamu justru sangat disegani.',
    trine: 'Kamu tipe eksekutor yang luwes. Keberanian, stamina, dan rasa percaya dirimu mengalir mulus sehingga niat cepat berubah menjadi hasil nyata.',
    sextile: 'Begitu kamu mengambil langkah pertama, keberanian dan tenagamu langsung menyala. Kamu pandai memanfaatkan momentum aksi secara tepat.',
  },
  'jupiter:sun': {
    conjunction: 'Kamu berjiwa besar, optimis, dan murah hati. Kehadiranmu membawa semangat pertumbuhan dan kamu paling bersinar saat mengejar visi luas yang berdampak.',
    square: 'Kepercayaan dirimu tinggi dan kamu berani bermimpi jauh melampaui ukuran biasa, hanya perlu menjaga fokus dan perhitungan realistis agar tidak mengambil beban melebihi kapasitas.',
    opposition: 'Kamu sering berdiri di antara keinginan ekspansi besar dan batasan realistis dari lingkungan; ketika mampu mengukur skala dengan bijak, pengaruhmu sangat luas.',
    trine: 'Kamu membawa aura optimis yang tulus. Ketika melangkah dengan keyakinan jujur, pintu dukungan dan keberuntungan sering terasa terbuka ringan.',
    sextile: 'Kamu pandai menangkap peluang pertumbuhan. Setiap kali memperluas jejaring atau belajar hal baru, hasil positifnya cepat terasa.',
  },
  'saturn:sun': {
    conjunction: 'Kamu tipe pribadi serius, dewasa, dan sangat bertanggung jawab sejak muda. Rasa percaya dirimu tidak dibangun dari pujian kosong, melainkan dari bukti nyata yang kamu kerjakan.',
    square: 'Kamu membawa dorongan besar untuk membuktikan kapasitasmu, namun di dalam diri selalu ada suara kritik ketat yang membuatmu merasa harus serba matang dulu sebelum tampil. Gesekan ini menempa wibawa dan ketangguhanmu.',
    opposition: 'Ujian kedewasaanmu sering hadir lewat aturan ketat, figur otoritas, atau beban ekspektasi luar, melatihmu berdiri sejajar dengan penuh percaya diri tanpa merasa kecil atau kaku.',
    trine: 'Kamu tipe pembangun yang konsisten dan dipercaya, mampu mengubah ambisi besar menjadi langkah terstruktur yang bertahan lama.',
    sextile: 'Begitu kamu menyusun jadwal dan disiplin sederhana, progres karier dan jati dirimu melaju sangat rapi serta stabil.',
  },
  'sun:uranus': {
    conjunction: 'Kamu terlahir merdeka, unik, dan menolak masuk ke cetakan standar. Kehadiranmu membawa gagasan segar dan keberanian menjadi dirimu sendiri sepenuhnya.',
    square: 'Di dalam dirimu selalu ada gelisah kuat setiap kali rutinitas atau aturan terasa terlalu mengikat. Kamu terdorong terus mencari cara hidup yang lebih bebas dan orisinal.',
    opposition: 'Hidupmu sering menghadirkan orang atau kejadian tak terduga yang mengguncang zona nyamanmu, mendorongmu berani melepas ekspektasi lama agar benar-benar merdeka.',
    trine: 'Keunikan dan cara berpikirmu yang maju mengalir natural sehingga orang melihatmu cerdas, segar, dan inspiratif tanpa kesan memberontak.',
    sextile: 'Kamu cepat menemukan celah inovasi. Setiap kali berani bereksperimen di luar pola lama, hasilnya sering melampaui perkiraan.',
  },
  'neptune:sun': {
    conjunction: 'Kamu tipe pribadi yang sangat peka, imajinatif, dan penuh empati. Identitasmu bersinar paling terang lewat seni, intuisi, dan karya yang menyentuh hati.',
    square: 'Kamu kadang mengalami fase ragu soal arah diri atau lelah karena terlalu menyerap harapan orang sekitar. Jangkar rutinitas nyata membuat kepekaanmu berubah menjadi kekuatan besar.',
    opposition: 'Dalam relasi kamu mudah melihat versi paling ideal dari orang lain atau merasa cermin dirimu kabur. Kejujuran melihat fakta melindungi hatimu yang tulus.',
    trine: 'Kepekaan artistik, intuisi jernih, dan kelembutan pembawaanmu mengalir alami sehingga orang merasa tenang berada di dekatmu.',
    sextile: 'Inspirasi kreatif dan firasat halusmu mudah kamu wujudkan menjadi karya nyata saat kamu memberi ruang tenang.',
  },
  'pluto:sun': {
    conjunction: 'Kamu punya intensitas, fokus tajam, dan daya tahan luar biasa. Kamu tidak pernah menjalani hidup secara dangkal dan selalu bangkit lebih kuat dari setiap titik balik.',
    square: 'Di dalam diri ada tekad keras untuk memegang kendali penuh atas nasibmu. Gesekan batin ini menempa ketangguhan psikologis yang tidak mudah dipatahkan oleh krisis apa pun.',
    opposition: 'Dinamika kuasa sering muncul lewat cermin relasi atau figur kuat di luar dirimu, melatihmu memegang otoritas sejati tanpa harus mendominasi maupun tunduk.',
    trine: 'Kamu memancarkan wibawa tenang dan ketajaman membaca situasi, mampu memimpin perubahan besar dengan keyakinan dalam.',
    sextile: 'Setiap kali kamu berani memutus kebiasaan usang secara sadar, energi pembaruan besar langsung membuka babak hidup yang lebih kuat.',
  },

  // === MOON PAIRS (8) ===
  'mercury:moon': {
    conjunction: 'Pikiran dan perasaanmu menyatu erat. Kamu berbicara dari hati, peka menangkap nada emosi lawan bicara, dan mengingat pengalaman lewat nuansa rasanya.',
    square: 'Kepala dan hatimu sering berbeda ritme: logikamu sudah tahu apa yang paling masuk akal, tapi perasaanmu masih butuh waktu untuk benar-benar ikhlas dan tenang.',
    opposition: 'Kamu mudah mengayun antara terlalu mengikuti perasaan sesaat dan terlalu mengandalkan logika dingin; menulis atau berdialog jujur membantumu menemukan titik tengah.',
    trine: 'Kamu tipe pendengar sekaligus pencerita yang hangat, mampu menjelaskan perasaan rumit dengan kata-kata yang jernih dan menenangkan.',
    sextile: 'Obrolan tulus cepat menjernihkan batinmu. Kamu pandai menemukan solusi praktis tanpa mengabaikan sisi emosional.',
  },
  'moon:venus': {
    conjunction: 'Kamu berhati lembut, hangat, dan sangat menghargai kenyamanan, mencintai dan merawat orang terdekat dengan ketulusan serta selera estetika yang halus.',
    square: 'Kamu sering dilema antara menjaga kebutuhan emosimu sendiri dan dorongan kuat membuat semua orang tetap senang, hingga kadang diam-diam merasa lelah.',
    opposition: 'Dalam relasi, kamu belajar menyeimbangkan porsi memberi dan menerima agar hatimu tidak merasa timpang atau kurang dihargai.',
    trine: 'Kehangatan dan keramahanmu mengalir tanpa usaha. Orang merasa nyaman, diterima, dan dimengerti saat bersamamu.',
    sextile: 'Perhatian kecil yang tulus darimu cepat menciptakan suasana rumah dan hubungan yang akrab serta menenangkan.',
  },
  'mars:moon': {
    conjunction: 'Emosi dan energimu menyala cepat. Kamu jujur pada perasaan, sangat protektif terhadap orang tersayang, dan langsung bergerak saat hatimu tergerak.',
    square: 'Perasaanmu mudah terpantik menjadi ketegangan atau reaksi spontan di dalam diri. Menyalurkannya lewat gerak fisik atau aksi produktif membuat hatimu jauh lebih cepat lega.',
    opposition: 'Gesekan emosi sering memantul lewat konfrontasi dengan orang dekat; jeda beberapa napas sebelum membalas menjaga ketulusanmu tetap utuh.',
    trine: 'Kamu punya keberanian emosional yang sehat, cepat bangkit dari kecewa dan sigap melindungi hal-hal yang kamu cintai.',
    sextile: 'Begitu kamu mengakui perasaanmu secara jujur, energimu langsung terkumpul untuk mengambil langkah perbaikan nyata.',
  },
  'jupiter:moon': {
    conjunction: 'Kamu berhati luas, dermawan, dan penuh empati. Kehangatan emosimu sering membawa suasana optimis dan keberuntungan bagi dirimu maupun sekitar.',
    square: 'Antusiasme hatimu sangat besar sehingga kadang kamu memberi terlalu banyak atau bereaksi berlebihan saat tersentuh, menjaga batas sehat melindungi ketenanganmu.',
    opposition: 'Kamu sering menimbang antara dorongan hati yang ingin merangkul semua orang dengan batas energi dan realitas sehari-hari.',
    trine: 'Kamu memiliki keteduhan optimis yang alami. Hati yang pemaaf, lapang, dan mudah menarik dukungan tulus saat dibutuhkan.',
    sextile: 'Sikap ramah dan rasa ingin tahumu membuka banyak kedekatan hangat serta peluang baik lewat lingkungan terdekat.',
  },
  'moon:saturn': {
    conjunction: 'Emosimu dalam namun sangat terkendali. Kamu setia dan dapat diandalkan, meski terbiasa menahan sisi rapuh di dalam diri agar tetap terlihat kuat.',
    square: 'Di dalam hati sering terasa beban harus selalu dewasa dan sanggup mengurus semuanya sendiri. Belajar bersandar pada ruang aman akan sangat melegakan batinmu.',
    opposition: 'Tarik-menarik antara kebutuhan kehangatan emosional dan jarak/tuntutan tanggung jawab dari sekitar melatihmu membangun batas yang tegas namun tetap hangat.',
    trine: 'Kamu punya ketenangan emosi yang matang, tetap jernih, sabar, dan setia mendampingi orang terdekat di saat krisis.',
    sextile: 'Rutinitas sederhana yang teratur sangat efektif menjaga kestabilan suasana hati dan ketenangan batinmu.',
  },
  'moon:uranus': {
    conjunction: 'Hatimu sangat peka terhadap perubahan suasana dan membutuhkan kebebasan ruang batin. Kamu jujur, intuitif, dan tidak betah dalam drama emosional yang mengekang.',
    square: 'Suasana hatimu bisa berubah cepat saat merasa diatur atau terjebak rutinitas sempit, memberi ruang jeda pribadi secara rutin menjaga ketenanganmu tetap stabil.',
    opposition: 'Dinamika relasi sering menantangmu menyeimbangkan antara kedekatan intim dan kebutuhan otonomi agar tidak tiba-tiba menjauh saat merasa sesak.',
    trine: 'Intuisimu bekerja secepat kilat dan kamu sangat lapang menerima keunikan perasaan orang lain tanpa menghakimi.',
    sextile: 'Kamu cepat menemukan cara kreatif keluar dari kebuntuan emosi setiap kali berani mengganti sudut pandang atau suasana.',
  },
  'moon:neptune': {
    conjunction: 'Empatimu sangat luas dan nyaris tanpa sekat. Kamu merasakan suka duka orang lain seolah milikmu sendiri, dengan kepekaan seni dan intuisi yang amat halus.',
    square: 'Kamu mudah menyerap kecemasan lingkungan hingga bingung membedakan perasaanmu sendiri dan milik orang lain. Waktu hening dan batas energi adalah penyelamatmu.',
    opposition: 'Dalam kedekatan emosional, kamu kadang berharap orang memahami isi hatimu tanpa terucap atau terlalu memaklumi batas yang dilanggar. Kejujuran yang lembut melindungimu.',
    trine: 'Kamu dianugerahi intuisi yang tenang, kelembutan hati, dan daya imajinasi yang mampu menyembuhkan suasana sekitar.',
    sextile: 'Seni, musik, atau refleksi sunyi cepat memulihkan hatimu dan menghadirkan firasat yang sering kali sangat akurat.',
  },
  'moon:pluto': {
    conjunction: 'Kamu merasakan hidup dengan kedalaman emosional ekstrem. Sekali terikat, kesetiaanmu penuh, dan setiap ujian batin justru menempa ketangguhan psikologismu.',
    square: 'Di dalam hati ada intensitas besar dan naluri menjaga kendali agar tidak terluka, berani melepaskan ketakutan lama membuka ketenangan yang jauh lebih lega.',
    opposition: 'Ikatan emosional yang kuat sering memunculkan cermin rasa cemburu, ketakutan kehilangan, atau dinamika kuasa yang mengajakmu membangun kepercayaan sejati.',
    trine: 'Intuisimu tajam menembus topeng orang lain dan kamu memiliki daya pulih batin yang luar biasa tenang di tengah badai.',
    sextile: 'Kamu sanggup mengolah pengalaman berat menjadi kebijaksanaan emosional yang kuat setiap kali mau menghadapinya secara jujur.',
  },

  // === MERCURY PAIRS (7) ===
  'mercury:venus': {
    conjunction: 'Cara bicaramu halus, hangat, dan punya cita rasa estetika. Kamu pandai merangkai kata yang menyenangkan sekaligus meredakan ketegangan.',
    square: 'Kamu kadang serba salah antara menyampaikan fakta tajam apa adanya dan menjaga agar kata-katamu tetap terdengar manis serta tidak menyinggung.',
    opposition: 'Dalam diskusi dan relasi, kamu belajar menyeimbangkan ketajaman logika dengan kehalusan rasa agar pesanmu diterima dengan baik.',
    trine: 'Tutur katamu mengalir elegan dan diplomatis, mudah membangun simpati lewat tulisan, presentasi, maupun obrolan.',
    sextile: 'Pesona komunikasimu cepat membuka kerja sama dan membuat gagasanmu terdengar menarik bagi banyak kalangan.',
  },
  'mars:mercury': {
    conjunction: 'Pikiran dan lidahmu bekerja super cepat. Kamu lugas, berani berdebat, tajam membaca celah argumen, dan langsung mencari langkah eksekusi.',
    square: 'Otakmu melaju cepat dengan dorongan besar membuktikan argumenmu, sangat hebat dalam problem solving kilat, asal menjaga nada bicara tidak terlalu menyengat saat kesal.',
    opposition: 'Ketajaman pikiranmu sering terpicu lewat debat atau perbedaan pendapat dengan orang lain; menyimak dulu sebelum menangkis membuat argumenmu jauh lebih kuat.',
    trine: 'Kamu tipe pemikir taktis yang cepat mengubah gagasan menjadi rencana aksi nyata tanpa banyak ragu.',
    sextile: 'Keberanianmu menyuarakan ide langsung membuka peluang konkret dan mempercepat penyelesaian masalah.',
  },
  'jupiter:mercury': {
    conjunction: 'Pikiranmu haus wawasan, penuh optimisme, dan selalu melihat gambaran besar. Kamu senang belajar lintas bidang dan membagikan pengetahuan dengan antusias.',
    square: 'Idemu melimpah dan berwawasan luas, tetapi pikiran mudah melompat terlalu cepat dari satu gagasan besar ke gagasan lain sehingga detail kecil perlu dicek ulang.',
    opposition: 'Kamu sering menimbang antara ketelitian fakta harian dan teori besar; menggabungkan keduanya membuat pemikiranmu sangat berbobot.',
    trine: 'Kamu pandai menjelaskan konsep rumit dengan bahasa yang hangat, jernih, dan mudah membangkitkan semangat pendengarnya.',
    sextile: 'Rasa ingin tahu dan keterbukaan diskusimu secara aktif menarik informasi berharga serta koneksi yang tepat.',
  },
  'mercury:saturn': {
    conjunction: 'Pikiranmu tajam, terstruktur, dan disiplin. Kamu jarang asal bicara, selalu memeriksa fakta, dan unggul dalam perencanaan jangka panjang yang presisi.',
    square: 'Kamu pengkritik paling ketat atas gagasanmu sendiri, kadang terlalu lama ragu bicara karena takut salah, padahal analisismu justru sangat mendalam dan akurat.',
    opposition: 'Standar ketat atau perbedaan cara pandang dengan figur berpengalaman sering memacumu mematangkan argumen hingga benar-benar kokoh.',
    trine: 'Cara berpikirmu sistematis, tenang, dan sangat dapat dipercaya untuk mengurai persoalan kompleks.',
    sextile: 'Begitu kamu menuangkan pikiran ke dalam daftar atau kerangka sederhana, efektivitas kerjamu melonjak tajam.',
  },
  'mercury:uranus': {
    conjunction: 'Otakmu penuh kilatan ide orisinal di luar arus umum. Kamu cepat menangkap pola modern, teknologi, dan solusi cerdas yang tidak terpikirkan orang lain.',
    square: 'Pikiranmu berpacu sangat cepat sehingga mudah gelisah atau bosan pada penjelasan lambat, memberi jeda menenangkan kepala membuat ide brilianmu lebih mudah dicerna orang lain.',
    opposition: 'Gagasanmu yang progresif sering memicu kejutan atau perdebatan dengan pola pikir tradisional; menjelaskan jembatan logikanya membuatmu lebih mudah diterima.',
    trine: 'Kecerdasan inovatifmu mengalir natural. Kamu cepat belajar hal teknis/baru dan jeli melihat peluang masa depan.',
    sextile: 'Diskusi segar dan eksperimen ide cepat memberimu terobosan cerdas saat menghadapi jalan buntu.',
  },
  'mercury:neptune': {
    conjunction: 'Pikiranmu kaya imajinasi, simbol, dan intuisi. Kamu unggul dalam bercerita, seni, serta menangkap makna halus di balik kata-kata.',
    square: 'Saat lelah, pikiranmu mudah melayang atau mencampur asumsi dengan fakta. Membiasakan catatan tertulis dan cek realitas menjaga kejernihanmu.',
    opposition: 'Kamu sering menimbang antara logika terukur dan firasat halus; keduanya bekerja terbaik saat saling memeriksa, bukan saling meniadakan.',
    trine: 'Kamu punya gaya komunikasi lembut, puitis, dan empatik yang mudah menyentuh imajinasi serta perasaan orang.',
    sextile: 'Kreativitas bahasamu cepat mengalir begitu kamu memberi ruang hening untuk merangkai inspirasi.',
  },
  'mercury:pluto': {
    conjunction: 'Pikiranmu tajam seperti penyelidik. Kamu tidak puas pada jawaban permukaan dan hampir selalu berhasil mengendus akar persoalan yang tersembunyi.',
    square: 'Fokus pikirmu sangat intens hingga kadang sulit berhenti memikirkan satu masalah yang mengganjal. Saat diarahkan ke riset atau strategi, ketajamanmu luar biasa.',
    opposition: 'Percakapan mendalam sering membuka perdebatan kuasa atau kebenaran yang menantang; gunakan ketajaman katamu untuk mencerahkan, bukan memojokkan.',
    trine: 'Analisismu dalam, tenang, dan persuasif. Sekali kamu berbicara, bobot argumenmu langsung diperhatikan.',
    sextile: 'Kemampuanmu mengajukan pertanyaan yang tepat cepat membongkar solusi di balik persoalan rumit.',
  },

  // === VENUS PAIRS (6) ===
  'mars:venus': {
    conjunction: 'Daya tarik hangat dan gairah aksimu menyatu magnetis, dalam cinta maupun karya kreatif, kamu mengejar apa yang kamu sukai sepenuh hati.',
    square: 'Dalam cinta dan kreativitas ada percikan tarik-menarik kuat antara ingin dekat secara lembut dan ingin bergerak bebas secara tegas, membuat dinamikamu sangat hidup.',
    opposition: 'Kamu sering tertarik pada orang dengan tempo atau gaya kasih sayang yang kontras, melatih seni kompromi hangat tanpa mematikan gairah.',
    trine: 'Kamu luwes memadukan pesona lembut dan keberanian mengambil langkah, sangat mendukung romansa sehat maupun daya cipta.',
    sextile: 'Inisiatif kecil yang hangat atau kreatif darimu cepat memancing respons positif dan menghidupkan suasana.',
  },
  'jupiter:venus': {
    conjunction: 'Kamu hangat, royal dalam kasih sayang, dan sangat menikmati keindahan hidup. Keramahanmu secara alami menarik simpati serta kelimpahan.',
    square: 'Hatimu besar dan seleramu tinggi. Jaga keseimbangan agar kemurahan hati, romansa, atau keinginan memanjakan diri tidak melampaui batas realistis.',
    opposition: 'Kamu sering menimbang antara memberi secara berlimpah dan menjaga kesederhanaan yang stabil dalam cinta maupun finansial.',
    trine: 'Pesona ramah dan aura keberuntungan sosial mengalir alami. Orang mudah menyukai dan mendukung langkahmu.',
    sextile: 'Kolaborasi hangat dan jejaring pertemanan sering membawa rezeki serta kesempatan menyenangkan secara tak terduga.',
  },
  'saturn:venus': {
    conjunction: 'Kamu serius memandang kesetiaan dan kualitas, tidak tertarik pada relasi dangkal, lebih memilih komitmen dewasa yang teruji waktu.',
    square: 'Di balik sikap tenangmu kadang ada kehati-hatian tinggi atau rasa ragu apakah kamu cukup layak dicintai apa adanya. Belajar melonggarkan pertahanan hati membuat cintamu jauh lebih hangat.',
    opposition: 'Ujian jarak, tanggung jawab, atau perbedaan tempo komitmen sering muncul lewat pasangan, melatihmu memilih hubungan yang setara dan jujur.',
    trine: 'Kesetiaanmu kokoh, seleramu klasik, dan kamu mampu membangun kestabilan cinta maupun keuangan yang awet.',
    sextile: 'Konsistensi perhatian kecil darimu membangun rasa percaya yang semakin kuat dari tahun ke tahun.',
  },
  'uranus:venus': {
    conjunction: 'Gaya cinta dan seleramu unik, segar, dan tidak terduga. Kamu terpikat pada keaslian serta hubungan yang menghormati ruang kebebasan.',
    square: 'Kamu ingin kehangatan relasi sekaligus kebebasan penuh. Begitu hubungan terasa terlalu mengekang atau monoton, gelisahmu cepat muncul.',
    opposition: 'Kamu sering menarik dinamika relasi yang penuh kejutan atau tidak konvensional, agar kamu menemukan format kemitraan yang jujur dan setara.',
    trine: 'Keunikan pesonamu terasa menyenangkan dan kamu mudah menjaga relasi maupun karya estetis tetap segar.',
    sextile: 'Keterbukaanmu pada hal baru sering mempertemukanmu dengan orang menarik dan inspirasi kreatif segar.',
  },
  'neptune:venus': {
    conjunction: 'Cintamu lembut, romantis, dan penuh kepekaan seni. Kamu mampu melihat sisi terindah dalam diri orang lain dan mencintai dengan empati luas.',
    square: 'Kamu mudah jatuh pada gambaran ideal seseorang di awal lalu kecewa saat realitas berbeda, melihat fakta secara jernih melindungi ketulusan hatimu.',
    opposition: 'Dalam relasi kamu belajar menjaga batas agar empatimu yang besar tidak berubah menjadi pengorbanan sepihak.',
    trine: 'Kelembutan sikap, cita rasa estetika, dan ketulusan cintamu mengalir indah serta menenangkan sekitar.',
    sextile: 'Kepekaan senimu cepat memunculkan karya indah dan momen romantis yang menyentuh hati.',
  },
  'pluto:venus': {
    conjunction: 'Cintamu sangat dalam, intens, dan transformatif. Kamu tidak pernah setengah hati dan selalu mencari ikatan jiwa yang jujur tanpa topeng.',
    square: 'Kedalaman perasaanmu memunculkan gairah besar sekaligus rasa takut kehilangan atau naluri posesif. Belajar mempercayai membuat cintamu jauh lebih membebaskan.',
    opposition: 'Relasi dekat sering menjadi cermin kuat tentang kepercayaan, batas, dan kendali yang mendorongmu tumbuh jauh lebih dewasa.',
    trine: 'Daya tarik magnetismu tenang namun dalam. Kesetiaanmu mampu menguatkan dan memulihkan hubungan secara luar biasa.',
    sextile: 'Keberanianmu jujur pada perasaan terdalam cepat mempererat kualitas kedekatan maupun nilai karyamu.',
  },

  // === MARS PAIRS (5) ===
  'jupiter:mars': {
    conjunction: 'Semangat juang dan optimismemu menyatu kuat. Kamu berani mengambil langkah besar, cepat bergerak, dan yakin pada peluang di depan.',
    square: 'Ambisi dan tenagamu meluap cepat di dalam diri, sangat hebat untuk gebrakan awal, asal tempo staminamu diatur agar tidak kelelahan di tengah jalan.',
    opposition: 'Kamu sering menimbang antara nafsu bergerak cepat dan keterbatasan sumber daya/aturan sekitar; strategi terukur membuat lompatanmu jauh lebih mantap.',
    trine: 'Keberanian aksimu sering bertemu timing yang tepat sehingga usahamu terasa cepat membuahkan kemajuan nyata.',
    sextile: 'Setiap kali kamu sigap menyambut peluang baru, energi eksekusimu langsung melesat menghasilkan progres konkret.',
  },
  'mars:saturn': {
    conjunction: 'Tekad dan kendali dirimu sekuat baja. Kamu jarang bertindak gegabah, tetapi sekali mengunci target, daya tahan kerjamu luar biasa tangguh.',
    square: 'Kamu sering merasakan sensasi menginjak gas sekaligus rem di dalam diri: ingin melaju cepat namun langsung tertahan kehati-hatian tinggi. Saat ritmenya terlatih, ketangguhanmu sulit ditandingi.',
    opposition: 'Hambatan sering terasa datang dari batas luar, birokrasi, atau penolakan pihak lain. Melatih kesabaran strategismu menembus rintangan besar dengan tenang.',
    trine: 'Stamina kerjamu terarah, disiplin, dan luar biasa efektif menuntaskan proyek berat tanpa banyak drama.',
    sextile: 'Begitu kamu menyusun langkah kerja realistis, eksekusimu bergerak sangat rapi, konsisten, dan dapat diandalkan.',
  },
  'mars:uranus': {
    conjunction: 'Energi aksimu spontan, merdeka, dan berani mendobrak kebuntuan. Kamu bergerak cepat dengan cara tak terduga yang sering mengejutkan sekitar.',
    square: 'Ketegangan batin cepat menumpuk bila kamu dipaksa mengikuti ritme kaku. Salurkan lewat inovasi atau aktivitas fisik agar tidak meledak menjadi keputusan impulsif.',
    opposition: 'Perubahan mendadak dari luar sering memicu reaksi cepatmu; menjaga kepala tetap dingin mengubah kejutan menjadi peluang terobosan.',
    trine: 'Refleks strategismu tajam dan kamu mudah menemukan cara kerja modern yang jauh lebih cepat serta efisien.',
    sextile: 'Keberanianmu mencoba metode baru langsung membuka jalan keluar segar saat pendekatan lama buntu.',
  },
  'mars:neptune': {
    conjunction: 'Keberanian aksimu melebur dengan imajinasi dan idealisme. Kamu tidak bertarung demi hal mekanis yang hampa; semangatmu menyala paling terang saat memperjuangkan visi kreatif, empati, atau mimpi yang punya makna jiwa.',
    square: 'Motivasi kerjamu kadang terasa naik-turun atau arah tiba-tiba kabur saat batinmu lelah. Memecah tujuan menjadi langkah konkret harian menjaga apimu tetap menyala.',
    opposition: 'Tenagamu mudah terkuras jika berurusan dengan situasi atau orang yang tidak transparan. Batas tegas melindungi ketulusan dan staminamu.',
    trine: 'Tindakanmu terasa luwes, tepat momentum, dan penuh sentuhan kreatif. Kamu menyelesaikan masalah secara halus tanpa perlu benturan keras.',
    sextile: 'Saat kamu memadukan firasat jernih dengan satu langkah nyata, jalan keluar kreatif sering terbuka secara mengejutkan.',
  },
  'mars:pluto': {
    conjunction: 'Kamu menyimpan cadangan tenaga, keberanian, dan fokus ekstrem, di situasi genting yang membuat orang lain panik, tekadmu justru paling solid.',
    square: 'Intensitas dorongan di dalam dirimu sangat kuat, mampu menaklukkan target mustahil, asal tidak terlalu keras memaksa diri sendiri atau terjebak adu kuasa.',
    opposition: 'Gesekan kekuatan bisa muncul lewat konflik atau kompetisi sengit dari luar; ketenangan strategis selalu menang jauh atas pertarungan ego.',
    trine: 'Stamina mental dan kemampuanmu mengeksekusi perubahan besar mengalir tenang namun sangat bertenaga.',
    sextile: 'Saat kamu memusatkan seluruh tenaga pada satu perubahan prioritas, hasil yang kamu ciptakan berdampak sangat dalam.',
  },

  // === JUPITER PAIRS (4) ===
  'jupiter:saturn': {
    conjunction: 'Visi besar dan disiplin struktur menyatu dalam dirimu. Kamu membangun ambisi jangka panjang di atas perencanaan realistis yang tahan lama.',
    square: 'Di dalam diri ada tarik-menarik sehat antara dorongan berkembang cepat dan kehati-hatian menjaga fondasi. Keseimbangan keduanya melahirkan kesuksesan paling kokoh.',
    opposition: 'Kamu sering berdiri di persimpangan antara peluang ekspansi baru dan tanggung jawab lama; pertumbuhan bertahap adalah rumus terbaikmu.',
    trine: 'Kamu piawai memadukan optimisme dengan eksekusi teratur, membuat kemajuan hidupmu stabil dan dapat diandalkan.',
    sextile: 'Rencana jangka panjangmu cepat naik kelas setiap kali kamu berani memperluas skala secara terukur.',
  },
  'jupiter:uranus': {
    conjunction: 'Kamu punya naluri terobosan yang berani. Optimismemu menyatu dengan inovasi, sering membuka keberuntungan tak terduga lewat jalur non-konvensional.',
    square: 'Keinginanmu melompat bebas ke peluang baru sangat tinggi. Pastikan setiap terobosan besar tetap punya pijakan praktis agar tidak terhenti di tengah jalan.',
    opposition: 'Perubahan mendadak di lingkungan sering memicu lompatan wawasan besar yang membebaskanmu dari pola lama yang sempit.',
    trine: 'Keberuntunganmu mengalir mulus lewat inovasi, teknologi, jejaring modern, dan keterbukaan pikiran.',
    sextile: 'Begitu kamu berani bereksperimen dengan gagasan baru, peluang tak terduga cepat bermunculan.',
  },
  'jupiter:neptune': {
    conjunction: 'Imajinasi, idealisme, dan keluasan hatimu sangat besar. Kamu mudah terinspirasi oleh visi kemanusiaan, seni, dan makna spiritual yang luas.',
    square: 'Mimpimu indah dan hatimu mudah percaya, tetap sandingkan idealisme besar itu dengan pengecekan realitas agar tidak kecewa oleh janji kosong.',
    opposition: 'Kamu belajar menyatukan gambaran ideal yang luas dengan fakta praktis sehari-hari agar visimu benar-benar membumi.',
    trine: 'Kreativitas, empati, dan keyakinan batinmu mengalir kaya, sering membawa pertolongan halus di saat tepat.',
    sextile: 'Inspirasi kreatif dan ketulusanmu cepat berkembang menjadi karya bermakna saat diberi wadah nyata.',
  },
  'jupiter:pluto': {
    conjunction: 'Ambisimu berskala besar dan fokusmu dalam. Kamu punya dorongan kuat untuk memberi pengaruh besar serta mengubah krisis menjadi lompatan kemajuan.',
    square: 'Tekadmu meraih dampak besar sangat intens. Jaga integritas dan kesabaran agar keinginan mengendalikan hasil besar tidak membuatmu kelelahan.',
    opposition: 'Dinamika ambisi besar sering teruji lewat cermin kekuasaan atau kolaborasi sumber daya. Kemenangan sejatimu lahir dari kolaborasi adil.',
    trine: 'Ketajaman strategi dan naluri membaca peluang besar mengalir tenang, memberimu daya bangun yang sangat kuat.',
    sextile: 'Setiap kali fokus mendalami satu bidang strategis, kamu cepat menemukan potensi besar yang terlewat orang lain.',
  },

  // === SATURN & OUTER PAIRS (6) ===
  'saturn:uranus': {
    conjunction: 'Kamu mampu menyatukan inovasi dengan disiplin, bukan sekadar bermimpi soal perubahan, tapi serius membangun sistem baru yang benar-benar bekerja.',
    square: 'Kamu sering merasakan gesekan antara kebutuhan keamanan struktur lama dan dorongan keras untuk bebas mendobrak aturan, memadukan keduanya menjadikanmu pembaru yang matang.',
    opposition: 'Hidupmu sering mengajakmu menyeimbangkan kewajiban stabil dengan perubahan zaman yang tak terduga tanpa kehilangan pijakan.',
    trine: 'Kamu luwes merancang pembaruan secara bertahap, rapi, dan tahan lama tanpa menimbulkan kekacauan.',
    sextile: 'Inovasi praktis yang kamu sisipkan perlahan ke dalam rutinitas cepat menghasilkan peningkatan efisiensi besar.',
  },
  'neptune:saturn': {
    conjunction: 'Kamu ditempa mengubah mimpi halus menjadi wujud nyata. Disiplinmu memberi bentuk konkret pada imajinasi dan empati yang dalam.',
    square: 'Terkadang muncul tarikan antara rasa cemas realistis dan kerinduan idealis yang terasa kabur. Langkah kecil yang jelas setiap hari adalah jembatan terbaikmu.',
    opposition: 'Kamu belajar berdiri di tengah antara pragmatisme keras dan idealisme lembut agar tidak menjadi terlalu sinis maupun terlalu melayang.',
    trine: 'Kamu memiliki kepekaan artistik sekaligus kesabaran teknis untuk mewujudkan visi kreatif menjadi karya nyata.',
    sextile: 'Rutinitas tenang dan teratur membantumu menerjemahkan intuisi menjadi kontribusi konkret.',
  },
  'pluto:saturn': {
    conjunction: 'Ketahanan mental dan keseriusanmu luar biasa kokoh. Kamu sanggup memikul tanggung jawab berat dan membangun ulang struktur hidup dari nol.',
    square: 'Tekanan untuk bertahan kuat di tengah ujian berat terasa intens, tetapi setiap batas yang berhasil kamu lampaui melahirkan wibawa dan ketangguhan sejati.',
    opposition: 'Tantangan perubahan besar dari luar sering menguji keteguhanmu agar kamu berani melepas struktur usang demi pondasi yang lebih kuat.',
    trine: 'Disiplin strategis dan ketahanan psikologismu bekerja selaras, membuatmu sangat tangguh dalam rencana jangka panjang.',
    sextile: 'Ketekunanmu melakukan perbaikan mendasar perlahan membawa transformasi stabil yang tahan puluhan tahun.',
  },
  'neptune:uranus': {
    conjunction: 'Imajinasi futuristik dan intuisi progresifmu menyatu. Kamu peka menangkap arus perubahan zaman lewat seni, teknologi, dan gagasan kemanusiaan.',
    square: 'Idealisme baru dan dorongan kebebasanmu kadang terasa melonjak cepat. Membumikannya lewat satu proyek kreatif membuat visimu berdampak nyata.',
    opposition: 'Kamu belajar menjembatani gagasan modern yang rasional dengan kepekaan batin yang lembut.',
    trine: 'Inspirasi kreatif dan kepekaanmu terhadap tren masa depan mengalir alami dan menyegarkan.',
    sextile: 'Eksperimen kreatif dan keterbukaan pada teknologi/seni baru cepat membuka wawasan orisinal.',
  },
  'pluto:uranus': {
    conjunction: 'Kamu membawa energi pembaru yang tajam dan berani, tidak takut merombak pola usang secara total demi kebebasan dan kejujuran.',
    square: 'Dorongan perubahan mendalam dan keinginan bebasmu terasa intens. Arahkan ke karya inovatif agar energimu membangun terobosan positif.',
    opposition: 'Perubahan besar di lingkungan sering menjadi pemicu kebangkitan kemandirianmu.',
    trine: 'Kamu adaptif menghadapi pergeseran zaman besar dan mampu memanfaatkannya untuk melompat maju.',
    sextile: 'Keberanianmu memperbarui cara lama cepat membuka transformasi segar yang progresif.',
  },
  'neptune:pluto': {
    conjunction: 'Kepekaan batinmu menyentuh lapisan psikologis dan spiritual yang dalam. Kamu tertarik pada makna tersembunyi di balik permukaan hidup.',
    square: 'Kedalaman intuisi dan intensitas perasaanmu mengajakmu memilah dengan jernih antara firasat murni dan kekhawatiran bawah sadar.',
    opposition: 'Kamu belajar menyeimbangkan ketajaman psikologis dengan welas asih yang lembut.',
    trine: 'Daya imajinasi mendalam dan ketajaman intuisimu mengalir harmonis, memperkaya empati serta karya kreatifmu.',
    sextile: 'Refleksi batin yang tenang secara halus memperkuat daya pulih dan pemahamanmu terhadap sifat manusia.',
  },
};
