import {
  ArrowRight, Bell, CalendarDays, ChartColumn, House,
  Play, Plus, Target, Users,
} from "lucide-react";
import { hero } from "../data/content";

const ring =
  "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-400/20";

const actions = [
  { icon: Plus, label: "Catat" },
  { icon: ChartColumn, label: "Analisis" },
  { icon: CalendarDays, label: "Plan" },
];

const tabs = [
  { icon: House, label: "Beranda" },
  { icon: Plus, label: "Transaksi" },
  { icon: ChartColumn, label: "Analisis" },
  { icon: CalendarDays, label: "Plan" },
  { icon: Users, label: "Keluarga" },
];

export default function Hero() {
  return (
    <section className="bg-soft">
      <div className="mx-auto grid max-w-[1172px] items-center gap-12 px-4 pb-14 pt-32 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-peach px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            {hero.badge}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight md:text-[3.4rem]">
            {hero.title}
            <span className="block max-w-md text-primary">{hero.highlight}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{hero.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#daftar" className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:opacity-90">
              <Play className="size-3 fill-current" />
              {hero.buttonLabel}
            </a>
            <a href="#fitur" className="flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 font-semibold text-primary hover:bg-peach">
              {hero.secondaryLabel}
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        {/* Pratinjau aplikasi */}
        <div className="relative flex justify-center overflow-hidden rounded-[2.5rem] bg-linear-to-br from-orange-50 to-orange-200 px-4 pb-10 pt-16">
          <div aria-hidden="true" className={`${ring} size-[34rem]`} />
          <div aria-hidden="true" className={`${ring} size-[39rem]`} />
          <div aria-hidden="true" className={`${ring} size-[44rem]`} />

          <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold tracking-wider text-primary">
            PRATINJAU APLIKASI
          </span>

          <div className="relative w-64 overflow-hidden rounded-[2.75rem] border-[7px] border-dark bg-soft shadow-2xl shadow-orange-900/25">
            <div className="mx-auto mt-2 h-4 w-20 rounded-full bg-dark" />

            <div className="px-3 pb-3">
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold">Halo, Ilyas!</p>
                  <p className="text-[9px] text-muted">Kepala Keluarga</p>
                </div>
                <span className="rounded-full bg-white p-2 shadow-sm">
                  <Bell className="size-3.5" />
                </span>
              </div>

              <div className="mt-3 rounded-2xl bg-linear-to-br from-orange-300 to-orange-500 p-3 shadow-lg shadow-orange-500/20">
                <div className="flex justify-between text-[9px] font-semibold">
                  <span>Sisa uang bebas</span>
                  <span className="rounded-full bg-white/40 px-2 py-0.5">Aman</span>
                </div>
                <p className="mt-1 text-2xl font-extrabold">Rp1.800.000</p>
                <div className="mt-2 h-1.5 rounded-full bg-white/40">
                  <div className="h-full w-1/4 rounded-full bg-white" />
                </div>
                <p className="mt-1.5 text-[8px] font-medium">Batas bulan ini Rp2.400.000</p>
              </div>

              <p className="mt-4 text-[11px] font-bold">Aksi Cepat</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {actions.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 rounded-xl border border-line bg-white py-2">
                    <span className="rounded-lg bg-peach p-1.5 text-primary">
                      <Icon className="size-3.5" />
                    </span>
                    <span className="text-[9px] font-bold">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-line bg-white p-3">
                <p className="text-[8px] text-muted">Rekomendasi untukmu</p>
                <p className="text-[11px] font-bold">Keuanganmu cukup sehat</p>
                <p className="mt-1 text-[8px] leading-relaxed text-muted">
                  Lanjutkan target tabungan keluarga.
                </p>
              </div>
            </div>

            <div className="flex justify-between bg-white px-3 py-2.5">
              {tabs.map(({ icon: Icon, label }, index) => (
                <div key={label} className={`flex flex-col items-center gap-0.5 ${index === 0 ? "text-primary" : "text-muted"}`}>
                  <Icon className="size-3.5" />
                  <span className="text-[7px] font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute left-5 top-[45%] hidden items-center gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex">
            <span className="rounded-lg bg-peach p-2 text-primary">
              <ChartColumn className="size-4" />
            </span>
            <p className="text-xs text-muted">
              Status belanja
              <b className="block text-sm text-green-800">Aman</b>
            </p>
          </div>

          <div className="absolute right-5 top-[62%] hidden items-center gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex">
            <span className="rounded-lg bg-peach p-2 text-primary">
              <Target className="size-4" />
            </span>
            <p className="text-xs text-muted">
              Dana darurat
              <b className="block text-sm text-dark">Target 75%</b>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}