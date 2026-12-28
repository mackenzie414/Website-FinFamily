import LegalPage from "../components/LegalPage";

const sections = [
  ["Ruang lingkup", "Cakupan penggunaan situs dan aplikasi FinFamily. Tanggal berlaku perlu ditetapkan."],
  ["Akun dan akses keluarga", "Tanggung jawab pemilik akun serta peran Kepala Keluarga, Pasangan, dan Anak."],
  ["Penggunaan layanan", "Ketentuan penggunaan layanan untuk pencatatan dan perencanaan keuangan keluarga."],
  ["Perubahan dan penghentian", "Prosedur perubahan ketentuan, pengakhiran akses, dan pemberitahuannya."],
  ["Kontak dan pertanyaan", "Kanal resmi belum ditetapkan. Sementara ini gunakan halaman Bantuan."],
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      description="Ketentuan dasar penggunaan aplikasi dan situs FinFamily."
      sections={sections}
    />
  );
}