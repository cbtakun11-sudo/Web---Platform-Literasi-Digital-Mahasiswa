import type { CivicItem, Language, PancasilaPrinciple } from '../types/literacy';
import {
  CITIZEN_DUTIES_EN,
  CITIZEN_RIGHTS_EN,
  ETHICS_IMAGE_EN,
  HERO_IMAGE_EN,
  PANCASILA_PRINCIPLES_EN,
} from './i18n/etikaEn';

// Data ilustrasi utama, 5 sila Etika Digital Pancasila, serta Hak & Kewajiban warga digital
export const HERO_IMAGE = {
  src: '/src/assets/images/hero_literasi_digital_1795886916239.jpg',
  darkSrc: '/src/assets/images/hero_literasi_digital_dark.png',
  alt: 'Ilustrasi minimalis dua mahasiswa Indonesia membaca dan memeriksa informasi digital dengan kaca pembesar dan perisai',
};

export const ETHICS_IMAGE = {
  src: '/src/assets/images/etika_pancasila_digital_1795886919805.jpg',
  alt: 'Ilustrasi minimalis lima simpul nilai Pancasila yang saling terhubung mengelilingi buku terbuka dan perisai digital',
};

export const PANCASILA_PRINCIPLES: PancasilaPrinciple[] = [
  {
    number: 1,
    silaTitle: 'Ketuhanan Yang Maha Esa',
    shortLabel: 'Sila 1',
    digitalValue: 'Menghormati keyakinan dan menjaga tutur kata yang jujur',
    explanation:
      'Ruang digital dihuni masyarakat yang beragam keyakinan. Menjaga kejujuran saat berbagi informasi dan tidak menghina keyakinan orang lain merupakan wujud nyata pengamalan nilai Sila Pertama.',
    applicationLabel: 'Penerapan Mahasiswa',
    applicationText:
      'Menghindari komentar yang merendahkan ibadah atau keyakinan pihak lain di kolom komentar media sosial, serta jujur mencantumkan sumber saat mengerjakan tugas kuliah.',
  },
  {
    number: 2,
    silaTitle: 'Kemanusiaan yang Adil dan Beradab',
    shortLabel: 'Sila 2',
    digitalValue: 'Berempati, anti-perundungan siber, dan menghargai privasi',
    explanation:
      'Di balik setiap akun media sosial ada manusia yang memiliki perasaan dan martabat. Etika digital menuntut kita berkomunikasi secara sopan dan menolak segala bentuk perundungan daring.',
    applicationLabel: 'Penerapan Mahasiswa',
    applicationText:
      'Tidak menyebarkan foto, nomor telepon, atau alamat rumah teman tanpa izin, serta tidak ikut mengolok-olok seseorang yang sedang viral di internet.',
  },
  {
    number: 3,
    silaTitle: 'Persatuan Indonesia',
    shortLabel: 'Sila 3',
    digitalValue: 'Menolak hoaks pemecah belah dan merawat kerukunan',
    explanation:
      'Kabar bohong sering memanfaatkan isu perbedaan suku, daerah, atau latar belakang untuk memicu pertengkaran. Mahasiswa berperan menjaga ruang digital tetap sejuk dan mempersatukan.',
    applicationLabel: 'Penerapan Mahasiswa',
    applicationText:
      'Memutus rantai pesan provokatif yang menjelekkan daerah atau kelompok tertentu, lalu mengajak teman berdiskusi dengan kepala dingin.',
  },
  {
    number: 4,
    silaTitle:
      'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
    shortLabel: 'Sila 4',
    digitalValue: 'Berdiskusi secara santun dan menghargai perbedaan pendapat',
    explanation:
      'Perbedaan pendapat di forum daring atau grup organisasi kampus adalah hal wajar. Semangat musyawarah berarti menyampaikan argumen berbasis data tanpa menyerang pribadi.',
    applicationLabel: 'Penerapan Mahasiswa',
    applicationText:
      'Saat rapat daring organisasi kampus berbeda pandangan, mahasiswa menyampaikan usulan secara jelas, mendengarkan tanggapan lain, dan menghormati keputusan bersama.',
  },
  {
    number: 5,
    silaTitle: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    shortLabel: 'Sila 5',
    digitalValue: 'Berbagi akses pengetahuan yang inklusif dan menghargai karya',
    explanation:
      'Ruang digital yang adil memberi kesempatan semua orang belajar dengan nyaman serta menghargai jerih payah pembuat karya tanpa menjiplak atau merugikan orang lain.',
    applicationLabel: 'Penerapan Mahasiswa',
    applicationText:
      'Membuat materi edukasi dengan bahasa sederhana agar mudah dipahami berbagai kalangan, serta selalu memberi kredit kepada pembuat gambar atau tulisan yang digunakan.',
  },
];

