import { Minus, Plus } from "lucide-react";
import { faqs } from "../data/content";

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-soft px-4 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-2 max-w-xs text-3xl font-extrabold tracking-tight">
            Yang sering ditanyakan
          </h2>
          <p className="mt-3 text-muted">
            Temukan jawaban singkat sebelum mulai.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-line bg-white p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus className="size-4 shrink-0 text-primary group-open:hidden" />
                <Minus className="hidden size-4 shrink-0 text-primary group-open:block" />
              </summary>
              <p className="mt-2 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}