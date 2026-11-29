import type { Language, QuizQuestion } from '../types/literacy';
import { EXTRA_QUIZ_QUESTIONS_ID } from './i18n/kuisTambahan';
import { ETHICS_QUIZ_QUESTIONS_ID } from './i18n/kuisEtika';
import { QUIZ_QUESTIONS_EN } from './i18n/kuisEn';

/**
 * Bank 90 soal kuis literasi digital:
 * - 40 soal bersumber langsung dari 10 Artikel (4 soal berbeda per artikel)
 * - 30 soal bersumber langsung dari 10 Istilah di Kamus Literasi Digital (3 soal per istilah)
 * - 20 soal bersumber langsung dari halaman Etika Digital & Pancasila (5 Sila + Hak & Kewajiban)
 * Setiap sesi kuis mengacak 20 soal tanpa mengulang soal sesi sebelumnya.
 */
const BASE_QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // ARTIKEL 01: 4 Pilar Literasi Digital & Pesan Berantai (3 soal)
  // =========================================================================
  {
    id: 'q-art01-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Artikel 01 · 4 Pilar & Anti-Hoaks',
    topic: '4 Pilar Literasi Digital',
    question:
      'Dalam kurikulum Kemkomdigi dan Siberkreasi, apa kepanjangan 4 pilar literasi digital yang disingkat CABE?',
    options: [
      { id: 'a', label: 'Cakap, Aman, Budaya, dan Etis bermedia digital' },
      { id: 'b', label: 'Cepat, Aktif, Bebas, dan Efisien bermedia digital' },
      { id: 'c', label: 'Cerdas, Aksesibel, Bisnis, dan Ekonomi digital' },
      { id: 'd', label: 'Cermat, Akurat, Berani, dan Ekspresif di internet' },
    ],
    correctOptionId: 'a',
    explanation:
      'Empat pilar literasi digital nasional (CABE) terdiri dari Cakap Bermedia Digital (Digital Skills), Aman Bermedia Digital (Digital Safety), Budaya Bermedia Digital (Digital Culture), dan Etis Bermedia Digital (Digital Ethics).',
  },
  {
    id: 'q-art01-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Artikel 01 · 4 Pilar & Anti-Hoaks',
    topic: 'Pesan Berantai Hoaks',
    question:
      'Sebuah pesan WhatsApp di grup kelas berbunyi: "INFO A1! Segera sebarkan ke 10 grup sebelum dihapus!" tanpa tanggal dan sumber resmi. Apa tindakan paling tepat?',
    options: [
      {
        id: 'a',
        label:
          'Menahan penyebaran dan mengecek kebenarannya dulu di kanal resmi atau TurnBackHoax.id',
      },
      {
        id: 'b',
        label:
          'Langsung meneruskan ke grup angkatan lain sambil menulis "tidak tahu benar atau tidak"',
      },
      {
        id: 'c',
        label:
          'Menganggap pesan tersebut benar karena mencantumkan tulisan "INFO A1"',
      },
      {
        id: 'd',
        label:
          'Mengklik semua tautan di dalam pesan untuk melihat reaksi pengirimnya',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Kalimat desakan agar cepat menyebarkan tanpa tanggal dan sumber jelas adalah ciri klasik pesan berantai hoaks. Menahan diri dan memverifikasi di TurnBackHoax.id atau kanal resmi membantu memutus rantai hoaks.',
  },
  {
    id: 'q-art01-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Artikel 01 · 4 Pilar & Anti-Hoaks',
    topic: 'Pesan Berantai',
    question:
      'Benar atau Salah: Pesan berantai yang sudah diteruskan berkali-kali oleh banyak teman di grup kampus pasti sudah terbukti kebenarannya.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Jumlah penerusan pesan sama sekali tidak membuktikan kebenaran isi informasi. Hoaks justru sering menyebar sangat cepat di grup karena banyak orang meneruskannya tanpa menyaring lebih dulu.',
  },

  // =========================================================================
  // ARTIKEL 02: Teknik Cek Fakta Profesional (3 soal)
  // =========================================================================
  {
    id: 'q-art02-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Artikel 02 · Cek Fakta & Verifikasi',
    topic: 'Verifikasi Visual',
    question:
      'Kamu melihat foto bencana viral yang diklaim baru terjadi hari ini, tetapi terasa janggal. Cara paling efektif melacak asal dan waktu terbit foto tersebut adalah...',
    options: [
      {
        id: 'a',
        label:
          'Menggunakan fitur reverse image search seperti Google Lens atau Yandex Images',
      },
      {
        id: 'b',
        label: 'Melihat jumlah tanda suka (like) dan komentar pada unggahan tersebut',
      },
      {
        id: 'c',
        label: 'Memperbesar foto lalu langsung membagikannya untuk bertanya di story',
      },
      {
        id: 'd',
        label: 'Percaya begitu saja asalkan kualitas fotonya terlihat tajam',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Reverse image search (pencarian gambar terbalik) membantu menemukan kapan dan di mana sebuah foto pertama kali dipublikasikan sehingga kita dapat mendeteksi foto lama yang dipakai di luar konteks (false context).',
  },
  {
    id: 'q-art02-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Artikel 02 · Cek Fakta & Verifikasi',
    topic: 'Lateral Reading',
    question:
      'Dalam teknik cek fakta jurnalis, apa yang dimaksud dengan membaca menyamping (lateral reading)?',
    options: [
      {
        id: 'a',
        label:
          'Membuka tab baru untuk membandingkan klaim berita di beberapa media kredibel dan portal cek fakta',
      },
      {
        id: 'b',
        label: 'Membaca layar ponsel dalam posisi miring (landscape) agar huruf lebih besar',
      },
      {
        id: 'c',
        label: 'Hanya membaca judul dan paragraf pertama dari satu situs yang sama',
      },
      {
        id: 'd',
        label: 'Membaca kolom komentar warganet sebelum membaca isi berita aslinya',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lateral reading berarti keluar sejenak dari halaman awal dan membuka tab baru untuk memeriksa reputasi situs serta membandingkan klaim di minimal dua media arus utama atau CekFakta.com.',
  },
  {
    id: 'q-art02-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Artikel 02 · Cek Fakta & Verifikasi',
    topic: 'Kredibilitas Media',
    question:
      'Benar atau Salah: Memeriksa halaman "Susunan Redaksi" dan "Tentang Kami" membantu memastikan apakah sebuah situs berita merupakan media pers yang bertanggung jawab.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Media pers yang kredibel dan terverifikasi Dewan Pers selalu transparan mencantumkan alamat kantor, susunan redaksi, dan kontak penanggung jawab yang dapat dihubungi.',
  },

  // =========================================================================
  // ARTIKEL 03: Echo Chamber & Filter Bubble (3 soal)
  // =========================================================================
  {
    id: 'q-art03-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Artikel 03 · Algoritma & Media Sosial',
    topic: 'Filter Bubble',
    question:
      'Apa penyebab utama terbentuknya "Filter Bubble" (gelembung filter) saat mahasiswa berselancar di media sosial atau mesin pencari?',
    options: [
      {
        id: 'a',
        label:
          'Algoritma platform menyaring konten secara otomatis berdasarkan riwayat klik, pencarian, dan interaksi pengguna',
      },
      {
        id: 'b',
        label: 'Koneksi internet kampus memblokir seluruh situs berita nasional',
      },
      {
        id: 'c',
        label: 'Pengguna memasang pelindung layar anti-gores pada ponselnya',
      },
      {
        id: 'd',
        label: 'Akun media sosial tidak pernah diperbarui ke versi terbaru',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Filter bubble terbentuk karena algoritma rekomendasi mempelajari riwayat klik, tontonan, dan suka pengguna, lalu terus menampilkan konten serupa sehingga membatasi paparan terhadap sudut pandang lain.',
  },
  {
    id: 'q-art03-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Artikel 03 · Algoritma & Media Sosial',
    topic: 'Saring Sebelum Sharing',
    question:
      'Tiga pertanyaan utama dalam prinsip "Saring Sebelum Sharing" sebelum menekan tombol bagikan adalah...',
    options: [
      { id: 'a', label: 'Apakah Benar, Bermanfaat, dan Aman bagi penerima?' },
      { id: 'b', label: 'Apakah Viral, Lucu, dan Banyak Dikomentari?' },
      { id: 'c', label: 'Apakah Pendek, Berwarna, dan Cepat Terkirim?' },
      { id: 'd', label: 'Apakah Gratis, Populer, dan Menambah Pengikut?' },
    ],
    correctOptionId: 'a',
    explanation:
      'Prinsip Saring Sebelum Sharing mengajak kita mengecek tiga hal sebelum berbagi: kebenarannya (Benar), kegunaannya (Bermanfaat), serta tidak melanggar privasi atau merugikan orang lain (Aman).',
  },
  {
    id: 'q-art03-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Artikel 03 · Algoritma & Media Sosial',
    topic: 'Bias Konfirmasi',
    question:
      'Benar atau Salah: Jika suatu kabar terasa sangat cocok dengan pendapat pribadi kita, kita tetap wajib memeriksa buktinya karena risiko bias konfirmasi.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Bias konfirmasi membuat otak manusia cenderung langsung mempercayai kabar yang sesuai keyakinan pribadi. Justru saat kabar terasa "cocok sekali", kita harus ekstra teliti mengecek faktanya.',
  },

  // =========================================================================
  // ARTIKEL 04: Phishing, APK & Social Engineering (3 soal)
  // =========================================================================
  {
    id: 'q-art04-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Artikel 04 · Keamanan Siber',
    topic: 'Jebakan File APK',
    question:
      'Nomor tak dikenal mengirim file bernama "Undangan_Resmi.apk" lewat WhatsApp dan memintamu segera membukanya. Apa bahaya terbesar jika file .apk tersebut dipasang?',
    options: [
      {
        id: 'a',
        label:
          'Aplikasi berbahaya dapat menyadap SMS termasuk kode OTP perbankan dan mengambil alih akun',
      },
      {
        id: 'b',
        label: 'Wallpaper ponsel otomatis berubah menjadi foto undangan',
      },
      {
        id: 'c',
        label: 'File tersebut hanya memperbesar ukuran huruf di WhatsApp',
      },
      {
        id: 'd',
        label: 'Tidak berbahaya selama nama filenya bertuliskan "Resmi"',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'BSSN dan Kemkomdigi kerap memperingatkan modus phishing file .apk (seperti undangan atau resi palsu) yang menyisipkan malware pencuri SMS dan kode OTP untuk membobol akun keuangan serta media sosial.',
  },
  {
    id: 'q-art04-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Artikel 04 · Keamanan Siber',
    topic: 'Typosquatting URL',
    question:
      'Saat menerima email mendesak yang meminta login ulang akun kampus, hal pertama yang wajib diperiksa sebelum mengetik kata sandi adalah...',
    options: [
      {
        id: 'a',
        label: 'Keaslian ejaan alamat domain (URL) dan saluran resmi kampus',
      },
      {
        id: 'b',
        label: 'Apakah email tersebut memakai logo berwarna biru yang rapi',
      },
      {
        id: 'c',
        label: 'Seberapa panjang isi kalimat ancaman pada email tersebut',
      },
      {
        id: 'd',
        label: 'Apakah ada tombol login berukuran besar di bagian tengah',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pelaku phishing sering menggunakan teknik typosquatting (ejaan domain mirip situs resmi) sambil meniru logo asli. Selalu periksa URL secara teliti atau buka portal resmi langsung dari peramban.',
  },
  {
    id: 'q-art04-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Artikel 04 · Keamanan Siber',
    topic: 'Kode OTP',
    question:
      'Benar atau Salah: Petugas resmi bank atau admin IT kampus berhak meminta kode OTP milikmu lewat telepon demi mempercepat pemulihan akun.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Pihak resmi bank, instansi pemerintah, maupun admin kampus tidak pernah meminta kata sandi, PIN, atau kode OTP pengguna. Permintaan semacam itu adalah indikasi kuat penipuan phishing atau social engineering.',
  },

  // =========================================================================
  // ARTIKEL 05: Privasi Data Pribadi & UU PDP (3 soal)
  // =========================================================================
  {
    id: 'q-art05-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Artikel 05 · Privasi & Hukum Data',
    topic: 'UU PDP No. 27 Tahun 2022',
    question:
      'Menurut UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), manakah yang termasuk "Data Pribadi yang Bersifat Spesifik"?',
    options: [
      {
        id: 'a',
        label: 'Data kesehatan, data biometrik, dan data keuangan pribadi',
      },
      {
        id: 'b',
        label: 'Warna kesukaan, hobi olahraga, dan judul film favorit',
      },
      {
        id: 'c',
        label: 'Nama fakultas, jadwal libur nasional, dan nama mata kuliah',
      },
      {
        id: 'd',
        label: 'Jumlah pengikut media sosial dan daftar lagu publik',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'UU PDP membedakan data pribadi umum (seperti nama lengkap) dengan data pribadi spesifik yang berdampak risiko lebih tinggi bila bocor, yakni data kesehatan, biometrik, genetika, catatan kejahatan, dan data keuangan pribadi.',
  },
  {
    id: 'q-art05-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Artikel 05 · Privasi & Hukum Data',
    topic: 'Jejak Digital Aktif vs Pasif',
    question:
      'Manakah contoh "jejak digital pasif" yang terekam secara otomatis saat seseorang menggunakan internet?',
    options: [
      { id: 'a', label: 'Alamat IP, cookies peramban, dan riwayat pencarian otomatis' },
      { id: 'b', label: 'Foto wisuda yang sengaja diunggah di feed Instagram' },
      { id: 'c', label: 'Komentar opini yang diketik sendiri di kolom berita' },
      { id: 'd', label: 'Tugas esai yang dikirimkan ke dosen melalui email' },
    ],
    correctOptionId: 'a',
    explanation:
      'Jejak digital aktif berasal dari data yang sengaja kita unggah atau ketik, sedangkan jejak digital pasif terekam otomatis oleh sistem dan situs web, seperti alamat IP, cookies, dan log lokasi.',
  },
  {
    id: 'q-art05-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Artikel 05 · Privasi & Hukum Data',
    topic: 'Oversharing',
    question:
      'Benar atau Salah: Mengunggah foto KTP, KTM, atau boarding pass tiket pesawat ke media sosial publik aman dilakukan selama langsung dihapus 10 menit kemudian.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Konten yang sempat tampil di ruang publik dapat langsung ditangkap layar (screenshot) atau disimpan pihak tidak bertanggung jawab dalam hitungan detik untuk pencurian identitas.',
  },

  // =========================================================================
  // ARTIKEL 06: Cyberbullying, Doxing & KBGO (3 soal)
  // =========================================================================
  {
    id: 'q-art06-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Artikel 06 · Anti-Perundungan',
    topic: 'Penanganan Cyberbullying',
    question:
      'Jika seorang mahasiswa mengalami cyberbullying berulang dari akun anonim di media sosial, urutan langkah paling bijak menurut panduan UNICEF dan SAFEnet adalah...',
    options: [
      {
        id: 'a',
        label:
          'Simpan tangkapan layar bukti beserta tautan akun, tidak membalas makian, lalu blokir dan laporkan',
      },
      {
        id: 'b',
        label:
          'Membalas dengan hinaan lebih keras lalu menyebarkan alamat rumah pelaku',
      },
      {
        id: 'c',
        label: 'Langsung menghapus semua bukti pesan tanpa menyimpannya dulu',
      },
      {
        id: 'd',
        label: 'Membuat banyak akun palsu baru untuk menyerang balik setiap hari',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Menyimpan bukti lengkap (tangkapan layar, URL akun, dan waktu kejadian) sebelum memblokir serta melaporkan pelaku sangat penting apabila kasus perlu ditindaklanjuti ke pihak kampus atau lembaga pendamping.',
  },
  {
    id: 'q-art06-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Artikel 06 · Anti-Perundungan',
    topic: 'Peran Saksi Digital',
    question:
      'Saat melihat sebuah meme atau unggahan yang mempermalukan salah satu teman angkatan di grup chat, sikap warga digital yang tepat adalah...',
    options: [
      {
        id: 'a',
        label:
          'Menolak ikut menertawakan atau meneruskannya, serta memberi dukungan kepada korban',
      },
      {
        id: 'b',
        label: 'Ikut mengirim stiker tertawa agar tidak dianggap kaku di grup',
      },
      {
        id: 'c',
        label: 'Meneruskan unggahan tersebut ke grup lain supaya makin banyak yang tahu',
      },
      {
        id: 'd',
        label: 'Menyalahkan korban karena tidak langsung menutup akun media sosialnya',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Perundungan siber meluas karena efek penonton yang ikut menyebarkan atau menertawakan. Menolak meneruskan konten perundungan dan mendukung korban adalah langkah nyata memutus rantai cyberbullying.',
  },
  {
    id: 'q-art06-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Artikel 06 · Anti-Perundungan',
    topic: 'Karakteristik Cyberbullying',
    question:
      'Benar atau Salah: Berbeda dari perundungan tatap muka, dampak cyberbullying bisa berlangsung 24 jam karena unggahan digital dapat terus diakses dan disebar ulang.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. UNICEF Indonesia menegaskan bahwa sifat ruang digital yang selalu aktif membuat serangan cyberbullying sulit dihindari korban dan meninggalkan jejak yang melukai kesehatan mental bila tidak segera dihentikan.',
  },

  // =========================================================================
  // ARTIKEL 07: Deepfake & Manipulasi AI (3 soal)
  // =========================================================================
  {
    id: 'q-art07-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Artikel 07 · AI & Manipulasi Media',
    topic: 'Deteksi Visual Deepfake',
    question:
      'Manakah petunjuk visual atau audio yang sering mengindikasikan sebuah video tokoh publik merupakan hasil manipulasi Deepfake AI?',
    options: [
      {
        id: 'a',
        label:
          'Gerak bibir kurang sinkron dengan suara, kedipan mata kaku, dan tepian wajah tampak buram saat menoleh',
      },
      {
        id: 'b',
        label: 'Video berdurasi lebih dari lima menit dan memiliki teks takarir (subtitle)',
      },
      {
        id: 'c',
        label: 'Pembicara memakai pakaian formal di dalam ruangan terang',
      },
      {
        id: 'd',
        label: 'Video diunggah melalui saluran berita televisi resmi terverifikasi',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Konten deepfake kerap meninggalkan artefak visual dan audio seperti ketidaksinkronan gerak bibir, kedipan mata yang tidak alami, pencahayaan wajah janggal, serta intonasi suara datar tanpa jeda napas wajar.',
  },
  {
    id: 'q-art07-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Artikel 07 · AI & Manipulasi Media',
    topic: 'Penipuan Kloning Suara AI',
    question:
      'Kamu menerima panggilan dari nomor tak dikenal dengan suara yang terdengar persis seperti orang tuamu dan mendesak minta transfer uang darurat. Apa langkah teraman?',
    options: [
      {
        id: 'a',
        label:
          'Tutup panggilan dulu, lalu hubungi balik nomor asli orang tua atau tanyakan hal pribadi yang hanya kalian tahu',
      },
      {
        id: 'b',
        label: 'Segera mentransfer uang ke rekening baru yang disebutkan penelepon',
      },
      {
        id: 'c',
        label: 'Meminta penelepon mengirim foto KTP lewat chat yang sama tanpa cek balik',
      },
      {
        id: 'd',
        label: 'Percaya sepenuhnya karena suara yang terdengar sangat mirip',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Modus voice cloning AI mampu meniru suara kerabat hanya dari cuplikan audio singkat. Verifikasi lintas kanal dengan menelepon balik nomor asli atau menanyakan pertanyaan rahasia keluarga adalah pertahanan terbaik.',
  },
  {
    id: 'q-art07-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Artikel 07 · AI & Manipulasi Media',
    topic: 'Verifikasi Video AI',
    question:
      'Benar atau Salah: Jika melihat video wajah dan suara tokoh terkenal mempromosikan investasi cepat kaya di media sosial, artinya promosi itu pasti asli dari tokoh tersebut.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Video promosi investasi ilegal atau judi daring yang mencatut tokoh publik merupakan salah satu penyalahgunaan deepfake paling marak yang sering diklarifikasi oleh CekFakta.com dan TurnBackHoax.id.',
  },

  // =========================================================================
  // ARTIKEL 08: Kata Sandi Kuat & 2FA (3 soal)
  // =========================================================================
  {
    id: 'q-art08-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Artikel 08 · Keamanan Akun',
    topic: 'Credential Stuffing',
    question:
      'Mengapa memakai satu kata sandi yang sama di email kampus, media sosial, dan akun belanja daring sangat berisiko?',
    options: [
      {
        id: 'a',
        label:
          'Jika satu situs bocor, peretas dapat langsung mencoba email dan sandi yang sama di akun lainnya (credential stuffing)',
      },
      {
        id: 'b',
        label: 'Browser akan otomatis menghapus semua akun yang sandinya sama',
      },
      {
        id: 'c',
        label: 'Kecepatan koneksi internet menjadi melambat saat login',
      },
      {
        id: 'd',
        label: 'Kata sandi yang sama membuat baterai ponsel cepat habis',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Teknik credential stuffing memanfaatkan kebiasaan pengguna memakai ulang kata sandi. Sekali data dari satu aplikasi bocor, seluruh akun lain dengan sandi sama ikut terancam diambil alih.',
  },
  {
    id: 'q-art08-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Artikel 08 · Keamanan Akun',
    topic: 'Metode 2FA Terbaik',
    question:
      'Mengapa aplikasi autentikator (seperti Google Authenticator) umumnya dinilai lebih aman sebagai 2FA dibanding kode OTP lewat SMS biasa?',
    options: [
      {
        id: 'a',
        label:
          'Kode dibuat langsung di perangkat sehingga lebih terlindungi dari risiko penyadapan SMS dan pembajakan kartu SIM (SIM swap)',
      },
      {
        id: 'b',
        label: 'Aplikasi autentikator membuat akun tidak membutuhkan kata sandi lagi',
      },
      {
        id: 'c',
        label: 'Kode di aplikasi autentikator selalu sama setiap hari sehingga mudah dihafal',
      },
      {
        id: 'd',
        label: 'Kode autentikator otomatis dibagikan ke seluruh kontak darurat',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Aplikasi autentikator menghasilkan kode sementara (TOTP) yang berubah setiap 30 detik secara lokal di perangkat, sehingga jauh lebih kebal terhadap serangan SIM swap maupun penyadapan SMS oleh malware .apk.',
  },
  {
    id: 'q-art08-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Artikel 08 · Keamanan Akun',
    topic: 'Frasa Sandi (Passphrase)',
    question:
      'Benar atau Salah: Menggunakan frasa sandi (passphrase) sepanjang minimal 12 karakter yang memadukan kata acak, angka, dan simbol lebih kuat dibanding kata sandi pendek berbasis tanggal lahir.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Panjang dan keacakan kombinasi karakter membuat frasa sandi jauh lebih sulit ditembus serangan brute-force sekaligus tetap lebih mudah diingat oleh pemilik akun.',
  },

  // =========================================================================
  // ARTIKEL 09: Misinformasi, Disinformasi, Malinformasi & Clickbait (3 soal)
  // =========================================================================
  {
    id: 'q-art09-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Artikel 09 · Literasi Informasi',
    topic: 'Kategori UNESCO',
    question:
      'Seseorang membocorkan foto dan catatan medis asli milik orang lain ke media sosial dengan sengaja untuk menjatuhkan reputasinya. Menurut klasifikasi UNESCO, ini disebut...',
    options: [
      { id: 'a', label: 'Malinformasi' },
      { id: 'b', label: 'Misinformasi' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Malinformasi adalah informasi yang sebenarnya berbasis fakta, tetapi sengaja disebarluaskan di luar konteks atau tanpa izin dengan niat jahat untuk merugikan dan merusak reputasi pihak tertentu.',
  },
  {
    id: 'q-art09-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Artikel 09 · Literasi Informasi',
    topic: 'Misinformasi vs Disinformasi',
    question:
      'Apa perbedaan paling mendasar antara Misinformasi dan Disinformasi menurut panduan literasi informasi UNESCO?',
    options: [
      {
        id: 'a',
        label:
          'Misinformasi disebarkan tanpa niat menipu (karena salah paham), sedangkan disinformasi sengaja dibuat palsu untuk menyesatkan',
      },
      {
        id: 'b',
        label:
          'Misinformasi hanya berbentuk gambar, sedangkan disinformasi hanya berbentuk teks',
      },
      {
        id: 'c',
        label:
          'Misinformasi selalu benar secara fakta, sedangkan disinformasi selalu berasal dari luar negeri',
      },
      {
        id: 'd',
        label: 'Keduanya memiliki arti yang persis sama tanpa perbedaan niat',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Keduanya sama-sama memuat informasi keliru, tetapi perbedaannya terletak pada niat: misinformasi terjadi tanpa kesengajaan menipu, sementara disinformasi sengaja direkayasa dan disebarkan demi menyesatkan publik.',
  },
  {
    id: 'q-art09-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Artikel 09 · Literasi Informasi',
    topic: 'Jebakan Clickbait',
    question:
      'Benar atau Salah: Judul berita yang berlebihan dan menggantung seperti "MAHASISWA WAJIB TAHU! Nomor 4 Bikin Kaget!" merupakan pola clickbait untuk memancing klik.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Clickbait memanfaatkan huruf kapital berlebihan, sensasionalisme, dan rasa penasaran yang menggantung agar pengguna mengeklik tautan demi trafik iklan meski isi beritanya biasa saja.',
  },

  // =========================================================================
  // ARTIKEL 10: Etika Sitasi, Hak Cipta Digital & Plagiarisme (3 soal)
  // =========================================================================
  {
    id: 'q-art10-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Artikel 10 · Etika Akademik & HKI',
    topic: 'UU Hak Cipta No. 28 Tahun 2014',
    question:
      'Dalam UU Nomor 28 Tahun 2014 tentang Hak Cipta, hak yang melekat secara abadi pada pencipta agar namanya tetap dicantumkan pada karyanya disebut...',
    options: [
      { id: 'a', label: 'Hak Moral' },
      { id: 'b', label: 'Hak Ekonomi' },
      { id: 'c', label: 'Hak Siar Komersial' },
      { id: 'd', label: 'Hak Distribusi Bebas' },
    ],
    correctOptionId: 'a',
    explanation:
      'UU Hak Cipta melindungi dua hak utama: Hak Moral (pengakuan nama pencipta dan keutuhan karya yang melekat abadi) serta Hak Ekonomi (hak memperoleh manfaat ekonomi atas ciptaan).',
  },
  {
    id: 'q-art10-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Artikel 10 · Etika Akademik & HKI',
    topic: 'Pencegahan Plagiarisme',
    question:
      'Saat mengerjakan makalah kuliah, cara yang benar dan bebas plagiarisme ketika memakai gagasan dari sebuah jurnal daring adalah...',
    options: [
      {
        id: 'a',
        label:
          'Memahami isinya, memparafrase dengan bahasa sendiri secara utuh, dan mencantumkan sitasi serta daftar pustaka lengkap',
      },
      {
        id: 'b',
        label:
          'Menyalin paragraf lalu hanya mengganti 2–3 kata dengan sinonim tanpa menulis sumber',
      },
      {
        id: 'c',
        label:
          'Menyalin seluruh teks dari blog gratis karena tersedia bebas di internet',
      },
      {
        id: 'd',
        label: 'Menghapus nama penulis asli supaya tulisan terlihat lebih ringkas',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sesuai Permendiknas No. 17 Tahun 2010 dan etika akademik, sekadar mengganti sinonim tanpa menyebut rujukan tetap termasuk plagiarisme. Parafrase utuh disertai sitasi yang jelas adalah standar yang benar.',
  },
  {
    id: 'q-art10-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Artikel 10 · Etika Akademik & HKI',
    topic: 'Hak Cipta Otomatis',
    question:
      'Benar atau Salah: Foto, artikel, atau kode program yang beredar bebas di mesin pencari otomatis menjadi milik umum sehingga boleh dipakai ulang tanpa memerhatikan lisensi.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Berdasarkan prinsip deklaratif UU No. 28 Tahun 2014, hak cipta timbul secara otomatis sejak karya diwujudkan. Selalu periksa lisensi (seperti Creative Commons) dan cantumkan atribusi penciptanya.',
  },

  // =========================================================================
  // KAMUS ISTILAH LITERASI DIGITAL (10 soal — 1 soal per istilah)
  // =========================================================================
  {
    id: 'q-term-phishing',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Kamus Istilah · Phishing',
    topic: 'Istilah Phishing',
    question:
      'Penipuan dengan menyamar sebagai pihak tepercaya melalui tautan situs tiruan untuk mencuri kata sandi, PIN, atau kode OTP dikenal dengan istilah...',
    options: [
      { id: 'a', label: 'Phishing' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Phishing adalah teknik pengelabuan digital di mana pelaku menyamar sebagai instansi atau pihak tepercaya (seperti kampus atau bank) agar korban memasukkan data sensitif ke situs palsu.',
  },
  {
    id: 'q-term-doxing',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Kamus Istilah · Doxing',
    topic: 'Istilah Doxing',
    question:
      'Saat terjadi perdebatan di media sosial, sebuah akun mengunggah nomor ponsel pribadi dan alamat rumah mahasiswa lain tanpa izin untuk mengintimidasi. Tindakan ini disebut...',
    options: [
      { id: 'a', label: 'Doxing' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: '2FA (Autentikasi Dua Faktor)' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'Doxing adalah tindakan menyebarkan data pribadi seseorang ke ruang publik tanpa izin dengan tujuan mengintimidasi, menyerang, atau mempermalukan korban.',
  },
  {
    id: 'q-term-echo-chamber',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Kamus Istilah · Echo Chamber',
    topic: 'Istilah Echo Chamber',
    question:
      'Lingkungan informasi di media sosial yang terus menguatkan pendapat sendiri sehingga pandangan atau fakta pembanding hampir tidak pernah terdengar disebut...',
    options: [
      { id: 'a', label: 'Echo Chamber' },
      { id: 'b', label: 'Social Engineering' },
      { id: 'c', label: 'Phishing' },
      { id: 'd', label: 'Jejak Digital' },
    ],
    correctOptionId: 'a',
    explanation:
      'Echo Chamber (ruang gema) terjadi ketika seseorang hanya berinteraksi dengan pandangan serupa sehingga opini pribadi terus dipantulkan kembali dan koreksi fakta sulit masuk.',
  },
  {
    id: 'q-term-clickbait',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Kamus Istilah · Clickbait',
    topic: 'Istilah Clickbait',
    question:
      'Sebuah tautan memakai judul sensasional "Aturan Kuliah Berubah Besok!" padahal isinya hanya pengumuman libur biasa atau iklan produk. Teknik judul ini disebut...',
    options: [
      { id: 'a', label: 'Clickbait' },
      { id: 'b', label: 'Deepfake' },
      { id: 'c', label: 'Doxing' },
      { id: 'd', label: '2FA' },
    ],
    correctOptionId: 'a',
    explanation:
      'Clickbait adalah penggunaan judul atau gambar pratinjau yang berlebihan dan menggantung semata-mata untuk memancing klik pengguna meskipun isinya tidak sebanding.',
  },
  {
    id: 'q-term-deepfake',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Kamus Istilah · Deepfake',
    topic: 'Istilah Deepfake',
    question:
      'Konten video, foto, atau suara tiruan yang direkayasa dengan kecerdasan buatan (AI) agar tampak seolah tokoh asli berbicara atau bertindak demikian disebut...',
    options: [
      { id: 'a', label: 'Deepfake' },
      { id: 'b', label: 'Jejak Digital' },
      { id: 'c', label: 'Echo Chamber' },
      { id: 'd', label: 'Cyberbullying' },
    ],
    correctOptionId: 'a',
    explanation:
      'Deepfake memanfaatkan teknologi kecerdasan buatan untuk memanipulasi wajah atau suara sehingga menyerupai tokoh asli dan sering dipakai dalam disinformasi atau penipuan.',
  },
  {
    id: 'q-term-cyberbullying',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Kamus Istilah · Cyberbullying',
    topic: 'Istilah Cyberbullying',
    question:
      'Perundungan yang dilakukan secara berulang melalui media sosial, komentar penghinaan fisik, atau meme yang mempermalukan korban di grup daring disebut...',
    options: [
      { id: 'a', label: 'Cyberbullying' },
      { id: 'b', label: 'Phishing' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Misinformasi' },
    ],
    correctOptionId: 'a',
    explanation:
      'Cyberbullying adalah bentuk perundungan berulang menggunakan perangkat dan platform digital untuk menakuti, mempermalukan, atau menyakiti korban secara psikologis.',
  },
  {
    id: 'q-term-jejak-digital',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Kamus Istilah · Jejak Digital',
    topic: 'Istilah Jejak Digital',
    question:
      'Komentar kasar yang pernah ditulis di forum publik bertahun-tahun lalu ternyata masih muncul saat perusahaan mencari nama pelamar magang. Hal ini merupakan contoh dampak dari...',
    options: [
      { id: 'a', label: 'Jejak Digital' },
      { id: 'b', label: '2FA (Autentikasi Dua Faktor)' },
      { id: 'c', label: 'Social Engineering' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'Jejak Digital adalah rekaman aktivitas dan data yang tertinggal setiap kali seseorang menggunakan internet, yang bisa bertahan lama dan memengaruhi reputasi akademik maupun karier.',
  },
  {
    id: 'q-term-2fa',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Kamus Istilah · 2FA',
    topic: 'Istilah 2FA',
    question:
      'Lapisan keamanan tambahan yang mewajibkan dua bukti identitas saat masuk ke akun—seperti kata sandi ditambah kode 6 digit dari aplikasi autentikator—disebut...',
    options: [
      { id: 'a', label: '2FA (Autentikasi Dua Faktor)' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Doxing' },
      { id: 'd', label: 'Clickbait' },
    ],
    correctOptionId: 'a',
    explanation:
      '2FA (Autentikasi Dua Faktor) melindungi akun agar tetap aman meskipun kata sandi utama bocor, karena pelaku tidak memiliki kode verifikasi kedua di perangkat pemilik akun.',
  },
  {
    id: 'q-term-misinfo-disinfo',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Kamus Istilah · Misinformasi vs Disinformasi',
    topic: 'Misinformasi vs Disinformasi',
    question:
      'Pelaku sengaja membuat pengumuman beasiswa kampus palsu demi mencuri data pribadi mahasiswa yang mendaftar. Perbuatan ini paling tepat dikategorikan sebagai...',
    options: [
      { id: 'a', label: 'Disinformasi' },
      { id: 'b', label: 'Misinformasi tanpa sengaja' },
      { id: 'c', label: 'Jejak Digital Pasif' },
      { id: 'd', label: 'Echo Chamber' },
    ],
    correctOptionId: 'a',
    explanation:
      'Disinformasi adalah informasi palsu yang sengaja dibuat dan disebarkan untuk menipu atau merugikan korban, berbeda dari misinformasi yang disebarkan tanpa niat jahat karena ketidaktahuan.',
  },
  {
    id: 'q-term-social-engineering',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Kamus Istilah · Social Engineering',
    topic: 'Istilah Social Engineering',
    question:
      'Teknik manipulasi psikologis—seperti berpura-pura panik mengaku petugas akademik agar korban segera membocorkan kode verifikasi—dikenal dengan istilah...',
    options: [
      { id: 'a', label: 'Social Engineering' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'Social Engineering (rekayasa sosial) mengeksploitasi emosi manusia seperti panik, takut, atau tergesa-gesa agar korban secara sukarela menyerahkan data rahasia tanpa sempat memverifikasi.',
  },
];

// Gabungan seluruh 90 soal kuis (40 artikel + 30 kamus istilah + 20 etika Pancasila)
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUIZ_QUESTIONS,
  ...EXTRA_QUIZ_QUESTIONS_ID,
  ...ETHICS_QUIZ_QUESTIONS_ID,
];

// Mengembalikan bank 90 soal sesuai bahasa aktif (Indonesia atau Inggris)
export function getQuizQuestions(language: Language): QuizQuestion[] {
  return language === 'en' ? QUIZ_QUESTIONS_EN : QUIZ_QUESTIONS;
}
