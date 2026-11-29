import type { GlossaryTerm, Language } from '../types/literacy';
import { GLOSSARY_TERMS_EN } from './i18n/istilahEn';

// Data 10 istilah kamus literasi digital & keamanan siber (edit kamus di file ini)
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'istilah-phishing',
    category: 'Keamanan Siber',
    readMinutes: 4,
    term: 'Phishing',
    definition:
      'Penipuan siber dengan menyamar sebagai pihak tepercaya (seperti bank, kampus, kurir, atau instansi pemerintah) untuk mencuri data sensitif seperti kata sandi, PIN, nomor kartu, dan kode OTP.',
    overview: [
      'Menurut Badan Siber dan Sandi Negara (BSSN) serta CISA (Cybersecurity and Infrastructure Security Agency), phishing merupakan gerbang serangan siber yang paling umum karena menargetkan kelengahan manusia, bukan sekadar celah teknis perangkat lunak.',
      'Pelaku phishing biasanya menciptakan rasa panik ("akun Anda akan diblokir dalam 2 jam") atau umpan menarik ("bantuan kuota mahasiswa", "undian berhadiah") agar korban segera mengeklik tautan tiruan atau memasang file berbahaya tanpa mengecek keaslian pengirim.',
    ],
    variantsTitle: 'Jenis-Jenis Serangan Phishing yang Sering Terjadi',
    variants: [
      {
        name: 'Email Phishing (Massal)',
        description:
          'Pengiriman email palsu secara massal memakai logo resmi bank, layanan cloud, atau portal kampus menuju situs tiruan (typosquatting) untuk memanen email dan kata sandi.',
      },
      {
        name: 'Spear Phishing (Tertarget)',
        description:
          'Serangan yang dirancang khusus untuk satu individu atau organisasi dengan mencantumkan nama asli, jabatan, atau informasi akademik korban agar tampak sangat meyakinkan.',
      },
      {
        name: 'Smishing (SMS & WhatsApp Phishing)',
        description:
          'Phishing melalui pesan teks SMS atau WhatsApp, misalnya tautan pemberitahuan paket tertahan, perubahan tarif transfer bank, atau hadiah dadakan.',
      },
      {
        name: 'Vishing (Voice Phishing)',
        description:
          'Penipuan melalui panggilan telepon di mana pelaku mengaku petugas bank, operator seluler, atau admin akademik guna memancing korban menyebutkan kode OTP.',
      },
      {
        name: 'Phishing File .APK Berbahaya',
        description:
          'Modus yang marak di Indonesia dengan mengirim file aplikasi Android (.apk) berkedok "Undangan Pernikahan", "Surat Tilang", atau "Resi Paket" yang menyadap SMS dan kode OTP.',
      },
      {
        name: 'Whaling & Clone Phishing',
        description:
          'Whaling menargetkan pimpinan/pejabat tinggi organisasi, sedangkan Clone Phishing menyalin email resmi yang pernah diterima korban lalu mengganti lampiran atau tautannya dengan versi berbahaya.',
      },
    ],
    sampleExample:
      'Seseorang mengirim tautan situs tiruan berkedok pembaruan akun kampus atau file "Undangan_Resmi.apk" lewat WhatsApp untuk mencuri kata sandi email dan menyadap kode OTP.',
    realCasesTitle: 'Contoh Nyata Kasus Phishing di Masyarakat',
    realCases: [
      'Modus file .apk berkedok "Undangan Pernikahan Digital" dan "Foto Paket Kurir" lewat WhatsApp yang berkali-kali diperingatkan oleh BSSN dan Polri karena menguras saldo rekening lewat penyadapan SMS OTP.',
      'Pesan berantai berisi situs palsu "Perubahan Tarif Transfer Antarbank" yang meminta nasabah mengisi nomor kartu ATM, PIN, dan kode OTP di formulir tiruan.',
      'Email palsu mengatasnamakan admin TI kampus yang mengancam akun email akademik akan dihapus dalam 24 jam jika mahasiswa tidak login ulang melalui tautan mirip domain kampus.',
    ],
    preventionTips: [
      'Periksa alamat URL domain secara teliti sebelum mengetikkan email, kata sandi, atau data perbankan.',
      'Jangan pernah mengunduh atau memasang file berekstensi .apk yang dikirim melalui chat dari nomor tak dikenal.',
      'Rahasiakan kata sandi, PIN, dan kode OTP—pihak resmi bank maupun kampus tidak pernah memintanya.',
      'Aktifkan Autentikasi Dua Faktor (2FA) berbasis aplikasi autentikator untuk melindungi akun meski sandi bocor.',
    ],
    sources: [
      {
        title: 'Imbauan Keamanan Siber & Edukasi Anti-Phishing',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Phishing Guidance: Stopping the Attack Cycle at Phase One',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
      {
        title: 'Modul Aman Bermedia Digital',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'istilah-doxing',
    category: 'Privasi & Hak Digital',
    readMinutes: 4,
    term: 'Doxing',
    definition:
      'Tindakan mencari, mengumpulkan, lalu menyebarluaskan data pribadi seseorang ke ruang publik tanpa persetujuan untuk mengintimidasi, mempermalukan, atau membahayakan korban.',
    overview: [
      'Istilah doxing berasal dari kata "dropping docs" (membocorkan dokumen). Di era media sosial, pelaku sering menggabungkan potongan data publik yang tersebar (OSINT) seperti foto lama, tag lokasi, hingga kebocoran data untuk membongkar identitas asli seseorang.',
      'Di Indonesia, penyebaran data pribadi orang lain secara melawan hukum melanggar Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan dapat menimbulkan ancaman keselamatan fisik maupun tekanan psikologis berat bagi korban.',
    ],
    variantsTitle: 'Bentuk-Bentuk Doxing yang Kerap Terjadi',
    variants: [
      {
        name: 'Deanonymization (Pembongkaran Identitas)',
        description:
          'Mengungkap nama asli, tempat kuliah, atau tempat kerja pemilik akun anonim tanpa izin saat terjadi perbedaan pendapat di media sosial.',
      },
      {
        name: 'Targeting (Penyebaran Kontak & Alamat)',
        description:
          'Mempublikasikan nomor ponsel pribadi, alamat rumah, pelat kendaraan, atau lokasi real-time agar massa daring meneror korban secara langsung.',
      },
      {
        name: 'Delegitimization (Pembocoran Data Sensitif)',
        description:
          'Membocorkan riwayat pribadi, catatan keuangan, foto KTP/KTM, atau percakapan privat untuk merusak reputasi akademik maupun profesional korban.',
      },
    ],
    sampleExample:
      'Saat terjadi perdebatan di media sosial, sebuah akun mengunggah nomor ponsel pribadi, alamat rumah, dan foto KTM mahasiswa lain tanpa persetujuan.',
    realCasesTitle: 'Contoh Nyata Kasus Doxing',
    realCases: [
      'Penyebaran foto KTP, nomor HP, dan alamat rumah seseorang di platform X/TikTok oleh warganet setelah terjadi perselisihan pendapat viral, memicu teror pesan dan telepon dari orang tak dikenal.',
      'Praktik pinjaman daring ilegal yang mengakses daftar kontak lalu menyebarkan foto KTP dan identitas peminjam ke kerabat atau rekan kampus sebagai alat intimidasi.',
      'Laporan SAFEnet mengenai jurnalis dan aktivis muda yang mengalami pembocoran alamat keluarga secara terkoordinasi akibat pemberitaan atau kritik publik.',
    ],
    preventionTips: [
      'Jangan mempublikasikan foto KTP, KTM, nomor telepon pribadi, alamat rumah, atau boarding pass di akun publik.',
      'Pisahkan kata sandi dan gunakan nama pengguna (username) berbeda antara forum publik dan akun sensitif.',
      'Tolak ikut menyebarkan ulang utas atau tangkapan layar yang membocorkan data pribadi orang lain.',
      'Jika menjadi korban doxing, segera dokumentasikan bukti URL dan tangkapan layar, laporkan ke platform, dan hubungi SAFEnet atau pihak berwenang.',
    ],
    sources: [
      {
        title: 'Panduan Hak Digital & Penanganan Doxing di Indonesia',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
      {
        title: 'Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)',
        publisher: 'Database Peraturan Perundang-undangan RI (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
    ],
  },
  {
    id: 'istilah-echo-chamber',
    category: 'Algoritma & Media Sosial',
    readMinutes: 4,
    term: 'Echo Chamber',
    definition:
      'Lingkungan informasi tertutup—baik di grup pesan maupun media sosial—di mana pendapat yang sama terus dipantulkan berulang kali sehingga sudut pandang atau fakta pembanding nyaris tidak terdengar.',
    overview: [
      'Echo chamber (ruang gema) terjadi ketika seseorang hanya mengikuti akun, komunitas, atau kanal berita yang sejalan dengan keyakinannya sendiri. Setiap kali opini yang sama diulang banyak orang di lingkungan itu, keyakinan tersebut terasa seolah kebenaran mutlak.',
      'Fenomena ini sering diperkuat oleh algoritma rekomendasi (filter bubble) dan bias konfirmasi (confirmation bias), sehingga pengguna semakin sulit menerima koreksi fakta dan rentan percaya pada hoaks yang sesuai selera kelompoknya.',
    ],
    variantsTitle: 'Mekanisme Pembentuk Echo Chamber',
    variants: [
      {
        name: 'Filter Bubble Algoritmik',
        description:
          'Sistem rekomendasi platform (TikTok, Instagram, YouTube) terus menyajikan konten serupa berdasarkan riwayat tontonan dan tanda suka pengguna.',
      },
      {
        name: 'Bias Konfirmasi (Confirmation Bias)',
        description:
          'Kecenderungan psikologis manusia mencari dan langsung mempercayai informasi yang membenarkan prasangka awal sambil mengabaikan bukti tandingan.',
      },
      {
        name: 'Polarisasi Grup Tertutup',
        description:
          'Grup percakapan (seperti WhatsApp/Telegram) dengan anggota homogen yang sering menyebarkan narasi sepihak tanpa ada peserta yang berani melakukan cek fakta.',
      },
    ],
    sampleExample:
      'Karena selalu menyukai dan membagikan unggahan dari satu sudut pandang saja, linimasa media sosial hanya memunculkan pendapat serupa sehingga informasi pembanding hampir tidak pernah terlihat.',
    realCasesTitle: 'Contoh Nyata Echo Chamber di Ruang Digital',
    realCases: [
      'Menjelang pemilu atau isu kebijakan publik, pengguna media sosial sering hanya melihat potongan video yang memuji satu kubu dan menyerang kubu lain karena interaksi sebelumnya direkam algoritma.',
      'Grup komunitas kesehatan alternatif yang terus meneruskan klaim "obat herbal penyembuh instan" dan menolak tautan klarifikasi medis dari dokter atau Kemenkes.',
      'Perdebatan isu kampus di media sosial di mana komentar yang berbeda pandangan langsung diserang massal sehingga diskusi sehat berbasis data menghilang.',
    ],
    preventionTips: [
      'Ikuti beberapa media arus utama kredibel dan kanal cek fakta seperti CekFakta.com agar perspektif tetap seimbang.',
      'Waspadai bias konfirmasi: tetap cek sumber dan data meski suatu berita terasa "sangat cocok" dengan opinimu.',
      'Gunakan teknik baca menyamping (lateral reading) di tab baru sebelum menyimpulkan isu yang sedang viral.',
      'Bersihkan riwayat pencarian atau gunakan mode penyamaran sesekali saat melakukan riset topik sensitif.',
    ],
    sources: [
      {
        title: 'Media and Information Literacy (MIL) Resources',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Edukasi Literasi Informasi & Bias Media Sosial',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
    ],
  },
  {
    id: 'istilah-clickbait',
    category: 'Literasi Media',
    readMinutes: 3,
    term: 'Clickbait',
    definition:
      'Judul, gambar pratinjau (thumbnail), atau kalimat pengantar yang sengaja dibuat sensasional, berlebihan, atau menggantung semata-mata untuk memancing klik pengguna demi trafik iklan.',
    overview: [
      'Clickbait memanfaatkan "curiosity gap" (celah rasa penasaran)—yakni memberikan informasi yang sengaja dipotong tepat sebelum inti cerita agar pembaca terdorong mengeklik tautan.',
      'Meskipun tidak semua artikel clickbait berisi kebohongan total, judul yang menyesatkan sangat berbahaya karena banyak pengguna media sosial hanya membaca judul lalu langsung membagikan ulang sehingga memicu salah paham massal.',
    ],
    variantsTitle: 'Pola & Jenis Clickbait yang Umum Dijumpai',
    variants: [
      {
        name: 'Curiosity Gap (Judul Menggantung)',
        description:
          'Menyembunyikan fakta utama dengan frasa seperti "Nomor 4 Bikin Kaget!" atau "Ternyata Ini Penyebab Aslinya..." agar pengguna terpaksa membuka halaman.',
      },
      {
        name: 'Sensasionalisme & Huruf Kapital Berlebih',
        description:
          'Memakai kata hiperbolis ("HEBOH!", "GEGER!", "WAJIB TAHU SEBELUM DIHAPUS!") yang memicu emosi panik atau marah padahal isi berita biasa saja.',
      },
      {
        name: 'Thumbnail Manipulatif (Panah Merah / Potongan Di Luar Konteks)',
        description:
          'Memasang foto ekspresi terkejut, lingkaran merah, atau kolase foto berbeda peristiwa agar video tampak jauh lebih dramatis dari isi aslinya.',
      },
    ],
    sampleExample:
      'Sebuah tautan bertuliskan "Mahasiswa Wajib Tahu! Aturan Kuliah Berubah Besok!" padahal isinya hanya pengumuman libur rutin atau iklan promosi.',
    realCasesTitle: 'Contoh Nyata Jebakan Clickbait',
    realCases: [
      'Artikel berita bertajuk "RESMI! Daftar Daerah yang Dapat Bantuan Tunai Bulan Ini" yang memecah informasi menjadi 5 halaman penuh iklan sebelum menyebut bahwa program tersebut hanya untuk kriteria sangat terbatas.',
      'Video singkat bertuliskan "Kabar Duka Artis Ternama Hari Ini" yang ternyata hanya membahas karakter sinetron atau berita lama bertahun-tahun lalu.',
      'Situs penipuan yang memadukan judul clickbait "Lowongan Kerja Gaji Tinggi Tanpa Syarat" untuk mengarahkan mahasiswa ke tautan phishing pengumpul data pribadi.',
    ],
    preventionTips: [
      'Selalu baca isi berita secara utuh dari awal hingga akhir sebelum menyimpulkan atau berkomentar.',
      'Curigai judul dengan tanda seru berlebihan, huruf kapital penuh, atau kalimat yang sengaja menggantung.',
      'Utamakan media pers terverifikasi Dewan Pers yang menerapkan judul informatif sesuai Kode Etik Jurnalistik.',
      'Jangan membagikan ulang tautan yang hanya kamu baca judulnya saja.',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation Handbook',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Masyarakat Anti Fitnah Indonesia — Literasi Judul & Cek Fakta',
        publisher: 'MAFINDO',
        url: 'https://www.mafindo.or.id',
      },
    ],
  },
  {
    id: 'istilah-deepfake',
    category: 'AI & Manipulasi Media',
    readMinutes: 4,
    term: 'Deepfake',
    definition:
      'Konten video, foto, atau rekaman suara palsu yang direkayasa menggunakan kecerdasan buatan (deep learning) agar tampak dan terdengar sangat meyakinkan seolah tokoh asli berbicara atau bertindak demikian.',
    overview: [
      'Kata deepfake merupakan gabungan dari "deep learning" dan "fake". Dengan model AI generatif modern, pelaku cukup mengumpulkan beberapa foto atau cuplikan audio singkat seseorang untuk menciptakan tiruan wajah maupun suara yang sulit dibedakan sekilas.',
      'BSSN, CekFakta, dan TurnBackHoax.id mencatat lonjakan penyalahgunaan deepfake untuk penipuan finansial, pencatutan nama pejabat/tokoh publik, hingga penipuan panggilan telepon berbasis kloning suara.',
    ],
    variantsTitle: 'Jenis-Jenis Manipulasi Deepfake',
    variants: [
      {
        name: 'Face-Swap Video (Tukar Wajah)',
        description:
          'Menempelkan wajah tokoh terkenal atau korban ke tubuh orang lain di dalam video sehingga tampak seolah tokoh tersebut melakukan tindakan tertentu.',
      },
      {
        name: 'Lip-Sync Manipulation (Rekayasa Gerak Bibir)',
        description:
          'Mengubah gerakan mulut tokoh di video wawancara asli agar sinkron dengan naskah suara palsu, misalnya seolah mempromosikan investasi bodong.',
      },
      {
        name: 'Voice Cloning (Kloning Suara AI)',
        description:
          'Meniru warna suara dan gaya bicara seseorang—seperti orang tua atau dosen—dari rekaman singkat untuk melakukan penipuan transfer uang darurat lewat telepon.',
      },
    ],
    sampleExample:
      'Video singkat wajah seorang tokoh publik yang seolah mempromosikan tautan investasi cepat kaya, padahal gerak bibirnya kurang sinkron dan audionya hasil rekayasa AI.',
    realCasesTitle: 'Contoh Nyata Kasus Deepfake',
    realCases: [
      'Video deepfake mencatut nama dan wajah pejabat negara maupun presenter berita televisi nasional yang seolah mempromosikan situs judi daring dan dana hibah palsu (telah berulang kali dibantah TurnBackHoax.id).',
      'Kasus penipuan kloning suara (AI voice scam) yang meniru suara anggota keluarga seolah mengalami kecelakaan lalu mendesak korban mentransfer uang ke rekening baru.',
      'Manipulasi foto non-konsensual berbasis AI yang merugikan pelajar dan mahasiswa sebagai bentuk kekerasan berbasis gender daring.',
    ],
    preventionTips: [
      'Amati tanda visual janggal: gerak bibir kurang selaras, kedipan mata kaku, pencahayaan wajah tidak rata, dan tepian wajah buram saat menoleh.',
      'Dengarkan intonasi suara—audio AI sering terdengar terlalu datar tanpa jeda napas alami.',
      'Verifikasi klaim video mengejutkan dari tokoh publik melalui akun terverifikasi atau CekFakta.com.',
      'Jika ada telepon kerabat mendesak minta transfer uang, tutup telepon dulu lalu hubungi balik nomor aslinya atau tanyakan hal rahasia keluarga.',
    ],
    sources: [
      {
        title: 'Pemeriksaan Fakta Konten Manipulasi AI & Deepfake',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Arsip Klarifikasi Video & Audio Manipulasi AI',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
      {
        title: 'Edukasi Ancaman Rekayasa Sosial & Siber Modern',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'istilah-cyberbullying',
    category: 'Anti-Perundungan',
    readMinutes: 4,
    term: 'Cyberbullying',
    definition:
      'Perundungan yang dilakukan secara berulang menggunakan perangkat digital, media sosial, aplikasi pesan, atau platform gim untuk menakuti, membuat marah, atau mempermalukan korban.',
    overview: [
      'UNICEF Indonesia menekankan bahwa cyberbullying berbeda dari perundungan tatap muka karena serangannya bisa berlangsung 24 jam tanpa jeda, pelakunya dapat bersembunyi di balik akun anonim, dan jejak penghinaannya mudah disebar ulang oleh banyak orang.',
      'Dampak cyberbullying mencakup stres berkepanjangan, kecemasan sosial, penurunan prestasi akademik, hingga rasa tidak aman di lingkungan kampus jika saksi memilih diam atau ikut menertawakan.',
    ],
    variantsTitle: 'Bentuk-Bentuk Cyberbullying yang Sering Muncul',
    variants: [
      {
        name: 'Harassment & Flaming (Pelecehan & Makian)',
        description:
          'Mengirim komentar kasar, body shaming, atau pesan bernada ancaman secara berulang di kolom komentar maupun pesan langsung (DM).',
      },
      {
        name: 'Denigration & Rumor Anonim',
        description:
          'Menyebarkan gosip palsu, tangkapan layar yang dipelintir, atau meme yang merendahkan martabat seseorang lewat akun base/anonim.',
      },
      {
        name: 'Exclusion (Pengucilan Daring)',
        description:
          'Dengan sengaja mengeluarkan atau mengucilkan seorang mahasiswa dari grup diskusi kelas/organisasi guna menjatuhkan mentalnya.',
      },
      {
        name: 'Impersonation & Outing',
        description:
          'Membuat akun palsu memakai foto korban untuk mempermalukannya, atau membocorkan rahasia pribadi korban ke grup umum.',
      },
    ],
    sampleExample:
      'Akun anonim mengirim komentar penghinaan fisik secara terus-menerus atau menyebarkan meme yang mempermalukan salah satu mahasiswa di grup angkatan.',
    realCasesTitle: 'Contoh Nyata Cyberbullying di Lingkungan Pelajar & Mahasiswa',
    realCases: [
      'Penggunaan akun menfess atau akun anonim kampus untuk menyebarkan foto candid mahasiswa disertai komentar body shaming yang memicu hujatan berantai.',
      'Serangan komentar massal di unggahan media sosial seseorang setelah potongan videonya diedit keluar konteks hingga korban terpaksa menutup seluruh akunnya.',
      'Pengucilan dan ejekan berkelanjutan di grup chat tugas kuliah yang menyebabkan korban mengalami kecemasan berat saat hadir di kelas.',
    ],
    preventionTips: [
      'Jangan membalas makian pelaku dengan emosi karena justru memperpanjang eskalasi konflik.',
      'Simpan semua bukti berupa tangkapan layar lengkap dengan tautan (URL) akun pelaku dan waktu kejadian.',
      'Gunakan fitur blokir, batasi komentar, dan laporkan akun pelaku kepada pengelola platform.',
      'Jadilah saksi yang berani: tolak meneruskan konten perundungan, dukung korban, dan arahkan ke konselor kampus atau SAFEnet.',
    ],
    sources: [
      {
        title: 'Cyberbullying: Apa Itu dan Bagaimana Menghentikannya?',
        publisher: 'UNICEF Indonesia',
        url: 'https://www.unicef.org/indonesia/id/child-protection/apa-itu-cyberbullying',
      },
      {
        title: 'Panduan Hak Digital & Penanganan Kekerasan Daring',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
    ],
  },
  {
    id: 'istilah-jejak-digital',
    category: 'Privasi & Reputasi',
    readMinutes: 4,
    term: 'Jejak Digital',
    definition:
      'Rekaman data, interaksi, dan aktivitas yang tertinggal setiap kali seseorang menggunakan internet, baik yang dibagikan secara sadar maupun yang terekam otomatis oleh sistem.',
    overview: [
      'Hampir setiap jejak yang kita tinggalkan di internet bersifat permanen atau sangat sulit dihapus sepenuhnya karena bisa disalin, diarsipkan mesin pencari, atau ditangkap layar oleh pihak lain.',
      'Bagi mahasiswa, mengelola jejak digital sejak kuliah sangat menentukan keamanan pribadi sekaligus reputasi profesional saat melamar beasiswa, magang, maupun pekerjaan setelah lulus.',
    ],
    variantsTitle: 'Dua Kategori Utama Jejak Digital',
    variants: [
      {
        name: 'Jejak Digital Aktif',
        description:
          'Data yang secara sadar kita bagikan sendiri, seperti unggahan foto, status media sosial, komentar publik, email, ulasan toko, dan pengisian formulir daring.',
      },
      {
        name: 'Jejak Digital Pasif',
        description:
          'Data yang terekam otomatis di latar belakang tanpa kita sadari langsung, seperti alamat IP, cookies peramban, riwayat pencarian, lokasi GPS, dan durasi tontonan.',
      },
    ],
    sampleExample:
      'Komentar kasar yang pernah ditulis di forum publik bertahun-tahun lalu masih muncul di hasil pencarian nama saat mahasiswa melamar magang atau pekerjaan.',
    realCasesTitle: 'Contoh Nyata Dampak Jejak Digital',
    realCases: [
      'Perekrut perusahaan dan panitia beasiswa kini rutin menelusuri nama kandidat di mesin pencari dan media sosial; unggahan kasar atau tidak etis di masa lalu dapat menggugurkan lamaran.',
      'Kebiasaan menandai lokasi (check-in) secara real-time di media sosial publik dimanfaatkan pelaku kejahatan untuk mengetahui waktu rumah sedang kosong.',
      'Foto boarding pass pesawat yang diunggah di story ternyata memuat kode batang (barcode) berisi kode booking yang dapat dipakai orang asing mengakses data penumpang.',
    ],
    preventionTips: [
      'Terapkan prinsip berpikir sebelum mengunggah: pastikan foto, status, dan komentar layak dilihat dosen atau calon perekrut.',
      'Audit namamu secara berkala di mesin pencari lalu hapus atau arsipkan unggahan lama yang kurang pantas.',
      'Periksa izin akses aplikasi di ponsel (lokasi, kamera, mikrofon) dan cabut izin yang tidak diperlukan.',
      'Bangun jejak digital positif melalui karya tulis, portofolio proyek kuliah, dan kontribusi edukatif.',
    ],
    sources: [
      {
        title: 'Modul Aman Bermedia Digital — Jejak Digital & Privasi',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
      {
        title: 'Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)',
        publisher: 'Database Peraturan Perundang-undangan RI (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
    ],
  },
  {
    id: 'istilah-2fa',
    category: 'Keamanan Akun',
    readMinutes: 4,
    term: '2FA (Autentikasi Dua Faktor)',
    definition:
      'Lapisan keamanan ganda yang mewajibkan dua jenis bukti identitas berbeda saat masuk ke akun—biasanya gabungan kata sandi (sesuatu yang kamu tahu) dan kode verifikasi dari perangkat milikmu (sesuatu yang kamu miliki).',
    overview: [
      'Mengandalkan kata sandi saja tidak lagi cukup karena kebocoran data situs pihak ketiga atau serangan phishing dapat membuat sandi jatuh ke tangan peretas.',
      'Dengan mengaktifkan 2FA (Two-Factor Authentication), akun tetap terkunci rapat meskipun kata sandi utama sudah diketahui orang lain, sebab penyerang tidak memiliki bukti verifikasi kedua yang hanya ada di perangkat pemilik akun.',
    ],
    variantsTitle: 'Jenis-Jenis Metode 2FA (Dari Dasar Hingga Paling Aman)',
    variants: [
      {
        name: 'Kode OTP via SMS',
        description:
          'Kode verifikasi 6 digit dikirim lewat SMS ke nomor HP. Lebih baik daripada tanpa 2FA, tetapi tetap rentan terhadap pembajakan kartu SIM (SIM swap) dan malware .apk penyadap SMS.',
      },
      {
        name: 'Aplikasi Autentikator (TOTP)',
        description:
          'Aplikasi seperti Google Authenticator atau Microsoft Authenticator menghasilkan kode 6 digit lokal yang berganti setiap 30 detik. Jauh lebih aman dari SMS dan bekerja meski tanpa sinyal seluler.',
      },
      {
        name: 'Prompt Notifikasi Perangkat Tepercaya',
        description:
          'Pemberitahuan langsung di ponsel resmi milik pengguna untuk menekan tombol "Setujui" atau "Tolak" setiap kali ada percobaan login baru.',
      },
      {
        name: 'Kunci Keamanan Fisik & Passkey (FIDO2)',
        description:
          'Tingkat perlindungan tertinggi memakai kunci USB/NFC fisik atau biometrik perangkat (sidik jari/Face ID) yang tahan terhadap situs phishing tiruan.',
      },
    ],
    sampleExample:
      'Saat seseorang mencoba masuk ke email mahasiswa dari perangkat baru, sistem menolak akses sebelum memasukkan kode 6 digit dari aplikasi autentikator di ponsel pemilik akun.',
    realCasesTitle: 'Contoh Nyata Pentingnya 2FA',
    realCases: [
      'Riset keamanan Google dan CISA menunjukkan bahwa mengaktifkan 2FA secara drastis memblokir sebagian besar serangan pengambilalihan akun massal berbasis kata sandi bocor (credential stuffing).',
      'Kasus pembajakan akun WhatsApp dan Instagram mahasiswa sering terjadi karena pengguna tidak mengaktifkan verifikasi dua langkah (Two-Step Verification PIN), sehingga pelaku mudah merebut akun.',
      'Serangan SIM swap yang mengalihkan nomor HP korban ke kartu baru membuktikan mengapa BSSN menganjurkan beralih dari SMS OTP ke aplikasi autentikator.',
    ],
    preventionTips: [
      'Aktifkan 2FA pada seluruh akun penting: email utama, portal akademik, WhatsApp, media sosial, dan m-banking.',
      'Prioritaskan aplikasi autentikator (Google/Microsoft Authenticator) atau Passkey dibanding SMS OTP biasa.',
      'Simpan kode pemulihan (backup codes) di tempat aman secara luring sebagai cadangan bila ponsel hilang.',
      'Jangan pernah menyetujui prompt login 2FA yang muncul tiba-tiba padahal kamu tidak sedang mencoba masuk.',
    ],
    sources: [
      {
        title: 'Require Phishing-Resistant MFA / Two-Factor Authentication',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/secure-our-world/turn-mfa',
      },
      {
        title: 'Panduan Pengamanan Akun & Autentikasi Siber',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'istilah-misinformasi-disinformasi',
    category: 'Literasi Informasi',
    readMinutes: 4,
    term: 'Misinformasi vs Disinformasi',
    definition:
      'Klasifikasi gangguan informasi menurut UNESCO berdasarkan kebenaran fakta dan niat penyebarnya: Misinformasi adalah kabar keliru tanpa niat menipu, sedangkan Disinformasi adalah kebohongan yang sengaja direkayasa untuk menyesatkan.',
    overview: [
      'Dalam buku panduan literasi media UNESCO ("Journalism, Fake News & Disinformation"), istilah "berita palsu" dianggap terlalu sempit. Para peneliti membagi gangguan informasi (information disorder) menjadi tiga kategori agar masyarakat mampu menilai kesalahan sekaligus motif di baliknya.',
      'Memahami perbedaan ini membantu mahasiswa tidak mudah menghakimi orang yang salah paham (misinformasi), sekaligus lebih waspada terhadap kampanye kebohongan terstruktur (disinformasi) dan pembocoran fakta jahat (malinformasi).',
    ],
    variantsTitle: 'Tiga Kategori Gangguan Informasi Menurut UNESCO',
    variants: [
      {
        name: 'Misinformasi (Salah, Tanpa Niat Jahat)',
        description:
          'Informasi yang tidak benar, tetapi dibagikan oleh orang yang mengira kabar itu benar—misalnya meneruskan kabar bencana lama atau jadwal ujian yang keliru karena belum mengecek ulang.',
      },
      {
        name: 'Disinformasi (Palsu, Sengaja Menyesatkan)',
        description:
          'Informasi bohong yang sengaja diciptakan, dimanipulasi, dan disebarkan demi keuntungan finansial, penipuan, propaganda politik, atau memicu kebencian.',
      },
      {
        name: 'Malinformasi (Fakta Nyata, Dipakai untuk Merugikan)',
        description:
          'Informasi yang sebenarnya berbasis fakta, tetapi sengaja dibocorkan tanpa izin atau ditarik keluar konteks untuk menjatuhkan reputasi seseorang (misalnya doxing atau ujaran kebencian).',
      },
    ],
    sampleExample:
      'Meneruskan jadwal ujian yang ternyata sudah diubah karena lupa mengecek adalah misinformasi, sedangkan membuat pengumuman beasiswa palsu untuk mencuri data pendaftar adalah disinformasi.',
    realCasesTitle: 'Contoh Nyata Misinformasi, Disinformasi & Malinformasi',
    realCases: [
      'Misinformasi: Anggota grup keluarga meneruskan pesan tips kesehatan keliru tentang pengobatan darurat dengan niat baik ingin menolong, padahal informasinya tidak terbukti secara medis.',
      'Disinformasi: Situs palsu mengatasnamakan program bantuan pemerintah atau beasiswa nasional yang sengaja dibuat penipu lengkap dengan formulir pengumpul data NIK dan nomor rekening.',
      'Malinformasi: Pembocoran tangkapan layar percakapan pribadi atau catatan medis seseorang ke media sosial tanpa izin untuk menghancurkan nama baiknya.',
    ],
    preventionTips: [
      'Lakukan cek fakta di CekFakta.com atau TurnBackHoax.id sebelum meneruskan kabar viral agar tidak tanpa sengaja menjadi penyebar misinformasi.',
      'Kenali motif di balik unggahan provokatif: apakah mengajak mengeklik tautan mencurigakan atau memancing kemarahan?',
      'Jika pernah terlanjur membagikan informasi yang ternyata keliru, segera sampaikan ralat secara jujur dan sopan.',
      'Tolak ikut menyebarkan konten privat orang lain meski isinya fakta (mencegah malinformasi).',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation: Handbook for Journalism Education',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Kolaborasi Periksa Fakta & Klasifikasi Hoaks Indonesia',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Basis Data Klarifikasi Disinformasi Publik',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'istilah-social-engineering',
    category: 'Keamanan Siber',
    readMinutes: 4,
    term: 'Social Engineering',
    definition:
      'Teknik manipulasi psikologis untuk memengaruhi dan memperdaya korban agar secara sukarela membocorkan informasi rahasia, mentransfer uang, atau melakukan tindakan yang membahayakan keamanan sistem.',
    overview: [
      'Berbeda dengan peretasan yang menembus celah kode program, social engineering (rekayasa sosial) meretas sisi psikologis manusia—memanfaatkan rasa takut, panik, empati, kepatuhan pada otoritas, hingga ketamakan akan hadiah instan.',
      'BSSN menegaskan bahwa sebagian besar insiden penipuan rekening, pembajakan WhatsApp, dan pencurian akun mahasiswa berawal dari taktik rekayasa sosial yang membuat korban tidak sempat berpikir jernih.',
    ],
    variantsTitle: 'Teknik-Teknik Utama Social Engineering',
    variants: [
      {
        name: 'Pretexting (Skenario Palsu Terencana)',
        description:
          'Pelaku membangun cerita meyakinkan—seperti mengaku petugas akademik, kurir, atau aparat—lalu meminta verifikasi data korban untuk "menyelesaikan masalah mendesak".',
      },
      {
        name: 'Baiting (Umpan Menarik)',
        description:
          'Menawarkan umpan menggiurkan seperti file perangkat lunak bajakan gratis, flashdisk tertinggal di kampus, atau voucher belanja guna memancing korban membuka malware.',
      },
      {
        name: 'Quid Pro Quo (Tawaran Bantuan Timbal Balik)',
        description:
          'Pelaku mengaku teknisi IT yang menawarkan bantuan perbaikan jaringan atau pemulihan akun gratis dengan syarat korban menyebutkan kata sandi sementara.',
      },
      {
        name: 'Impersonation & Urgency (Penyamaran Otoritas)',
        description:
          'Menyamar sebagai atasan, dosen, atau kerabat yang sedang terdesak dan melarang korban memberi tahu orang lain agar korban langsung mentransfer dana.',
      },
    ],
    sampleExample:
      'Pelaku menelepon mahasiswa dengan mengaku petugas akademik yang panik dan mendesak agar segera menyebutkan kode OTP akun agar data KRS tidak terhapus.',
    realCasesTitle: 'Contoh Nyata Social Engineering di Sekitar Kita',
    realCases: [
      'Penipu membajak satu akun WhatsApp mahasiswa lalu mengirim pesan ke seluruh kontak dengan nada darurat ("pinjam uang sebentar, ATM saya terblokir") memanfaatkan rasa percaya antar teman.',
      'Panggilan telepon mengaku "petugas bank pusat" yang menyebut ada transaksi mencurigakan jutaan rupiah dan meminta korban membacakan kode OTP "pembatalan transaksi"—padahal kode itu dipakai menguras saldo.',
      'Situs unduhan software desain/kuliah bajakan gratis (baiting) yang ternyata disisipi pencuri data (infostealer) untuk mengambil seluruh sandi yang tersimpan di browser.',
    ],
    preventionTips: [
      'Kenali pemicu emosi: setiap kali pesan atau telepon memaksamu bertindak terburu-buru, justru berhentilah sejenak.',
      'Lakukan verifikasi lintas kanal—tutup panggilan mencurigakan lalu hubungi langsung nomor resmi instansi atau telepon balik temanmu.',
      'Jangan pernah membagikan kata sandi, PIN, atau kode OTP kepada siapa pun dengan alasan apa pun.',
      'Hindari mengunduh perangkat lunak bajakan atau mencolokkan flashdisk asing tak dikenal ke laptop.',
    ],
    sources: [
      {
        title: 'Edukasi Waspada Social Engineering & Keamanan Siber',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Avoiding Social Engineering and Phishing Attacks',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
      },
      {
        title: 'Portal Resmi Literasi Digital Indonesia',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id',
      },
    ],
  },
];

// Mengembalikan daftar istilah kamus sesuai bahasa aktif (Indonesia atau Inggris)
export function getGlossaryTerms(language: Language): GlossaryTerm[] {
  return language === 'en' ? GLOSSARY_TERMS_EN : GLOSSARY_TERMS;
}
