import { reasons } from "../data/content";

export default function Benefits() {
  return (
    <section id="tentang" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Kenapa FinFamily
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Urusan uang, lebih ringan bersama
        </h2>
        <p className="mt-3 text-muted">
          Mulai dari hal sehari-hari sampai rencana jangka panjang.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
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