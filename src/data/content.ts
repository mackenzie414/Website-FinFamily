import {
  ChartColumn, CirclePlus, ReceiptText, ShieldCheck,
  Target, Users, Wallet,
} from "lucide-react";

export const navLinks = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Tentang", href: "#tentang" },
  { label: "Bantuan", href: "#faq" },
];

export const hero = {
  badge: "Keuangan Keluarga",
  title: "Kelola Keuangan,",
  highlight: "Raih Masa Depan Bersama",
  description:
    "Catat pengeluaran, atur batas belanja, dan wujudkan rencana keluarga dalam satu aplikasi.",
  buttonLabel: "Segera di Google Play",
  secondaryLabel: "Lihat Fitur",
};

export const reasons = [
  { icon: Wallet, title: "Uang habis tak terasa", description: "Lihat sisa uang bebas belanja kapan saja." },
  { icon: Users, title: "Susah atur bareng keluarga", description: "Satu ruang keluarga dengan peran masing-masing." },
  { icon: Target, title: "Target tabungan tertunda", description: "Hitung kebutuhan menabung per bulan." },
];

export const features = [
  { icon: ReceiptText, title: "Catat Transaksi", description: "Catat pengeluaran dan kelompokkan ke Primer, Sekunder, Tersier." },
  { icon: ShieldCheck, title: "Batas Belanja", description: "Status Aman, Waspada, Merah, atau Melebihi beserta pengingat." },
  { icon: ChartColumn, title: "Hasil & Analisis", description: "Lihat ke mana uang pergi dan siapa yang mencatat." },
  { icon: Target, title: "Plan Masa Depan", description: "Dana darurat, pendidikan, rumah, pensiun, liburan." },
  { icon: Users, title: "Ruang Keluarga", description: "Undang Pasangan atau Anak lewat kode, atur jatah bulanan." },
  { icon: CirclePlus, title: "Pemasukan Tambahan", description: "Pilih porsi bonus atau freelance yang boleh dibelanjakan." },
];

export const steps = [
  { title: "Daftar", description: "Buat akun FinFamily untuk mulai." },
  { title: "Isi pengaturan keuangan", description: "Atur pemasukan dan batas belanja." },
  { title: "Undang keluarga (opsional)", description: "Bagikan kode undangan ke anggota." },
  { title: "Catat dan pantau", description: "Lihat pengeluaran dan progres Plan." },
];

export const roles = [
  { name: "Kepala Keluarga", description: "Akses penuh, undang anggota, atur jatah.", points: ["Akses penuh", "Undang anggota", "Atur jatah"] },
  { name: "Pasangan", description: "Catat transaksi, lihat laporan, atur Plan.", points: ["Catat transaksi", "Lihat laporan", "Atur Plan"] },
  { name: "Anak", description: "Lihat jatah dan transaksi pribadinya.", points: ["Lihat jatah", "Transaksi pribadi"] },
];

export const screens = [
  { title: "Beranda", label: "Sisa bebas belanja", value: "Rp2.450.000", items: ["Batas belanja: Aman", "Belanja dapur: -Rp145.000"] },
  { title: "Transaksi", label: "Pengeluaran bulan ini", value: "Rp2.550.000", items: ["Belanja dapur: -Rp145.000", "Transportasi: -Rp32.000", "Internet: -Rp225.000"] },
  { title: "Analisis", label: "Total pengeluaran", value: "Rp2.550.000", items: ["Primer · Sekunder · Tersier"] },
  { title: "Plan", label: "Dana darurat", value: "75% terkumpul", items: ["Pendidikan: 42%", "Liburan: 28%"] },
  { title: "Keluarga", label: "Ruang keluarga", value: "3 anggota", items: ["Ilyas: Kepala Keluarga", "Nadia: Pasangan", "Alya: Anak"] },
];

export const faqs = [
  { question: "Apakah FinFamily gratis?", answer: "Isi jawaban dari desain." },
  { question: "Apakah bisa dipakai sendiri?", answer: "Bisa, fitur keluarga bersifat opsional." },
  { question: "Apakah anak bisa melihat keuangan orang tua?", answer: "Isi jawaban dari desain." },
  { question: "Bagaimana cara menghapus akun?", answer: "Isi jawaban dari desain." },
];

export const cta = {
  eyebrow: "Siap memulai?",
  title: "Mulai rapikan keuangan keluarga hari ini",
  description: "Dapatkan kabar saat FinFamily hadir di Google Play.",
  buttonLabel: "Unduh Aplikasi",
};