export const CITIZEN_RIGHTS: CivicItem[] = [
  {
    id: 'hak-1',
    number: '01.',
    title: 'Hak Memperoleh Informasi yang Benar dan Jelas',
    description:
      'Setiap warga negara berhak mengakses informasi yang akurat untuk belajar, mengambil keputusan, dan mengikuti perkembangan secara sehat.',
    scenarioLabel: 'Penerapan Nyata',
    scenarioText:
      'Mahasiswa mengecek pengumuman akademik melalui saluran resmi kampus agar tidak dirugikan kabar simpang siur.',
  },
  {
    id: 'hak-2',
    number: '02.',
    title: 'Hak Menyampaikan Pendapat secara Bertanggung Jawab',
    description:
      'Setiap warga negara berhak berekspresi, menulis gagasan, dan berpartisipasi dalam diskusi publik di ruang digital secara damai.',
    scenarioLabel: 'Penerapan Nyata',
    scenarioText:
      'Menulis artikel opini kampus atau memberi masukan layanan publik dengan bahasa sopan dan alasan yang berbasis data.',
  },
  {
    id: 'hak-3',
    number: '03.',
    title: 'Hak atas Perlindungan Data Pribadi dan Keamanan Digital',
    description:
      'Warga negara berhak merasa aman dari penyalahgunaan identitas, pencurian akun, serta penyebaran informasi pribadi tanpa persetujuan.',
    scenarioLabel: 'Penerapan Nyata',
    scenarioText:
      'Menolak permintaan pengiriman kode verifikasi rahasia (OTP) atau foto kartu identitas ke pihak yang tidak jelas.',
  },
];

export const CITIZEN_DUTIES: CivicItem[] = [
  {
    id: 'kewajiban-1',
    number: '01.',
    title: 'Kewajiban Memeriksa Kebenaran Sebelum Membagikan',
    description:
      'Warga negara berkewajiban menahan diri agar tidak ikut menyebarkan kabar bohong, fitnah, atau informasi menyesatkan yang meresahkan.',
    scenarioLabel: 'Tindakan Nyata',
    scenarioText:
      'Tidak meneruskan pesan berantai berhadiah atau kabar darurat palsu sebelum mengecek kejelasan informasinya.',
  },
  {
    id: 'kewajiban-2',
    number: '02.',
    title: 'Kewajiban Menghormati Hak dan Martabat Pengguna Lain',
    description:
      'Kebebasan berpendapat di internet selalu dibatasi oleh kewajiban menghormati privasi, nama baik, dan kenyamanan orang lain.',
    scenarioLabel: 'Tindakan Nyata',
    scenarioText:
      'Meminta izin sebelum mengunggah foto bersama teman dan menghindari komentar kasar atau merendahkan.',
  },
  {
    id: 'kewajiban-3',
    number: '03.',
    title: 'Kewajiban Mematuhi Norma Hukum, Kesopanan, dan Hak Cipta',
    description:
      'Aktivitas di ruang digital tetap terikat aturan hukum serta etika akademik, termasuk larangan plagiarisme dan penipuan daring.',
    scenarioLabel: 'Tindakan Nyata',
    scenarioText:
      'Menuliskan kutipan dengan jujur pada makalah kuliah dan tidak memakai karya orang lain seolah-olah buatan sendiri.',
  },
];

// Helper pemilih data etika dan ilustrasi sesuai bahasa aktif (Indonesia / Inggris)
export function getHeroImage(language: Language) {
  return language === 'en' ? HERO_IMAGE_EN : HERO_IMAGE;
}

export function getEthicsImage(language: Language) {
  return language === 'en' ? ETHICS_IMAGE_EN : ETHICS_IMAGE;
}

export function getPancasilaPrinciples(
  language: Language
): PancasilaPrinciple[] {
  return language === 'en' ? PANCASILA_PRINCIPLES_EN : PANCASILA_PRINCIPLES;
}

export function getCitizenRights(language: Language): CivicItem[] {
  return language === 'en' ? CITIZEN_RIGHTS_EN : CITIZEN_RIGHTS;
}

export function getCitizenDuties(language: Language): CivicItem[] {
  return language === 'en' ? CITIZEN_DUTIES_EN : CITIZEN_DUTIES;
}
