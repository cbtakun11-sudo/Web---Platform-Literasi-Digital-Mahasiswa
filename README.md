# Platform Literasi Digital Mahasiswa

> **Gelar Karya OBE – Program Studi Informatika**  
> Fakultas Teknik dan Ilmu Komputer (FTIK) · Universitas Pancasakti Tegal · 2026

🔗 **Link Demo Website (Vercel):** `[Ganti dengan URL Vercel Anda, misal: https://platform-literasi-digital-obe.vercel.app]`

---

## Deskripsi Proyek

**Platform Literasi Digital Mahasiswa** adalah aplikasi web edukasi statis berbasis **React, TypeScript, Vite, dan Tailwind CSS** yang dirancang sebagai ruang belajar mandiri bagi mahasiswa dan masyarakat umum untuk mengenali hoaks, memahami keamanan siber, menerapkan etika digital berlandaskan nilai Pancasila, serta menguji ketelitian melalui kuis interaktif berperingkat.

Seluruh konten bersifat statis dan terorganisir di dalam folder `src/data/` sehingga mudah diperbarui tanpa mengubah kode komponen, serta mendukung mode terang/gelap, dwi-bahasa (Indonesia & Inggris), dan dukungan Progressive Web App (PWA) untuk penggunaan responsif di HP, tablet, laptop, maupun PC.

---

## Fitur Utama

1. **Identitas Peserta Tersimpan di Perangkat (`localStorage`)**
   - Pengguna memasukkan nama satu kali di halaman pembuka; nama tersimpan otomatis di perangkat dan terkunci untuk pencatatan papan skor.
2. **Beranda Informatif & Navigasi Halus**
   - Dilengkapi pengenalan platform, 4 kartu fitur utama yang simetris, serta animasi transisi halaman yang halus pada desktop maupun mobile.
3. **10 Artikel Anti-Hoaks & Keamanan Digital (`src/data/artikel.ts`)**
   - Berisi 10 artikel edukatif bersumber rujukan resmi (Kemkomdigi, Siberkreasi, BSSN, MAFINDO/TurnBackHoax, UU PDP, UU Hak Cipta, dan lainnya) lengkap dengan tautan sumber aktif dan daftar langkah praktis.
4. **10 Kamus Istilah Digital + Pencarian Instan (`src/data/istilah.ts`)**
   - Mencakup istilah penting (*Phishing, Doxing, Echo Chamber, Clickbait, Deepfake, Cyberbullying, Jejak Digital, 2FA, Misinformasi vs Disinformasi, Social Engineering*) lengkap dengan kolom pencarian real-time, ragam modus, contoh kasus nyata, tips pencegahan, dan sumber resmi.
5. **Etika Digital & Pancasila (`src/data/etika.ts`)**
   - Mengulas penerapan 5 Sila Pancasila di ruang digital secara interaktif disertai 3 Hak dan 3 Kewajiban warga negara digital.
6. **Kuis Interaktif 20 Soal Acak & Papan Skor (`src/data/kuis.ts`)**
   - Mengambil 20 soal acak dari bank **90 soal** (40 soal artikel, 30 soal kamus istilah, dan 20 soal Etika Digital & Pancasila).
   - Mencegah soal berulang pada sesi berurutan, mengacak urutan opsi jawaban A/B/C/D, berpindah soal otomatis setelah memilih jawaban, dan menampilkan skor akhir, *best score*, papan skor (*leaderboard*) tanpa duplikasi nama/perangkat, serta pembahasan lengkap di akhir sesi.
7. **Mode Gelap/Terang, Dwi-Bahasa (ID/EN), & Siap PWA**
   - Pengaturan tema (dengan ilustrasi adaptif mode gelap) dan bahasa tersedia melalui menu pojok kanan atas, serta mendukung instalasi ke layar utama dan akses luring (*offline*).

---

## Cara Menjalankan Proyek Secara Lokal

Pastikan **Node.js (versi 18 atau lebih baru)** dan **npm** sudah terpasang di perangkat Anda.

```bash
# 1. Masuk ke folder proyek
cd platform-literasi-digital-obe

# 2. Pasang seluruh dependensi
npm install

# 3. Jalankan server pengembangan (http://localhost:3000)
npm run dev

# 4. Bangun versi produksi statis (menghasilkan folder dist/)
npm run build

# 5. Pratinjau hasil build produksi secara lokal
npm run preview
```

