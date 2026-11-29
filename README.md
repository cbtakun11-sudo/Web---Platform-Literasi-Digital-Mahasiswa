# Platform Literasi Digital Mahasiswa

> **Gelar Karya OBE – Program Studi Informatika**  
> Fakultas Teknik dan Ilmu Komputer (FTIK) · Universitas Pancasakti Tegal · 2026

🔗 **Link Demo Website (Vercel):** `[Ganti dengan URL Vercel Anda, misal: https://platform-literasi-digital-obe.vercel.app]`

---

## Deskripsi Proyek

**Platform Literasi Digital Mahasiswa** adalah aplikasi web edukasi berbasis **React, TypeScript, Vite, Tailwind CSS, dan Firebase (Firestore + Authentication)** yang dirancang sebagai ruang belajar mandiri bagi mahasiswa dan masyarakat umum untuk mengenali hoaks, memahami keamanan siber, menerapkan etika digital berlandaskan nilai Pancasila, serta menguji ketelitian melalui kuis interaktif berperingkat lintas perangkat.

Seluruh konten edukasi terpisah rapi di dalam folder `src/data/` sehingga mudah diperbarui tanpa menyentuh kode komponen. Aplikasi mendukung **3 mode kuis (10, 15, dan 20 soal)** dengan **3 papan skor (leaderboard) Top 10 real-time** yang dihitung berdasarkan **jumlah jawaban benar tertinggi dan waktu pengerjaan tercepat**, dilengkapi **Login/Logout Admin** untuk reset papan skor, **fallback lokal otomatis** jika jaringan sedang lemah/offline, mode terang/gelap, dwi-bahasa (Indonesia & Inggris), serta dukungan Progressive Web App (PWA).

---

## Fitur Utama

1. **Identitas Nama User & Ganti Nama Tersinkronisasi (`clientId` di `localStorage`)**
   - Pengunjung cukup memasukkan nama di halaman pembuka (tanpa perlu membuat akun); setiap perangkat otomatis memperoleh `clientId` permanen.
   - Pengguna dapat keluar / mengganti nama kapan saja melalui tombol ikon kecil di samping **Nama User** pada menu pojok kanan atas, dan seluruh entri skor miliknya pada ketiga papan skor (mode 10, 15, dan 20 soal) otomatis diperbarui ke nama baru tanpa memengaruhi peserta lain yang kebetulan bernama sama.
2. **Beranda Informatif, Paragraf Rapi, & Responsif Lintas Perangkat**
   - Tampilan hero dengan ilustrasi menyatu di sisi kanan di HP, tablet, laptop, maupun PC (mode terang & gelap), paragraf penjelasan berindentasi rapi (*first-line indent*) di Beranda, Artikel, dan Kamus, serta 4 kartu fitur utama berformat 2 kolom yang stabil.
3. **10 Artikel Anti-Hoaks & Keamanan Digital (`src/data/artikel.ts`)**
   - Tampil dalam grid 2 kolom di mobile/tablet dan 3 kolom di desktop. Berisi 10 artikel edukatif berformat paragraf rapi bersumber rujukan resmi (Kemkomdigi, Siberkreasi, BSSN, MAFINDO/TurnBackHoax, UU PDP, UU Hak Cipta, dan lainnya) lengkap dengan tautan sumber aktif.
4. **10 Kamus Istilah Digital + Pencarian Instan (`src/data/istilah.ts`)**
   - Tampil dalam grid 2 kolom di mobile/tablet dan 3 kolom di desktop. Mencakup istilah penting (*Phishing, Doxing, Echo Chamber, Clickbait, Deepfake, Cyberbullying, Jejak Digital, 2FA, Misinformasi vs Disinformasi, Social Engineering*) lengkap dengan kolom pencarian real-time, penjelasan berindentasi rapi, ragam modus, contoh kasus nyata, tips pencegahan, dan sumber resmi.
5. **Etika Digital & Pancasila (`src/data/etika.ts`)**
   - Mengulas penerapan 5 Sila Pancasila di ruang digital secara interaktif disertai Hak dan Kewajiban warga negara digital.
