import type { ArticleItem, Language } from '../types/literacy';
import { ARTICLES_EN } from './i18n/artikelEn';

// Data 10 artikel literasi digital & anti-hoaks (edit konten artikel di file ini)
export const ARTICLES: ArticleItem[] = [
  {
    id: 'artikel-pesan-berantai',
    category: '4 Pilar & Anti-Hoaks',
    readMinutes: 4,
    title: 'Mengenal 4 Pilar Literasi Digital & Cara Menghentikan Pesan Berantai Hoaks',
    summary:
      'Kerangka 4 Pilar Literasi Digital (Cakap, Aman, Budaya, dan Etis) dari Kemkomdigi dan Siberkreasi membantu mahasiswa memutus rantai pesan berantai yang menyesatkan.',
    imageSrc: '/src/assets/images/artikel_pesan_berantai_1795886917324.jpg',
    imageAlt:
      'Ilustrasi minimalis ponsel dengan gelembung pesan dan kaca pembesar bertanda centang',
    paragraphs: [
      'Kementerian Komunikasi dan Digital (Kemkomdigi) bersama Gerakan Nasional Literasi Digital (GNLD) Siberkreasi dan Jaringan Pegiat Literasi Digital (Japelidi) merumuskan empat pilar utama literasi digital yang mudah diingat sebagai CABE: Cakap Bermedia Digital (Digital Skills), Aman Bermedia Digital (Digital Safety), Budaya Bermedia Digital (Digital Culture), dan Etis Bermedia Digital (Digital Ethics).',
      'Salah satu tantangan sehari-hari yang paling sering dihadapi mahasiswa adalah pesan berantai (broadcast) di grup WhatsApp atau Telegram. Pesan hoaks biasanya memakai kalimat bernada panik atau mendesak, misalnya "segera sebarkan ke 10 grup sebelum dihapus" atau "info resmi A1 dari orang dalam", agar pembaca langsung menekan tombol teruskan tanpa sempat memeriksa kebenarannya.',
      'Berdasarkan pola yang kerap dicatat TurnBackHoax.id milik MAFINDO, pesan berantai palsu hampir selalu mencatut nama lembaga terpercaya tanpa tautan rujukan yang bisa diverifikasi, tidak mencantumkan tanggal kejadian yang jelas, dan memakai ejaan atau tanda seru yang berlebihan untuk memancing emosi.',
      'Menerapkan prinsip "Saring Sebelum Sharing" berarti memberi jeda sejenak sebelum meneruskan informasi apa pun. Jika kita tidak yakin sumber aslinya, menahan diri untuk tidak membagikan pesan tersebut sudah merupakan kontribusi nyata menjaga ruang informasi kampus tetap sehat.',
    ],
    checklistTitle: 'Langkah Cepat Menghadapi Pesan Berantai',
    checklist: [
      'Pahami 4 pilar literasi digital: Cakap, Aman, Budaya, dan Etis dalam setiap aktivitas daring.',
      'Curigai pesan yang mendesak agar segera disebarkan atau memicu rasa takut berlebihan.',
      'Pastikan pesan menyebut siapa pembuat resmi, kapan peristiwa terjadi, dan sumber rujukannya.',
      'Jika ragu, tahan penyebaran lalu periksa di TurnBackHoax.id atau kanal resmi lembaga terkait.',
    ],
    sources: [
      {
        title: 'Portal Resmi Literasi Digital Indonesia (Kurikulum 4 Pilar)',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id',
      },
      {
        title: 'Gerakan Nasional Literasi Digital — Modul Cakap, Aman, Budaya & Etis',
        publisher: 'Siberkreasi',
        url: 'https://gnld.siberkreasi.id',
      },
      {
        title: 'Basis Data Klarifikasi Hoaks & Pesan Berantai',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'artikel-sumber-tanggal',
    category: 'Cek Fakta & Verifikasi',
    readMinutes: 4,
    title: 'Teknik Cek Fakta Profesional: Verifikasi Sumber, Tanggal, dan Bukti Visual',
    summary:
      'Belajar metode periksa fakta ala koalisi CekFakta dan MAFINDO untuk mengecek keaslian berita, foto lama yang didaur ulang, serta kredibilitas media.',
    imageSrc: '/src/assets/images/artikel_sumber_tanggal_1795886919142.jpg',
    imageAlt:
      'Ilustrasi minimalis halaman dokumen, kalender, dan kompas pengecekan konteks',
    paragraphs: [
      'Di tengah derasnya arus unggahan media sosial, membaca judul atau melihat potongan tangkapan layar saja sangat rawan menimbulkan salah paham. Koalisi CekFakta—yang diinisiasi MAFINDO, AJI, AMSI, dan berbagai media nasional—menekankan bahwa verifikasi harus menyentuh isi berita secara utuh, sumber rujukan, dan konteks waktu.',
      'Salah satu jenis hoaks paling umum adalah konteks yang keliru (false context): foto atau video kejadian bertahun-tahun lalu diunggah ulang seolah baru saja terjadi hari ini. Untuk mengeceknya, mahasiswa dapat menggunakan fitur pencarian gambar terbalik (reverse image search) seperti Google Lens atau Yandex Images guna menemukan kapan dan di mana foto tersebut pertama kali terbit.',
      'Selain memeriksa tanggal publikasi, selalu cek halaman "Tentang Kami" atau "Susunan Redaksi" pada situs berita yang baru pertama kali kita jumpai. Media pers yang kredibel memiliki alamat redaksi jelas, penanggung jawab yang dapat dihubungi, serta terverifikasi oleh Dewan Pers.',
      'Langkah terakhir yang paling ampuh adalah teknik baca menyamping (lateral reading): buka tab baru di peramban, ketik kata kunci klaim ditambah kata "cek fakta" atau "hoaks", lalu bandingkan pemberitaannya di minimal dua media arus utama atau portal klarifikasi resmi.',
    ],
    checklistTitle: 'Empat Langkah Cek Fakta Ala Jurnalis',
    checklist: [
      'Baca artikel secara penuh dari judul hingga paragraf akhir sebelum menyimpulkan.',
      'Cek tanggal terbit dan cocokkan apakah foto/video merupakan dokumentasi baru atau lama.',
      'Gunakan reverse image search (seperti Google Lens) untuk melacak asal foto viral.',
      'Lakukan cek silang (lateral reading) di CekFakta.com, TurnBackHoax.id, atau minimal dua media kredibel.',
    ],
    sources: [
      {
        title: 'CekFakta.com — Kolaborasi Pemeriksaan Fakta Nasional',
        publisher: 'Koalisi Cek Fakta (MAFINDO, AJI, AMSI)',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Masyarakat Anti Fitnah Indonesia — Panduan Periksa Fakta',
        publisher: 'MAFINDO',
        url: 'https://www.mafindo.or.id',
      },
      {
        title: 'Arsip Pemeriksaan Fakta & Klarifikasi Publik',
        publisher: 'TurnBackHoax.id',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'artikel-saring-sharing',
    category: 'Algoritma & Media Sosial',
    readMinutes: 4,
    title: 'Memahami Echo Chamber, Filter Bubble, dan Cara Menjaga Objektivitas Daring',
    summary:
      'Algoritma media sosial cenderung menyajikan konten yang sesuai selera kita saja. Kenali cara kerja filter bubble dan echo chamber agar tetap berpikir kritis.',
    imageSrc: '/src/assets/images/artikel_saring_sharing_1795886920660.jpg',
    imageAlt:
      'Ilustrasi minimalis corong penyaring yang menyaring ikon berbagi dan perisai',
    paragraphs: [
      'Pernahkah linimasa media sosialmu terasa dipenuhi pendapat yang seragam seolah semua orang setuju dengan pandanganmu? Fenomena ini berkaitan erat dengan dua konsep literasi media penting, yaitu filter bubble (gelembung filter) dan echo chamber (ruang gema).',
      'Filter bubble terjadi secara otomatis karena algoritma platform—seperti mesin pencari, TikTok, Instagram, atau YouTube—menyaring dan merekomendasikan konten berdasarkan riwayat klik, durasi tonton, dan suka (like) pengguna. Akibatnya, konten dengan sudut pandang berbeda jarang muncul di layar.',
      'Sementara itu, echo chamber terbentuk ketika pengguna secara sosial berkumpul hanya dengan akun atau komunitas yang sependapat, sehingga keyakinan awal terus diperkuat berulang kali dan informasi koreksi sulit menembus. Kedua kondisi ini membuat seseorang lebih mudah terpicu bias konfirmasi (confirmation bias) dan menelan mentah-mentah hoaks yang sesuai seleranya.',
      'Sebagai insan akademis, mahasiswa dapat keluar dari ruang gema dengan sengaja mengikuti sumber informasi beragam yang terverifikasi, rutin membersihkan riwayat pencarian atau mencoba mode penyamaran saat riset, serta tetap menerapkan tiga saringan sebelum berbagi: Benar, Bermanfaat, dan Aman.',
    ],
    checklistTitle: 'Cara Keluar dari Filter Bubble & Echo Chamber',
    checklist: [
      'Ikuti beberapa sumber berita dan kanal edukasi kredibel dari sudut pandang yang beragam.',
      'Waspadai bias konfirmasi: tetap periksa bukti walau sebuah kabar terasa cocok dengan opinimu.',
      'Gunakan pertanyaan saring sebelum sharing: apakah benar, bermanfaat, dan aman dibagikan?',
      'Segera sampaikan ralat dengan sopan jika pernah terlanjur membagikan informasi yang keliru.',
    ],
    sources: [
      {
        title: 'Edukasi Literasi Informasi & Bias Media Sosial',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Modul Etis & Budaya Bermedia Digital',
        publisher: 'Gerakan Nasional Literasi Digital Siberkreasi',
        url: 'https://gnld.siberkreasi.id',
      },
      {
        title: 'Media and Information Literacy (MIL) Resources',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
    ],
  },
  {
    id: 'artikel-phishing-keamanan',
    category: 'Keamanan Siber',
    readMinutes: 4,
    title: 'Waspada Phishing, Jebakan File APK, dan Rekayasa Sosial (Social Engineering)',
    summary:
      'Kenali modus penipuan digital yang menyamar sebagai instansi resmi, tautan tiruan, dan manipulasi psikologis berdasarkan imbauan resmi BSSN dan Kemkomdigi.',
    imageSrc: '/src/assets/images/artikel_phishing_keamanan_1795898810952.jpg',
    imageAlt:
      'Ilustrasi minimalis ponsel dengan perisai gembok yang menangkis kail pancing surat mencurigakan',
    paragraphs: [
      'Badan Siber dan Sandi Negara (BSSN) mencatat bahwa phishing merupakan salah satu metode serangan siber paling sering menargetkan pengguna individu maupun instansi. Dalam serangan phishing, pelaku menyamar sebagai pihak terpercaya—seperti admin kampus, bank, kurir paket, atau lembaga pemerintah—untuk mencuri kata sandi, PIN, nomor kartu, maupun kode OTP.',
      'Selain melalui email palsu dan situs tiruan dengan alamat domain mirip (typosquatting), modus phishing di Indonesia juga marak memanfaatkan pengiriman file aplikasi berbahaya berekstensi .apk lewat aplikasi pesan. File tersebut sering disamarkan sebagai "Undangan Pernikahan", "Resi Paket", atau "Surat Tilang", yang bila dipasang akan menyadap SMS termasuk kode OTP perbankan.',
      'Serangan phishing hampir selalu dibarengi rekayasa sosial (social engineering), yakni teknik manipulasi psikologis yang memicu rasa panik, takut akun diblokir, atau tergiur hadiah mendadak agar korban bertindak tergesa-gesa tanpa berpikir panjang.',
      'Aturan emas keamanan siber menurut Modul Aman Bermedia Digital adalah tidak pernah menyerahkan kata sandi, PIN, ataupun kode OTP kepada siapa pun—termasuk pihak yang mengaku petugas resmi. Jika menerima pesan mencurigakan, tutup pesan tersebut dan hubungi saluran resmi instansi secara mandiri.',
    ],
    checklistTitle: 'Langkah Pertahanan Menghadapi Phishing',
    checklist: [
      'Periksa ejaan alamat situs (URL) secara teliti sebelum mengetikkan email atau kata sandi.',
      'Jangan pernah mengunduh dan memasang file berekstensi .apk yang dikirim dari nomor tak dikenal.',
      'Rahasiakan kata sandi, PIN, dan kode OTP—pihak resmi tidak pernah memintanya.',
      'Tenangkan diri saat menerima pesan bernada ancaman atau hadiah dadakan, lalu cek ke kanal resmi.',
    ],
    sources: [
      {
        title: 'Imbauan Keamanan Siber & Edukasi Anti-Phishing',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Modul Aman Bermedia Digital',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'artikel-jejak-privasi',
    category: 'Privasi & Hukum Data',
    readMinutes: 5,
    title: 'Melindungi Data Pribadi & Jejak Digital Menurut UU PDP No. 27 Tahun 2022',
    summary:
      'Pahami perbedaan data pribadi umum dan spesifik yang dilindungi UU PDP serta cara bijak menjaga jejak digital demi keamanan dan masa depan karier.',
    imageSrc: '/src/assets/images/artikel_jejak_privasi_1795898812030.jpg',
    imageAlt:
      'Ilustrasi minimalis jejak kaki digital di dalam perisai biru bersama kartu profil bergembok',
    paragraphs: [
      'Setiap kali kita mengunggah foto, menulis komentar, mengisi formulir daring, atau memberi izin lokasi pada aplikasi, kita meninggalkan jejak digital (digital footprint). Jejak digital terbagi menjadi dua: jejak aktif yang sengaja kita bagikan (seperti unggahan media sosial) dan jejak pasif yang terekam otomatis oleh sistem (seperti alamat IP, cookies, dan riwayat pencarian).',
      'Di Indonesia, pelindungan data pribadi kini memiliki payung hukum kuat melalui Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) yang diundangkan pada 17 Oktober 2022. UU PDP membedakan dua kategori data, yaitu data pribadi bersifat umum (nama lengkap, jenis kelamin, kewarganegaraan) dan data pribadi bersifat spesifik (data kesehatan, data biometrik, data genetika, catatan kejahatan, serta data keuangan pribadi).',
      'UU PDP menjamin hak subjek data, antara lain hak memperoleh informasi tujuan pemrosesan data, hak memperbaiki data yang keliru, hak menarik kembali persetujuan, serta hak meminta penghapusan data pribadi. Selain itu, penggunaan atau penyebaran data pribadi orang lain secara melawan hukum dapat dikenai sanksi administratif hingga pidana.',
      'Meski hukum melindungi warga negara, kebiasaan oversharing tetap menjadi celah paling rawan. Hindari mempublikasikan foto KTP, Kartu Tanda Mahasiswa (KTM), boarding pass tiket pesawat, alamat rumah, maupun jadwal lokasi secara real-time di akun publik karena dapat disalahgunakan untuk pencurian identitas dan penipuan.',
    ],
    checklistTitle: 'Audit Privasi & Jejak Digital Mahasiswa',
    checklist: [
      'Jangan pernah mengunggah foto KTP, KTM, nomor rekening, atau tiket perjalanan di ruang publik.',
      'Pahami hakmu sebagai pemilik data berdasarkan UU PDP sebelum menyetujui izin aplikasi.',
      'Atur visibilitas akun media sosial dan tinjau izin akses kamera, mikrofon, serta lokasi di ponsel.',
      'Cek namamu secara berkala di mesin pencari untuk memastikan jejak digital tetap profesional.',
    ],
    sources: [
      {
        title: 'Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)',
        publisher: 'Database Peraturan Perundang-undangan RI (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
      {
        title: 'Panduan Pengamanan Data & Privasi Siber',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'artikel-cyberbullying-kampus',
    category: 'Anti-Perundungan',
    readMinutes: 4,
    title: 'Mencegah Cyberbullying, Doxing, dan Kekerasan Digital di Lingkungan Kampus',
    summary:
      'Pelajari bentuk-bentuk perundungan siber, ancaman doxing, dan panduan penanganan bagi korban maupun saksi berdasarkan rujukan UNICEF Indonesia dan SAFEnet.',
    imageSrc: '/src/assets/images/artikel_cyberbullying_kampus_1795898812266.jpg',
    imageAlt:
      'Ilustrasi minimalis balon obrolan ramah berhati biru dengan perisai pelindung yang menghalau pesan kasar',
    paragraphs: [
      'Menurut UNICEF Indonesia, cyberbullying adalah perundungan yang dilakukan menggunakan teknologi digital—baik melalui media sosial, aplikasi pesan, platform gim, maupun ponsel—secara berulang untuk menakuti, membuat marah, atau mempermalukan pihak yang menjadi sasaran.',
      'Bentuk kekerasan digital yang kerap ditemui di lingkungan mahasiswa mencakup komentar penghinaan fisik (body shaming), penyebaran rumor lewat akun anonim, pengucilan di grup akademik, hingga doxing—yaitu membocorkan data pribadi seseorang (seperti nomor ponsel atau alamat rumah) tanpa izin demi mengintimidasi korban.',
      'Lembaga pembela hak digital SAFEnet juga menyoroti meningkatnya kasus Kekerasan Berbasis Gender Online (KBGO), termasuk ancaman penyebaran konten intim non-konsensual. Dampak psikologisnya sangat serius karena jejak digital serangan dapat diakses selama 24 jam dan cepat menyebar luas jika warganet ikut membagikan ulang.',
      'Memutus rantai perundungan membutuhkan keberanian bersama: jangan membalas provokasi pelaku dengan makian, dokumentasikan semua bukti berupa tangkapan layar lengkap dengan tautan akun dan waktu kejadian, gunakan fitur blokir serta lapor pada platform, lalu dampingi korban untuk mencari bantuan konselor kampus atau layanan pendampingan resmi.',
    ],
    checklistTitle: 'Tindakan Tepat Saat Menghadapi Cyberbullying & Doxing',
    checklist: [
      'Simpan tangkapan layar (screenshot) beserta URL akun pelaku dan waktu kejadian sebagai bukti.',
      'Jangan melayani makian pelaku; segera gunakan fitur blokir, batasi komentar, dan laporkan akun.',
      'Tolak ikut menertawakan, mengomentari, atau meneruskan unggahan yang mempermalukan orang lain.',
      'Dukung teman yang menjadi korban dan hubungi layanan konseling kampus atau lembaga pendamping seperti SAFEnet.',
    ],
    sources: [
      {
        title: 'Cyberbullying: Apa Itu dan Bagaimana Menghentikannya?',
        publisher: 'UNICEF Indonesia',
        url: 'https://www.unicef.org/indonesia/id/child-protection/apa-itu-cyberbullying',
      },
      {
        title: 'Panduan Hak Digital, Anti-Doxing, dan Penanganan KBGO',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
    ],
  },
  {
    id: 'artikel-deepfake-ai',
    category: 'AI & Manipulasi Media',
    readMinutes: 4,
    title: 'Mewaspadai Deepfake & Manipulasi Audio-Visual Berbasis Kecerdasan Buatan (AI)',
    summary:
      'Teknologi AI kini mampu meniru wajah dan suara tokoh publik maupun kerabat. Pelajari tanda-tanda deepfake dan cara memverifikasinya agar tidak tertipu.',
    imageSrc: '/src/assets/images/artikel_deepfake_ai_1795900861627.jpg',
    imageAlt:
      'Ilustrasi minimalis layar ponsel berisi topeng wajah sintetis dan gelombang suara yang diperiksa kaca pembesar',
    paragraphs: [
      'Deepfake adalah konten video, gambar, atau rekaman suara palsu yang diciptakan menggunakan kecerdasan buatan (Artificial Intelligence / deep learning) sehingga tampak dan terdengar sangat meyakinkan seolah-olah seseorang benar-benar mengatakan atau melakukan sesuatu.',
      'Koalisi CekFakta dan BSSN mengingatkan bahwa deepfake kini banyak disalahgunakan untuk penipuan finansial dan disinformasi. Contohnya meliputi video tokoh terkenal yang seolah mempromosikan investasi ilegal atau judi daring, hingga modus kloning suara (voice cloning) yang meniru suara anggota keluarga untuk meminta transfer uang darurat.',
      'Meski teknologi AI makin halus, konten deepfake sering meninggalkan petunjuk janggal jika diamati dengan tenang: gerakan bibir kurang sinkron dengan bunyi ucapan, kedipan mata terlalu jarang atau kaku, batas antara wajah dan rambut tampak buram saat kepala menoleh, serta intonasi suara terasa datar tanpa jeda napas alami.',
      'Untuk mencegah penipuan berbasis AI, selalu lakukan verifikasi lintas kanal. Jika melihat video pernyataan mengejutkan dari tokoh publik, cek akun terverifikasi atau siaran pers resminya. Jika menerima telepon suara kerabat yang mendesak minta transfer uang, tutup telepon terlebih dahulu lalu hubungi balik lewat nomor lain atau tanyakan hal pribadi yang hanya kalian berdua ketahui.',
    ],
    checklistTitle: 'Tanda Visual-Audio & Cara Cek Konten Deepfake',
    checklist: [
      'Amati sinkronisasi gerak bibir, kedipan mata, pencahayaan pipi, dan tepian wajah saat objek bergerak.',
      'Dengarkan apakah intonasi suara terasa terlalu datar, berulang, atau minim jeda napas alami.',
      'Verifikasi klaim video tokoh publik lewat kanal resmi atau portal periksa fakta seperti CekFakta.com.',
      'Jika ada telepon kerabat meminta uang mendesak, tutup lalu konfirmasi lewat panggilan balik atau pertanyaan rahasia.',
    ],
    sources: [
      {
        title: 'Edukasi Ancaman Rekayasa Sosial & Manipulasi Siber Modern',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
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
    ],
  },
  {
    id: 'artikel-password-2fa',
    category: 'Keamanan Akun',
    readMinutes: 4,
    title: 'Keamanan Kata Sandi Kuat & Pentingnya Autentikasi Dua Faktor (2FA)',
    summary:
      'Satu kata sandi yang dipakai berulang di banyak layanan membuat akun rentan dibobol. Pelajari strategi passphrase dan perlindungan ganda 2FA.',
    imageSrc: '/src/assets/images/artikel_password_2fa_1795900862213.jpg',
    imageAlt:
      'Ilustrasi minimalis gembok digital terhubung ke ponsel berlogo perisai dan kunci autentikasi dua faktor',
    paragraphs: [
      'Banyak kasus pengambilalihan akun mahasiswa bermula dari kebiasaan memakai kata sandi yang terlalu mudah ditebak—seperti tanggal lahir, NIM, atau kata "123456"—serta menggunakan satu kata sandi yang sama di berbagai situs. Jika satu situs mengalami kebocoran data, peretas dapat langsung mencoba kombinasi email dan sandi yang sama ke akun lain (teknik credential stuffing).',
      'BSSN dan Modul Aman Bermedia Digital menyarankan penerapan kata sandi yang panjang, unik di setiap layanan, dan memadukan huruf besar, huruf kecil, angka, serta simbol. Cara yang jauh lebih mudah diingat sekaligus kuat adalah memakai frasa sandi (passphrase), yaitu rangkaian 3–4 kata acak panjang ditambah angka dan simbol, misalnya minimal 12 karakter.',
      'Namun, kata sandi kuat saja belum cukup. Pengguna sangat dianjurkan mengaktifkan Autentikasi Dua Faktor (2FA / Two-Factor Authentication). Dengan 2FA, siapa pun yang hendak masuk ke akun tetap membutuhkan bukti kedua selain kata sandi, seperti kode 6 digit yang berubah setiap 30 detik di aplikasi autentikator.',
      'Bila tersedia pilihan metode 2FA, aplikasi autentikator (seperti Google Authenticator atau Microsoft Authenticator) jauh lebih aman dibanding kode OTP lewat SMS karena terhindar dari risiko pembajakan kartu SIM (SIM swap). Jangan lupa menyimpan kode cadangan (backup codes) di tempat aman jika sewaktu-waktu ponsel hilang.',
    ],
    checklistTitle: 'Standar Emas Keamanan Akun Digital',
    checklist: [
      'Gunakan kata sandi atau frasa sandi minimal 12 karakter dengan kombinasi huruf besar, kecil, angka, dan simbol.',
      'Bedakan kata sandi antara email utama, portal akademik kampus, media sosial, dan layanan keuangan.',
      'Aktifkan 2FA menggunakan aplikasi autentikator pada seluruh akun penting milikmu.',
      'Simpan backup codes di tempat aman dan gunakan pengelola sandi (password manager) bila perlu.',
    ],
    sources: [
      {
        title: 'Panduan Higienitas Kata Sandi & Autentikasi Sistem Elektronik',
        publisher: 'Badan Siber dan Sandi Negara (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Modul Aman Bermedia Digital — Keamanan Akun & 2FA',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'artikel-misinformasi-clickbait',
    category: 'Literasi Informasi',
    readMinutes: 4,
    title: 'Membedakan Misinformasi, Disinformasi, Malinformasi, dan Jebakan Clickbait',
    summary:
      'Tidak semua informasi keliru dibuat dengan niat yang sama. Pahami 3 kategori gangguan informasi versi UNESCO serta cara mengenali judul clickbait.',
    imageSrc: '/src/assets/images/artikel_misinformasi_clickbait_1795900862603.jpg',
    imageAlt:
      'Ilustrasi minimalis kartu berita bertanda seru sensasional dibanding dokumen terverifikasi dengan kaca pembesar',
    paragraphs: [
      'Dalam panduan literasi media UNESCO, gangguan informasi (information disorder) dibagi menjadi tiga kategori utama berdasarkan kebenaran konten dan ada tidaknya niat merugikan: Misinformasi, Disinformasi, dan Malinformasi.',
      'Misinformasi adalah informasi yang salah, tetapi disebarkan tanpa niat menipu karena pengirimnya sendiri mengira kabar itu benar—misalnya seseorang meneruskan jadwal ujian yang ternyata sudah berubah. Sebaliknya, Disinformasi adalah informasi palsu yang sengaja dibuat dan disebarkan demi menyesatkan, memancing kebencian, atau meraih keuntungan pribadi.',
      'Sementara itu, Malinformasi adalah informasi yang sebenarnya berbasis fakta, tetapi sengaja disebarluaskan di luar konteks atau tanpa izin untuk menyakiti dan menjatuhkan reputasi seseorang, misalnya membocorkan data privat atau foto masa lalu seseorang secara jahat.',
      'Selain tiga kategori tersebut, pengguna internet juga kerap terjebak clickbait—judul atau gambar pratinjau yang dibuat sensasional, hiperbolis, atau menggantung ("Nomor 4 Bikin Kaget!") demi memancing klik demi trafik iklan. Kebiasaan membaca isi secara utuh dan memilih media terpercaya akan membebaskan kita dari jebakan clickbait maupun gangguan informasi.',
    ],
    checklistTitle: 'Ringkasan Membedakan Jenis Gangguan Informasi',
    checklist: [
      'Misinformasi: Informasi salah, disebarkan tanpa niat jahat (karena keliru atau belum mengecek).',
      'Disinformasi: Informasi palsu yang sengaja direkayasa dan disebarkan untuk menyesatkan publik.',
      'Malinformasi: Fakta nyata yang sengaja disalahgunakan atau dibocorkan untuk merugikan pihak lain.',
      'Waspadai judul clickbait yang memakai huruf kapital berlebihan dan kalimat menggantung demi klik.',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation: Handbook for Journalism Education',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Klasifikasi Misinformasi, Disinformasi & Cek Fakta Indonesia',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Edukasi Publik Anti-Disinformasi',
        publisher: 'Masyarakat Anti Fitnah Indonesia (MAFINDO)',
        url: 'https://www.mafindo.or.id',
      },
    ],
  },
  {
    id: 'artikel-hak-cipta-sitasi',
    category: 'Etika Akademik & HKI',
    readMinutes: 5,
    title: 'Etika Sitasi Akademik, Hak Cipta Digital, dan Pencegahan Plagiarisme Mahasiswa',
    summary:
      'Menghargai karya orang lain di internet adalah wujud integritas mahasiswa. Pahami aturan UU Hak Cipta No. 28 Tahun 2014 dan cara sitasi bebas plagiarisme.',
    imageSrc: '/src/assets/images/artikel_hak_cipta_sitasi_1795900865184.jpg',
    imageAlt:
      'Ilustrasi minimalis buku akademik terbuka dengan tanda kutip, pena, dan perisai simbol hak cipta',
    paragraphs: [
      'Kemudahan menyalin-tempel (copy-paste) teks, gambar, kode program, maupun makalah dari internet sering membuat sebagian pelajar lupa bahwa hampir semua karya digital dilindungi hukum. Di Indonesia, perlindungan kekayaan intelektual atas karya ilmu pengetahuan, seni, sastra, dan program komputer diatur dalam Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta.',
      'Menurut UU Hak Cipta yang dikelola Direktorat Jenderal Kekayaan Intelektual (DJKI) Kemenkumham, hak cipta timbul secara otomatis sejak suatu karya diwujudkan dalam bentuk nyata. Hak cipta mencakup dua komponen: Hak Moral (hak pencipta agar namanya tetap dicantumkan dan karyanya tidak diubah sembarangan, yang melekat abadi) serta Hak Ekonomi (hak memperoleh manfaat ekonomi dari karya tersebut).',
      'Di dunia perkuliahan, mengambil tulisan, gagasan, atau data milik orang lain tanpa menyebutkan sumbernya termasuk tindakan plagiarisme—yang dilarang tegas dalam Permendiknas Nomor 17 Tahun 2010 tentang Pencegahan dan Penanggulangan Plagiat di Perguruan Tinggi. Mengubah beberapa kata tanpa menyebut rujukan asli tetap tergolong pelanggaran integritas akademik.',
      'Cara aman dan etis saat menyusun makalah, proyek perangkat lunak, maupun konten digital adalah melakukan parafrase dengan pemahaman sendiri sambil mencantumkan sitasi lengkap (misalnya gaya APA atau IEEE), serta memanfaatkan aset berlisensi terbuka seperti Creative Commons (CC) sambil tetap mematuhi syarat atribusi penciptanya.',
    ],
    checklistTitle: 'Praktik Integritas Akademik & Hak Cipta Digital',
    checklist: [
      'Selalu cantumkan sumber sitasi dan daftar pustaka lengkap saat mengutip gagasan, data, atau gambar.',
      'Lakukan parafrase dengan bahasa sendiri secara utuh, bukan sekadar copy-paste atau mengganti sinonim.',
      'Pahami perbedaan Hak Moral (pengakuan nama pencipta) dan Hak Ekonomi dalam UU No. 28 Tahun 2014.',
      'Gunakan foto, ikon, dan kode sumber terbuka sesuai lisensinya (seperti Creative Commons atau MIT).',
    ],
    sources: [
      {
        title: 'Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta',
        publisher: 'Database Peraturan Perundang-undangan RI (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-28-tahun-2014',
      },
      {
        title: 'Portal Resmi Direktorat Jenderal Kekayaan Intelektual (Hak Cipta)',
        publisher: 'DJKI Kementerian Hukum & HAM RI',
        url: 'https://www.dgip.go.id',
      },
      {
        title: 'Modul Etis Bermedia Digital — Hak Cipta & Anti-Plagiasi',
        publisher: 'Kementerian Komunikasi dan Digital & Siberkreasi',
        url: 'https://literasidigital.id',
      },
    ],
  },
];

// Mengembalikan daftar artikel sesuai bahasa aktif (Indonesia atau Inggris)
export function getArticles(language: Language): ArticleItem[] {
  return language === 'en' ? ARTICLES_EN : ARTICLES;
}
