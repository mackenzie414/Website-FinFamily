import { steps } from "../data/content";

export default function Steps() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-cream px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Cara Kerja
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Mulai dalam empat langkah
        </h2>
        <p className="mt-3 text-muted">
          Pakai sendiri dulu atau ajak keluarga sejak awal.
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl bg-white p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}