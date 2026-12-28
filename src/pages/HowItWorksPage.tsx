import PageHero from "../components/PageHero";
import Roles from "../components/Roles";
import Cta from "../components/Cta";
import { steps } from "../data/content";

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        crumb="Cara Kerja"
        eyebrow="Cara Kerja"
        title="Mulai dalam empat langkah."
        description="Pakai sendiri dulu atau ajak keluarga sejak awal."
      />

      <ol className="mx-auto max-w-3xl space-y-4 px-4 py-16">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-5 rounded-3xl border border-line bg-white p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
              0{index + 1}
            </span>
            <div>
              <h2 className="text-xl font-bold">{step.title}</h2>
              <p className="mt-1 text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <Roles />
      <Cta />
    </main>
  );
}