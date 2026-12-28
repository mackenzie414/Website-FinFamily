import PageHero from "../components/PageHero";
import Cta from "../components/Cta";

const goals = [
  ["Catat yang penting", "Kenali pengeluaran dari transaksi sehari-hari."],
  ["Atur bersama", "Bagi peran sesuai kebutuhan keluarga."],
  ["Rencanakan ke depan", "Ubah target menjadi rencana menabung."],
];

const team = ["Muhammad Ilyas", "Muhammad Asfa Rizanta", "Gusti Rizqi Putra Hanif", "Fauzy Aditya Maki"];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumb="Tentang"
        eyebrow="Cerita FinFamily"
        title="Kelola Keuangan, Raih Masa Depan Bersama"
        description="FinFamily adalah proyek capstone yang berangkat dari satu pertanyaan: bagaimana membuat keuangan keluarga lebih mudah dibicarakan?"
      />

      <section className="bg-soft px-4 py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Proyek Capstone</p>
            <h2 className="mt-2 text-3xl font-extrabold">Satu ruang untuk keuangan keluarga.</h2>
            <p className="mt-3 text-muted">
              FinFamily membantu orang tua, pasangan, dan anak mengenali kebiasaan belanja, membagi peran,
              dan menyiapkan rencana bersama. Fitur keluarga bersifat opsional.
            </p>
          </div>
          <ol className="space-y-4 rounded-3xl bg-footer p-6 text-white">
            {goals.map(([title, text], index) => (
              <li key={title} className="flex gap-4">
                <span className="font-bold text-orange-300">0{index + 1}</span>
                <p className="font-bold">
                  {title}
                  <span className="block text-sm font-normal text-orange-100">{text}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Tim FinFamily</p>
          <h2 className="mt-2 text-3xl font-extrabold">Di balik FinFamily</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((name, index) => (
              <article key={name} className="rounded-2xl border border-line bg-soft p-5">
                <p className="text-xs font-bold text-primary">0{index + 1}</p>
                <h3 className="mt-3 font-bold">{name}</h3>
                <p className="mt-2 text-xs text-muted">Tim proyek capstone</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}