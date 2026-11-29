import type { QuizQuestion } from '../../types/literacy';

/**
 * 30 soal tambahan sehingga total bank soal menjadi 70 soal:
 * - 10 soal tambahan dari 10 Artikel (+1 per artikel -> total 4 soal/artikel)
 * - 20 soal tambahan dari 10 Istilah Kamus (+2 per istilah -> total 3 soal/istilah)
 */
export const EXTRA_QUIZ_QUESTIONS_ID: QuizQuestion[] = [
  // =========================================================================
  // TAMBAHAN ARTIKEL 01–10 (+1 soal baru tiap artikel)
  // =========================================================================
  {
    id: 'q-art01-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Artikel 01 · 4 Pilar & Anti-Hoaks',
    topic: 'Ciri Pesan Berantai Hoaks',
    question:
      'Menurut pola yang sering ditemukan TurnBackHoax.id, tanda paling umum pada pesan berantai hoaks yang mencatut lembaga resmi adalah...',
    options: [
      {
        id: 'a',
        label:
          'Tidak mencantumkan tanggal kejadian yang jelas, tanpa tautan rujukan resmi, dan memakai tanda seru berlebihan',
      },
      {
        id: 'b',
        label:
          'Mencantumkan tautan langsung ke situs resmi lembaga berdomain .go.id atau .ac.id',
      },
      {
        id: 'c',
        label: 'Menggunakan bahasa baku yang tenang tanpa desakan meneruskan pesan',
      },
      {
        id: 'd',
        label: 'Menyertakan kontak humas resmi yang bisa dihubungi untuk klarifikasi',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pesan berantai hoaks hampir selalu menghilangkan tanggal jelas dan tautan resmi agar sulit diverifikasi, lalu memakai tanda seru berlebihan untuk memicu reaksi emosional pembaca.',
  },
  {
    id: 'q-art02-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Artikel 02 · Cek Fakta & Verifikasi',
    topic: 'Konteks Keliru (False Context)',
    question:
      'Sebuah video banjir tahun 2018 diunggah ulang dengan keterangan "Banjir Besar Melanda Hari Ini!". Dalam pemeriksaan fakta, pola hoaks ini disebut...',
    options: [
      { id: 'a', label: 'Konteks yang keliru (False Context)' },
      { id: 'b', label: 'Baca menyamping (Lateral Reading)' },
      { id: 'c', label: 'Higienitas kata sandi' },
      { id: 'd', label: 'Hak moral pencipta' },
    ],
    correctOptionId: 'a',
    explanation:
      'False context terjadi ketika foto atau video peristiwa asli dari masa lalu diunggah ulang dengan narasi waktu atau lokasi yang dipelintir seolah baru saja terjadi.',
  },
  {
    id: 'q-art03-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Artikel 03 · Algoritma & Media Sosial',
    topic: 'Menjaga Objektivitas Daring',
    question:
      'Manakah langkah paling tepat bagi mahasiswa untuk keluar dari jebakan Filter Bubble dan Echo Chamber saat melakukan riset daring?',
    options: [
      {
        id: 'a',
        label:
          'Mengikuti sumber terverifikasi dari beragam sudut pandang dan sesekali memakai mode penyamaran saat mencari informasi',
      },
      {
        id: 'b',
        label:
          'Hanya mengikuti akun yang selalu setuju dengan pendapat pribadi agar tidak pernah melihat perbedaan',
      },
      {
        id: 'c',
        label:
          'Memblokir semua portal berita arus utama dan hanya membaca tangkapan layar dari grup chat',
      },
      {
        id: 'd',
        label: 'Meneruskan setiap unggahan viral agar algoritma semakin aktif',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sengaja membaca sumber kredibel yang beragam serta sesekali membersihkan riwayat pencarian atau memakai mode penyamaran membantu memecah kurasi sempit algoritma.',
  },
  {
    id: 'q-art04-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Artikel 04 · Keamanan Siber',
    topic: 'Respons Pesan Mencurigakan',
    question:
      'Jika kamu menerima pesan ancaman bahwa rekening bank atau akun kampusmu akan diblokir hari ini kecuali mengklik tautan tertentu, langkah terbaik adalah...',
    options: [
      {
        id: 'a',
        label:
          'Jangan klik tautannya; tutup pesan lalu konfirmasi secara mandiri melalui situs resmi atau call center resmi instansi',
      },
      {
        id: 'b',
        label:
          'Segera klik tautan lalu masukkan email dan kata sandi agar akun tidak terblokir',
      },
      {
        id: 'c',
        label: 'Balas pesan tersebut dengan mengirimkan foto KTM dan kode OTP',
      },
      {
        id: 'd',
        label: 'Teruskan tautannya ke grup kelas agar teman-teman ikut mencoba membuka',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Ancaman pemblokiran mendadak adalah taktik rekayasa sosial untuk memicu kepanikan. Menutup pesan dan mengecek langsung lewat kanal resmi secara mandiri adalah pertahanan paling aman.',
  },
  {
    id: 'q-art05-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Artikel 05 · Privasi & Hukum Data',
    topic: 'Hak Subjek Data UU PDP',
    question:
      'Berdasarkan UU Nomor 27 Tahun 2022 (UU PDP), manakah yang termasuk hak warga negara sebagai subjek data pribadi?',
    options: [
      {
        id: 'a',
        label:
          'Hak mengetahui tujuan pemrosesan data, memperbaiki data keliru, menarik persetujuan, dan meminta penghapusan data',
      },
      {
        id: 'b',
        label:
          'Hak menyebarkan foto KTP orang lain di media sosial selama sedang berselisih',
      },
      {
        id: 'c',
        label: 'Kewajiban menyetujui seluruh izin kamera dan lokasi pada semua aplikasi gratis',
      },
      {
        id: 'd',
        label: 'Larangan mengecek nama sendiri di mesin pencari',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'UU PDP secara tegas menjamin hak pemilik data untuk mengetahui tujuan pemrosesan, melengkapi/memperbaiki data yang salah, menarik kembali persetujuan, dan meminta penghapusan data pribadi.',
  },
  {
    id: 'q-art06-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Artikel 06 · Anti-Perundungan',
    topic: 'Penanganan Kekerasan Digital (KBGO)',
    question:
      'Mengapa menyimpan tangkapan layar lengkap beserta URL akun pelaku dan waktu kejadian sangat penting saat mengalami cyberbullying atau doxing?',
    options: [
      {
        id: 'a',
        label:
          'Sebagai alat bukti dokumentasi yang sah apabila kasus perlu dilaporkan ke platform, pihak kampus, atau lembaga pendamping seperti SAFEnet',
      },
      {
        id: 'b',
        label: 'Supaya bisa diunggah balik untuk mempermalukan keluarga pelaku',
      },
      {
        id: 'c',
        label: 'Agar bisa dibuat meme balasan di grup angkatan',
      },
      {
        id: 'd',
        label: 'Tidak diperlukan karena pelaku pasti akan menghapus akunnya sendiri',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Dokumentasi bukti yang rapi (screenshot, tautan profil, dan waktu kejadian) sangat krusial sebelum memblokir pelaku karena pelaku sering menghapus komentarnya saat mulai dilaporkan.',
  },
  {
    id: 'q-art07-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Artikel 07 · AI & Manipulasi Media',
    topic: 'Verifikasi Lintas Kanal',
    question:
      'Kamu melihat potongan video pendek seorang pejabat universitas mengumumkan pembagian uang tunai lewat tautan mencurigakan. Cara verifikasi paling tepat adalah...',
    options: [
      {
        id: 'a',
        label:
          'Mengecek situs resmi kampus, akun media sosial terverifikasi, atau portal CekFakta.com',
      },
      {
        id: 'b',
        label: 'Langsung mengisi nomor rekening pada tautan di kolom komentar video',
      },
      {
        id: 'c',
        label: 'Menyebarkan video itu dulu ke teman kelas sebelum mengecek kebenarannya',
      },
      {
        id: 'd',
        label: 'Mempercayainya hanya karena wajah dan suaranya terdengar sangat mirip',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Video deepfake sering memanfaatkan figur berwenang untuk memancing korban mengeklik tautan penipuan. Verifikasi melalui kanal resmi institusi dan portal periksa fakta selalu menjadi langkah wajib.',
  },
  {
    id: 'q-art08-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Artikel 08 · Keamanan Akun',
    topic: 'Kode Pemulihan (Backup Codes)',
    question:
      'Apa fungsi utama menyimpan kode cadangan (backup codes) saat mengaktifkan 2FA di aplikasi autentikator?',
    options: [
      {
        id: 'a',
        label:
          'Menjadi akses pemulihan darurat agar pemilik akun tetap bisa masuk jika ponsel hilang atau rusak',
      },
      {
        id: 'b',
        label: 'Untuk dibagikan kepada teman agar bisa ikut membuka email saat sibuk',
      },
      {
        id: 'c',
        label: 'Sebagai pengganti permanen kata sandi utama agar tidak perlu mengingat sandi',
      },
      {
        id: 'd',
        label: 'Untuk mempercepat unduhan file di portal kampus',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Backup codes disimpan secara aman di luar ponsel agar pemilik akun tidak terkunci keluar apabila perangkat aplikasi autentikatornya hilang, rusak, atau direset.',
  },
  {
    id: 'q-art09-4',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Artikel 09 · Literasi Informasi',
    topic: 'Perbedaan Malinformasi',
    question:
      'Benar atau Salah: Malinformasi tetap tergolong berbahaya meskipun berasal dari fakta asli, karena sengaja dibocorkan tanpa izin atau di luar konteks untuk merugikan orang lain.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Menurut klasifikasi UNESCO, malinformasi berbasis fakta nyata yang dipelintir atau dibocorkan dengan niat jahat—misalnya menyebarkan data privat untuk menjatuhkan reputasi seseorang.',
  },
  {
    id: 'q-art10-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Artikel 10 · Etika Akademik & HKI',
    topic: 'Lisensi Creative Commons',
    question:
      'Jika mahasiswa memakai foto atau ilustrasi berlisensi terbuka Creative Commons (CC-BY) untuk presentasi tugas, kewajiban utama yang tetap harus dipatuhi adalah...',
    options: [
      {
        id: 'a',
        label: 'Mencantumkan atribusi atau kredit nama pencipta dan sumber lisensinya',
      },
      {
        id: 'b',
        label: 'Mengklaim gambar tersebut sebagai hasil buatan sendiri di halaman sampul',
      },
      {
        id: 'c',
        label: 'Menghapus tanda air (watermark) dan memotong nama pembuatnya',
      },
      {
        id: 'd',
        label: 'Tidak perlu menulis sumber apa pun karena lisensinya gratis',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lisensi Creative Commons CC-BY mengizinkan pemakaian ulang secara sah, tetapi tetap mewajibkan atribusi (penyebutan nama pencipta dan sumber) sebagai bentuk penghormatan hak moral.',
  },

  // =========================================================================
  // TAMBAHAN KAMUS ISTILAH (+2 soal baru tiap istilah -> total 3 soal/istilah)
  // =========================================================================
  // 1. Phishing (+2)
  {
    id: 'q-term-phishing-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Kamus Istilah · Phishing',
    topic: 'Jenis Phishing (Smishing & Vishing)',
    question:
      'Dalam ragam serangan phishing, penipuan yang dilakukan lewat pesan teks SMS/WhatsApp disebut Smishing, sedangkan penipuan lewat panggilan telepon disebut...',
    options: [
      { id: 'a', label: 'Vishing (Voice Phishing)' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: 'Filter Bubble' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Vishing (Voice Phishing) memanfaatkan panggilan telepon di mana pelaku menyamar sebagai petugas bank, operator, atau admin akademik untuk memancing korban membacakan kode OTP.',
  },
  {
    id: 'q-term-phishing-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Kamus Istilah · Phishing',
    topic: 'Spear Phishing',
    question:
      'Berbeda dari email phishing massal yang dikirim acak, serangan phishing yang dirancang khusus memakai nama asli, jabatan, atau detail akademik satu target tertentu disebut...',
    options: [
      { id: 'a', label: 'Spear Phishing' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Passphrase' },
      { id: 'd', label: 'Lateral Reading' },
    ],
    correctOptionId: 'a',
    explanation:
      'Spear Phishing adalah serangan phishing tertarget yang menggunakan riset data pribadi korban (nama, kampus, atau jabatan) agar pesan tipuannya tampak jauh lebih meyakinkan.',
  },

  // 2. Doxing (+2)
  {
    id: 'q-term-doxing-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Kamus Istilah · Doxing',
    topic: 'Bentuk Doxing',
    question:
      'Tindakan membongkar identitas asli pemilik akun anonim (nama lengkap dan kampus) tanpa izin saat berbeda pendapat di media sosial merupakan bentuk doxing yang disebut...',
    options: [
      { id: 'a', label: 'Deanonymization (Pembongkaran Identitas)' },
      { id: 'b', label: 'Two-Factor Authentication' },
      { id: 'c', label: 'Reverse Image Search' },
      { id: 'd', label: 'Curiosity Gap' },
    ],
    correctOptionId: 'a',
    explanation:
      'Deanonymization adalah salah satu bentuk doxing yang membongkar identitas nyata di balik akun anonim tanpa persetujuan, yang melanggar privasi serta berisiko memicu intimidasi.',
  },
  {
    id: 'q-term-doxing-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Kamus Istilah · Doxing',
    topic: 'Hukum & Etika Anti-Doxing',
    question:
      'Benar atau Salah: Ikut menyebarkan ulang utas media sosial yang membocorkan alamat rumah dan nomor HP seseorang tetap melanggar etika privasi dan memperparah dampak doxing.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Membagikan ulang unggahan doxing memperluas ancaman teror terhadap korban dan bertentangan dengan semangat perlindungan data pribadi dalam UU PDP No. 27 Tahun 2022.',
  },

  // 3. Echo Chamber (+2)
  {
    id: 'q-term-echo-chamber-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Kamus Istilah · Echo Chamber',
    topic: 'Pemicu Echo Chamber',
    question:
      'Dua faktor utama yang saling memperkuat terbentuknya Echo Chamber sehingga pengguna sulit menerima fakta pembanding adalah...',
    options: [
      {
        id: 'a',
        label: 'Filter bubble algoritmik dan bias konfirmasi (confirmation bias)',
      },
      {
        id: 'b',
        label: 'Autentikasi dua faktor (2FA) dan kata sandi panjang',
      },
      {
        id: 'c',
        label: 'Sitasi akademik dan lisensi Creative Commons',
      },
      {
        id: 'd',
        label: 'Pencarian gambar terbalik dan mode penyamaran',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Algoritma rekomendasi (filter bubble) menyodorkan konten serupa secara berulang, sementara bias konfirmasi membuat pengguna cenderung hanya memercayai informasi yang cocok dengan prasangka awal.',
  },
  {
    id: 'q-term-echo-chamber-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Kamus Istilah · Echo Chamber',
    topic: 'Grup Tertutup',
    question:
      'Benar atau Salah: Grup percakapan tertutup yang hanya berisi anggota sepemahaman dapat berubah menjadi echo chamber jika tidak ada yang melakukan cek fakta terhadap narasi sepihak.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Polarisasi dalam grup homogen membuat klaim keliru terus diulang tanpa sanggahan data, sehingga anggotanya kian yakin meski informasinya tidak akurat.',
  },

  // 4. Clickbait (+2)
  {
    id: 'q-term-clickbait-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Kamus Istilah · Clickbait',
    topic: 'Curiosity Gap',
    question:
      'Teknik psikologis utama yang dimanfaatkan pembuat judul clickbait dengan memotong inti informasi ("Ternyata Ini Penyebabnya, Nomor 4 Bikin Kaget!") disebut...',
    options: [
      { id: 'a', label: 'Curiosity Gap (Celah Rasa Penasaran)' },
      { id: 'b', label: 'Credential Stuffing' },
      { id: 'c', label: 'SIM Swap' },
      { id: 'd', label: 'Hak Moral' },
    ],
    correctOptionId: 'a',
    explanation:
      'Curiosity gap sengaja menyembunyikan informasi inti pada judul agar pembaca terdorong mengeklik tautan demi menghilangkan rasa penasaran.',
  },
  {
    id: 'q-term-clickbait-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Kamus Istilah · Clickbait',
    topic: 'Bahaya Membagikan Judul Saja',
    question:
      'Benar atau Salah: Membagikan artikel clickbait ke grup kelas hanya berdasarkan judulnya tanpa membaca isi lengkap dapat memicu salah paham massal.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Judul clickbait sering melebih-lebihkan atau memelintir fakta dibandingkan isi paragrafnya, sehingga membagikan tautan tanpa membaca penuh ikut menyebarkan kesalahpahaman.',
  },

  // 5. Deepfake (+2)
  {
    id: 'q-term-deepfake-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Kamus Istilah · Deepfake',
    topic: 'Jenis Manipulasi Deepfake',
    question:
      'Mengubah gerakan mulut tokoh pada video wawancara asli agar sinkron dengan naskah suara palsu (misalnya seolah mempromosikan investasi ilegal) merupakan varian deepfake jenis...',
    options: [
      { id: 'a', label: 'Lip-Sync Manipulation (Rekayasa Gerak Bibir)' },
      { id: 'b', label: 'Smishing' },
      { id: 'c', label: 'Baiting' },
      { id: 'd', label: 'Jejak Digital Pasif' },
    ],
    correctOptionId: 'a',
    explanation:
      'Lip-Sync Manipulation memodifikasi area mulut pada video asli sehingga tokoh tersebut tampak mengucapkan kalimat rekayasa AI yang tidak pernah ia katakan.',
  },
  {
    id: 'q-term-deepfake-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Kamus Istilah · Deepfake',
    topic: 'Voice Cloning AI',
    question:
      'Mengapa penipu modern hanya membutuhkan cuplikan audio singkat seseorang dari media sosial untuk melancarkan penipuan lewat telepon?',
    options: [
      {
        id: 'a',
        label:
          'Karena teknologi Voice Cloning AI dapat meniru warna suara dan gaya bicara seseorang untuk menipu kerabatnya',
      },
      {
        id: 'b',
        label: 'Karena cuplikan audio otomatis membuka kata sandi aplikasi perbankan',
      },
      {
        id: 'c',
        label: 'Karena audio media sosial selalu menyertakan nomor PIN kartu ATM',
      },
      {
        id: 'd',
        label: 'Karena aplikasi telepon otomatis mentransfer dana saat mendengar suara mirip',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Model kloning suara (voice cloning) mampu menyintesis tiruan suara seseorang dari rekaman singkat untuk menyamar sebagai keluarga yang sedang membutuhkan transfer uang darurat.',
  },

  // 6. Cyberbullying (+2)
  {
    id: 'q-term-cyberbullying-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Kamus Istilah · Cyberbullying',
    topic: 'Bentuk Cyberbullying',
    question:
      'Membuat akun media sosial palsu menggunakan foto seorang mahasiswa untuk menyebarkan unggahan memalukan atas namanya termasuk bentuk cyberbullying yang disebut...',
    options: [
      { id: 'a', label: 'Impersonation (Penyamaran Identitas)' },
      { id: 'b', label: 'Lateral Reading' },
      { id: 'c', label: 'Passphrase' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Impersonation adalah bentuk perundungan siber di mana pelaku menyamar memakai identitas dan foto korban untuk merusak nama baik serta mempermalukan korban di hadapan lingkungannya.',
  },
  {
    id: 'q-term-cyberbullying-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Kamus Istilah · Cyberbullying',
    topic: 'Respons Menghadapi Makian',
    question:
      'Benar atau Salah: Membalas komentar pelaku cyberbullying dengan makian lebih kasar adalah cara paling efektif agar pelaku jera dan konflik langsung berhenti.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'salah',
    explanation:
      'Salah. Membalas dengan emosi justru memperpanjang konflik dan memberi perhatian yang diinginkan pelaku. Simpan bukti tangkapan layar, blokir, laporkan akun, dan cari dukungan.',
  },

  // 7. Jejak Digital (+2)
  {
    id: 'q-term-jejak-digital-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Kamus Istilah · Jejak Digital',
    topic: 'Bahaya Foto Boarding Pass',
    question:
      'Mengapa mengunggah foto boarding pass tiket pesawat ke story media sosial publik berisiko bagi keamanan privasi?',
    options: [
      {
        id: 'a',
        label:
          'Kode batang (barcode) pada tiket memuat kode booking dan data penumpang yang bisa disalahgunakan orang asing',
      },
      {
        id: 'b',
        label: 'Karena maskapai otomatis membatalkan seluruh penerbangan pada hari itu',
      },
      {
        id: 'c',
        label: 'Karena foto tiket menghabiskan kuota penyimpanan ponsel',
      },
      {
        id: 'd',
        label: 'Tidak ada risiko sama sekali asalkan foto diambil di bandara',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Barcode dan kode booking pada boarding pass dapat dipindai pihak tidak bertanggung jawab untuk melihat rincian identitas penumpang atau mengubah data perjalanan.',
  },
  {
    id: 'q-term-jejak-digital-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Kamus Istilah · Jejak Digital',
    topic: 'Jejak Digital Positif',
    question:
      'Cara paling bijak bagi mahasiswa untuk membangun jejak digital yang mendukung peluang magang dan karier masa depan adalah...',
    options: [
      {
        id: 'a',
        label:
          'Rutin mengaudit nama di mesin pencari, menjaga etika komentar, serta mempublikasikan portofolio proyek atau karya edukatif',
      },
      {
        id: 'b',
        label: 'Membagikan lokasi tempat tinggal secara real-time di setiap unggahan publik',
      },
      {
        id: 'c',
        label: 'Menulis komentar kasar di forum terbuka selama memakai foto profil anime',
      },
      {
        id: 'd',
        label: 'Menyetujui semua izin lokasi dan mikrofon untuk setiap aplikasi yang dipasang',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Perekrut dan panitia beasiswa kerap menelusuri nama kandidat secara daring. Portofolio proyek, tulisan bermanfaat, dan rekam jejak komentar yang santun menjadi nilai tambah besar.',
  },

  // 8. 2FA (+2)
  {
    id: 'q-term-2fa-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Kamus Istilah · 2FA',
    topic: 'Tingkat Keamanan Metode 2FA',
    question:
      'Dari berbagai metode 2FA berikut, manakah yang menawarkan perlindungan paling tahan terhadap situs phishing tiruan?',
    options: [
      { id: 'a', label: 'Kunci keamanan fisik (USB/NFC) atau Passkey berbasis FIDO2' },
      { id: 'b', label: 'Kode OTP lewat SMS biasa saja' },
      { id: 'c', label: 'Pertanyaan keamanan berupa nama hewan peliharaan' },
      { id: 'd', label: 'Menuliskan kode verifikasi di bio media sosial' },
    ],
    correctOptionId: 'a',
    explanation:
      'Kunci keamanan fisik dan Passkey (FIDO2) terikat secara kriptografis pada domain situs asli sehingga tidak dapat dicuri oleh situs phishing tiruan.',
  },
  {
    id: 'q-term-2fa-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Kamus Istilah · 2FA',
    topic: 'Prompt Login 2FA Mencurigakan',
    question:
      'Benar atau Salah: Jika muncul notifikasi persetujuan login 2FA di ponselmu padahal kamu sedang tidak mencoba masuk ke akun, kamu harus segera menolaknya dan mengganti kata sandi.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Notifikasi login tak terduga (MFA fatigue) menandakan orang lain sudah mengetahui kata sandimu dan sedang berusaha masuk. Tolak permintaan itu lalu segera ganti sandi.',
  },

  // 9. Misinformasi vs Disinformasi (+2)
  {
    id: 'q-term-misinfo-disinfo-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Kamus Istilah · Misinformasi vs Disinformasi',
    topic: 'Contoh Misinformasi',
    question:
      'Seorang anggota grup keluarga meneruskan tips pengobatan darurat yang keliru dengan niat tulus ingin membantu karena ia sendiri tidak tahu info itu salah. Ini merupakan contoh...',
    options: [
      { id: 'a', label: 'Misinformasi' },
      { id: 'b', label: 'Disinformasi terencana' },
      { id: 'c', label: 'Vishing' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Karena informasinya keliru namun disebarkan tanpa niat jahat atau menipu, kasus tersebut masuk kategori Misinformasi—tetap perlu diluruskan dengan sopan agar tidak membahayakan.',
  },
  {
    id: 'q-term-misinfo-disinfo-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Kamus Istilah · Misinformasi vs Disinformasi',
    topic: 'Sikap Saat Terlanjur Keliru',
    question:
      'Benar atau Salah: Jika kita pernah terlanjur membagikan kabar yang belakangan terbukti keliru di grup chat, langkah paling bertanggung jawab adalah segera menyampaikan ralat dengan sopan.',
    options: [
      { id: 'benar', label: 'Benar' },
      { id: 'salah', label: 'Salah' },
    ],
    correctOptionId: 'benar',
    explanation:
      'Benar. Menyampaikan koreksi secara jujur dan sopan membantu mencegah teman lain ikut memercayai atau meneruskan informasi yang keliru.',
  },

  // 10. Social Engineering (+2)
  {
    id: 'q-term-social-engineering-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Kamus Istilah · Social Engineering',
    topic: 'Teknik Baiting',
    question:
      'Situs web menawarkan unduhan perangkat lunak desain bajakan gratis yang ternyata disisipi malware pencuri kata sandi browser. Dalam Social Engineering, taktik umpan menarik ini disebut...',
    options: [
      { id: 'a', label: 'Baiting' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Lateral Reading' },
      { id: 'd', label: 'Deanonymization' },
    ],
    correctOptionId: 'a',
    explanation:
      'Baiting memanfaatkan rasa ingin tahu atau keinginan mendapatkan sesuatu secara gratis (seperti software bajakan atau flashdisk tertinggal) untuk memancing korban menjalankan malware.',
  },
  {
    id: 'q-term-social-engineering-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Kamus Istilah · Social Engineering',
    topic: 'Pretexting & Quid Pro Quo',
    question:
      'Pelaku mengaku teknisi IT kampus yang menawarkan perbaikan Wi-Fi atau pemulihan akun gratis dengan syarat mahasiswa menyebutkan kata sandinya. Teknik Social Engineering ini disebut...',
    options: [
      { id: 'a', label: 'Quid Pro Quo (Tawaran Bantuan Timbal Balik)' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: 'Deepfake Face-Swap' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Quid Pro Quo menjanjikan bantuan teknis atau layanan gratis sebagai imbalan agar korban mau memberikan kredensial akun atau akses perangkatnya.',
  },
];
