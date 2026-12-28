import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import { features } from "../data/content";

type Preview = {
  title: string;
  subtitle: string;
  value?: string;
  rows?: [string, string][];
  bars?: [string, number][];
  chart?: number[];
};

const details: { text: string; preview: Preview }[] = [
  {
    text: "Mulai dari belanja dapur hingga hiburan, bedakan kebutuhan rutin dan pengeluaran lain.",
    preview: {
      title: "Transaksi",
      subtitle: "Pengeluaran terbaru",
      rows: [
        ["Belanja bulanan", "Primer"],
        ["Kopi bersama", "Sekunder"],
        ["Hiburan akhir pekan", "Tersier"],
      ],
    },
  },
  {
    text: "Lihat berapa uang yang masih bebas dibelanjakan sebelum menambah pengeluaran.",
    preview: {
      title: "Batas Belanja",
      subtitle: "Status: Aman",
      value: "Rp1.450.000",
      bars: [["Anggaran terpakai", 52]],
    },
  },
  {
    text: "Baca ringkasan pengeluaran sebagai bahan ngobrol tentang kebiasaan belanja keluarga.",
    preview: {
      title: "Analisis",
      subtitle: "Pengeluaran per kategori",
      chart: [45, 70, 55, 95, 65, 40],
    },
  },
  {
    text: "Hitung kebutuhan menabung per bulan agar setiap target punya langkah yang jelas.",
    preview: {
      title: "Plan Masa Depan",
      subtitle: "Dana darurat",
      value: "Rp3.600.000",
      bars: [["Dari target Rp6.000.000", 60]],
    },
  },
  {
    text: "Kepala Keluarga mengatur akses, sedangkan Anak hanya melihat jatah dan transaksinya.",
    preview: {
      title: "Ruang Keluarga",
      subtitle: "Anggota keluarga",
      rows: [
        ["Akun utama", "Kepala Keluarga"],
        ["Anggota 1", "Pasangan"],
        ["Anggota 2", "Anak"],
      ],
    },
  },
  {
    text: "Pisahkan pemasukan tambahan dari anggaran rutin dan tentukan porsi yang boleh dibelanjakan.",
    preview: {
      title: "Pemasukan Tambahan",
      subtitle: "Alokasi bonus",
      bars: [
        ["Boleh dibelanjakan", 35],
        ["Tidak dibelanjakan", 65],
      ],
    },
  },
];

function PreviewCard({ preview, number }: { preview: Preview; number: string }) {
  return (
    <div className="rounded-3xl bg-linear-to-br from-peach to-orange-200 p-6 md:p-10">
      <p className="mb-4 text-center text-[10px] font-bold tracking-widest text-primary">
        PRATINJAU KONSEP / {number}
      </p>

      <div className="mx-auto max-w-xs rounded-2xl bg-white p-5 shadow-xl shadow-orange-900/10">
        <p className="font-bold">{preview.title}</p>
        <p className="mt-1 text-xs text-muted">{preview.subtitle}</p>
        {preview.value && (
          <p className="mt-2 text-2xl font-extrabold">{preview.value}</p>
        )}

        {preview.rows?.map(([label, tag]) => (
          <div key={label} className="mt-2 flex justify-between rounded-lg bg-soft p-2 text-xs">
            <span className="font-semibold">{label}</span>
            <span className="text-primary">{tag}</span>
          </div>
        ))}

        {preview.bars?.map(([label, percent]) => (
          <div key={label} className="mt-3 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">{label}</span>
              <span className="font-bold text-primary">{percent}%</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-peach">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        ))}

        {preview.chart && (
          <div className="mt-4 flex h-24 items-end gap-2">
            {preview.chart.map((height, index) => (
              <div
                key={index}
                className={`flex-1 rounded-t-md ${index === 3 ? "bg-primary" : "bg-orange-200"}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <main className="bg-soft">
      <PageHero
        crumb="Fitur"
        eyebrow="Fitur FinFamily"
        title="Semua yang keluarga butuhkan untuk mengatur uang."
        description="Dari mencatat transaksi harian sampai menyiapkan rencana masa depan."
      />

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-16">
        {features.map(({ icon: Icon, title, description }, index) => (
          <section key={title} className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-xl bg-peach p-3 text-primary">
                <Icon className="size-5" />
              </span>
              <p className="mt-3 text-[10px] font-bold tracking-widest text-primary">
                FITUR 0{index + 1}
              </p>
              <h2 className="mt-1 text-3xl font-extrabold">{title}</h2>
              <p className="mt-3 font-semibold">{description}</p>
              <p className="mt-2 text-muted">{details[index].text}</p>
            </div>

            <div className={index % 2 === 1 ? "lg:order-first" : ""}>
              <PreviewCard preview={details[index].preview} number={`0${index + 1}`} />
            </div>
          </section>
        ))}
      </div>

      <Cta />
    </main>
  );
}