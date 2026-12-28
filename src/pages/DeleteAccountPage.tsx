import { useState, type FormEvent } from "react";
import PageHero from "../components/PageHero";

const steps = [
  ["Ajukan permintaan", "Masukkan email yang terdaftar di akun FinFamily."],
  ["Verifikasi kepemilikan", "Ikuti proses verifikasi sebelum permintaan diproses."],
  ["Tunggu proses selesai", "Estimasi durasi proses belum ditetapkan."],
];

export default function DeleteAccountPage() {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setNotice("Permintaan belum terkirim: fitur ini menunggu backend.");
  };

  return (
    <main className="bg-soft">
      <PageHero
        crumb="Hapus Akun"
        eyebrow="Pengelolaan Akun"
        title="Hapus Akun FinFamily"
        description="Lihat langkah penghapusan dan ajukan permintaan dengan email akunmu."
      />

      <div className="mx-auto grid max-w-[1140px] items-start gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">Cara menghapus akun</h2>
          <ol className="mt-6 space-y-5">
            {steps.map(([title, text], index) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-peach text-xs font-bold text-primary">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl bg-peach p-5">
            <p className="font-bold">Periksa sebelum mengajukan</p>
            <p className="mt-1 text-sm text-muted">
              Cakupan data yang dihapus dan lama proses masih menunggu konfirmasi tim.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-white p-6">
          <h2 className="text-xl font-bold">Ajukan penghapusan</h2>
          <p className="mt-2 text-sm text-muted">Jangan sertakan kata sandi atau informasi keuangan.</p>
          <label className="mt-5 block text-xs font-bold">
            Email akun
            <input
              required
              type="email"
              placeholder="nama@contoh.com"
              className="mt-1 w-full rounded-xl border border-line bg-soft p-3 text-sm font-normal"
            />
          </label>
          <button type="submit" className="mt-4 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white">
            Kirim permintaan
          </button>
          {notice && <p role="status" className="mt-3 text-sm text-primary">{notice}</p>}
        </form>
      </div>
    </main>
  );
}