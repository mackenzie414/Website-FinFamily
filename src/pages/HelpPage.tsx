import { useState, type FormEvent } from "react";
import PageHero from "../components/PageHero";
import { faqs } from "../data/content";

const categories = [
  { name: "Mulai menggunakan", items: [0, 1] },
  { name: "Akun & keluarga", items: [2] },
  { name: "Privasi & penghapusan", items: [3] },
];

const input = "mt-1 w-full rounded-xl border border-line bg-soft p-3 text-sm font-normal";

export default function HelpPage() {
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setNotice("Pesan belum terkirim: pengiriman menunggu backend.");
  };

  return (
    <main>
      <PageHero
        crumb="Bantuan"
        eyebrow="Pusat Bantuan"
        title="Ada yang bisa dibantu?"
        description="Cari jawaban seputar FinFamily atau kirim pesan ke tim kami."
      />

      <section className="bg-soft px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold">Pertanyaan yang sering diajukan</h2>
          <div className="mt-8 grid items-start gap-4 md:grid-cols-[240px_1fr]">
            <div className="space-y-1 rounded-2xl border border-line bg-white p-3">
              {categories.map((category, index) => (
                <button
                  key={category.name}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  className={`w-full rounded-lg p-3 text-left text-sm font-semibold ${index === active ? "bg-peach text-primary" : "text-muted"}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {categories[active].items.map((i) => (
                <details key={faqs[i].question} className="rounded-2xl border border-line bg-white p-5">
                  <summary className="cursor-pointer font-bold">{faqs[i].question}</summary>
                  <p className="mt-2 text-muted">{faqs[i].answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Kontak</p>
            <h2 className="mt-2 text-3xl font-extrabold">Hubungi tim FinFamily</h2>
            <p className="mt-3 text-muted">
              Belum menemukan jawabannya? Ceritakan kebutuhanmu. Jangan sertakan kata sandi atau rincian transaksi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white p-6 text-xs font-bold sm:grid-cols-2">
            <label>Nama<input required className={input} placeholder="Nama lengkap" /></label>
            <label>Email<input required type="email" className={input} placeholder="nama@contoh.com" /></label>
            <label className="sm:col-span-2">Subjek<input required className={input} placeholder="Ringkasan pertanyaan" /></label>
            <label className="sm:col-span-2">Pesan<textarea required rows={4} className={input} placeholder="Ceritakan pertanyaanmu..." /></label>
            <label className="flex items-center gap-2 sm:col-span-2">
              <input required type="checkbox" /> Saya bukan robot
            </label>
            <button type="submit" className="justify-self-start rounded-xl bg-primary px-5 py-3 text-sm text-white">
              Kirim pesan
            </button>
            {notice && <p role="status" className="text-primary sm:col-span-2">{notice}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}