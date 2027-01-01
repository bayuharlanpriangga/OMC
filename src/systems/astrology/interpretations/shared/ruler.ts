import type { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { getSignRuler } from '../../data/constants';
import {
  AspectType,
  AstrologyCalculationResult,
  ChartAspect,
  PlanetPosition,
  ZodiacSign,
} from '../../types';
import { HOUSE_PERSONAL_VOICE } from '../houses/data/houses';
import { findPlanetByName, normalizeSlug } from './helpers';
import { PLANET_PERSONAL_VOICE } from './traits';

type PlanetChannel = 'identity' | 'emotion' | 'mind' | 'love' | 'action' | 'destiny';

interface PlanetDomainSpec {
  channel: PlanetChannel;
  /** Frasa spesifik sisi planet yang dipengaruhi oleh Ruler */
  focusPhrase: string;
  /** Pengantar spesifik untuk House tempat Ruler berada */
  houseBridge: string;
  /** Sasaran spesifik saat Ruler terkena aspek dari planet lain */
  aspectTarget: string;
}

const PLANET_DOMAIN_SPEC: Record<string, PlanetDomainSpec> = {
  sun: {
    channel: 'identity',
    focusPhrase: 'cara kamu membangun jati diri, memimpin, dan mengejar arah hidup',
    houseBridge: 'Rasa bangga dan tujuan utamamu pada akhirnya paling kuat terwujud melalui',
    aspectTarget: 'ambisi dan ekspresi jati dirimu',
  },
  moon: {
    channel: 'emotion',
    focusPhrase: 'cara hatimu memproses perasaan, mencari rasa aman, dan memulihkan energi',
    houseBridge: 'Ketenangan batin dan rasa pulangmu pada akhirnya sangat dipengaruhi oleh',
    aspectTarget: 'insting emosional dan rasa aman batinmu',
  },
  mercury: {
    channel: 'mind',
    focusPhrase: 'cara berpikirmu, gaya bicaramu, dan caramu mengambil keputusan',
    houseBridge: 'Rasa ingin tahu, analisis, dan topik pembicaraanmu paling tajam mengalir ke',
    aspectTarget: 'pola pikir dan gaya komunikasimu',
  },
  venus: {
    channel: 'love',
    focusPhrase: 'cara kamu mencintai, memilih pasangan, dan menentukan apa yang kamu hargai',
    houseBridge: 'Ketertarikan hati dan kualitas relasi yang kamu cari pada akhirnya tertuju pada',
    aspectTarget: 'gaya cinta, selera, dan cara kamu membangun kedekatan',
  },
  mars: {
    channel: 'action',
    focusPhrase: 'cara kamu mengeksekusi target, menghadapi konflik, dan mempertahankan batas',
    houseBridge: 'Stamina juang dan keberanian aksimu pada akhirnya paling banyak kamu kerahkan untuk',
    aspectTarget: 'daya juang dan cara eksekusimu',
  },
  jupiter: {
    channel: 'destiny',
    focusPhrase: 'cara kamu menangkap peluang besar, belajar, dan menarik pertumbuhan hidup',
    houseBridge: 'Pintu keberuntungan dan ekspansimu paling lebar terbuka melalui',
    aspectTarget: 'optimisme dan arah ekspansimu',
  },
  saturn: {
    channel: 'destiny',
    focusPhrase: 'cara kamu memikul tanggung jawab, menata disiplin, dan membangun pencapaian jangka panjang',
    houseBridge: 'Ujian kedewasaan sekaligus fondasi otoritasmu paling nyata terbentuk di',
    aspectTarget: 'disiplin, standar batin, dan ketahanan jangka panjangmu',
  },
  uranus: {
    channel: 'action',
    focusPhrase: 'cara kamu mengekspresikan keunikan diri dan mendobrak pola lama yang kaku',
    houseBridge: 'Terobosan paling orisinal dalam hidupmu akhirnya bermuara pada',
    aspectTarget: 'kebutuhan kebebasan dan sisi inovatifmu',
  },
  neptune: {
    channel: 'emotion',
    focusPhrase: 'cara daya imajinasi, intuisi, dan idealismemu bekerja dalam keseharian',
    houseBridge: 'Kepekaan kreatif dan pencarian makna batinmu paling terasa di',
    aspectTarget: 'intuisi, empati, dan imajinasimu',
  },
  pluto: {
    channel: 'action',
    focusPhrase: 'cara kamu menghadapi krisis, memegang kendali, dan melakukan transformasi besar',
    houseBridge: 'Titik balik terdalam dan kekuatan regenerasimu akhirnya berpusat pada',
    aspectTarget: 'intensitas batin dan daya transformasimu',
  },
  'north-node': {
    channel: 'identity',
    focusPhrase: 'arah pertumbuhan jiwa yang membawamu keluar dari pola lama',
    houseBridge: 'Langkah paling menentukan menuju panggilan hidupmu banyak terhubung dengan',
    aspectTarget: 'arah pertumbuhan masa depanmu',
  },
  'south-node': {
    channel: 'destiny',
    focusPhrase: 'kebiasaan bawaan dan zona nyaman naluriah yang sudah otomatis kamu kuasai',
    houseBridge: 'Pola refleks lamamu paling sering muncul dalam',
    aspectTarget: 'naluri bawaan dan kebiasaan lamamu',
  },
  chiron: {
    channel: 'emotion',
    focusPhrase: 'cara kamu mengolah titik peka batin menjadi kebijaksanaan penyembuh',
    houseBridge: 'Proses pemulihan sekaligus kemampuanmu menguatkan orang lain banyak berlangsung di',
    aspectTarget: 'kepekaan batin dan proses pemulihanmu',
  },
  lilith: {
    channel: 'love',
    focusPhrase: 'cara kamu menjaga batas autentik dan menyuarakan keinginan terdalam tanpa topeng',
    houseBridge: 'Sisi paling jujur dan independen dalam dirimu paling kuat terlihat di',
    aspectTarget: 'otoritas diri dan kejujuran autentikmu',
  },
  fortune: {
    channel: 'destiny',
    focusPhrase: 'jalur aliran alami tempat usahamu terasa paling ringan dan membawa rasa cukup',
    houseBridge: 'Momentum keberhasilan yang terasa paling mulus sering hadir lewat',
    aspectTarget: 'aliran kemudahan dan kepuasan hidupmu',
  },
};

/**
 * Efek spesifik zodiak sang Ruler terhadap 6 kanal psikologis planet asal.
 * Jadi Sun Aries (identity) dan Mercury Aries (mind) yang sama-sama dikuasai Mars Aquarius
 * menghasilkan pembacaan yang 100% berbeda sesuai fungsi masing-masing planet!
 */
const RULER_SIGN_BY_CHANNEL: Record<ZodiacSign, Record<PlanetChannel, string>> = {
  Aries: {
    identity: 'tampil jauh lebih berani mengambil kendali sendiri, lugas menentukan arah, dan enggan menunggu persetujuan orang lain',
    emotion: 'merespons perasaan dengan cepat dan jujur, sehingga hatimu lebih lega saat langsung bertindak daripada memendam',
    mind: 'berpikir sigap, langsung ke inti persoalan, menyukai debat sehat, dan mengambil keputusan tanpa berputar-putar',
    love: 'mencintai secara terbuka dan penuh gairah, menyukai ketegasan tanpa kode rumit, serta butuh ruang kemandirian',
    action: 'bergerak sangat cepat, kompetitif secara sehat, dan berani menerobos hambatan sejak langkah pertama',
    destiny: 'berkembang paling cepat saat berani merintis sendiri, mengambil risiko terukur, dan memimpin dari depan',
  },
  Taurus: {
    identity: 'membangun jati diri secara tenang dan konsisten, lebih mengejar kualitas tahan lama daripada sensasi sesaat',
    emotion: 'mencari ketenangan lewat kestabilan nyata, rutinitas nyaman, dan kesetiaan yang tidak mudah goyah',
    mind: 'berpikir membumi dan teliti, menyaring gagasan berdasarkan manfaat konkret, dan teguh pada kesimpulan yang sudah matang',
    love: 'mencintai dengan kesetiaan hangat, menghargai kenyamanan nyata, dan menjaga ikatan jangka panjang secara stabil',
    action: 'bekerja dengan stamina panjang yang sabar, tidak panik, dan konsisten sampai menghasilkan bukti fisik nyata',
    destiny: 'tumbuh kokoh lewat ketekunan sabar, pengelolaan aset/sumber daya bijak, dan menjaga nilai nyata',
  },
  Gemini: {
    identity: 'membentuk identitas yang luwes, haus pengalaman baru, dan aktif menjembatani banyak ide maupun kalangan',
    emotion: 'mencerna perasaan lewat kata-kata, menulis, dan obrolan agar kepala serta hati terasa lega kembali',
    mind: 'berpikir sangat cepat dan multifaset, tangkas menangkap celah informasi, serta piawai menyesuaikan bahasa dengan siapa pun',
    love: 'terpikat pertama kali oleh kecerdasan, humor yang nyambung, dan dinamika obrolan yang terus hidup',
    action: 'menyelesaikan masalah lewat strategi cerdik, kelincahan multitasking, dan negosiasi kata-kata daripada paksaan kasar',
    destiny: 'terbuka luas lewat jejaring koneksi, pembelajaran lintas bidang, tulisan, dan keluwesan menangkap tren',
  },
  Cancer: {
    identity: 'membangun jati diri di atas makna emosional, kesetiaan pada lingkaran dekat, dan naluri melindungi yang kuat',
    emotion: 'merasakan suasana batin sangat dalam, tajam menangkap sinyal tak terucap, dan butuh ruang privat yang hangat',
    mind: 'berpikir dengan perpaduan logika dan intuisi tajam, mengingat detail emosional kuat, serta peka membaca maksud tersirat',
    love: 'mencintai dengan pengabdian hangat, perhatian pada hal kecil, dan dorongan kuat membangun rasa pulang yang aman',
    action: 'bergerak penuh ketangguhan diam-diam ketika menyangkut orang atau nilai yang kamu lindungi, dengan kepekaan timing tinggi',
    destiny: 'berkembang lewat ketulusan merawat, naluri membaca kebutuhan orang, dan membangun fondasi aman jangka panjang',
  },
  Leo: {
    identity: 'menampilkan karakter yang hangat, percaya diri, kreatif, dan ingin memberi jejak personal yang membanggakan',
    emotion: 'mengekspresikan isi hati secara penuh dan royal, serta merasa paling tenang saat ketulusanmu dihargai setara',
    mind: 'menyampaikan gagasan dengan gaya bercerita yang hidup, berwibawa, dan berfokus pada pesan besar yang menginspirasi',
    love: 'mencintai dengan romantis, murah hati, dan mendambakan hubungan yang saling mengagumi serta setia sepenuh hati',
    action: 'berjuang dengan semangat tinggi, berani berdiri di depan tim, dan menaruh kebanggaan kualitas pada setiap eksekusi',
    destiny: 'melaju pesat saat berani tampil autentik, memimpin dengan hati hangat, dan membagikan karya kreatifmu ke publik',
  },
  Virgo: {
    identity: 'menemukan rasa bangga lewat ketelitian, integritas kerja, dan manfaat nyata yang langsung memperbaiki keadaan',
    emotion: 'menenangkan batin dengan merapikan masalah secara praktis dan menunjukkan kepedulian lewat tindakan konkret',
    mind: 'berpikir sangat analitis, presisi melihat celah logika, rapi menyusun argumen, dan teliti mengecek fakta sebelum bicara',
    love: 'menunjukkan kasih sayang lewat perhatian nyata pada detail kecil dan kesetiaan yang jujur tanpa basa-basi kosong',
    action: 'mengeksekusi target dengan metode efisien, sistematis, dan ketekunan tinggi dalam menyelesaikan detail rumit',
    destiny: 'tumbuh stabil lewat penguasaan keahlian teknis, penyempurnaan sistem, dan kebiasaan disiplin harian',
  },
  Libra: {
    identity: 'mengasah jati diri lewat diplomasi, keadilan, estetika, dan keberhasilan membangun relasi yang setara',
    emotion: 'sangat peka pada keharmonisan suasana dan merasa paling damai saat konflik terselesaikan dengan santun dan adil',
    mind: 'menimbang berbagai sudut pandang secara objektif, pandai bernegosiasi, dan merangkai argumen dengan tutur kata halus',
    love: 'menghargai kemitraan romantis yang seimbang, saling menghormati, dan penuh sentuhan keindahan',
    action: 'bergerak strategis lewat kolaborasi, persuasi halus, dan ketegasan yang terukur saat membela prinsip keadilan',
    destiny: 'berkembang jauh lebih besar lewat kemitraan strategis, jejaring sosial elegan, dan keputusan yang adil bagi semua pihak',
  },
  Scorpio: {
    identity: 'tampil tenang namun sangat dalam, strategis di balik layar, dan tidak puas pada hasil yang hanya di permukaan',
    emotion: 'merasakan segala sesuatu secara intens dan menyeluruh, sangat menjaga privasi, serta setia penuh sekali percaya',
    mind: 'berpikir investigatif seperti detektif, cepat mengendus motif tersembunyi, dan tidak berhenti sebelum menemukan akar masalah',
    love: 'mencari kedekatan jiwa yang intens, kejujuran total tanpa topeng, dan komitmen setia melewati badai apa pun',
    action: 'bekerja dengan fokus laser, stamina psikologis baja, dan strategi senyap yang mematikan saat mengejar target besar',
    destiny: 'melompat jauh lewat riset mendalam, kemampuan membalikkan krisis menjadi peluang, dan penguasaan sumber daya strategis',
  },
  Sagittarius: {
    identity: 'mengejar makna luas, kebebasan bergerak, dan kejujuran hidup yang melampaui rutinitas sempit',
    emotion: 'cepat pulih lewat perubahan suasana, ruang gerak lapang, dan keyakinan optimis pada hikmah di balik pengalaman',
    mind: 'berpikir visioner dan filosofis, cepat melihat gambaran besar, serta berbicara jujur blak-blakan penuh semangat belajar',
    love: 'mencari pasangan yang juga sahabat bertualang, jujur apa adanya, menghormati kebebasan, dan terus bertumbuh bersama',
    action: 'bergerak penuh antusiasme ketika ada visi besar yang diyakini, berani mengambil lompatan jauh melampaui zona aman',
    destiny: 'meluas pesat lewat pendidikan, perjalanan, berbagi wawasan, dan keberanian mempercayai cakrawala baru',
  },
  Capricorn: {
    identity: 'tampil dewasa, strategis, bertanggung jawab, dan mengukur diri lewat pencapaian konkret yang tahan uji waktu',
    emotion: 'mengelola perasaan dengan kendali diri kuat dan merasa paling aman saat hidup tertata serta berdiri mandiri',
    mind: 'berpikir realistis, terstruktur langkah demi langkah, hemat kata namun berbobot, dan selalu menghitung dampak jangka panjang',
    love: 'memandang komitmen secara serius, menunjukkan cinta lewat tanggung jawab nyata, dan membangun kesetiaan yang makin kokoh',
    action: 'bekerja dengan disiplin baja, kesabaran maraton, dan perencanaan matang hingga menaklukkan target paling berat',
    destiny: 'menanjak pasti lewat kredibilitas, struktur kerja jangka panjang, dan ketangguhan memikul tanggung jawab besar',
  },
  Aquarius: {
    identity: 'menentukan jalan sendiri secara independen, anti-cetakan tradisional, dan lebih peduli pada orisinalitas daripada sekadar ikut arus',
    emotion: 'mengambil sedikit jarak objektif dulu saat mencerna emosi agar tetap jernih, serta butuh ruang kebebasan batin',
    mind: 'berpikir objektif dan futuristik, cepat membaca pola sistem, berani berbeda dari opini mayoritas, dan kaya ide modern tak terduga',
    love: 'terpikat pada kecerdasan, persahabatan setara, dan kedekatan jujur yang tetap menghormati ruang merdeka masing-masing',
    action: 'mengeksekusi target dengan cara non-konvensional, inovasi cerdas, dan bergerak paling efektif saat tidak dikekang aturan kaku',
    destiny: 'berkembang lewat gagasan progresif, teknologi, komunitas sefrekuensi, dan kontribusi yang membawa pembaruan zaman',
  },
  Pisces: {
    identity: 'mengalir lewat empati, daya imajinasi kreatif, dan dorongan memberi makna halus yang menyentuh banyak jiwa',
    emotion: 'memiliki kepekaan batin yang sangat luas, mudah menangkap nuansa tak terucap, dan pulih lewat seni atau waktu hening',
    mind: 'berpikir imajinatif lewat simbol, intuisi, dan metafora, sering menangkap jawaban utuh secara halus sebelum dirumuskan kaku',
    love: 'mencintai secara lembut, romantis, penuh pengertian, dan terhubung kuat lewat kedekatan batin serta keindahan seni',
    action: 'bergerak fleksibel mengikuti momentum batin, menyelesaikan persoalan secara kreatif dan halus tanpa benturan keras',
    destiny: 'terbuka luas lewat kreativitas murni, ketulusan empati, intuisi tajam, dan karya yang menenangkan batin orang lain',
  },
};

interface ConditioningEffect {
  conjunction: string;
  square: string;
  opposition: string;
  trine: string;
  sextile: string;
}

const PLANET_CONDITIONING_EFFECT: Record<string, ConditioningEffect> = {
  sun: {
    conjunction: 'menambah dorongan percaya diri, kebanggaan personal, dan keinginan kuat agar hasilnya menonjol',
    square: 'memunculkan dorongan pembuktian diri yang keras sehingga kamu bekerja ekstra agar kapasitasmu diakui',
    opposition: 'membuatmu aktif menyeimbangkan antara keinginan pribadi dan pengakuan dari orang-orang penting di sekitarmu',
    trine: 'mengalirkan vitalitas hangat dan keyakinan diri alami sehingga potensinya lebih mudah bersinar',
    sextile: 'membuka peluang tampil menonjol setiap kali kamu berani mengambil inisiatif sadar',
  },
  moon: {
    conjunction: 'membuatnya jauh lebih intuitif dan terikat erat dengan suasana hati serta rasa aman batinmu',
    square: 'memunculkan tarik-menarik antara target luar dan kenyamanan hati sehingga ritmenya ikut dipengaruhi emosi',
    opposition: 'membuatmu sering menimbang antara kebutuhan emosional pribadi dan tuntutan situasi sekitar',
    trine: 'menghaluskan kerjanya dengan kepekaan rasa yang menenangkan agar langkahmu selaras dengan hati',
    sextile: 'memberi dukungan insting emosional yang jernih saat kamu mendengarkan perasaanmu',
  },
  mercury: {
    conjunction: 'menyuntikkan ketajaman logika, strategi verbal, dan kecepatan analisis ke dalam setiap langkahnya',
    square: 'membuat pikiranmu sangat kritis menguji ulang setiap detail sebelum melangkah',
    opposition: 'menghadirkan dialog tajam antara naluri dan logika lewat diskusi atau perbedaan pendapat sekitar',
    trine: 'memudahkanmu merumuskan strategi dan mengomunikasikannya secara jernih',
    sextile: 'membuka solusi cerdas melalui ide segar, belajar cepat, dan percakapan tepat',
  },
  venus: {
    conjunction: 'melunakkan sisi kerasnya dengan pesona hangat, selera estetika, dan daya tarik diplomatis',
    square: 'memunculkan ketegangan halus antara bersikap tegas dan keinginan menjaga kenyamanan suasana',
    opposition: 'melatihmu menyeimbangkan dorongan pribadi dengan harapan pasangan atau partner kerja sama',
    trine: 'menghadirkan daya tarik elegan dan kemudahan mendapat dukungan tulus dari sekitar',
    sextile: 'membuka jalan mulus lewat diplomasi hangat, relasi baik, dan sentuhan kreatif',
  },
  mars: {
    conjunction: 'menyuntikkan keberanian mentah, kecepatan eksekusi, dan semangat kompetitif yang lebih menyala',
    square: 'menambah adrenalin dan gesekan aksi yang memacumu bergerak cepat menembus rintangan',
    opposition: 'memicu dinamika tegas yang sering terasah lewat kompetisi atau tantangan langsung dari luar',
    trine: 'memberi cadangan stamina dan keberanian bertindak yang mengalir mulus tanpa banyak drama',
    sextile: 'mempermudahmu mengubah rencana menjadi aksi nyata begitu momentumnya terbuka',
  },
  jupiter: {
    conjunction: 'memperbesar skala visi, optimisme, dan keberanian mengambil lompatan jauh melampaui ukuran biasa',
    square: 'mendorong ekspansi besar sambil mengingatkanmu menjaga fokus agar tidak mengambil beban berlebihan',
    opposition: 'mengajakmu menyeimbangkan visi luas dengan perhitungan realistis di lapangan',
    trine: 'membawa aliran keberuntungan, keyakinan diri, dan pintu kesempatan yang terasa lebih ringan',
    sextile: 'membuka peluang pertumbuhan nyata setiap kali kamu memperluas wawasan atau jejaring',
  },
  saturn: {
    conjunction: 'menambah bobot keseriusan, standar tinggi, dan rem kehati-hatian agar jauh lebih terukur dan dewasa',
    square: 'memberi ujian kesabaran dan suara kritik ketat sehingga kamu menahan diri dulu sebelum melompat, namun hasilnya jauh lebih kokoh',
    opposition: 'menghadirkan batas realitas atau tanggung jawab besar yang menuntutmu bersikap ekstra disiplin',
    trine: 'menstabilkan kerjanya dengan struktur tenang agar potensinya terwujud secara konsisten',
    sextile: 'membantumu menata langkah praktis yang rapi di atas fondasi kuat',
  },
  uranus: {
    conjunction: 'menambah kilatan orisinalitas, kebutuhan kebebasan tinggi, dan gaya tak terduga yang anti-mainstream',
    square: 'membuatnya cepat gelisah bila dibatasi aturan kaku dan sering memicu perubahan mendadak demi otonomi',
    opposition: 'menciptakan tarik-menarik antara kestabilan lama dan dorongan kuat untuk membebaskan diri',
    trine: 'memberi kelincahan inovasi dan kemudahan menemukan terobosan cerdas di luar pola umum',
    sextile: 'membuka ide-ide modern dan solusi tak terduga saat kamu berani bereksperimen',
  },
  neptune: {
    conjunction: 'melunakkan sisi kerasnya dengan intuisi, imajinasi kreatif, dan idealisme batin sehingga kamu paling hidup saat mengejar sesuatu yang punya makna jiwa',
    square: 'membuat arahnya kadang terasa berkabut saat lelah sehingga kamu perlu menjaga kejelasan batas realistis',
    opposition: 'menghadirkan tarik-menarik antara realitas konkret dan gambaran ideal agar kamu jernih memilah intuisi dari ilusi',
    trine: 'memperkaya kerjanya dengan intuisi halus, empati tulus, dan sentuhan artistik yang mengalir alami',
    sextile: 'membuka inspirasi kreatif dan ketepatan firasat ketika kamu memberi ruang tenang',
  },
  pluto: {
    conjunction: 'menyuntikkan intensitas ekstrem, fokus laser, dan ketangguhan psikologis yang jauh lebih dalam',
    square: 'membawa tekanan transformasi dan dinamika kendali yang menempa mentalmu jauh lebih tangguh lewat ujian berat',
    opposition: 'memunculkan cermin kekuatan besar lewat relasi atau situasi intens yang mendorongmu naik level',
    trine: 'memperkuat keteguhan hati, ketajaman strategi, dan daya pengaruhmu secara tenang namun dalam',
    sextile: 'memberi kemampuan pembaruan strategis setiap kali kamu berani memutus pola lama',
  },
  chiron: {
    conjunction: 'membuatnya sangat peka sekaligus penuh empati, mengubah pengalaman rentan menjadi kebijaksanaan unik',
    square: 'menyentuh titik keraguan diri yang mendorongmu belajar dan akhirnya pulih jauh lebih kuat',
    opposition: 'membuat pelajaran pemulihan dan penerimaan diri sering terpantul lewat cermin orang lain',
    trine: 'mengalirkan kepekaan penyembuh yang membuat dampaknya terasa menenangkan bagi sekitar',
    sextile: 'membuka ruang pemulihan dan kematangan setiap kali kamu jujur mengakui sisi manusiawimu',
  },
  lilith: {
    conjunction: 'menambah kejujuran mentah, daya magnetis, dan penolakan tegas terhadap kepalsuan atau pengekangan',
    square: 'memicu keberanian memberontak saat batas autentikmu disentuh atau diremehkan',
    opposition: 'mempertajam kesadaranmu terhadap dinamika kuasa dalam interaksi dengan sekitar',
    trine: 'membuat sisi autentik dan otoritas dirimu tampil natural tanpa drama berlebihan',
    sextile: 'memberi keberanian jujur mempertahankan pendirian aslimu di momen penting',
  },
  'north-node': {
    conjunction: 'mengaitkannya langsung dengan arah pertumbuhan masa depan dan panggilan hidupmu',
    square: 'mengajakmu keluar dari kebiasaan lama yang menghambat evolusi langkahmu',
    opposition: 'menarikmu keluar dari zona nyaman lama agar potensinya berkembang ke babak baru',
    trine: 'menyelaraskan geraknya dengan momentum pertumbuhan hidup yang datang tepat waktu',
    sextile: 'membuka peluang masa depan setiap kali kamu mengambil langkah sadar keluar dari rutinitas',
  },
  'south-node': {
    conjunction: 'membawa bakat naluriah yang sudah sangat akrab dan mudah kamu andalkan secara refleks',
    square: 'mengingatkan agar kebiasaan lama tidak membatasi cara barumu bertumbuh',
    opposition: 'menariknya menuju pelajaran baru yang melampaui zona nyaman masa lalu',
    trine: 'membuat keahlian bawaanmu mudah mengalir mendukung langkah hari ini',
    sextile: 'memungkinkanmu memanfaatkan pengalaman lama sebagai batu loncatan yang praktis',
  },
  fortune: {
    conjunction: 'menjadikannya titik aliran kemudahan tempat usahamu terasa paling selaras dan memuaskan',
    square: 'mengingatkan untuk menyederhanakan langkah agar alur kemudahan tidak terhambat tekanan',
    opposition: 'menghadirkan rasa cukup paling kuat saat hasilnya terbagi seimbang dengan lingkungan',
    trine: 'membawa kelancaran alami dan timing yang sering terasa pas',
    sextile: 'membuka kemudahan tak terduga saat kamu aktif mengambil inisiatif',
  },
};

function resolveAspectKey(type: AspectType): keyof ConditioningEffect {
  return type.toLowerCase() as keyof ConditioningEffect;
}

function resolveBodyId(rawName: string): string {
  const slug = normalizeSlug(rawName);
  if (slug.includes('north') && slug.includes('node')) return 'north-node';
  if (slug.includes('south') && slug.includes('node')) return 'south-node';
  if (slug.includes('fortune')) return 'fortune';
  if (slug.includes('lilith')) return 'lilith';
  if (slug.includes('chiron')) return 'chiron';
  return slug;
}

export interface RulerChainSynthesis {
  rulerName: string;
  rulerPos?: PlanetPosition;
  isSelfRuled: boolean;
  isMutualReception: boolean;
  rulerPrimaryAspect?: {
    aspect: ChartAspect;
    otherBody: string;
    otherPos?: PlanetPosition;
  };
  coPresentPlanets: PlanetPosition[];
  sectionTitle: string;
  sectionContent: string;
}

function findRulerConditioningAspect(
  rulerPos: PlanetPosition,
  sourcePlanetName: string,
  calc: AstrologyCalculationResult
): { aspect: ChartAspect; otherBody: string; otherPos?: PlanetPosition } | undefined {
  const rulerLower = rulerPos.name.toLowerCase();
  const sourceLower = sourcePlanetName.toLowerCase();

  const majorPlanets = new Set([
    'sun', 'moon', 'mercury', 'venus', 'mars',
    'jupiter', 'saturn', 'uranus', 'neptune', 'pluto',
  ]);

  const candidates = calc.aspects
    .filter((a) => {
      const p1 = a.planet1.toLowerCase();
      const p2 = a.planet2.toLowerCase();
      if (p1 !== rulerLower && p2 !== rulerLower) return false;
      const other = p1 === rulerLower ? p2 : p1;
      if (other === sourceLower) return false;
      const otherKey = resolveBodyId(other);
      return Boolean(PLANET_CONDITIONING_EFFECT[otherKey]);
    })
    .slice()
    .sort((a, b) => {
      const score = (asp: ChartAspect) => {
        const other =
          asp.planet1.toLowerCase() === rulerLower ? asp.planet2 : asp.planet1;
        const otherKey = resolveBodyId(other);
        const majorBonus = majorPlanets.has(otherKey) ? -1.2 : 0;
        const conjBonus = asp.aspectType === 'Conjunction' ? -0.8 : 0;
        return asp.orb + majorBonus + conjBonus;
      };
      return score(a) - score(b);
    });

  const best = candidates[0];
  if (!best) return undefined;

  const otherBody =
    best.planet1.toLowerCase() === rulerLower ? best.planet2 : best.planet1;
  return {
    aspect: best,
    otherBody,
    otherPos: findPlanetByName(otherBody, calc),
  };
}

/**
 * Merakit sintesis Rantai Penguasa (Dispositor Chain) yang SPESIFIK terhadap fungsi planet asal
 * (mis. efek Mars Aquarius H8 ke Sun berbeda total dari efek Mars Aquarius H8 ke Mercury!),
 * lengkap dengan Co-Presence/Stellium, Mutual Reception, dan Efek Berantai Aspek Penguasa.
 */
export function buildRulerChainSynthesis(
  planet: PlanetPosition,
  calc: AstrologyCalculationResult
): RulerChainSynthesis {
  const planetKey = resolveBodyId(planet.id);
  const domain = PLANET_DOMAIN_SPEC[planetKey] || {
    channel: 'destiny' as PlanetChannel,
    focusPhrase: `ekspresi ${planet.name} dalam dirimu`,
    houseBridge: 'Energi ini akhirnya banyak terhubung dengan',
    aspectTarget: `sifat ${planet.name}-mu`,
  };

  const rulerName = getSignRuler(planet.sign);
  const rulerPos = findPlanetByName(rulerName, calc);
  const isSelfRuled =
    rulerPos !== undefined && rulerPos.name.toLowerCase() === planet.name.toLowerCase();

  const isMutualReception =
    !isSelfRuled &&
    rulerPos !== undefined &&
    getSignRuler(rulerPos.sign).toLowerCase() === planet.name.toLowerCase();

  const coPresentPlanets = calc.planets.filter((other) => {
    if (other.id === planet.id) return false;
    if (other.sign !== planet.sign) return false;
    if (calc.hasExactTime && planet.house > 0) {
      return other.house === planet.house;
    }
    return true;
  });

  const rulerPrimaryAspect =
    rulerPos && !isSelfRuled
      ? findRulerConditioningAspect(rulerPos, planet.name, calc)
      : undefined;

  const paragraphs: string[] = [];

  // 1. Co-Presence / Stellium tailored to this specific planet's domain
  if (coPresentPlanets.length > 0) {
    const companionNames = coPresentPlanets.map((p) => p.name).join(', ');
    const companionRoles = coPresentPlanets
      .slice(0, 2)
      .map((p) => {
        const id = resolveBodyId(p.id) as OriasAstrologyPlanetId;
        return PLANET_PERSONAL_VOICE[id]?.shortSelf || p.name;
      })
      .join(' dan ');

    const isStellium = coPresentPlanets.length >= 2;
    const placeLabel =
      calc.hasExactTime && planet.house > 0
        ? `${planet.sign} House ${planet.house}`
        : planet.sign;

    paragraphs.push(
      isStellium
        ? `Di ${placeLabel}, ${domain.aspectTarget} menyatu dalam Stellium bersama ${companionNames}, sehingga bergerak serempak dengan ${companionRoles} di panggung yang sama.`
        : `Di ${placeLabel}, ${domain.aspectTarget} berjalan berdampingan dengan ${companionNames}, sehingga selalu terhubung erat dengan ${companionRoles}.`
    );
  }

  // 2. Planet-Specific Dispositor (Sign Ruler) Synthesis
  if (isSelfRuled) {
    paragraphs.push(
      `Karena ${planet.name} berada di zodiak penguasanya sendiri (${planet.sign}), ${domain.focusPhrase} tidak bergantung pada planet lain dan berjalan langsung dengan otoritas penuh.`
    );
  } else if (rulerPos) {
    const rulerHouseVoice =
      calc.hasExactTime && rulerPos.house > 0
        ? HOUSE_PERSONAL_VOICE[rulerPos.house]
        : undefined;
    const rulerPlace = rulerHouseVoice
      ? `${rulerPos.sign} House ${rulerPos.house} (${rulerHouseVoice.shortDomain})`
      : rulerPos.sign;

    const channelSignImpact = RULER_SIGN_BY_CHANNEL[rulerPos.sign][domain.channel];

    paragraphs.push(
      `Karena ${planet.name} berada di ${planet.sign} yang dikuasai ${rulerPos.name} di ${rulerPlace}, ${domain.focusPhrase} ikut bergeser menjadi ${channelSignImpact}.${
        rulerHouseVoice ? ` ${domain.houseBridge} ${rulerHouseVoice.inYourLife}.` : ''
      }`
    );

    if (isMutualReception) {
      paragraphs.push(
        `Terjadi Mutual Reception antara ${planet.name} (${planet.sign}) dan ${rulerPos.name} (${rulerPos.sign}): keduanya saling menopang sehingga memudahkanmu menemukan jalan keluar saat salah satunya sedang teruji.`
      );
    }

    // 3. Second-Order Conditioning: Ruler's Tightest Aspect landing on THIS planet's domain
    if (rulerPrimaryAspect) {
      const { aspect, otherBody, otherPos } = rulerPrimaryAspect;
      const otherKey = resolveBodyId(otherBody);
      const effectDesc =
        PLANET_CONDITIONING_EFFECT[otherKey]?.[resolveAspectKey(aspect.aspectType)];

      if (effectDesc) {
        const sameSignTag =
          otherPos && otherPos.sign === rulerPos.sign
            ? ` (sama-sama di ${rulerPos.sign})`
            : otherPos
              ? ` (${otherPos.sign})`
              : '';
        paragraphs.push(
          `Efek berantai ke ${domain.aspectTarget}: karena penguasanya (${rulerPos.name}) membentuk ${aspect.aspectType} dengan ${otherBody}${sameSignTag} (orb ${aspect.orb}°), aspek ini ${effectDesc}.`
        );
      }
    }
  }

  const sectionTitle = isSelfRuled
    ? `Penguasa Mandiri · ${planet.name} di ${planet.sign}`
    : rulerPos
      ? `Rantai Penguasa · Via ${rulerPos.name} di ${rulerPos.sign}${
          calc.hasExactTime && rulerPos.house > 0 ? ` (H${rulerPos.house})` : ''
        }`
      : `Penguasa ${planet.sign} (${rulerName})`;

  return {
    rulerName,
    rulerPos,
    isSelfRuled,
    isMutualReception,
    rulerPrimaryAspect,
    coPresentPlanets,
    sectionTitle,
    sectionContent: paragraphs.join(' '),
  };
}

/**
 * Versi ringkas efek aspek penguasa untuk dipakai di modal House (saat House Ruler memiliki aspek kuat).
 */
export function buildHouseRulerAspectNote(
  rulerPos: PlanetPosition | undefined,
  houseLabel: string,
  calc: AstrologyCalculationResult
): string | null {
  if (!rulerPos) return null;
  const hit = findRulerConditioningAspect(rulerPos, '', calc);
  if (!hit) return null;

  const { aspect, otherBody } = hit;
  const otherKey = resolveBodyId(otherBody);
  const effectDesc =
    PLANET_CONDITIONING_EFFECT[otherKey]?.[resolveAspectKey(aspect.aspectType)];
  if (!effectDesc) return null;

  return `Karena penguasa ${houseLabel} (${rulerPos.name}) membentuk ${aspect.aspectType} dengan ${otherBody} (orb ${aspect.orb}°), dinamika bidang ini ikut terpengaruh karena ${effectDesc}.`;
}