Perintah tambahan untuk pemeriksaan kualitas kode:

```bash
# Pemeriksaan tipe TypeScript
npm run lint

# Menjalankan seluruh unit test logika murni
npm test
```

### Cara Deploy ke Vercel

1. Unggah proyek ini ke repositori GitHub.
2. Buka [vercel.com](https://vercel.com), klik **Add New Project**, lalu impor repositori tersebut.
3. Vercel akan mendeteksi pengaturan Vite secara otomatis:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy**, lalu tempelkan URL hasil deployment pada bagian **Link Demo Website (Vercel)** di atas.

---

## Struktur Folder Proyek

```text
platform-literasi-digital-obe/
├── index.html                  # Titik masuk HTML (lang="id", metadata, font, PWA)
├── package.json                # Identitas proyek, skrip, dan daftar dependensi
├── tsconfig.json               # Konfigurasi TypeScript
├── vite.config.ts              # Konfigurasi Vite, Tailwind CSS, dan plugin PWA
├── README.md                   # Dokumentasi lengkap proyek
├── public/                     # Aset publik statis (ikon SVG, ikon PWA, manifest.json)
└── src/
    ├── main.tsx                # Render root React ke DOM
    ├── App.tsx                 # Pengatur rute, transisi halaman, dan kerangka utama
    ├── index.css               # Gaya global & konfigurasi tema Tailwind CSS
    ├── assets/images/          # Ilustrasi vektor/gambar ringan untuk tiap materi
    ├── components/             # Komponen antarmuka modular
    │   ├── TopNav.tsx              # Navigasi atas desktop, bilah bawah mobile, & menu pengaturan
    │   ├── NameOnboardingGate.tsx  # Halaman input nama satu kali per perangkat
    │   ├── HomeView.tsx            # Halaman Beranda & 4 kartu fitur utama
    │   ├── ArticlesView.tsx        # Daftar 10 artikel & tab Kamus Istilah + pencarian
    │   ├── ArticleDetailView.tsx   # Halaman baca detail artikel & sumber rujukan
    │   ├── GlossaryDetailView.tsx  # Halaman detail istilah kamus & contoh kasus
    │   ├── EthicsView.tsx          # Halaman Etika Digital & 5 Sila Pancasila + Hak/Kewajiban
    │   ├── QuizView.tsx            # Halaman Kuis 20 soal, progres, & ulasan pembahasan
    │   ├── QuizLeaderboard.tsx     # Komponen papan skor (leaderboard) perangkat
    │   ├── IllustratedFrame.tsx    # Bingkai ilustrasi responsif & adaptif mode gelap
    │   ├── OfflineIndicator.tsx    # Notifikasi saat perangkat sedang offline
    │   └── PWAInstallButton.tsx    # Tombol instalasi aplikasi PWA
    ├── context/
    │   └── AppPreferencesContext.tsx # State global profil pengguna, tema, dan bahasa
    ├── data/                   # Seluruh konten statis (terpisah dari komponen UI)
    │   ├── artikel.ts              # 10 artikel anti-hoaks & keamanan digital
    │   ├── istilah.ts              # 10 istilah kamus literasi digital
    │   ├── etika.ts                # 5 sila Pancasila digital, hak, & kewajiban warga digital
    │   ├── kuis.ts                 # Bank 90 soal kuis (artikel, kamus, etika Pancasila)
    │   ├── terjemahan.ts           # Label antarmuka dwi-bahasa (ID & EN)
    │   └── i18n/                   # File terjemahan Bahasa Inggris & pecahan bank soal
    │       ├── artikelEn.ts
    │       ├── istilahEn.ts
    │       ├── etikaEn.ts
    │       ├── kuisEn.ts
    │       ├── kuisTambahan.ts
    │       ├── kuisTambahanEn.ts
    │       └── kuisEtika.ts
    ├── hooks/                  # Custom hooks (status online & prompt instalasi PWA)
    ├── types/
    │   └── literacy.ts         # Definisi tipe data TypeScript aplikasi
    └── utils/                  # Logika murni terpisah beserta unit test (*.test.ts)
        ├── quizEngine.ts           # Pengacakan soal, evaluasi jawaban, & pengurutan skor
        ├── quizStorage.ts          # Penyimpanan skor tertinggi & leaderboard di localStorage
        ├── glossaryFilter.ts       # Mesin pencarian & pemeringkatan hasil kamus istilah
        ├── articleRouting.ts       # Pencarian artikel/istilah berdasarkan ID URL
        ├── pageTransition.ts       # Penentuan arah animasi perpindahan antar halaman
        └── userPreferences.ts      # Penyimpanan profil nama, tema gelap/terang, & bahasa
```

---

## Flowchart Alur Aplikasi & Alur Kuis

### 1. Alur Navigasi Aplikasi

```mermaid
flowchart TD
    A[Buka Website] --> B{Nama sudah tersimpan<br/>di localStorage?}
    B -- Belum --> C[Halaman Input Nama<br/>NameOnboardingGate]
    C --> D[Validasi & Simpan Nama + ID Perangkat]
    D --> E[Beranda / HomeView]
    B -- Sudah --> E

    E --> F[Menu Artikel & Kamus]
    E --> G[Menu Etika Digital & Pancasila]
    E --> H[Menu Kuis Literasi Digital]
    E --> I[Menu Pengaturan Pojok Kanan Atas<br/>Tema Gelap/Terang & Bahasa ID/EN]

    F --> F1[Tab Artikel: 10 Artikel] --> F1a[Baca Detail Artikel + Link Sumber]
    F --> F2[Tab Kamus: 10 Istilah + Search Bar] --> F2a[Baca Detail Istilah + Contoh Kasus]
    G --> G1[Pilih Sila 1 s.d. 5 + Hak & Kewajiban]
```

### 2. Alur Mesin Kuis Interaktif

```mermaid
flowchart TD
    S[Halaman Awal Kuis] --> T[Klik Mulai Kuis 20 Soal]
    T --> U[Muat Riwayat ID Soal Terakhir dari localStorage]
    U --> V[Acak Bank 90 Soal dengan Fisher-Yates<br/>Prioritaskan Soal Belum Muncul]
    V --> W[Ambil 20 Soal & Acak Opsi Pilihan Ganda]
    W --> X[Tampilkan Soal ke-N + Timer Berjalan]
    X --> Y[Peserta Memilih Satu Jawaban]
    Y --> Z[Simpan Jawaban & Pindah Otomatis ke Soal Berikutnya]
    Z --> Q{Sudah Soal ke-20?}
    Q -- Belum --> X
    Q -- Sudah --> R[Evaluasi Seluruh Jawaban & Hitung Skor]
    R --> L{Skor Lebih Tinggi<br/>dari Rekor Peserta?}
    L -- Ya --> L1[Perbarui Leaderboard & Best Score]
    L -- Tidak --> L2[Pertahankan Rekor Lama di Leaderboard]
    L1 --> M[Tampilkan Skor Akhir, Best Score,<br/>Papan Skor, & Pembahasan Lengkap]
    L2 --> M
```

---

## Penjelasan Fungsi-Fungsi Utama dalam Kode

| File | Fungsi Utama | Peran & Cara Kerja |
| :--- | :--- | :--- |
| `src/utils/quizEngine.ts` | `shuffleItems(items, rng)` | Mengacak urutan array menggunakan algoritma **Fisher-Yates** secara adil tanpa memodifikasi data asli. |
| `src/utils/quizEngine.ts` | `selectRandomQuestions(pool, count, rng, recentIds)` | Memilih 20 soal acak dari bank 90 soal dengan memprioritaskan soal yang belum muncul pada sesi-sesi terakhir, lalu mengacak urutan pilihan ganda. |
| `src/utils/quizEngine.ts` | `evaluateQuiz(questions, answers, language)` | Membandingkan setiap jawaban peserta dengan `correctOptionId`, menghitung total benar & persentase, serta menyusun daftar pembahasan lengkap. |
| `src/utils/quizEngine.ts` | `sortLeaderboard(entries)` | Mengurutkan papan skor berdasarkan skor tertinggi; jika seri, waktu pengerjaan tercepat ditempatkan lebih tinggi. |
| `src/utils/quizStorage.ts` | `recordLeaderboardEntry(input)` | Menyimpan hasil kuis ke `localStorage` tanpa duplikasi nama/perangkat. Nilai baru hanya menggantikan rekor lama jika skornya lebih tinggi. |
| `src/utils/glossaryFilter.ts` | `filterGlossaryTerms(terms, query)` | Mencari istilah kamus secara *case-insensitive* di seluruh judul, kategori, definisi, variasi modus, contoh kasus, dan tips, lalu mengurutkan yang paling relevan di atas. |
| `src/utils/pageTransition.ts` | `computePageTransition(prev, next)` | Menentukan jenis animasi transisi (`lateral`, `drill-in`, `drill-out`, `cross-detail`) berdasarkan perubahan rute agar perpindahan halaman selalu halus. |
| `src/App.tsx` | `applyRouteChange` & `navigateTo` | Menyinkronkan perpindahan tab/halaman dengan URL browser (`history.pushState`) dan animasi transisi. |

---

## Keterkaitan Proyek dengan 5 Mata Kuliah (OBE)

| No | Mata Kuliah | Keterkaitan & Implementasi Nyata pada Proyek |
| :-: | :--- | :--- |
| 1 | **Pendidikan Literasi** | Penyajian 10 artikel literasi digital berbasis 4 pilar (Cakap, Aman, Budaya, Etis), teknik cek fakta lateral, pencegahan plagiarisme/sitasi, serta 10 kamus istilah digital bersumber rujukan kredibel. |
| 2 | **Pendidikan Pancasila & PKn** | Halaman khusus **Etika Digital & Pancasila** yang menjabarkan pengamalan Sila 1 sampai Sila 5 di ruang digital, 3 Hak & 3 Kewajiban warga negara digital, serta 20 soal kuis khusus materi etika Pancasila. |
| 3 | **Pengantar Informatika** | Penerapan konsep arsitektur web modern (SPA, PWA, *responsive design*, penyimpanan lokal browser), keamanan informasi (phishing, 2FA, perlindungan data UU PDP), serta kesadaran etika AI (*deepfake*). |
| 4 | **Pengenalan Pemrograman** | Penerapan dasar pemrograman web menggunakan TypeScript & React: variabel bertipe, array of objects pada `src/data/`, komponen modular, *state management*, *event handling*, dan *conditional rendering*. |
| 5 | **Algoritma & Dasar Pemrograman** | Implementasi algoritma pengacakan **Fisher-Yates** (`shuffleItems`), mekanisme anti-pengulangan soal (*sliding window history*), pencarian & pemeringkatan teks (`filterGlossaryTerms`), serta penyortiran papan skor multi-kriteria (`sortLeaderboard`). |

---

## 15 Pertanyaan yang Mungkin Ditanyakan Dosen/Juri & Jawabannya

1. **Apa latar belakang dibuatnya Platform Literasi Digital Mahasiswa ini?**  
   Banyak mahasiswa aktif di media sosial tetapi masih rentan terhadap hoaks pesan berantai, tautan phishing, pencurian akun, dan perundungan daring. Platform ini hadir sebagai media belajar ringkas, terverifikasi, dan interaktif yang mudah diakses dari HP maupun laptop.

2. **Mengapa aplikasi ini dibuat sebagai web statis tanpa backend/database server?**  
   Karena seluruh materi bersifat edukatif publik dan ringan, arsitektur statis membuat website sangat cepat, gratis di-deploy di Vercel, aman tanpa risiko kebocoran server, serta tetap bisa dibuka secara *offline* melalui PWA.

3. **Dari mana sumber materi artikel dan kamus istilah di website ini?**  
   Seluruh artikel dan istilah disusun dari rujukan resmi dan kredibel seperti Kemkomdigi/Siberkreasi, BSSN, MAFINDO (TurnBackHoax.id), UU PDP No. 27 Tahun 2022, UU Hak Cipta No. 28 Tahun 2014, serta panduan keamanan CISA, lengkap dengan tautan sumber yang bisa diklik langsung.

4. **Bagaimana cara mengedit atau menambah artikel maupun soal kuis tanpa merusak tampilan?**  
   Seluruh konten sudah dipisahkan dari komponen UI ke dalam folder `src/data/` (`artikel.ts`, `istilah.ts`, `etika.ts`, dan `kuis.ts`). Pengembang cukup menambah objek baru pada array data sesuai struktur TypeScript yang tersedia.

5. **Bagaimana algoritma pengacakan soal kuis bekerja agar pengguna tidak bosan?**  
   Kami menggunakan algoritma **Fisher-Yates Shuffle** pada bank **90 soal**, dipadukan dengan pencatatan riwayat ID soal terakhir di `localStorage`. Setiap sesi mengambil 20 soal baru dan memprioritaskan soal yang belum muncul sebelumnya, sekaligus mengacak urutan pilihan jawaban A/B/C/D.

6. **Mengapa umpan balik benar/salah baru ditampilkan di akhir kuis, bukan di tengah soal?**  
   Agar peserta fokus menyelesaikan seluruh 20 soal secara cepat dan objektif layaknya ujian singkat, lalu dapat mengevaluasi seluruh jawaban beserta pembahasan lengkapnya sekaligus di halaman hasil.

7. **Bagaimana cara kerja papan skor (*leaderboard*) mencegah satu orang memenuhi seluruh daftar?**  
   Setiap peserta memasukkan nama sekali saat pertama membuka web dan dikaitkan dengan ID perangkat di `localStorage`. Jika peserta mengerjakan kuis ulang dan nilainya tidak lebih tinggi dari skor sebelumnya, papan skor tidak mencatat duplikat dan tetap mempertahankan rekor tertingginya.

8. **Bagaimana logika pencarian di fitur Kamus Istilah bekerja?**  
   Fungsi `filterGlossaryTerms` menormalkan kata kunci menjadi huruf kecil lalu mencocokkannya ke nama istilah, kategori, definisi, variasi modus, contoh kasus, dan tips pencegahan. Hasil yang cocok langsung pada nama istilah diprioritaskan di urutan paling atas.

9. **Bagaimana kaitan fitur Etika Digital dengan mata kuliah Pendidikan Pancasila & PKn?**  
   Website menerjemahkan kelima sila Pancasila ke dalam contoh tindakan mahasiswa di internet—seperti anti-doxing (Sila 2), menolak hoaks pemecah belah (Sila 3), dan menghargai hak cipta (Sila 5)—disertai hak serta kewajiban warga negara digital yang juga diujikan dalam kuis.

10. **Mengapa memilih React + TypeScript + Tailwind CSS dibanding HTML/CSS biasa?**  
    React memudahkan pemecahan halaman menjadi komponen modular yang mudah dirawat, TypeScript mencegah kesalahan struktur data sejak tahap kompilasi, dan Tailwind CSS mempercepat desain responsif serta mode gelap/terang secara konsisten.

11. **Bagaimana website memastikan tampilan tetap nyaman di berbagai ukuran layar (HP, tablet, laptop)?**  
    Kami menerapkan tata letak *mobile-first* dengan grid responsif, navigasi bawah khusus layar kecil, ukuran tombol minimal 44px agar nyaman disentuh, serta pengujian lintas ukuran layar agar tidak terjadi *horizontal scroll*.

12. **Bagaimana penerapan fitur Mode Gelap dan Dwi-Bahasa (ID/EN) di aplikasi ini?**  
    Preferensi tema dan bahasa dikelola terpusat melalui React Context (`AppPreferencesContext`) dan disimpan di `localStorage`. Saat bahasa diganti, seluruh antarmuka, artikel, kamus, etika, hingga soal kuis yang sedang berjalan ikut berubah secara langsung tanpa memuat ulang halaman.

13. **Bagaimana cara memastikan logika utama aplikasi bebas dari *bug*?**  
    Seluruh logika inti dipisahkan ke modul murni di `src/utils/` dan diuji dengan **unit test otomatis** (`npm test`) yang memverifikasi pengacakan 90 soal, perhitungan skor, pencegahan duplikasi leaderboard, pencarian kamus, dan transisi rute.

14. **Apakah aplikasi ini bisa diakses ketika koneksi internet sedang tidak stabil?**  
    Ya. Proyek ini dilengkapi konfigurasi **PWA (Progressive Web App)** menggunakan `vite-plugin-pwa` sehingga aset utama dan konten statis tersimpan di cache browser dan tetap dapat dibuka saat luring, disertai indikator status offline.

15. **Apa rencana pengembangan lanjutan jika proyek ini diteruskan ke skala kampus?**  
    Ke depan, papan skor dapat dihubungkan ke basis data *cloud* untuk leaderboard lintas perangkat satu angkatan, ditambahkan akun login mahasiswa berbasis NIM, serta sertifikat digital otomatis bagi mahasiswa yang meraih skor minimal 80%.
