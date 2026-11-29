import type { QuizQuestion } from '../../types/literacy';

/**
 * 20 soal kuis dari halaman Etika Digital & Pancasila:
 * - 10 soal dari Lima Sila Pancasila (2 soal per Sila)
 * - 6 soal dari Hak Warga Negara di Ruang Digital (2 soal per Hak)
 * - 4 soal dari Kewajiban Warga Negara di Ruang Digital
 */
export const ETHICS_QUIZ_QUESTIONS_ID: QuizQuestion[] = [
  // =========================================================================
  // SILA 1: Ketuhanan Yang Maha Esa (2 soal)
  // =========================================================================
  {
    id: 'q-eth-sila1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-1',
    sourceLabel: 'Etika & Pancasila · Sila 1',
    topic: 'Sila 1 Pancasila di Ruang Digital',
    question:
      'Manakah tindakan mahasiswa yang paling mencerminkan pengamalan Sila Pertama Pancasila (Ketuhanan Yang Maha Esa) di ruang digital?',
    options: [
      {
        id: 'a',
        label:
          'Menjaga kejujuran saat berbagi informasi, mencantumkan sumber tugas dengan jujur, dan tidak menghina keyakinan orang lain di kolom komentar',
      },
      {
        id: 'b',
        label:
          'Berdebat keras di kolom komentar untuk memaksakan pandangan pribadi kepada pengguna lain',
      },
      {
        id: 'c',
        label:
          'Mengunggah ulang materi orang lain tanpa menyebutkan sumber selama tidak ketahuan dosen',
      },
      {
        id: 'd',
        label:
          'Menyebarkan pesan berantai bernada provokatif tanpa memeriksa kebenarannya terlebih dahulu',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sila Pertama di ruang digital diwujudkan melalui sikap menghormati keberagaman keyakinan, tidak merendahkan ibadah pihak lain, serta menjaga kejujuran dalam berkomunikasi dan mencantumkan sumber tugas.',
  },
  {
    id: 'q-eth-sila1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-1',
    sourceLabel: 'Etika & Pancasila · Sila 1',
    topic: 'Kejujuran & Toleransi Keyakinan',
    question:
      'Benar atau Salah: Menghindari komentar yang merendahkan ibadah atau keyakinan pihak lain di media sosial merupakan wujud nyata pengamalan Sila Pertama Pancasila.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Ruang digital dihuni masyarakat yang beragam keyakinan sehingga menjaga tutur kata yang jujur dan saling menghormati keyakinan orang lain adalah penerapan langsung nilai Sila Pertama.',
  },

  // =========================================================================
  // SILA 2: Kemanusiaan yang Adil dan Beradab (2 soal)
  // =========================================================================
  {
    id: 'q-eth-sila2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-2',
    sourceLabel: 'Etika & Pancasila · Sila 2',
    topic: 'Sila 2 Pancasila & Empati Digital',
    question:
      'Seorang mahasiswa menolak ikut mengolok-olok orang yang sedang viral dan tidak menyebarkan foto atau alamat rumah teman tanpa izin. Sikap ini paling erat mencerminkan nilai...',
    options: [
      { id: 'a', label: 'Sila Kedua: Kemanusiaan yang Adil dan Beradab' },
      { id: 'b', label: 'Sila Ketiga: Persatuan Indonesia' },
      { id: 'c', label: 'Sila Keempat: Kerakyatan dalam Permusyawaratan' },
      { id: 'd', label: 'Sila Kelima: Keadilan Sosial bagi Seluruh Rakyat' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sila Kedua menekankan empati, anti-perundungan siber, dan penghormatan terhadap martabat serta privasi manusia di balik setiap akun media sosial.',
  },
  {
    id: 'q-eth-sila2-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-2',
    sourceLabel: 'Etika & Pancasila · Sila 2',
    topic: 'Anti-Perundungan & Privasi',
    question:
      'Benar atau Salah: Mengunggah nomor telepon atau foto teman di media sosial tanpa izin tetap dibenarkan secara etika selama tujuannya hanya bercanda.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'false',
    explanation:
      'Salah. Sesuai nilai Sila Kedua, privasi dan perasaan setiap orang harus dihormati; menyebarkan foto, nomor telepon, atau alamat rumah teman tanpa izin melanggar etika digital meskipun berdalih bercanda.',
  },

  // =========================================================================
  // SILA 3: Persatuan Indonesia (2 soal)
  // =========================================================================
  {
    id: 'q-eth-sila3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-3',
    sourceLabel: 'Etika & Pancasila · Sila 3',
    topic: 'Sila 3 Pancasila & Anti-Provokasi',
    question:
      'Ketika menerima pesan berantai provokatif yang menjelekkan suku atau daerah tertentu di grup obrolan, tindakan yang paling sesuai dengan Sila Ketiga Pancasila adalah...',
    options: [
      {
        id: 'a',
        label:
          'Memutus rantai penyebaran pesan tersebut dan mengajak teman berdiskusi dengan kepala dingin',
      },
      {
        id: 'b',
        label:
          'Meneruskan pesan ke grup lain agar lebih banyak orang ikut terpancing emosi',
      },
      {
        id: 'c',
        label:
          'Membalas dengan hinaan balik terhadap daerah asal pengirim pesan',
      },
      {
        id: 'd',
        label:
          'Mengubah judul pesan agar lebih sensasional lalu mengunggahnya ke status media sosial',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sila Ketiga (Persatuan Indonesia) mendorong mahasiswa menolak hoaks pemecah belah, memutus rantai pesan provokatif bernuansa SARA, dan merawat kerukunan di ruang digital.',
  },
  {
    id: 'q-eth-sila3-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-3',
    sourceLabel: 'Etika & Pancasila · Sila 3',
    topic: 'Merawat Kerukunan Digital',
    question:
      'Benar atau Salah: Memutus rantai pesan provokatif yang memanfaatkan perbedaan suku atau daerah untuk memicu pertengkaran merupakan wujud penerapan Sila Ketiga Pancasila.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Menolak hoaks pemecah belah dan menjaga ruang digital tetap sejuk serta mempersatukan adalah inti penerapan Sila Ketiga (Persatuan Indonesia).',
  },

  // =========================================================================
  // SILA 4: Kerakyatan / Permusyawaratan (2 soal)
  // =========================================================================
  {
    id: 'q-eth-sila4-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-4',
    sourceLabel: 'Etika & Pancasila · Sila 4',
    topic: 'Sila 4 Pancasila & Musyawarah Daring',
    question:
      'Saat terjadi perbedaan pendapat dalam rapat daring organisasi kampus, sikap mahasiswa yang mencerminkan Sila Keempat Pancasila adalah...',
    options: [
      {
        id: 'a',
        label:
          'Menyampaikan argumen berbasis data secara jelas, mendengarkan tanggapan lain, dan menghormati keputusan bersama',
      },
      {
        id: 'b',
        label:
          'Menyerang karakter pribadi rekan yang berbeda pendapat di kolom obrolan',
      },
      {
        id: 'c',
        label:
          'Langsung keluar dari grup organisasi agar keputusan rapat tidak bisa disahkan',
      },
      {
        id: 'd',
        label:
          'Menyindir anggota lain lewat unggahan media sosial setelah rapat selesai',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Semangat musyawarah Sila Keempat di ruang digital berarti berdiskusi secara santun, menyampaikan argumen berbasis data tanpa menyerang pribadi, serta menghargai keputusan bersama.',
  },
  {
    id: 'q-eth-sila4-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-4',
    sourceLabel: 'Etika & Pancasila · Sila 4',
    topic: 'Etika Perbedaan Pendapat',
    question:
      'Benar atau Salah: Dalam semangat musyawarah Sila Keempat di forum daring, menyerang pribadi lawan bicara dibolehkan jika argumen mereka kurang populer.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'false',
    explanation:
      'Salah. Sila Keempat mengajarkan diskusi yang santun dan berbasis data; perbedaan pendapat ditanggapi pada substansi gagasannya, bukan dengan menyerang pribadi orang lain.',
  },

  // =========================================================================
  // SILA 5: Keadilan Sosial (2 soal)
  // =========================================================================
  {
    id: 'q-eth-sila5-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-5',
    sourceLabel: 'Etika & Pancasila · Sila 5',
    topic: 'Sila 5 Pancasila & Keadilan Akses',
    question:
      'Membuat konten edukasi dengan bahasa yang mudah dipahami berbagai kalangan serta selalu memberi kredit kepada pembuat gambar atau tulisan yang digunakan merupakan pengamalan...',
    options: [
      { id: 'a', label: 'Sila Kelima: Keadilan Sosial bagi Seluruh Rakyat Indonesia' },
      { id: 'b', label: 'Sila Pertama: Ketuhanan Yang Maha Esa' },
      { id: 'c', label: 'Sila Ketiga: Persatuan Indonesia' },
      { id: 'd', label: 'Sila Kedua: Kemanusiaan yang Adil dan Beradab' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sila Kelima di ruang digital tercermin melalui berbagi akses pengetahuan yang inklusif serta menghargai jerih payah pembuat karya dengan mencantumkan kredit tanpa menjiplak.',
  },
  {
    id: 'q-eth-sila5-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-5',
    sourceLabel: 'Etika & Pancasila · Sila 5',
    topic: 'Menghargai Karya Digital',
    question:
      'Benar atau Salah: Memberikan kredit kepada pembuat gambar atau tulisan asli yang dipakai dalam materi edukasi mendukung terciptanya keadilan sosial di ruang digital.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Ruang digital yang adil memberi akses belajar yang ramah sekaligus menghormati hak dan jerih payah para pencipta karya agar tidak dirugikan oleh penjiplakan.',
  },

  // =========================================================================
  // HAK WARGA NEGARA DI RUANG DIGITAL (6 soal)
  // =========================================================================
  {
    id: 'q-eth-hak1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-1',
    sourceLabel: 'Etika & Pancasila · Hak Digital 01',
    topic: 'Hak Memperoleh Informasi Benar',
    question:
      'Mahasiswa memeriksa jadwal dan pengumuman akademik langsung melalui saluran resmi kampus agar tidak dirugikan kabar simpang siur. Hal ini berkaitan erat dengan...',
    options: [
      { id: 'a', label: 'Hak memperoleh informasi yang benar dan jelas' },
      { id: 'b', label: 'Hak menyebarkan kabar viral secepat mungkin' },
      { id: 'c', label: 'Kewajiban mengunggah semua kegiatan harian ke publik' },
      { id: 'd', label: 'Hak mengubah pengumuman resmi demi hiburan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Setiap warga negara memiliki hak memperoleh informasi yang akurat dan jelas untuk belajar, mengambil keputusan, dan terhindar dari kerugian akibat rumor yang simpang siur.',
  },
  {
    id: 'q-eth-hak1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-1',
    sourceLabel: 'Etika & Pancasila · Hak Digital 01',
    topic: 'Akses Informasi Akurat',
    question:
      'Benar atau Salah: Setiap warga negara berhak mengakses informasi yang akurat dan jelas di ruang digital untuk belajar dan mengambil keputusan secara sehat.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Hak memperoleh informasi yang benar dan jelas merupakan salah satu hak mendasar warga negara di ruang digital.',
  },
  {
    id: 'q-eth-hak2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-2',
    sourceLabel: 'Etika & Pancasila · Hak Digital 02',
    topic: 'Hak Berpendapat Bertanggung Jawab',
    question:
      'Manakah contoh penggunaan hak menyampaikan pendapat secara bertanggung jawab di ruang digital?',
    options: [
      {
        id: 'a',
        label:
          'Menulis artikel opini kampus atau masukan layanan publik dengan bahasa sopan dan alasan berbasis data',
      },
      {
        id: 'b',
        label:
          'Menulis tuduhan tanpa bukti disertai kata-kata kasar karena merasa bebas berekspresi',
      },
      {
        id: 'c',
        label:
          'Menggunakan akun anonim untuk menyebarkan fitnah terhadap pihak yang tidak disukai',
      },
      {
        id: 'd',
        label:
          'Membagikan identitas pribadi orang lain saat tidak sepakat dengan pendapatnya',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Hak menyampaikan pendapat di ruang digital digunakan secara damai, sopan, dan didukung alasan berbasis data tanpa melanggar hak atau martabat pihak lain.',
  },
  {
    id: 'q-eth-hak2-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-2',
    sourceLabel: 'Etika & Pancasila · Hak Digital 02',
    topic: 'Batas Kebebasan Berpendapat',
    question:
      'Benar atau Salah: Kebebasan berpendapat di internet bersifat mutlak sehingga pengguna tidak perlu memikirkan privasi atau nama baik orang lain.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'false',
    explanation:
      'Salah. Hak berekspresi di ruang digital selalu berjalan beriringan dengan tanggung jawab menghormati privasi, nama baik, dan kenyamanan sesama warga negara.',
  },
  {
    id: 'q-eth-hak3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-3',
    sourceLabel: 'Etika & Pancasila · Hak Digital 03',
    topic: 'Hak Perlindungan Data & Keamanan',
    question:
      'Menolak permintaan pihak tidak jelas yang meminta kode verifikasi rahasia (OTP) atau foto kartu identitas merupakan langkah melindungi hak warga negara berupa...',
    options: [
      {
        id: 'a',
        label: 'Hak atas perlindungan data pribadi dan keamanan digital',
      },
      { id: 'b', label: 'Hak memublikasikan karya seni secara bebas' },
      { id: 'c', label: 'Hak menonaktifkan pengamanan akun di perangkat umum' },
      { id: 'd', label: 'Hak mengabaikan seluruh peraturan kampus' },
    ],
    correctOptionId: 'a',
    explanation:
      'Warga negara berhak merasa aman dari penyalahgunaan identitas, pencurian akun, serta penyebaran informasi pribadi tanpa persetujuan, termasuk menolak permintaan OTP dan foto KTP dari pihak tak jelas.',
  },
  {
    id: 'q-eth-hak3-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-3',
    sourceLabel: 'Etika & Pancasila · Hak Digital 03',
    topic: 'Keamanan Identitas Digital',
    question:
      'Benar atau Salah: Warga negara memiliki hak untuk dilindungi dari penyalahgunaan identitas, pencurian akun, dan penyebaran data pribadi tanpa persetujuan.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Perlindungan data pribadi dan keamanan digital adalah salah satu hak pokok warga negara agar dapat beraktivitas secara aman di internet.',
  },

  // =========================================================================
  // KEWAJIBAN WARGA NEGARA DI RUANG DIGITAL (4 soal)
  // =========================================================================
  {
    id: 'q-eth-kewajiban1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-1',
    sourceLabel: 'Etika & Pancasila · Kewajiban Digital 01',
    topic: 'Kewajiban Verifikasi Sebelum Berbagi',
    question:
      'Sebelum meneruskan pesan berantai berhadiah atau kabar darurat di grup WhatsApp, kewajiban utama setiap warga negara digital adalah...',
    options: [
      {
        id: 'a',
        label:
          'Memeriksa kebenaran dan kejelasan informasinya terlebih dahulu agar tidak ikut menyebarkan hoaks',
      },
      {
        id: 'b',
        label:
          'Langsung meneruskan pesan agar menjadi orang pertama yang membagikan kabar terbaru',
      },
      {
        id: 'c',
        label:
          'Menambahkan kata "wajib sebarkan" supaya anggota grup lain percaya',
      },
      {
        id: 'd',
        label:
          'Mengirimkan pesan ke semua kontak tanpa membaca isinya sampai selesai',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Warga negara berkewajiban memeriksa kebenaran informasi dan menahan diri agar tidak ikut menyebarkan kabar bohong, fitnah, atau informasi menyesatkan yang meresahkan.',
  },
  {
    id: 'q-eth-kewajiban1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'kewajiban-1',
    sourceLabel: 'Etika & Pancasila · Kewajiban Digital 01',
    topic: 'Menahan Diri dari Kabar Bohong',
    question:
      'Benar atau Salah: Menahan diri untuk tidak meneruskan pesan darurat palsu sebelum memastikan kebenarannya merupakan bagian dari kewajiban warga negara di ruang digital.',
    options: [
      { id: 'true', label: 'Benar' },
      { id: 'false', label: 'Salah' },
    ],
    correctOptionId: 'true',
    explanation:
      'Benar. Kewajiban memeriksa kebenaran sebelum membagikan membantu mencegah kepanikan publik dan memutus rantai penyebaran hoaks.',
  },
  {
    id: 'q-eth-kewajiban2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-2',
    sourceLabel: 'Etika & Pancasila · Kewajiban Digital 02',
    topic: 'Kewajiban Menghormati Pengguna Lain',
    question:
      'Meminta izin sebelum mengunggah foto bersama teman dan menghindari komentar kasar merupakan contoh tindakan nyata dari...',
    options: [
      {
        id: 'a',
        label: 'Kewajiban menghormati hak dan martabat pengguna lain',
      },
      { id: 'b', label: 'Hak membatasi akses internet orang lain' },
      { id: 'c', label: 'Kewajiban membagikan seluruh foto kegiatan kelas' },
      { id: 'd', label: 'Hak memakai karya orang lain tanpa izin' },
    ],
    correctOptionId: 'a',
    explanation:
      'Setiap pengguna internet berkewajiban menghormati privasi, nama baik, dan kenyamanan orang lain—termasuk meminta izin sebelum mengunggah foto bersama teman.',
  },
  {
    id: 'q-eth-kewajiban3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-3',
    sourceLabel: 'Etika & Pancasila · Kewajiban Digital 03',
    topic: 'Kewajiban Hukum & Hak Cipta',
    question:
      'Menuliskan kutipan secara jujur pada makalah kuliah dan tidak mengklaim karya orang lain sebagai buatan sendiri merupakan wujud nyata dari...',
    options: [
      {
        id: 'a',
        label: 'Kewajiban mematuhi norma hukum, kesopanan, dan hak cipta',
      },
      { id: 'b', label: 'Hak bebas menyalin teks daring tanpa sumber' },
      { id: 'c', label: 'Kewajiban menyembunyikan daftar pustaka tugas' },
      { id: 'd', label: 'Hak membagikan kode OTP demi kerja sama tim' },
    ],
    correctOptionId: 'a',
    explanation:
      'Aktivitas di ruang digital tetap terikat aturan hukum serta etika akademik, termasuk larangan plagiarisme dan kewajiban menghargai hak cipta dengan menulis kutipan secara jujur.',
  },
];

export const ETHICS_QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  // =========================================================================
  // PRINCIPLE 1: Belief in the One and Only God (2 questions)
  // =========================================================================
  {
    id: 'q-eth-sila1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-1',
    sourceLabel: 'Ethics & Pancasila · Principle 1',
    topic: 'Pancasila Principle 1 Online',
    question:
      'Which student action best reflects the First Principle of Pancasila (Belief in the One and Only God) in digital spaces?',
    options: [
      {
        id: 'a',
        label:
          'Communicating honestly, citing assignment sources truthfully, and refraining from insulting others’ beliefs in comment sections',
      },
      {
        id: 'b',
        label:
          'Arguing aggressively in comment threads to force personal beliefs onto other users',
      },
      {
        id: 'c',
        label:
          'Re-uploading someone else’s material without attribution as long as no lecturer notices',
      },
      {
        id: 'd',
        label:
          'Forwarding provocative chain messages without checking whether they are true',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'The First Principle in digital spaces is practiced by respecting diverse faiths, avoiding disparaging comments about others’ worship, and upholding honesty when sharing information and citing academic sources.',
  },
  {
    id: 'q-eth-sila1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-1',
    sourceLabel: 'Ethics & Pancasila · Principle 1',
    topic: 'Honesty & Respect for Faiths',
    question:
      'True or False: Refraining from disparaging comments about others’ worship or beliefs on social media is a direct practice of the First Principle of Pancasila.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. Digital spaces are shared by people of diverse faiths, so honest communication and mutual respect for others’ beliefs reflect the First Principle.',
  },

  // =========================================================================
  // PRINCIPLE 2: Just and Civilized Humanity (2 questions)
  // =========================================================================
  {
    id: 'q-eth-sila2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-2',
    sourceLabel: 'Ethics & Pancasila · Principle 2',
    topic: 'Pancasila Principle 2 & Empathy',
    question:
      'A student refuses to join online mockery of someone going viral and never posts a friend’s photo or home address without consent. This attitude most closely reflects...',
    options: [
      { id: 'a', label: 'Principle 2: Just and Civilized Humanity' },
      { id: 'b', label: 'Principle 3: The Unity of Indonesia' },
      { id: 'c', label: 'Principle 4: Democracy Guided by Deliberation' },
      { id: 'd', label: 'Principle 5: Social Justice for All People' },
    ],
    correctOptionId: 'a',
    explanation:
      'The Second Principle emphasizes empathy, rejecting cyberbullying, and honoring the feelings, dignity, and privacy of the real human beings behind every online account.',
  },
  {
    id: 'q-eth-sila2-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-2',
    sourceLabel: 'Ethics & Pancasila · Principle 2',
    topic: 'Anti-Cyberbullying & Privacy',
    question:
      'True or False: Posting a friend’s phone number or photos online without permission is ethically acceptable as long as it is meant as a joke.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'false',
    explanation:
      'False. Under the Second Principle, everyone’s privacy and dignity must be respected; sharing someone’s photos, phone number, or home address without permission violates digital ethics even as a joke.',
  },

  // =========================================================================
  // PRINCIPLE 3: The Unity of Indonesia (2 questions)
  // =========================================================================
  {
    id: 'q-eth-sila3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-3',
    sourceLabel: 'Ethics & Pancasila · Principle 3',
    topic: 'Pancasila Principle 3 & Harmony',
    question:
      'When you receive a provocative chain message attacking a specific ethnic group or region in a chat group, which action aligns with the Third Principle of Pancasila?',
    options: [
      {
        id: 'a',
        label:
          'Stop forwarding the message and encourage peers to discuss matters calmly',
      },
      {
        id: 'b',
        label:
          'Forward the message to more groups so others get angry as well',
      },
      {
        id: 'c',
        label:
          'Reply with insults targeting the sender’s home region',
      },
      {
        id: 'd',
        label:
          'Rewrite the headline to sound more sensational and post it publicly',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'The Third Principle (The Unity of Indonesia) calls on students to reject divisive hoaxes, stop provocative chain messages, and nurture calm, unifying digital spaces.',
  },
  {
    id: 'q-eth-sila3-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-3',
    sourceLabel: 'Ethics & Pancasila · Principle 3',
    topic: 'Nurturing Social Harmony',
    question:
      'True or False: Stopping provocative chain messages that exploit ethnic or regional differences to spark conflict puts the Third Principle of Pancasila into action.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. Rejecting divisive hoaxes and keeping digital conversations calm and unifying directly upholds the Third Principle of Pancasila.',
  },

  // =========================================================================
  // PRINCIPLE 4: Democracy & Deliberation (2 questions)
  // =========================================================================
  {
    id: 'q-eth-sila4-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-4',
    sourceLabel: 'Ethics & Pancasila · Principle 4',
    topic: 'Pancasila Principle 4 & Deliberation',
    question:
      'When viewpoints differ during an online student organization meeting, which behavior reflects the Fourth Principle of Pancasila?',
    options: [
      {
        id: 'a',
        label:
          'Presenting evidence-based proposals clearly, listening to others’ feedback, and honoring the collective decision',
      },
      {
        id: 'b',
        label:
          'Attacking the personal character of peers who disagree in the meeting chat',
      },
      {
        id: 'c',
        label:
          'Leaving the organization chat abruptly to block any collective agreement',
      },
      {
        id: 'd',
        label:
          'Posting passive-aggressive jabs about fellow members on social media afterward',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'The Fourth Principle’s spirit of deliberation online means debating politely, offering data-backed arguments without personal attacks, and respecting collective decisions.',
  },
  {
    id: 'q-eth-sila4-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-4',
    sourceLabel: 'Ethics & Pancasila · Principle 4',
    topic: 'Respectful Online Debate',
    question:
      'True or False: Under the Fourth Principle’s spirit of online deliberation, personal attacks are acceptable if the other person’s viewpoint is unpopular.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'false',
    explanation:
      'False. The Fourth Principle calls for polite, evidence-based discussion focused on ideas rather than attacking anyone personally.',
  },

  // =========================================================================
  // PRINCIPLE 5: Social Justice (2 questions)
  // =========================================================================
  {
    id: 'q-eth-sila5-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'sila-5',
    sourceLabel: 'Ethics & Pancasila · Principle 5',
    topic: 'Pancasila Principle 5 & Fairness',
    question:
      'Creating educational materials in clear, accessible language for diverse readers while always crediting original authors or illustrators reflects...',
    options: [
      { id: 'a', label: 'Principle 5: Social Justice for All the People of Indonesia' },
      { id: 'b', label: 'Principle 1: Belief in the One and Only God' },
      { id: 'c', label: 'Principle 3: The Unity of Indonesia' },
      { id: 'd', label: 'Principle 2: Just and Civilized Humanity' },
    ],
    correctOptionId: 'a',
    explanation:
      'The Fifth Principle in digital spaces means sharing inclusive access to knowledge and respecting creators’ hard work by giving proper credit without plagiarism.',
  },
  {
    id: 'q-eth-sila5-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'sila-5',
    sourceLabel: 'Ethics & Pancasila · Principle 5',
    topic: 'Crediting Original Creators',
    question:
      'True or False: Giving proper credit to the original authors or illustrators whose work you use in educational content supports social justice in digital spaces.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. A fair digital environment opens learning access inclusively while honoring creators’ rights and preventing plagiarism.',
  },

  // =========================================================================
  // CITIZEN RIGHTS IN DIGITAL SPACES (6 questions)
  // =========================================================================
  {
    id: 'q-eth-hak1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-1',
    sourceLabel: 'Ethics & Pancasila · Digital Right 01',
    topic: 'Right to Accurate Information',
    question:
      'Checking academic schedules and notices through official campus channels so students are not misled by rumors relates directly to the...',
    options: [
      { id: 'a', label: 'Right to accurate and clear information' },
      { id: 'b', label: 'Right to spread viral rumors as quickly as possible' },
      { id: 'c', label: 'Duty to publish every daily activity publicly' },
      { id: 'd', label: 'Right to alter official announcements for entertainment' },
    ],
    correctOptionId: 'a',
    explanation:
      'Every citizen has the right to access accurate, clear information to learn, make informed decisions, and avoid harm from unverified rumors.',
  },
  {
    id: 'q-eth-hak1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-1',
    sourceLabel: 'Ethics & Pancasila · Digital Right 01',
    topic: 'Access to Truthful Information',
    question:
      'True or False: Every citizen has the right to access truthful and clear information online to learn and make informed decisions safely.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. The right to accurate and clear information is a foundational digital citizenship right.',
  },
  {
    id: 'q-eth-hak2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-2',
    sourceLabel: 'Ethics & Pancasila · Digital Right 02',
    topic: 'Responsible Freedom of Expression',
    question:
      'Which example demonstrates exercising the right to express opinions responsibly in digital spaces?',
    options: [
      {
        id: 'a',
        label:
          'Writing a campus opinion piece or public-service feedback with polite language and data-backed reasoning',
      },
      {
        id: 'b',
        label:
          'Posting baseless accusations and insults under the excuse of free speech',
      },
      {
        id: 'c',
        label:
          'Using an anonymous account to spread slander against people you dislike',
      },
      {
        id: 'd',
        label:
          'Exposing someone’s personal identity because you disagree with their views',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Responsible expression means sharing ideas peacefully, politely, and with evidence-backed reasoning without infringing on others’ rights or dignity.',
  },
  {
    id: 'q-eth-hak2-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-2',
    sourceLabel: 'Ethics & Pancasila · Digital Right 02',
    topic: 'Limits of Online Expression',
    question:
      'True or False: Freedom of expression online is absolute, so users do not need to consider others’ privacy or reputation.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'false',
    explanation:
      'False. Online freedom of expression is always balanced by the duty to respect others’ privacy, reputation, and well-being.',
  },
  {
    id: 'q-eth-hak3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'hak-3',
    sourceLabel: 'Ethics & Pancasila · Digital Right 03',
    topic: 'Right to Data Protection & Safety',
    question:
      'Refusing requests from unverified parties asking for secret OTP codes or photos of ID cards directly safeguards which digital citizen right?',
    options: [
      {
        id: 'a',
        label: 'Right to personal data protection and digital safety',
      },
      { id: 'b', label: 'Right to publish artwork without limits' },
      { id: 'c', label: 'Right to disable account security on shared devices' },
      { id: 'd', label: 'Right to bypass all campus rules' },
    ],
    correctOptionId: 'a',
    explanation:
      'Citizens have the right to protection from identity misuse, account hijacking, and unauthorized personal data exposure, including refusing OTP and ID-card photo requests from unverified parties.',
  },
  {
    id: 'q-eth-hak3-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'hak-3',
    sourceLabel: 'Ethics & Pancasila · Digital Right 03',
    topic: 'Digital Identity Safety',
    question:
      'True or False: Citizens are entitled to protection against identity misuse, account hijacking, and unauthorized disclosure of personal data.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. Personal data protection and digital safety are core citizen rights in online environments.',
  },

  // =========================================================================
  // CITIZEN DUTIES IN DIGITAL SPACES (4 questions)
  // =========================================================================
  {
    id: 'q-eth-kewajiban1-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-1',
    sourceLabel: 'Ethics & Pancasila · Digital Duty 01',
    topic: 'Duty to Verify Before Sharing',
    question:
      'Before forwarding a prize chain message or an emergency alert in a WhatsApp group, what is a digital citizen’s primary duty?',
    options: [
      {
        id: 'a',
        label:
          'Verify the authenticity and clarity of the information first so you do not spread hoaxes',
      },
      {
        id: 'b',
        label:
          'Forward it immediately to be the first person sharing breaking news',
      },
      {
        id: 'c',
        label:
          'Add “must share” so other group members believe it faster',
      },
      {
        id: 'd',
        label:
          'Send it to all contacts without reading the message fully',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Citizens have a duty to verify truth before sharing and refrain from spreading hoaxes, slander, or misleading claims that cause public anxiety.',
  },
  {
    id: 'q-eth-kewajiban1-2',
    type: 'true-false',
    sourceKind: 'etika',
    sourceId: 'kewajiban-1',
    sourceLabel: 'Ethics & Pancasila · Digital Duty 01',
    topic: 'Refraining from Spreading Hoaxes',
    question:
      'True or False: Refraining from forwarding fake emergency alerts before confirming their authenticity is part of a citizen’s duty in digital spaces.',
    options: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    correctOptionId: 'true',
    explanation:
      'True. Checking truth before sharing helps prevent public panic and breaks the chain of misinformation.',
  },
  {
    id: 'q-eth-kewajiban2-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-2',
    sourceLabel: 'Ethics & Pancasila · Digital Duty 02',
    topic: 'Duty to Respect Other Users',
    question:
      'Asking permission before posting group photos with friends and avoiding harsh or demeaning comments is a concrete action of which digital duty?',
    options: [
      {
        id: 'a',
        label: 'Duty to respect other users’ rights and dignity',
      },
      { id: 'b', label: 'Right to block others from accessing the internet' },
      { id: 'c', label: 'Duty to upload every class activity photo publicly' },
      { id: 'd', label: 'Right to use others’ work without permission' },
    ],
    correctOptionId: 'a',
    explanation:
      'Every internet user has a duty to respect others’ privacy, reputation, and well-being—including asking consent before sharing group photos.',
  },
  {
    id: 'q-eth-kewajiban3-1',
    type: 'multiple-choice',
    sourceKind: 'etika',
    sourceId: 'kewajiban-3',
    sourceLabel: 'Ethics & Pancasila · Digital Duty 03',
    topic: 'Duty to Uphold Law & Copyright',
    question:
      'Writing honest citations in coursework papers and never claiming someone else’s work as your own directly fulfills which digital citizen duty?',
    options: [
      {
        id: 'a',
        label: 'Duty to uphold law, decency, and copyright',
      },
      { id: 'b', label: 'Right to copy online text freely without citing sources' },
      { id: 'c', label: 'Duty to hide bibliography references in assignments' },
      { id: 'd', label: 'Right to share OTP codes for teamwork' },
    ],
    correctOptionId: 'a',
    explanation:
      'Online activities remain bound by legal regulations and academic ethics, including prohibitions against plagiarism and respecting copyright through honest citations.',
  },
];