6. **Kuis Interaktif 3 Mode (10, 15, 20 Soal) & 3 Papan Skor Real-Time (`src/data/kuis.ts`)**
   - Bank **90 soal** (40 soal artikel, 30 soal kamus istilah, 20 soal Etika Digital & Pancasila) dengan 3 pilihan tantangan: **10 Soal**, **15 Soal**, dan **20 Soal**.
   - **3 Leaderboard Top 10** ditampilkan langsung di bawah sebelum kuis dimulai dengan tata letak simetris di semua perangkat: **Leaderboard 20 Soal (kiri atas)**, **Leaderboard 15 Soal (kanan atas)**, dan **Leaderboard 10 Soal (bawah tengah)**.
   - **Peringkat Akurasi + Kecepatan:** Diurutkan dari jumlah jawaban benar terbanyak, lalu waktu pengerjaan tercepat (`rankScore = score * 100000 - time`) sehingga tidak terjadi seri ganda di peringkat #1.
   - **3 Pengaman Database:**
     1. **Pembatasan Query (`limit(10)`)**: Setiap papan skor hanya mengambil Top 10 skor teratas agar hemat kuota baca Firestore.
     2. **Hak Akses Ketat (`firestore.rules`)**: Publik hanya boleh membaca (`read`), menambah skor valid (`create`), memperbarui skor lebih baik, atau mengubah **hanya** field `name` milik `clientId` yang sama (tanpa mengubah `score`, `time`, `mode`, maupun `createdAt`), sementara **hanya Admin terverifikasi** yang boleh menghapus/mereset (`delete`).
     3. **Anti-Spam & Fallback Lokal**: Pengiriman skor dikunci per sesi agar tidak terkirim ganda, dan bila koneksi internet lemot atau Firebase belum dikonfigurasi, kuis tetap berjalan normal menggunakan cache `localStorage`.
7. **Sistem Login & Logout Admin (Google Authentication)**
   - Tersedia di menu pengaturan pojok kanan atas. Hanya akun Google Admin yang terverifikasi (`VITE_ADMIN_EMAIL` atau koleksi `admins/{uid}`) yang dapat melihat dan menjalankan tombol **Reset** pada tiap papan skor, serta dapat **Logout Admin** kapan saja. Notifikasi gagal login otomatis hilang dalam 4 detik agar tampilan tetap bersih.
8. **Mode Gelap/Terang, Dwi-Bahasa (ID/EN), Footer Minimalis, & Siap PWA**
   - Pengaturan tampilan dan bahasa tersedia melalui menu pojok kanan atas, dilengkapi footer terpusat yang bersih di semua halaman dan dukungan instalasi PWA ke layar utama.

---

## Cara Menjalankan Proyek Secara Lokal

Pastikan **Node.js (versi 18 atau lebih baru)** dan **npm** sudah terpasang di perangkat Anda.

```bash
# 1. Masuk ke folder proyek
cd platform-literasi-digital-obe

# 2. Pasang seluruh dependensi
npm install

# 3. (Opsional) Salin template konfigurasi Firebase untuk leaderboard cloud lokal
cp .env.example .env.local
# Lalu isi variabel VITE_FIREBASE_* dan VITE_ADMIN_EMAIL di .env.local
# (Jika dilewati, aplikasi tetap berjalan lancar menggunakan fallback lokal)

# 4. Jalankan server pengembangan (http://localhost:3000)
npm run dev

# 5. Bangun versi produksi statis (menghasilkan folder dist/)
npm run build

# 6. Pratinjau hasil build produksi secara lokal
npm run preview
```

Perintah tambahan untuk pemeriksaan kualitas kode:

```bash
# Pemeriksaan tipe TypeScript
npm run lint

# Menjalankan seluruh unit test logika murni
npm test
```

---

## Cara Setup Firebase & Deploy ke Vercel

Agar **3 Leaderboard Real-Time lintas perangkat** dan **Login/Logout Admin** aktif di website online:

### 1. Siapkan Proyek Firebase (Gratis / Spark Plan)
1. Buka [Firebase Console](https://console.firebase.google.com/) → klik **Create a project**.
2. Aktifkan **Firestore Database**:
   - Menu **Build → Firestore Database → Create database → Production mode** (pilih region terdekat, misal `asia-southeast2`).
   - Buka tab **Rules**, salin seluruh isi file `firestore.rules` dari repository ini, sesuaikan email admin di fungsi `isAdmin()` bila perlu, lalu klik **Publish**.
3. Aktifkan **Authentication (Google Sign-In)**:
   - Menu **Build → Authentication → Get started → Sign-in method → Google → Enable → Save**.
   - Setelah deploy ke Vercel, tambahkan domain Vercel Anda (misal `nama-proyek.vercel.app`) ke **Authentication → Settings → Authorized domains**.
4. Ambil konfigurasi Web App:
   - Klik ikon gerigi (**Project Settings**) → **Your apps** → pilih ikon **Web (`</>`)** → salin nilai `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, dan `appId`.

### 2. Deploy ke Vercel & Pasang Environment Variables
1. Push repository proyek ini ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → impor repository GitHub Anda.
3. Pengaturan build terdeteksi otomatis (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Buka bagian **Environment Variables** lalu masukkan variabel berikut (sesuai `.env.example`):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_ADMIN_EMAIL` *(email Google Admin yang berhak mereset papan skor)*
5. Klik **Deploy**, lalu tempelkan URL hasil deployment pada bagian **Link Demo Website (Vercel)** di atas.

> **Alternatif GitHub Pages:** Proyek Vite ini juga dapat di-deploy secara statis ke GitHub Pages menggunakan GitHub Actions (`npm run build` → publish folder `dist/`) dengan menyimpan variabel `VITE_FIREBASE_*` pada *Repository Secrets*.

---

## Struktur Folder Proyek

```text
platform-literasi-digital-obe/
├── index.html                  # Titik masuk HTML (lang="id", metadata, font, PWA)
├── package.json                # Identitas proyek, skrip, dan daftar dependensi
├── tsconfig.json               # Konfigurasi TypeScript
├── vite.config.ts              # Konfigurasi Vite, Tailwind CSS, dan plugin PWA
├── firestore.rules             # Aturan keamanan Firestore (Publik Read/Insert, Admin-Only Delete)
├── firebase-blueprint.json     # Dokumentasi skema koleksi Firestore (3 leaderboard & admins)
├── .env.example                # Template Environment Variables Firebase untuk Vercel
├── README.md                   # Dokumentasi lengkap proyek
├── public/                     # Aset publik statis (ikon SVG, ikon PWA, manifest.json)
└── src/
    ├── main.tsx                # Render root React ke DOM
    ├── App.tsx                 # Pengatur rute, transisi halaman, & provider konteks
    ├── index.css               # Gaya global & konfigurasi tema Tailwind CSS
    ├── assets/images/          # Ilustrasi vektor/gambar ringan untuk tiap materi
    ├── lib/
    │   └── firebase.ts         # Inisialisasi Firebase SDK dari VITE_FIREBASE_* (dengan fallback aman)
    ├── services/
    │   └── leaderboardService.ts # Query Top 10 real-time (limit 10), simpan skor anti-spam, & reset Admin
    ├── context/
    │   ├── AppPreferencesContext.tsx # State global profil pengguna, tema, dan bahasa
    │   └── AdminAuthContext.tsx      # State global Login & Logout Admin Google Auth
    ├── components/             # Komponen antarmuka modular
    │   ├── TopNav.tsx              # Navigasi atas desktop, bilah bawah mobile, & menu (termasuk Login/Logout Admin)
    │   ├── NameOnboardingGate.tsx  # Halaman input nama satu kali per perangkat
    │   ├── HomeView.tsx            # Halaman Beranda (ilustrasi kanan & 4 fitur 2x2 di semua device)
    │   ├── ArticlesView.tsx        # Daftar 10 artikel & tab Kamus Istilah (grid 2 kolom mobile, 3 desktop)
    │   ├── ArticleDetailView.tsx   # Halaman baca detail artikel & sumber rujukan
    │   ├── GlossaryDetailView.tsx  # Halaman detail istilah kamus & contoh kasus
    │   ├── EthicsView.tsx          # Halaman Etika Digital & 5 Sila Pancasila + Hak/Kewajiban
    │   ├── QuizView.tsx            # Halaman Kuis 3 mode (10/15/20), 3 papan skor, & pembahasan
    │   ├── QuizLeaderboard.tsx     # Komponen kartu papan skor Top 10 (reset khusus Admin)
    │   ├── IllustratedFrame.tsx    # Bingkai ilustrasi responsif & adaptif mode gelap
    │   ├── OfflineIndicator.tsx    # Notifikasi saat perangkat sedang offline
    │   └── PWAInstallButton.tsx    # Tombol instalasi aplikasi PWA
    ├── data/                   # Seluruh konten statis (terpisah dari komponen UI)
    │   ├── artikel.ts              # 10 artikel anti-hoaks & keamanan digital
    │   ├── istilah.ts              # 10 istilah kamus literasi digital
    │   ├── etika.ts                # 5 sila Pancasila digital, hak, & kewajiban warga digital
    │   ├── kuis.ts                 # Bank 90 soal kuis (artikel, kamus, etika Pancasila)
    │   ├── terjemahan.ts           # Label antarmuka dwi-bahasa (ID & EN)
    │   └── i18n/                   # File terjemahan Bahasa Inggris & pecahan bank soal
    ├── hooks/                  # Custom hooks (status online & prompt instalasi PWA)
    ├── types/
    │   └── literacy.ts         # Definisi tipe data TypeScript aplikasi
    └── utils/                  # Logika murni terpisah beserta unit test (*.test.ts)
        ├── quizEngine.ts           # Pengacakan soal, evaluasi, computeRankScore, & isBetterScore
        ├── quizStorage.ts          # Penyimpanan cache lokal & fallback untuk 3 mode kuis
        ├── glossaryFilter.ts       # Mesin pencarian & pemeringkatan hasil kamus istilah
        ├── articleRouting.ts       # Pencarian artikel/istilah berdasarkan ID URL
        ├── pageTransition.ts       # Penentuan arah animasi perpindahan antar halaman
        └── userPreferences.ts      # Penyimpanan profil nama, tema gelap/terang, & bahasa
```

---

## Flowchart Alur Aplikasi & Alur Kuis

### 1. Alur Navigasi & Hak Akses Aplikasi

```mermaid
flowchart TD
    A[Buka Website] --> B{Nama sudah tersimpan<br/>di localStorage?}
    B -- Belum --> C[Halaman Input Nama<br/>NameOnboardingGate]
    C --> D[Validasi & Simpan Nama + ID Perangkat]
    D --> E[Beranda / HomeView]
    B -- Sudah --> E

    E --> F[Menu Artikel & Kamus]
    E --> G[Menu Etika Digital & Pancasila]
    E --> H[Menu Kuis & 3 Leaderboard]
    E --> I[Menu Pengaturan Pojok Kanan Atas<br/>Tema, Bahasa, & Login/Logout Admin]

    F --> F1[Tab Artikel: 10 Artikel] --> F1a[Baca Detail Artikel + Link Sumber]
    F --> F2[Tab Kamus: 10 Istilah + Search Bar] --> F2a[Baca Detail Istilah + Contoh Kasus]
    G --> G1[Pilih Sila 1 s.d. 5 + Hak & Kewajiban]
    I --> I1{Login Google Admin<br/>Terverifikasi?}
    I1 -- Ya --> I2[Buka Tombol Reset Papan Skor + Tombol Logout Admin]
    I1 -- Tidak --> I3[Akses Pengunjung Standar]
```

### 2. Alur Mesin Kuis 3 Mode & Sinkronisasi Papan Skor

```mermaid
flowchart TD
    S[Halaman Awal Kuis + 3 Leaderboard<br/>20 Kiri · 15 Kanan · 10 Bawah Tengah] --> M[Pilih Mode: 10, 15, atau 20 Soal]
    M --> T[Klik Mulai Kuis]
    T --> U[Muat Riwayat ID Soal Terakhir]
    U --> V[Acak Bank 90 Soal dengan Fisher-Yates<br/>Prioritaskan Soal Belum Muncul]
    V --> W[Ambil N Soal & Acak Opsi Pilihan Ganda]
    W --> X[Tampilkan Soal ke-i + Timer Detik Berjalan]
    X --> Y[Peserta Memilih Jawaban -> Pindah Otomatis]
    Y --> Q{Sudah Soal Terakhir?}
    Q -- Belum --> X
    Q -- Sudah --> R[Kunci Anti-Spam & Evaluasi Skor + Waktu]
    R --> K[Hitung rankScore = skor × 100000 - detik]
    K --> L{Skor Lebih Tinggi ATAU<br/>Skor Sama Lebih Cepat?}
    L -- Ya --> L1[Simpan ke Firestore Top 10 + Cache Lokal]
    L -- Tidak --> L2[Pertahankan Rekor Terbaik Sebelumnya]
    L1 --> Z[Tampilkan Skor Akhir, Peringkat, & Pembahasan Lengkap]
    L2 --> Z
```

---

## Penjelasan Fungsi-Fungsi Utama dalam Kode

| File | Fungsi Utama | Peran & Cara Kerja |
| :--- | :--- | :--- |
| `src/utils/quizEngine.ts` | `shuffleItems(items, rng)` | Mengacak urutan array menggunakan algoritma **Fisher-Yates** secara adil tanpa memodifikasi data asli. |
| `src/utils/quizEngine.ts` | `selectRandomQuestions(pool, count, rng, recentIds)` | Memilih 10, 15, atau 20 soal acak dari bank 90 soal dengan memprioritaskan soal yang belum muncul, lalu mengacak opsi pilihan ganda. |
| `src/utils/quizEngine.ts` | `computeRankScore(score, duration)` & `isBetterScore(next, prev)` | Menghitung nilai peringkat tunggal dari akurasi dan kecepatan pengerjaan agar seri skor diselesaikan otomatis oleh waktu tercepat tanpa perlu *composite index* di Firestore. |
| `src/utils/quizEngine.ts` | `evaluateQuiz(questions, answers, language)` | Membandingkan setiap jawaban peserta dengan kunci soal, menghitung total benar & persentase, serta menyusun ulasan pembahasan. |
| `src/services/leaderboardService.ts` | `subscribeAllLeaderboards`, `submitQuizScore`, & `renameUserAcrossLeaderboards` | Mengambil Top 10 dari 3 koleksi Firestore (`leaderboard_20`, `leaderboard_15`, `leaderboard_10`) dengan `limit(10)`, menyimpan skor dengan `clientId`, menyinkronkan perubahan `name` lintas papan skor, serta fallback otomatis ke `localStorage` jika offline. |
| `src/services/leaderboardService.ts` | `resetModeLeaderboard(mode, isAdmin)` | Menghapus data satu papan skor secara batch di Firestore; dilindungi oleh verifikasi Admin di sisi klien dan aturan `allow delete: if isAdmin()` di `firestore.rules`. |
| `src/context/AdminAuthContext.tsx` | `loginAdmin` & `logoutAdmin` | Mengelola autentikasi Google khusus Admin melalui Firebase Authentication lengkap dengan verifikasi email, fitur logout, dan penghapusan otomatis notifikasi gagal login setelah 4 detik. |
| `src/utils/userPreferences.ts` | `getOrCreateClientId`, `registerDeviceUser`, & `logoutDeviceUser` | Mengelola `clientId` unik permanen perangkat serta sesi **Nama User** sehingga ganti nama tidak memutus kepemilikan skor leaderboard. |
| `src/utils/glossaryFilter.ts` | `filterGlossaryTerms(terms, query)` | Mencari istilah kamus secara *case-insensitive* di judul, kategori, definisi, variasi modus, contoh kasus, dan tips, lalu memeringkatkan hasil paling relevan di atas. |

---

## Keterkaitan Proyek dengan 5 Mata Kuliah (OBE)

| No | Mata Kuliah | Keterkaitan & Implementasi Nyata pada Proyek |
| :-: | :--- | :--- |
| 1 | **Pendidikan Literasi** | Penyajian 10 artikel literasi digital berbasis 4 pilar (Cakap, Aman, Budaya, Etis), teknik cek fakta lateral, pencegahan plagiarisme/sitasi, serta 10 kamus istilah digital bersumber rujukan kredibel. |
| 2 | **Pendidikan Pancasila & PKn** | Halaman khusus **Etika Digital & Pancasila** yang menjabarkan pengamalan Sila 1 sampai Sila 5 di ruang digital, Hak & Kewajiban warga negara digital, serta 20 soal kuis khusus materi etika Pancasila. |
| 3 | **Pengantar Informatika** | Penerapan konsep arsitektur web modern (SPA, PWA, *responsive design*, basis data NoSQL *cloud*, autentikasi OAuth Google, *security rules*), keamanan informasi (phishing, 2FA, UU PDP), serta kesadaran etika AI (*deepfake*). |
| 4 | **Pengenalan Pemrograman** | Penerapan pemrograman web terstruktur menggunakan TypeScript & React: tipe data ketat, pemisahan data di `src/data/`, komponen modular, Context API, *async/await* layanan database, dan *conditional rendering*. |
| 5 | **Algoritma & Dasar Pemrograman** | Implementasi algoritma pengacakan **Fisher-Yates** (`shuffleItems`), mekanisme anti-pengulangan soal (*sliding window history*), fungsi peringkat komposit (`computeRankScore`), pencarian & pemeringkatan teks (`filterGlossaryTerms`), serta penyortiran multi-kriteria (`sortLeaderboard`). |

---

## 15 Pertanyaan yang Mungkin Ditanyakan Dosen/Juri & Jawabannya

1. **Apa latar belakang dibuatnya Platform Literasi Digital Mahasiswa ini?**  
   Banyak mahasiswa aktif di media sosial tetapi masih rentan terhadap hoaks pesan berantai, tautan phishing, pencurian akun, dan perundungan daring. Platform ini hadir sebagai media belajar ringkas, terverifikasi, dan interaktif yang mudah diakses dari HP maupun laptop.

2. **Bagaimana sistem leaderboard lintas perangkat bekerja padahal pengunjung tidak perlu login?**  
   Pengunjung cukup mengetik nama sekali untuk disimpan bersama ID perangkat. Ketika kuis selesai, aplikasi mengirim skor ke Firebase Firestore dengan aturan keamanan (`firestore.rules`) yang mengizinkan publik hanya membaca Top 10 dan menulis skor yang valid, sedangkan hak menghapus/mereset hanya dimiliki Admin yang login dengan Google.

3. **Bagaimana cara menjaga database agar tidak boros kuota atau jebol saat pengunjung pameran ramai?**  
   Kami menerapkan 3 pengaman: (1) setiap papan skor dibatasi query `limit(10)` (hanya Top 10 yang dibaca), (2) aturan keamanan `firestore.rules` memvalidasi tipe data, rentang skor, serta menolak manipulasi `rankScore`, dan (3) penguncian kirim per sesi mencegah spam klik ganda, disertai fallback lokal jika internet lambat.

4. **Bagaimana cara mencegah lebih dari satu peserta menduduki peringkat #1 saat skornya seri?**  
   Peringkat tidak hanya dihitung dari jumlah jawaban benar, tetapi juga waktu pengerjaan tercepat melalui nilai tunggal `rankScore = score * 100000 - durationSeconds`. Peserta dengan skor sama yang selesai lebih cepat otomatis berada di atas.

5. **Mengapa kuis dibagi menjadi 3 mode (10, 15, dan 20 soal) beserta 3 papan skor terpisah?**  
   Agar pengunjung pameran bisa memilih durasi sesuai waktu luangnya—10 soal untuk pemanasan cepat, 15 soal untuk tantangan menengah, dan 20 soal untuk tantangan penuh—tanpa mencampur standar penilaian antar mode.

6. **Siapa yang bisa mereset papan skor dan bagaimana keamanannya?**  
   Hanya Admin resmi yang login menggunakan akun Google terverifikasi melalui menu pengaturan pojok kanan atas. Di sisi server, `firestore.rules` juga menolak segala permintaan `delete` yang bukan berasal dari akun Admin, dan Admin dapat langsung **Logout** setelah selesai mereset.

7. **Dari mana sumber materi artikel dan kamus istilah di website ini?**  
   Seluruh artikel dan istilah disusun dari rujukan resmi dan kredibel seperti Kemkomdigi/Siberkreasi, BSSN, MAFINDO (TurnBackHoax.id), UU PDP No. 27 Tahun 2022, UU Hak Cipta No. 28 Tahun 2014, serta panduan keamanan CISA, lengkap dengan tautan sumber yang bisa diklik langsung.

8. **Bagaimana cara mengedit atau menambah artikel maupun soal kuis tanpa merusak tampilan?**  
   Seluruh konten sudah dipisahkan dari komponen UI ke dalam folder `src/data/` (`artikel.ts`, `istilah.ts`, `etika.ts`, dan `kuis.ts`). Pengembang cukup menambah objek baru pada array data sesuai struktur TypeScript yang tersedia.

9. **Bagaimana algoritma pengacakan soal kuis bekerja agar pengguna tidak bosan?**  
   Kami menggunakan algoritma **Fisher-Yates Shuffle** pada bank **90 soal**, dipadukan dengan pencatatan riwayat ID soal terakhir di `localStorage`. Setiap sesi memprioritaskan soal yang belum muncul sebelumnya sekaligus mengacak posisi pilihan jawaban A/B/C/D.

10. **Mengapa umpan balik benar/salah baru ditampilkan di akhir kuis, bukan di tengah soal?**  
    Agar peserta fokus menyelesaikan seluruh soal secara cepat dan objektif layaknya ujian singkat (terutama karena waktu pengerjaan ikut memengaruhi peringkat), lalu dapat meninjau pembahasan lengkap setiap soal di halaman hasil.

11. **Bagaimana logika pencarian di fitur Kamus Istilah bekerja?**  
    Fungsi `filterGlossaryTerms` menormalkan kata kunci menjadi huruf kecil lalu mencocokkannya ke nama istilah, kategori, definisi, variasi modus, contoh kasus, dan tips pencegahan. Hasil yang cocok langsung pada nama istilah diprioritaskan di urutan paling atas.

12. **Bagaimana kaitan fitur Etika Digital dengan mata kuliah Pendidikan Pancasila & PKn?**  
    Website menerjemahkan kelima sila Pancasila ke dalam contoh tindakan mahasiswa di internet—seperti anti-doxing (Sila 2), menolak hoaks pemecah belah (Sila 3), dan menghargai hak cipta (Sila 5)—disertai hak serta kewajiban warga negara digital yang juga diujikan dalam kuis.

13. **Bagaimana website memastikan tampilan tetap rapi dan seragam di HP, tablet, laptop, hingga PC?**  
    Kami merancang grid responsif yang menjaga ilustrasi Beranda tetap di sisi kanan, daftar Artikel dan Kamus tampil rapi dalam 2 kolom di layar HP/tablet (3 kolom di PC), serta 3 papan skor kuis tersusun presisi (20 kiri, 15 kanan, 10 bawah tengah) tanpa *horizontal scroll*.

14. **Bagaimana cara memastikan logika utama aplikasi bebas dari *bug*?**  
    Seluruh logika inti dipisahkan ke modul murni di `src/utils/` dan diuji dengan **unit test otomatis** (`npm test`) yang memverifikasi pengacakan 90 soal, perhitungan skor & `rankScore`, pemisahan 3 mode leaderboard, pencarian kamus, dan transisi rute.

15. **Bagaimana jika saat pameran koneksi internet di lokasi sedang lemot atau putus?**  
    Website dilengkapi dukungan **PWA** serta **fallback otomatis ke `localStorage`**. Seluruh artikel, kamus, etika, dan kuis tetap dapat dimainkan tanpa crash, dan skor tetap tersimpan lokal sampai koneksi kembali stabil.
