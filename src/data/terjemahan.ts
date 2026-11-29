import type { Language } from '../types/literacy';

export interface UiTranslations {
  appTitle: string;
  brandShort: string;
  brandAriaLabel: string;
  nav: {
    home: string;
    articles: string;
    ethics: string;
    quiz: string;
    openMenuAria: string;
    closeMenuAria: string;
    mainNavAria: string;
    mobileNavAria: string;
  };
  menu: {
    panelAriaLabel: string;
    registeredUserLabel: string;
    deviceLockedHint: string;
    appearanceLabel: string;
    lightMode: string;
    darkMode: string;
    toggleThemeAria: string;
    languageLabel: string;
    langId: string;
    langEn: string;
  };
  onboarding: {
    eyebrow: string;
    heading: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    submitButton: string;
    errorEmpty: string;
    errorTooShort: string;
    deviceNote: string;
    languageLabel: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    aboutEyebrow: string;
    aboutHeading: string;
    aboutParagraphs: [string, string, string];
    featuresEyebrow: string;
    featuresHeading: string;
    card1Title: string;
    card1Description: string;
    card1Action: (count: number) => string;
    card2Title: string;
    card2Description: string;
    card2Action: (count: number) => string;
    card3Title: string;
    card3Description: string;
    card3Action: string;
    card4Title: string;
    card4Description: string;
    card4Action: string;
  };
  articles: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabArticles: string;
    tabGlossary: string;
    readMinutes: (mins: number) => string;
    readArticleBtn: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    termCount: (filtered: number, total: number) => string;
    noTermTitle: string;
    noTermDesc: string;
    resetSearch: string;
    realExampleLabel: string;
    preventionLabel: string;
    exploreTermBtn: string;
    termMetaSummary: (variantsCount: number, sourcesCount: number) => string;
  };
  articleDetail: {
    backToList: string;
    readTime: (mins: number) => string;
    sourcesTitle: string;
    sourcesSubtitle: string;
    relatedEyebrow: string;
    relatedHeading: string;
    readArticleBtn: string;
  };
  glossaryDetail: {
    backToGlossary: string;
    readTime: (mins: number) => string;
    overviewHeading: string;
    preventionHeading: string;
    sourcesTitle: string;
    sourcesSubtitle: string;
    relatedEyebrow: string;
    relatedHeading: string;
    exploreTermBtn: string;
  };
  ethics: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    selectPrincipleAria: string;
    rightsTitle: string;
    rightsSubtitle: string;
    dutiesTitle: string;
    dutiesSubtitle: string;
  };
  quiz: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    statQuestions: string;
    statBestScore: string;
    statParticipants: string;
    readyCardEyebrow: string;
    readyCardTitle: string;
    activePlayerLabel: string;
    lockedPlayerNote: string;
    startButton: string;
    questionCounter: (current: number, total: number) => string;
    progressLabel: (percent: number) => string;
    typeTrueFalse: string;
    typeMultipleChoice: string;
    savingNext: string;
    autoAdvanceHint: string;
    playerChipPrefix: string;
    resultEyebrow: string;
    resultHeadline: (score: number, total: number) => string;
    correctLabel: string;
    wrongLabel: string;
    newBestBadge: string;
    recordCreatedNote: string;
    recordImprovedNote: (prev: number) => string;
    recordNotImprovedNote: (best: number, total: number) => string;
    finalScoreLabel: string;
    bestScoreLabel: string;
    bestScoreOwner: (name: string) => string;
    noRecordYet: string;
    playAgainBtn: string;
    reviewHeading: string;
    reviewSubtitle: string;
    badgeCorrect: string;
    badgeWrong: string;
    yourAnswerLabel: string;
    correctAnswerLabel: string;
    explanationLabel: string;
  };
  leaderboard: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    youBadge: string;
    correctUnit: (score: number, total: number) => string;
    resetBtn: string;
    confirmResetLabel: string;
    confirmYes: string;
    confirmCancel: string;
  };
  offline: {
    bannerText: string;
  };
  pwa: {
    installBtn: string;
    installBtnAria: string;
    modalTitle: string;
    modalSubtitle: string;
    closeAria: string;
    iosSteps: [string, string, string];
    genericSteps: [string, string];
    gotItBtn: string;
  };
  footer: {
    brand: string;
    subtitle: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiTranslations> = {
  id: {
    appTitle: 'Platform Literasi Digital Mahasiswa',
    brandShort: 'Literasi Digital',
    brandAriaLabel: 'Literasi Digital — Kembali ke Beranda',
    nav: {
      home: 'Beranda',
      articles: 'Artikel',
      ethics: 'Etika',
      quiz: 'Kuis',
      openMenuAria: 'Buka menu pengaturan',
      closeMenuAria: 'Tutup menu pengaturan',
      mainNavAria: 'Navigasi utama',
      mobileNavAria: 'Navigasi bawah perangkat mobile',
    },
    menu: {
      panelAriaLabel: 'Menu profil dan pengaturan tampilan',
      registeredUserLabel: 'Peserta Terdaftar',
      deviceLockedHint: 'Tersimpan otomatis di perangkat ini',
      appearanceLabel: 'Tampilan',
      lightMode: 'Mode Terang',
      darkMode: 'Mode Gelap',
      toggleThemeAria: 'Ubah mode gelap atau terang',
      languageLabel: 'Bahasa',
      langId: 'Indonesia',
      langEn: 'English',
    },
    onboarding: {
      eyebrow: 'Gelar Karya OBE · Informatika FTIK UPS Tegal',
      heading: 'Selamat Datang di Platform Literasi Digital',
      description:
        'Masukkan nama Anda satu kali untuk memulai. Nama ini tersimpan otomatis di perangkat ini dan akan digunakan untuk papan skor kuis.',
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Masukkan nama anda',
      submitButton: 'Masuk ke Platform',
      errorEmpty: 'Silakan masukkan nama Anda terlebih dahulu.',
      errorTooShort: 'Nama minimal terdiri dari 2 karakter.',
      deviceNote:
        'Nama yang sudah disimpan akan otomatis terhubung dengan perangkat ini saat Anda membuka web kembali.',
      languageLabel: 'Bahasa',
    },
    home: {
      heroTitle: 'Cerdas Memilah Informasi, Beretika di Ruang Digital',
      heroDescription:
        'Ruang belajar ringkas bagi mahasiswa untuk mengenali ciri hoaks, memahami etika digital berlandaskan nilai Pancasila, dan menguji ketelitian melalui kuis interaktif.',
      aboutEyebrow: 'Tentang Platform Ini',
      aboutHeading: 'Mengapa Literasi Digital Penting untuk Kita Semua?',
      aboutParagraphs: [
        'Platform Literasi Digital Mahasiswa dirancang sebagai ruang belajar mandiri yang ringkas, terpercaya, dan nyaman diakses di berbagai perangkat untuk membantu mahasiswa maupun masyarakat umum menghadapi derasnya arus informasi di era media sosial dan kecerdasan buatan (AI). Di tengah maraknya kabar hoaks, penipuan siber seperti phishing, kebocoran data pribadi, hingga perundungan daring, kemampuan menyaring informasi secara kritis menjadi keterampilan penting dalam kehidupan sehari-hari.',
        'Seluruh materi di dalam web ini disusun secara sistematis berdasarkan rujukan resmi dan sumber terpercaya. Kamu dapat mempelajari 10 artikel panduan anti-hoaks serta keamanan digital, menelusuri 10 kamus istilah penting lengkap beserta jenis modus dan contoh kasus nyatanya, hingga mendalami penerapan lima sila Pancasila beserta hak dan kewajiban warga negara di ruang digital.',
        'Selain membaca materi, kamu juga bisa langsung melatih ketelitian melalui kuis interaktif berisi 20 soal acak dari bank 90 soal yang dilengkapi pembahasan lengkap serta papan skor (leaderboard). Web ini mendukung mode terang dan gelap, pilihan bahasa Indonesia maupun Inggris, serta dirancang agar berjalan lancar di HP, tablet, laptop, hingga PC.',
      ],
      featuresEyebrow: 'Empat Fitur Utama',
      featuresHeading: 'Empat Fitur Utama Literasi Digital',
      card1Title: 'Artikel Anti-Hoaks',
      card1Description:
        'Pelajari 4 pilar literasi digital, teknik cek fakta profesional, perlindungan data UU PDP, keamanan 2FA, hingga etika sitasi dari sumber terpercaya.',
      card1Action: (count) => `Buka ${count} Artikel`,
      card2Title: 'Kamus Istilah Digital',
      card2Description:
        'Jelajahi daftar istilah penting seputar keamanan dan literasi digital seperti Phishing, Deepfake, Doxing, hingga 2FA lengkap dengan kolom pencarian.',
      card2Action: (count) => `Buka ${count} Istilah`,
      card3Title: 'Etika Digital & Pancasila',
      card3Description:
        'Pahami bagaimana lima nilai Pancasila serta hak dan kewajiban warga negara diterapkan dalam aktivitas internet sehari-hari.',
      card3Action: 'Pelajari Etika',
      card4Title: 'Kuis Literasi Digital',
      card4Description:
        'Jawab 20 soal acak yang diambil langsung dari artikel, kamus istilah, dan Etika Digital & Pancasila, lalu lihat pembahasan lengkap serta peringkatmu di leaderboard.',
      card4Action: 'Mulai 20 Soal',
    },
    articles: {
      eyebrow: 'Artikel & Kamus',
      heading: 'Panduan Anti-Hoaks & Kamus Istilah',
      subtitle:
        'Bacaan terpercaya lengkap dengan tautan rujukan resmi dan kamus istilah digital yang bisa dicari langsung.',
      tabArticles: 'Artikel',
      tabGlossary: 'Kamus',
      readMinutes: (mins) => `${mins} menit`,
      readArticleBtn: 'Baca Artikel',
      searchPlaceholder: 'Cari istilah (misalnya: phishing, doxing, deepfake)...',
      searchAriaLabel: 'Cari istilah literasi digital',
      termCount: (filtered, total) => `${filtered} dari ${total} istilah`,
      noTermTitle: 'Istilah tidak ditemukan',
      noTermDesc: 'Coba kata kunci lain seperti phishing, doxing, atau echo chamber.',
      resetSearch: 'Reset Pencarian',
      realExampleLabel: 'Contoh Kasus',
      preventionLabel: 'Cara Mencegah',
      exploreTermBtn: 'Pelajari Istilah',
      termMetaSummary: (variantsCount, sourcesCount) =>
        `${variantsCount} jenis & bentuk · ${sourcesCount} sumber resmi`,
    },
    articleDetail: {
      backToList: 'Kembali ke Daftar Artikel',
      readTime: (mins) => `${mins} menit baca`,
      sourcesTitle: 'Sumber & Tautan Referensi Resmi',
      sourcesSubtitle:
        'Buka tautan berikut untuk membaca rujukan asli dari lembaga resmi terkait.',
      relatedEyebrow: 'Bacaan Terkait',
      relatedHeading: 'Baca Artikel Lainnya',
      readArticleBtn: 'Baca Artikel',
    },
    glossaryDetail: {
      backToGlossary: 'Kembali ke Kamus Istilah',
      readTime: (mins) => `${mins} menit baca`,
      overviewHeading: 'Penjelasan Lengkap',
      preventionHeading: 'Cara Mencegah & Menyikapinya',
      sourcesTitle: 'Sumber & Tautan Referensi Terpercaya',
      sourcesSubtitle:
        'Buka tautan berikut untuk mempelajari dokumen dan rujukan asli dari lembaga terpercaya.',
      relatedEyebrow: 'Istilah Terkait',
      relatedHeading: 'Pelajari Istilah Lainnya',
      exploreTermBtn: 'Pelajari Istilah',
    },
    ethics: {
      eyebrow: 'Etika & Pancasila',
      heading: 'Etika Digital Berlandaskan Pancasila',
      subtitle:
        'Lima nilai Pancasila menjadi kompas perilaku mahasiswa agar ruang digital tetap jujur, empatik, dan mempersatukan.',
      selectPrincipleAria: 'Pilih Sila Pancasila',
      rightsTitle: 'Hak Warga Negara di Ruang Digital',
      rightsSubtitle: 'Apa yang berhak diterima setiap pengguna internet.',
      dutiesTitle: 'Kewajiban Warga Negara di Ruang Digital',
      dutiesSubtitle: 'Tanggung jawab bersama agar internet tetap sehat.',
    },
    quiz: {
      eyebrow: 'Kuis Interaktif · 20 Soal Acak',
      heading: 'Kuis Literasi Digital',
      subtitle:
        'Uji pemahamanmu dari 10 artikel terpercaya, kamus istilah, dan Etika Digital & Pancasila.',
      statQuestions: 'Soal / Sesi',
      statBestScore: 'Skor Tertinggi',
      statParticipants: 'Peserta Tercatat',
      readyCardEyebrow: 'Siap Menguji Pemahaman?',
      readyCardTitle: 'Identitas Peserta Aktif',
      activePlayerLabel: 'Nama Peserta',
      lockedPlayerNote:
        'Nama terkunci sesuai pendaftaran awal di perangkat ini. Papan skor hanya mencatat nilai jika jumlah jawaban benarmu lebih tinggi dari rekor sebelumnya.',
      startButton: 'Mulai Kuis 20 Soal',
      questionCounter: (current, total) => `Soal ${current} dari ${total}`,
      progressLabel: (percent) => `${percent}% selesai`,
      typeTrueFalse: 'Benar / Salah',
      typeMultipleChoice: 'Pilihan Ganda',
      savingNext: 'Menyimpan jawaban & lanjut ke soal berikutnya...',
      autoAdvanceHint: 'Pilih jawaban untuk otomatis lanjut ke soal berikutnya.',
      playerChipPrefix: 'Peserta:',
      resultEyebrow: 'Hasil Akhir Kuis',
      resultHeadline: (score, total) => `Kamu menjawab benar ${score} dari ${total} soal`,
      correctLabel: 'Benar',
      wrongLabel: 'Salah',
      newBestBadge: 'Rekor Skor Tertinggi Baru!',
      recordCreatedNote: 'Skor pertamamu berhasil dicatat ke Papan Skor.',
      recordImprovedNote: (prev) =>
        `Skor barumu mengalahkan rekor sebelumnya (${prev} benar) dan berhasil diperbarui di Papan Skor.`,
      recordNotImprovedNote: (best, total) =>
        `Skor tertinggimu sebelumnya (${best}/${total} benar) lebih tinggi atau sama, sehingga Papan Skor tetap mempertahankan rekor terbaikmu.`,
      finalScoreLabel: 'Skor Akhir Kamu',
      bestScoreLabel: 'Best Score (Tertinggi)',
      bestScoreOwner: (name) => `Diraih oleh ${name}`,
      noRecordYet: 'Belum ada rekor tercatat',
      playAgainBtn: 'Main Lagi (20 Soal Acak Baru)',
      reviewHeading: 'Pembahasan Jawaban',
      reviewSubtitle:
        'Tinjau kembali hasil benar/salah beserta penjelasan lengkap untuk setiap soal yang baru saja kamu kerjakan.',
      badgeCorrect: 'Benar',
      badgeWrong: 'Salah',
      yourAnswerLabel: 'Jawaban kamu:',
      correctAnswerLabel: 'Jawaban benar:',
      explanationLabel: 'Penjelasan:',
    },
    leaderboard: {
      title: 'Papan Skor (Leaderboard)',
      subtitle: 'Peringkat berdasarkan jumlah jawaban benar tertinggi tiap peserta',
      emptyTitle: 'Belum ada peserta tercatat',
      emptyDesc:
        'Selesaikan kuis 20 soal untuk menjadi peserta pertama di papan skor!',
      youBadge: 'Kamu',
      correctUnit: (score, total) => `${score}/${total} benar`,
      resetBtn: 'Reset',
      confirmResetLabel: 'Hapus semua skor?',
      confirmYes: 'Ya, Reset',
      confirmCancel: 'Batal',
    },
    offline: {
      bannerText:
        'Anda sedang offline. Artikel, Etika, dan Kuis tetap dapat diakses dari cache lokal.',
    },
    pwa: {
      installBtn: 'Install App',
      installBtnAria: 'Install aplikasi ke perangkat Anda',
      modalTitle: 'Install Literasi Digital',
      modalSubtitle:
        'Pasang aplikasi ini ke layar utama agar dapat dibuka seperti aplikasi asli dan tetap dapat diakses secara offline.',
      closeAria: 'Tutup panduan instalasi',
      iosSteps: [
        'Ketuk ikon Bagikan (Share) di bilah bawah browser Safari.',
        'Gulir ke bawah lalu pilih "Tambahkan ke Layar Utama" (Add to Home Screen).',
        'Ketuk Tambah di pojok kanan atas untuk menyimpan aplikasi.',
      ],
      genericSteps: [
        'Buka menu browser (ikon titik tiga di pojok kanan atas browser).',
        'Pilih "Install Aplikasi" atau "Tambahkan ke Layar Utama".',
      ],
      gotItBtn: 'Mengerti',
    },
    footer: {
      brand: 'Platform Literasi Digital Mahasiswa',
      subtitle: 'Gelar Karya OBE · Prodi Informatika FTIK UPS Tegal 2026.',
    },
  },

  en: {
    appTitle: 'Student Digital Literacy Platform',
    brandShort: 'Digital Literacy',
    brandAriaLabel: 'Digital Literacy — Back to Home',
    nav: {
      home: 'Home',
      articles: 'Articles',
      ethics: 'Ethics',
      quiz: 'Quiz',
      openMenuAria: 'Open settings menu',
      closeMenuAria: 'Close settings menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile bottom navigation',
    },
    menu: {
      panelAriaLabel: 'Profile and display settings menu',
      registeredUserLabel: 'Registered Learner',
      deviceLockedHint: 'Automatically saved on this device',
      appearanceLabel: 'Appearance',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      toggleThemeAria: 'Toggle dark or light mode',
      languageLabel: 'Language',
      langId: 'Indonesia',
      langEn: 'English',
    },
    onboarding: {
      eyebrow: 'OBE Showcase · Informatics FTIK UPS Tegal',
      heading: 'Welcome to the Digital Literacy Platform',
      description:
        'Enter your name once to get started. Your name is saved automatically on this device and will be used for the quiz leaderboard.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      submitButton: 'Enter Platform',
      errorEmpty: 'Please enter your name first.',
      errorTooShort: 'Name must be at least 2 characters long.',
      deviceNote:
        'Once saved, your name stays automatically linked to this device whenever you reopen the web app.',
      languageLabel: 'Language',
    },
    home: {
      heroTitle: 'Think Critically Online, Act Ethically in Digital Spaces',
      heroDescription:
        'A concise learning space for university students to spot hoaxes, apply Pancasila-based digital ethics, and test their verification skills through an interactive quiz.',
      aboutEyebrow: 'About This Platform',
      aboutHeading: 'Why Digital Literacy Matters for Everyone',
      aboutParagraphs: [
        'The Student Digital Literacy Platform is designed as a concise, trustworthy, and device-friendly self-learning hub to help university students and everyday internet users navigate today’s fast-moving world of social media and artificial intelligence. With hoaxes, phishing scams, personal data leaks, and online harassment on the rise, the ability to verify information critically has become an essential everyday life skill.',
        'All learning content on this platform is curated systematically from official guidelines and credible references. You can read 10 practical guides on anti-hoax verification and digital security, explore 10 essential glossary terms complete with attack variants and real-world case examples, and learn how the five principles of Pancasila alongside digital citizen rights and duties apply online.',
        'Beyond reading, you can put your judgment into practice with an interactive 20-question quiz drawn randomly from a 90-question bank, complete with detailed answer explanations and a device leaderboard. The platform supports light and dark themes, seamless Indonesian and English switching, and smooth performance across phones, tablets, laptops, and desktops.',
      ],
      featuresEyebrow: 'Four Core Features',
      featuresHeading: 'Four Core Pillars of Learning',
      card1Title: 'Anti-Hoax Articles',
      card1Description:
        'Explore the 4 pillars of digital literacy, fact-checking techniques, data privacy law, 2FA account security, and academic citation ethics from verified sources.',
      card1Action: (count) => `Read ${count} Articles`,
      card2Title: 'Digital Glossary',
      card2Description:
        'Browse essential cybersecurity and digital literacy terms such as Phishing, Deepfake, Doxing, and 2FA with instant search.',
      card2Action: (count) => `Browse ${count} Terms`,
      card3Title: 'Digital Ethics & Pancasila',
      card3Description:
        'Learn how the five principles of Pancasila along with digital citizen rights and duties guide everyday online behavior.',
      card3Action: 'Explore Ethics',
      card4Title: 'Digital Literacy Quiz',
      card4Description:
        'Answer 20 randomized questions drawn directly from articles, the glossary, and Pancasila digital ethics, then review full explanations and your leaderboard rank.',
      card4Action: 'Start 20 Questions',
    },
    articles: {
      eyebrow: 'Articles & Glossary',
      heading: 'Anti-Hoax Guides & Digital Glossary',
      subtitle:
        'Trusted guides complete with official reference links and a searchable digital literacy glossary.',
      tabArticles: 'Articles',
      tabGlossary: 'Glossary',
      readMinutes: (mins) => `${mins} min`,
      readArticleBtn: 'Read Article',
      searchPlaceholder: 'Search terms (e.g., phishing, doxing, deepfake)...',
      searchAriaLabel: 'Search digital literacy terms',
      termCount: (filtered, total) => `${filtered} of ${total} terms`,
      noTermTitle: 'No matching terms found',
      noTermDesc: 'Try another keyword such as phishing, doxing, or echo chamber.',
      resetSearch: 'Reset Search',
      realExampleLabel: 'Real-World Example',
      preventionLabel: 'How to Prevent',
      exploreTermBtn: 'Explore Term',
      termMetaSummary: (variantsCount, sourcesCount) =>
        `${variantsCount} types & forms · ${sourcesCount} official sources`,
    },
    articleDetail: {
      backToList: 'Back to Articles',
      readTime: (mins) => `${mins} min read`,
      sourcesTitle: 'Official Sources & Reference Links',
      sourcesSubtitle:
        'Open the links below to read original references from the respective official institutions.',
      relatedEyebrow: 'Related Reading',
      relatedHeading: 'Read More Articles',
      readArticleBtn: 'Read Article',
    },
    glossaryDetail: {
      backToGlossary: 'Back to Digital Glossary',
      readTime: (mins) => `${mins} min read`,
      overviewHeading: 'Detailed Overview',
      preventionHeading: 'How to Prevent & Respond',
      sourcesTitle: 'Trusted Sources & Reference Links',
      sourcesSubtitle:
        'Open the links below to explore official documentation and guidance from trusted institutions.',
      relatedEyebrow: 'Related Terms',
      relatedHeading: 'Explore More Terms',
      exploreTermBtn: 'Explore Term',
    },
    ethics: {
      eyebrow: 'Ethics & Pancasila',
      heading: 'Digital Ethics Grounded in Pancasila',
      subtitle:
        'The five principles of Pancasila serve as a moral compass for students to keep digital spaces honest, empathetic, and unifying.',
      selectPrincipleAria: 'Select a Pancasila Principle',
      rightsTitle: 'Citizen Rights in Digital Spaces',
      rightsSubtitle: 'What every internet user is entitled to experience.',
      dutiesTitle: 'Citizen Duties in Digital Spaces',
      dutiesSubtitle: 'Shared responsibilities to keep the internet healthy.',
    },
    quiz: {
      eyebrow: 'Interactive Quiz · 20 Random Questions',
      heading: 'Digital Literacy Quiz',
      subtitle:
        'Test your understanding of all 10 trusted articles, the glossary, and Digital Ethics & Pancasila.',
      statQuestions: 'Questions / Run',
      statBestScore: 'Best Score',
      statParticipants: 'Recorded Players',
      readyCardEyebrow: 'Ready to Test Your Skills?',
      readyCardTitle: 'Active Participant Identity',
      activePlayerLabel: 'Participant Name',
      lockedPlayerNote:
        'Your name is locked to this device from initial registration. The leaderboard only updates your entry when you beat your previous correct count.',
      startButton: 'Start 20-Question Quiz',
      questionCounter: (current, total) => `Question ${current} of ${total}`,
      progressLabel: (percent) => `${percent}% complete`,
      typeTrueFalse: 'True / False',
      typeMultipleChoice: 'Multiple Choice',
      savingNext: 'Saving answer & advancing to the next question...',
      autoAdvanceHint: 'Select an option to advance automatically to the next question.',
      playerChipPrefix: 'Player:',
      resultEyebrow: 'Final Quiz Results',
      resultHeadline: (score, total) => `You answered ${score} out of ${total} correctly`,
      correctLabel: 'Correct',
      wrongLabel: 'Incorrect',
      newBestBadge: 'New All-Time Best Score!',
      recordCreatedNote: 'Your first score has been recorded on the Leaderboard.',
      recordImprovedNote: (prev) =>
        `Your new score beat your previous record (${prev} correct) and updated the Leaderboard.`,
      recordNotImprovedNote: (best, total) =>
        `Your previous record (${best}/${total} correct) is higher or equal, so the Leaderboard keeps your best score.`,
      finalScoreLabel: 'Your Final Score',
      bestScoreLabel: 'Best Score (Highest)',
      bestScoreOwner: (name) => `Held by ${name}`,
      noRecordYet: 'No record yet',
      playAgainBtn: 'Play Again (20 New Random Questions)',
      reviewHeading: 'Answer Explanations',
      reviewSubtitle:
        'Review which answers were right or wrong along with the full explanation for each question.',
      badgeCorrect: 'Correct',
      badgeWrong: 'Incorrect',
      yourAnswerLabel: 'Your answer:',
      correctAnswerLabel: 'Correct answer:',
      explanationLabel: 'Explanation:',
    },
    leaderboard: {
      title: 'Leaderboard',
      subtitle: 'Ranked by each participant’s highest number of correct answers',
      emptyTitle: 'No participants recorded yet',
      emptyDesc:
        'Complete a 20-question quiz to become the first player on the leaderboard!',
      youBadge: 'You',
      correctUnit: (score, total) => `${score}/${total} correct`,
      resetBtn: 'Reset',
      confirmResetLabel: 'Clear all scores?',
      confirmYes: 'Yes, Reset',
      confirmCancel: 'Cancel',
    },
    offline: {
      bannerText:
        'You are offline. Articles, Ethics, and Quiz remain available from local cache.',
    },
    pwa: {
      installBtn: 'Install App',
      installBtnAria: 'Install app to your device',
      modalTitle: 'Install Digital Literacy',
      modalSubtitle:
        'Add this app to your home screen to launch it like a native app and keep accessing it offline.',
      closeAria: 'Close installation guide',
      iosSteps: [
        'Tap the Share icon at the bottom bar of Safari.',
        'Scroll down and choose "Add to Home Screen".',
        'Tap Add in the top-right corner to save the app.',
      ],
      genericSteps: [
        'Open the browser menu (three-dot icon in the top-right corner).',
        'Select "Install App" or "Add to Home Screen".',
      ],
      gotItBtn: 'Got It',
    },
    footer: {
      brand: 'Student Digital Literacy Platform',
      subtitle: 'OBE Showcase · Informatics Program FTIK UPS Tegal 2026.',
    },
  },
};
