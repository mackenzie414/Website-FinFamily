import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { screens } from "../data/content";

export default function Gallery() {
  const listRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    listRef.current?.scrollBy({ left: direction * 232, behavior: "smooth" });
  };

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Galeri Aplikasi
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              Intip isi aplikasi FinFamily
            </h2>
            <p className="mt-3 text-muted">
              Pratinjau ilustratif dari lima layar utama aplikasi.
            </p>
          </div>

          <div className="flex gap-2">
            <button type="button" aria-label="Sebelumnya" onClick={() => scroll(-1)} className="cursor-pointer rounded-full border border-line p-2 text-primary">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Berikutnya" onClick={() => scroll(1)} className="cursor-pointer rounded-full border border-line p-2 text-primary">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div ref={listRef} className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3">
          {screens.map((screen, index) => (
            <figure key={screen.title} className="min-w-54 flex-1 snap-start rounded-3xl bg-peach p-3">
              <div className="mx-auto h-64 w-40 rounded-3xl border-4 border-dark bg-white p-2">
                <div className="mx-auto h-1.5 w-6 rounded-full bg-dark" />
                <p className="mt-3 font-bold">{screen.title}</p>

                <div className="mt-2 rounded-lg bg-peach p-2">
                  <p className="text-[9px] text-primary">{screen.label}</p>
                  <p className="text-sm font-bold">{screen.value}</p>
                </div>

                {screen.items.map((item) => (
                  <p key={item} className="mt-1.5 rounded-lg bg-soft p-2 text-[9px] font-semibold">
                    {item}
                  </p>
                ))}
              </div>

              <figcaption className="mt-3 text-center text-sm font-bold">
                <span className="mr-2 text-xs text-primary">0{index + 1}</span>
                {screen.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}