import { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { ZodiacSign } from '../types';

export interface SignPersonalVoice {
  /** Bagaimana kamu mengekspresikan jati diri (Sun / umum) */
  identity: string;
  /** Bagaimana emosi & kebutuhan rasa amanmu bekerja (Moon) */
  emotional: string;
  /** Kesan pertama & pembawaan lahiriahmu (Ascendant) */
  persona: string;
  /** Gaya tindakan / cara kamu mengolah suatu bidang hidup */
  approach: string;
  /** Kekuatan alami yang menonjol pada dirimu */
  strength: string;
  /** Sisi rentan / jebakan yang sering kamu hadapi */
  shadow: string;
  /** Saran praktis yang personal */
  advice: string;
}

export const SIGN_PERSONAL_VOICE: Record<ZodiacSign, SignPersonalVoice> = {
  Aries: {
    identity: 'berani melangkah lebih dulu, lugas, mandiri, dan paling hidup saat merintis sesuatu dengan caramu sendiri',
    emotional: 'merasakan emosi secara spontan dan jujur, mudah terpantik saat ada yang mengganjal, tapi juga cepat lega begitu kamu bergerak atau menyatakannya langsung',
    persona: 'terlihat tegas, sigap, percaya diri, dan memancarkan energi aktif bahkan sebelum kamu banyak bicara',
    approach: 'langsung terjun, cepat mengambil keputusan, dan lebih percaya belajar dari aksi nyata daripada terlalu lama menimbang',
    strength: 'nyali membuka jalan baru, kejujuran tanpa basa-basi, dan kemampuan cepat bangkit setelah jatuh',
    shadow: 'mudah tidak sabaran pada proses lambat, terburu-buru bereaksi, atau cepat bosan setelah fase awal yang seru lewat',
    advice: 'Beri jeda sebentar sebelum mengambil keputusan besar agar keberanianmu selalu mendarat tepat sasaran.',
  },
  Taurus: {
    identity: 'tenang, konsisten, realistis, dan menghargai kualitas nyata yang tahan lama daripada sensasi sesaat',
    emotional: 'membutuhkan kestabilan, ruang yang nyaman, dan kepastian nyata agar hatimu merasa benar-benar tenang',
    persona: 'terlihat kalem, membumi, dapat diandalkan, dan punya ketenangan yang membuat orang di dekatmu ikut merasa aman',
    approach: 'pelan tapi pasti, menjaga ritme sendiri, dan fokus membangun hasil konkret yang bisa dirasakan langsung',
    strength: 'ketekunan luar biasa, kesetiaan, dan kepekaan terhadap hal-hal yang bernilai serta menenangkan',
    shadow: 'cenderung keras kepala saat diminta berubah mendadak, atau terlalu lama bertahan di zona nyaman karena enggan melepas kepastian',
    advice: 'Pertahankan ketekunanmu, tapi latih keterbukaan pada perubahan kecil sebelum keadaan memaksamu bergeser sekaligus.',
  },
  Gemini: {
    identity: 'ingin tahu, gesit secara mental, komunikatif, dan selalu menemukan cara baru menghubungkan ide serta orang',
    emotional: 'memproses perasaan lewat kata-kata dan obrolan. Hatimu lebih lega ketika pikiranmu diajak berdiskusi dan mendapat sudut pandang segar',
    persona: 'terlihat ramah, ekspresif, cepat menangkap situasi, dan mudah mencairkan suasana dengan rasa ingin tahumu',
    approach: 'luwes, banyak bertanya, suka mengeksplorasi beberapa opsi sekaligus, dan tangkas beradaptasi',
    strength: 'kecerdasan verbal, keluwesan berpikir, dan kemampuan memahami banyak perspektif tanpa cepat menghakimi',
    shadow: 'pikiran mudah bercabang terlalu banyak, cepat gelisah jika rutinitas monoton, atau memilih menjauh secara mental saat emosi terasa terlalu berat',
    advice: 'Pilih satu atau dua fokus utama untuk dituntaskan sampai akhir agar kecerdasanmu menghasilkan karya yang dalam, bukan sekadar ide tersebar.',
  },
  Cancer: {
    identity: 'penuh kepedulian, tajam secara intuisi, protektif terhadap orang terdekat, dan digerakkan oleh makna emosional',
    emotional: 'sangat peka menyerap suasana sekitar. Kamu butuh ruang privat yang aman dan orang-orang yang benar-benar bisa dipercaya untuk membuka diri',
    persona: 'terlihat hangat, lembut, mudah membuat orang merasa diterima, meski di awal kamu tetap menjaga batas pelindungmu sendiri',
    approach: 'mengandalkan insting batin, menjaga rasa aman terlebih dahulu, dan bergerak penuh dedikasi untuk hal yang menyentuh hatimu',
    strength: 'empati mendalam, ketajaman membaca perasaan orang, serta ketangguhan diam-diam dalam melindungi hal yang kamu cintai',
    shadow: 'mudah menyimpan luka terlalu lama, suasana hati ikut terpengaruh lingkungan, atau menarik diri ke dalam cangkang saat merasa tidak dipahami',
    advice: 'Sampaikan kebutuhan emosionalmu dengan jelas tanpa menunggu orang lain menebak, dan bedakan perasaanmu sendiri dari beban emosi orang sekitar.',
  },
  Leo: {
    identity: 'hangat, berjiwa pemimpin, kreatif, dan memiliki dorongan kuat untuk memberi dampak yang tulus serta berkesan',
    emotional: 'butuh merasa dihargai dengan tulus dan punya ruang untuk mengekspresikan isi hatimu secara penuh dan autentik',
    persona: 'terlihat berkarisma, ramah, ekspresif, dan secara alami mudah menarik perhatian saat memasuki ruangan',
    approach: 'penuh keyakinan, berani tampil di depan, dan menaruh sentuhan personal yang membanggakan dalam setiap karya',
    strength: 'kemurahan hati, keberanian tampil autentik, dan kemampuan mengangkat semangat orang-orang di sekitarmu',
    shadow: 'sensitif terhadap pengabaian atau kritik yang menyentuh harga diri, atau merasa harus selalu tampil kuat meski sedang lelah',
    advice: 'Ingat bahwa nilaimu tidak berkurang saat tidak berada di sorotan, berkarya dari rasa cinta pada proses membuat sinarmu jauh lebih tenang dan kuat.',
  },
  Virgo: {
    identity: 'teliti, peka melihat celah perbaikan, rendah hati, dan merasa paling puas saat kontribusimu benar-benar berguna secara nyata',
    emotional: 'merasa tenang ketika hidup tertata, jelas arahnya, dan kamu tahu langkah praktis apa yang bisa dilakukan untuk membereskan masalah',
    persona: 'terlihat rapi, penuh perhatian, sigap mengamati detail, dan memberi kesan kompeten tanpa perlu banyak pamer',
    approach: 'sistematis, analitis, memeriksa detail satu per satu, dan terus menyempurnakan kualitas kerja',
    strength: 'ketajaman analisis, keandalan tinggi, dan kemampuan mengubah kekacauan menjadi sistem yang rapi serta bermanfaat',
    shadow: 'terlalu keras mengkritik diri sendiri, overthinking pada kekurangan kecil, atau cemas jika sesuatu berjalan di luar rencana',
    advice: 'Bedakan standar tinggi yang sehat dengan perfeksionisme yang melumpuhkan. Cukup baik dan selesai jauh lebih berharga daripada sempurna tapi tertunda.',
  },
  Libra: {
    identity: 'diplomatis, peka terhadap keadilan dan keindahan, serta paling berkembang melalui relasi yang setara dan saling menghargai',
    emotional: 'sangat mendambakan ketenangan suasana dan hubungan yang harmonis. Konflik yang kasar atau ketidakadilan cepat mengusik batinmu',
    persona: 'terlihat santun, menawan, mudah diajak bicara, dan pandai membuat lawan bicara merasa didengarkan',
    approach: 'menimbang berbagai sisi secara adil, mencari titik temu yang elegan, dan lebih suka bekerja sama daripada memaksakan kehendak',
    strength: 'kemampuan menengahi perbedaan, selera estetika yang halus, dan kecerdasan sosial dalam membangun kemitraan',
    shadow: 'sering ragu mengambil keputusan karena takut mengecewakan salah satu pihak, atau terlalu banyak mengalah demi menjaga damai',
    advice: 'Berani memilih sikapmu sendiri tidak merusak harmoni, justru kejujuran tentang batas dirimu membuat relasi jauh lebih sehat.',
  },
  Scorpio: {
    identity: 'intens, tajam membaca hal yang tersembunyi, setia sepenuh hati, dan tidak puas pada sesuatu yang sekadar di permukaan',
    emotional: 'merasakan segala sesuatu secara dalam dan menyeluruh. Sekali kamu percaya, kesetiaanmu penuh, tapi kamu butuh privasi kuat untuk menjaga batinmu',
    persona: 'terlihat tenang namun magnetis, penuh fokus, dan memberi kesan bahwa kamu mengamati jauh lebih banyak daripada yang kamu ucapkan',
    approach: 'menyelam sampai akar persoalan, strategis, penuh determinasi, dan sanggup bertahan di situasi yang membuat orang lain menyerah',
    strength: 'daya tahan psikologis yang luar biasa, kejujuran emosional, dan kemampuan bangkit lebih kuat dari setiap krisis',
    shadow: 'sulit melepaskan kendali atau rasa curiga, menyimpan dendam diam-diam, atau terjebak pola pikir serba hitam-putih',
    advice: 'Percayakan sebagian proses tanpa harus mengontrol setiap detail. Keberanianmu melepas beban lama adalah sumber transformasi terbesarmu.',
  },
  Sagittarius: {
    identity: 'optimis, haus makna hidup, mencintai kebebasan, dan selalu tertarik memperluas cakrawala lewat pengalaman serta pengetahuan baru',
    emotional: 'butuh ruang gerak yang lapang, kejujuran apa adanya, dan harapan masa depan agar hatimu tidak merasa terkekang',
    persona: 'terlihat terbuka, hangat, bersemangat, dan membawa aura petualang yang mudah menginspirasi orang lain',
    approach: 'melihat gambaran besar, berani mencoba hal asing, dan mengambil keputusan berdasarkan keyakinan serta visi jangka panjang',
    strength: 'semangat belajar yang menular, kelapangan hati, dan kemampuan melihat hikmah di balik situasi sulit',
    shadow: 'kurang sabar pada detail rutin, bicara terlalu blak-blakan tanpa sadar menyinggung, atau cepat melompat ke target baru sebelum komitmen lama selesai',
    advice: 'Kebebasan sejati justru lahir dari konsistensi. Pilih satu visi besar dan rawat langkah-langkah kecilnya sampai terwujud.',
  },
  Capricorn: {
    identity: 'dewasa, strategis, bertanggung jawab, dan berorientasi membangun pencapaian nyata yang kokoh dalam jangka panjang',
    emotional: 'cenderung menahan perasaan agar tetap terlihat terkendali. Kamu merasa paling aman saat hidupmu punya struktur, target jelas, dan kemandirian',
    persona: 'terlihat berwibawa, serius, dapat dipercaya, dan memancarkan kesan orang yang sanggup memikul tanggung jawab besar',
    approach: 'disiplin, terencana langkah demi langkah, realistis menghitung risiko, dan sabar menapaki puncak secara bertahap',
    strength: 'etos kerja baja, visi jangka panjang, dan kemampuan mengubah ambisi besar menjadi hasil yang terukur',
    shadow: 'terlalu membebani diri dengan tuntutan prestasi, sulit benar-benar beristirahat, atau mengukur harga diri semata dari pencapaian',
    advice: 'Izinkan dirimu menikmati perjalanan dan meminta bantuan saat lelah. Kamu tidak harus memikul semuanya sendirian untuk menjadi kuat.',
  },
  Aquarius: {
    identity: 'independen, berpikiran jauh ke depan, orisinal, dan menghargai kebebasan berpikir tanpa harus ikut arus mayoritas',
    emotional: 'membutuhkan jarak ruang untuk mencerna perasaan secara jernih. Kamu lebih nyaman memahami emosi dengan akal sehat daripada larut dalam drama',
    persona: 'terlihat unik, segar, ramah pada banyak kalangan, namun tetap menjaga ruang otonomi yang khas',
    approach: 'inovatif, melihat pola dari sudut pandang objektif, dan suka mencari solusi yang lebih cerdas serta berdampak luas',
    strength: 'orisinalitas ide, objektivitas tinggi, dan kepedulian tulus pada kebaikan komunitas serta masa depan',
    shadow: 'terkadang terasa berjarak secara emosional, keras kepala pada prinsip intelektual sendiri, atau menolak keterikatan yang terasa membatasi',
    advice: 'Seimbangkan kecerdasan visionermu dengan kehadiran emosional bagi orang terdekat. Kedekatan yang sehat tidak menghilangkan kebebasanmu.',
  },
  Pisces: {
    identity: 'penuh empati, kaya imajinasi, lembut, dan mampu menangkap nuansa perasaan serta makna hidup yang sering luput dari orang lain',
    emotional: 'berhati luas dan sangat mudah ikut merasakan suka duka orang lain, sehingga kamu butuh waktu hening untuk memulihkan energi batin',
    persona: 'terlihat lembut, menenangkan, penuh daya imajinasi, dan membuat orang merasa tidak dihakimi saat berada di dekatmu',
    approach: 'mengalir mengikuti intuisi, mengandalkan kepekaan rasa serta kreativitas, dan peka terhadap momentum batin',
    strength: 'kasih sayang yang tulus, kreativitas tanpa batas, dan intuisi tajam yang mampu menyembuhkan suasana',
    shadow: 'mudah menyerap kelelahan orang lain, cenderung menghindar saat realitas terasa keras, atau kesulitan memasang batas tegas',
    advice: 'Lindungi energimu dengan batas yang jelas dan rutinitas membumi. Ketika kamu punya jangkar nyata, intuisimu berubah menjadi kekuatan luar biasa.',
  },
};

export interface PlanetPersonalVoice {
  /** Sisi psikologis user yang diwakili planet ini */
  psyche: string;
  /** Frasa kerja: "cara kamu .." */
  howYou: string;
  /** Nama pendek personal untuk dialog aspek */
  shortSelf: string;
  /** Tambahan konteks personal jika Retrograde */
  retrogradeNote: string;
}

export const PLANET_PERSONAL_VOICE: Record<OriasAstrologyPlanetId, PlanetPersonalVoice> = {
  sun: {
    psyche: 'inti jati diri, kebanggaan sehat, dan sumber semangat hidupmu',
    howYou: 'membangun identitas, mengambil peran utama, dan merasa benar-benar hidup',
    shortSelf: 'dorongan jati diri dan ambisimu',
    retrogradeNote: 'Matahari selalu bergerak maju sehingga dorongan jati dirimu berjalan lurus.',
  },
  moon: {
    psyche: 'dunia perasaan terdalam, insting spontan, dan kebutuhan rasa amanmu',
    howYou: 'merasa aman secara batin, merespons situasi emosional, dan merawat diri',
    shortSelf: 'kebutuhan emosional dan naluri batinmu',
    retrogradeNote: 'Bulan selalu bergerak maju mengikuti ritme emosimu.',
  },
  mercury: {
    psyche: 'cara berpikirmu, gaya belajar, dan caramu menyampaikan gagasan',
    howYou: 'mencerna informasi, berbicara, dan mengambil kesimpulan',
    shortSelf: 'cara berpikir dan komunikasimu',
    retrogradeNote: 'Karena Mercury-mu Retrograde, kamu cenderung memikirkan sesuatu lebih dalam di dalam kepala sebelum bicara, sering punya sudut pandang tak terduga dan teliti meninjau ulang detail.',
  },
  venus: {
    psyche: 'cara kamu mencintai, menarik kedekatan, dan menikmati keindahan hidup',
    howYou: 'menunjukkan kasih sayang, memilih pasangan, dan menentukan apa yang berharga bagimu',
    shortSelf: 'cara kamu mencintai dan menghargai relasi',
    retrogradeNote: 'Karena Venus-mu Retrograde, kamu memproses rasa cinta dan nilai diri secara sangat privat, tidak mudah jatuh pada hal dangkal dan butuh kedekatan yang benar-benar tulus.',
  },
  mars: {
    psyche: 'energi gerak, keberanian mengambil sikap, dan caramu memperjuangkan target',
    howYou: 'bertindak, mempertahankan batas diri, dan menyalurkan dorongan atau amarah',
    shortSelf: 'dorongan aksi, keberanian, dan egomu saat berjuang',
    retrogradeNote: 'Karena Mars-mu Retrograde, energimu bekerja secara strategis dari dalam. Kamu jarang meledak spontan, lebih suka menyusun langkah matang sebelum bergerak penuh.',
  },
  jupiter: {
    psyche: 'cara kamu tumbuh, melihat peluang, dan menarik keberuntungan dalam hidup',
    howYou: 'memperluas wawasan, membangun keyakinan, dan mengambil kesempatan besar',
    shortSelf: 'rasa optimisme dan dorongan ekspansimu',
    retrogradeNote: 'Karena Jupiter-mu Retrograde, keyakinan dan keberuntunganmu paling kuat datang dari kebijaksanaan batin dan keyakinan pribadi, bukan sekadar mengikuti ukuran sukses orang lain.',
  },
  saturn: {
    psyche: 'standar batinmu, rasa tanggung jawab, dan bidang tempat kamu ditempa menjadi ahli',
    howYou: 'menghadapi batasan, membangun disiplin, dan meraih kedewasaan sejati',
    shortSelf: 'standar tinggi, kehati-hatian, dan rasa tanggung jawabmu',
    retrogradeNote: 'Karena Saturn-mu Retrograde, pengkritik paling keras sering kali datang dari dalam dirimu sendiri, tetapi di balik itu, kamu punya disiplin mandiri yang tidak butuh diawasi orang lain.',
  },
  uranus: {
    psyche: 'sisi orisinalmu, kebutuhan akan kebebasan, dan caramu mendobrak rutinitas kaku',
    howYou: 'mengekspresikan keunikan diri dan menciptakan terobosan baru',
    shortSelf: 'kebutuhanmu akan kebebasan dan orisinalitas',
    retrogradeNote: 'Karena Uranus-mu Retrograde, revolusi terbesar dalam hidupmu sering terjadi diam-diam di dalam pikiran sebelum akhirnya mewujud jadi perubahan besar yang mengejutkan sekitar.',
  },
  neptune: {
    psyche: 'kepekaan intuisimu, daya imajinasi, dan kerinduanmu pada makna yang lebih tinggi',
    howYou: 'bermimpi, berkarya secara kreatif, dan merasakan empati tanpa batas',
    shortSelf: 'intuisi, empati, dan idealismemu',
    retrogradeNote: 'Karena Neptune-mu Retrograde, kehidupan batin dan imajinasimu sangat kaya namun lebih banyak kamu simpan untuk diri sendiri. Kamu peka menangkap tanda-tanda halus yang orang lain lewatkan.',
  },
  pluto: {
    psyche: 'intensitas terdalammu, ketangguhan mental, dan caramu bangkit dari perubahan besar',
    howYou: 'menghadapi krisis, memegang kendali, dan melakukan transformasi total',
    shortSelf: 'intensitas batin dan kebutuhanmu akan kendali serta transformasi',
    retrogradeNote: 'Karena Pluto-mu Retrograde, kekuatan transformasimu bekerja sangat dalam di ruang psikologis. Kamu sering mengalami pembaruan diri yang drastis dari dalam tanpa banyak orang menyadari prosesnya.',
  },
  'north-node': {
    psyche: 'arah pertumbuhan hidup yang mengajakmu keluar dari kebiasaan lama',
    howYou: 'berkembang menuju versi dirimu yang lebih utuh dan memuaskan',
    shortSelf: 'arah pertumbuhan dan panggilan evolusimu',
    retrogradeNote: 'North Node secara alami bergerak mundur, menandakan pelajaran jiwa yang terasah lewat refleksi berulang.',
  },
  'south-node': {
    psyche: 'bakat naluriah dan zona nyaman lama yang sudah otomatis kamu kuasai',
    howYou: 'bereaksi secara refleks ketika berada di bawah tekanan',
    shortSelf: 'pola bawaan dan zona nyaman lamamu',
    retrogradeNote: 'South Node mengingatkan bakat lama yang mudah kamu andalkan, namun tidak boleh membuatmu berhenti bertumbuh.',
  },
  chiron: {
    psyche: 'titik paling peka dalam hatimu sekaligus sumber kebijaksanaan empatikmu',
    howYou: 'mengolah rasa kurang percaya diri menjadi kekuatan untuk menyembuhkan diri dan orang lain',
    shortSelf: 'titik kepekaan batin dan proses pemulihanmu',
    retrogradeNote: 'Karena Chiron-mu Retrograde, proses pemulihanmu banyak berlangsung secara sunyi di dalam diri, membuatmu sangat dalam memahami luka orang lain.',
  },
  lilith: {
    psyche: 'sisi autentikmu yang paling jujur, berani, dan menolak tunduk pada ekspektasi palsu',
    howYou: 'menjaga otoritas diri dan mengakui keinginan terdalam tanpa rasa malu',
    shortSelf: 'sisi autentikmu yang menolak dibungkam',
    retrogradeNote: 'Energi Lilith mendorongmu berdamai dengan sisi dirimu yang selama ini mungkin kamu pendam.',
  },
  fortune: {
    psyche: 'titik aliran alami tempat usahamu paling mudah menghasilkan kepuasan dan keberuntungan',
    howYou: 'menemukan ritme keberhasilan yang terasa ringan dan selaras dengan jati dirimu',
    shortSelf: 'titik aliran kemudahan dan rasa cukupmu',
    retrogradeNote: 'Part of Fortune menandai area tempat kamu paling mudah merasakan flow alami.',
  },
};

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
    intensityNote: 'House 1 adalah Angular House. Apa pun yang berada di sini sangat langsung terasa dan membentuk karakter permukaanmu.',
  },
  2: {
    shortDomain: 'Keuangan & Harga Diri',
    inYourLife: 'cara kamu mencari penghasilan, mengelola uang, dan membangun rasa aman materi',
    howYouNavigate: 'Dalam urusan finansial, aset, dan menghargai nilai diri sendiri, kamu cenderung',
    kind: 'Succedent',
    intensityNote: 'House 2 adalah Succedent House, berfokus pada kestabilan, kepemilikan, dan rasa cukup jangka panjang.',
  },
  3: {
    shortDomain: 'Pikiran & Komunikasi',
    inYourLife: 'cara kamu berpikir sehari-hari, berbicara, belajar, dan berinteraksi dengan lingkungan dekat',
    howYouNavigate: 'Saat bertukar ide, belajar hal baru, dan berkomunikasi harian, gayamu',
    kind: 'Cadent',
    intensityNote: 'House 3 adalah Cadent House, bekerja lincah lewat pikiran, percakapan, dan rasa ingin tahu harianmu.',
  },
  4: {
    shortDomain: 'Rumah, Akar & Batin',
    inYourLife: 'kehidupan privat, keluarga, rasa pulang, dan fondasi emosionalmu di balik layar',
    howYouNavigate: 'Di ruang privat dan urusan keluarga tempat kamu memulihkan energi, hatimu',
    kind: 'Angular',
    intensityNote: 'House 4 adalah Angular House (puncak IC), sangat memengaruhi ketenangan batin dan fondasi hidupmu.',
  },
  5: {
    shortDomain: 'Kreativitas & Romansa',
    inYourLife: 'cara kamu berkarya, menikmati hidup, mengekspresikan romansa, dan menyalurkan hobi',
    howYouNavigate: 'Saat jatuh cinta, bersenang-senang, atau melahirkan karya personal, kamu',
    kind: 'Succedent',
    intensityNote: 'House 5 adalah Succedent House. Menguatkan rasa gembira, ekspresi hati, dan kebanggaan personalmu.',
  },
  6: {
    shortDomain: 'Rutinitas & Kesehatan',
    inYourLife: 'pola kerja harian, kebiasaan hidup, pengelolaan stres, dan cara kamu menjaga kesehatan tubuh',
    howYouNavigate: 'Dalam ritme kerja sehari-hari, produktivitas, dan merawat tubuh, pendekatanmu',
    kind: 'Cadent',
    intensityNote: 'House 6 adalah Cadent House, terlihat nyata lewat kebiasaan kecil yang kamu ulang setiap hari.',
  },
  7: {
    shortDomain: 'Pasangan & Kemitraan',
    inYourLife: 'hubungan serius, pasangan hidup, kerja sama satu-lawan-satu, dan kualitas yang kamu cari dari orang lain',
    howYouNavigate: 'Dalam hubungan jangka panjang dan kemitraan penting, kamu menginginkan dinamika yang',
    kind: 'Angular',
    intensityNote: 'House 7 adalah Angular House (puncak Descendant). Menjadi cermin besar dalam cara kamu membangun relasi.',
  },
  8: {
    shortDomain: 'Transformasi & Kedalaman',
    inYourLife: 'ikatan batin yang dalam, kepercayaan penuh, keuangan bersama, dan caramu menghadapi perubahan besar',
    howYouNavigate: 'Saat berhadapan dengan krisis, keintiman emosional, atau urusan sumber daya bersama, sikapmu',
    kind: 'Succedent',
    intensityNote: 'House 8 adalah Succedent House, bekerja di balik permukaan untuk memperkuat ketangguhan psikologismu.',
  },
  9: {
    shortDomain: 'Wawasan & Makna Hidup',
    inYourLife: 'keyakinan hidup, filosofi pribadi, pendidikan tinggi, perjalanan jauh, dan pencarian makna',
    howYouNavigate: 'Saat memperluas perspektif, mencari makna hidup, dan melangkah keluar dari zona sempit, kamu',
    kind: 'Cadent',
    intensityNote: 'House 9 adalah Cadent House, membentuk cara pandang besarmu terhadap hidup dan masa depan.',
  },
  10: {
    shortDomain: 'Karier & Panggilan Publik',
    inYourLife: 'jalur karier, ambisi profesional, reputasi di mata publik, dan warisan karya yang ingin kamu bangun',
    howYouNavigate: 'Di panggung karier, kepemimpinan, dan cara kamu ingin dikenal dunia, doronganmu',
    kind: 'Angular',
    intensityNote: 'House 10 adalah Angular House (puncak Midheaven), sangat menonjol dalam menentukan arah karier dan reputasimu.',
  },
  11: {
    shortDomain: 'Komunitas & Visi',
    inYourLife: 'lingkar pertemanan, komunitas sefrekuensi, kolaborasi, dan cita-cita jangka panjangmu',
    howYouNavigate: 'Dalam pertemanan, jejaring sosial, dan merancang masa depan bersama, kamu cenderung',
    kind: 'Succedent',
    intensityNote: 'House 11 adalah Succedent House. Menghubungkan harapan pribadimu dengan lingkungan sosial yang mendukung.',
  },
  12: {
    shortDomain: 'Bawah Sadar & Pemulihan',
    inYourLife: 'ruang sunyi batin, intuisi mendalam, pola bawah sadar, dan cara kamu melepaskan beban lama',
    howYouNavigate: 'Di sisi terdalam batin yang jarang terlihat orang lain, cara jiwamu memulihkan diri',
    kind: 'Cadent',
    intensityNote: 'House 12 adalah Cadent House, bekerja halus lewat intuisi, refleksi sunyi, dan proses pelepasan batin.',
  },
};
