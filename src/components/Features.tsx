import { features } from "../data/content";

export default function Features() {
  return (
    <section id="fitur" className="scroll-mt-20 bg-soft px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Fitur Unggulan
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Semua yang dibutuhkan untuk mengatur uang
        </h2>
        <p className="mt-3 text-muted">
          Enam fitur yang saling terhubung, dari catatan harian sampai tujuan keluarga.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-3xl border border-line bg-white p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-peach text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}