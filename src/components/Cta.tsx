import { Play } from "lucide-react";
import { cta, hero } from "../data/content";

const ring =
  "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-300/60";

export default function Cta() {
  return (
    <section id="daftar" className="scroll-mt-20 bg-soft px-4 pt-24 pb-8">
      <div className="relative mx-auto max-w-[1140px] overflow-hidden rounded-3xl bg-peach px-6 py-12 text-center">
        {/* Lingkaran ganda kiri */}
        <div aria-hidden="true" className={`${ring} left-4 top-62 size-116`} />
        <div aria-hidden="true" className={`${ring} left-4 top-62 size-104.5`} />

        {/* Lingkaran ganda kanan */}
        <div aria-hidden="true" className={`${ring} left-full top-24 size-118`} />
        <div aria-hidden="true" className={`${ring} left-full top-24 size-106.5`} />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {cta.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
            {cta.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{cta.description}</p>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-10 py-3 font-semibold text-white"
          >
            <Play className="size-3 fill-current" />
            {hero.buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}