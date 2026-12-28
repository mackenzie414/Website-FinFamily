import LegalPage from "../components/LegalPage";

const sections = [
  ["Data yang dikumpulkan", "Bagian ini akan merinci data akun, data penggunaan, dan isian formulir, serta mana yang wajib diisi."],
  ["Tujuan penggunaan", "Bagian ini akan menjelaskan tujuan setiap jenis data, termasuk penyediaan fitur dan bantuan."],
  ["Penyimpanan dan keamanan", "Lokasi penyimpanan, masa simpan, dan cara perlindungan data perlu ditetapkan."],
  ["Pihak ketiga", "Bagian ini akan mencantumkan penyedia layanan yang menerima data, jika ada."],
  ["Hak pengguna", "Cara meminta akses, koreksi, atau penghapusan data."],
  ["Kontak privasi", "Kanal resmi belum ditetapkan. Sementara ini gunakan halaman Bantuan."],
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      description="Bagaimana FinFamily menangani data pribadi."
      sections={sections}
    />
  );
}