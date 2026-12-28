import PageHero from "./PageHero";

type Props = {
  title: string;
  description: string;
  sections: string[][];
};

export default function LegalPage({ title, description, sections }: Props) {
  return (
    <main className="bg-soft">
      <PageHero crumb={title} eyebrow="Informasi Legal" title={title} description={description} />

      <div className="mx-auto grid max-w-[1140px] items-start gap-8 px-4 py-16 lg:grid-cols-[260px_1fr]">
        <nav className="rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Dalam halaman ini</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            {sections.map(([heading], index) => (
              <li key={heading}>
                <a href={`#bagian-${index + 1}`} className="hover:text-primary">
                  0{index + 1} {heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8">
          <div className="rounded-2xl bg-peach p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Status dokumen</p>
            <p className="mt-2 text-lg font-bold">Rancangan, belum berlaku</p>
            <p className="text-sm text-muted">Isi masih perlu dikonfirmasi tim FinFamily sebelum dipublikasikan.</p>
          </div>

          {sections.map(([heading, text], index) => (
            <section key={heading} id={`bagian-${index + 1}`} className="scroll-mt-28">
              <h2 className="text-xl font-bold">0{index + 1} / {heading}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}