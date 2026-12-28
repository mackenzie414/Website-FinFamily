import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Otomatis mengambil semua file banner-*.png/jpg/jpeg/webp di folder assets
const banners = import.meta.glob("../assets/banner-*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

type Props = {
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
};

export default function PageHero({ crumb, eyebrow, title, description, image }: Props) {
  const slug = crumb.toLowerCase().replace(/ /g, "-");
  const autoImage = Object.entries(banners).find(([path]) =>
    path.includes(`/banner-${slug}.`),
  )?.[1];
  const banner = image ?? autoImage;

  return (
    <section
      className={`relative flex flex-col overflow-hidden bg-cream pt-32 ${banner ? "xl:min-h-[max(34rem,34.9vw)] xl:justify-center xl:pt-20" : "pb-6"}`}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1172px] px-4 pb-10 xl:pb-0">
        <div className="max-w-lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-primary">
              Beranda
            </Link>
            <ChevronRight className="size-3" />
            <span className="font-semibold text-primary">{crumb}</span>
          </nav>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl md:leading-[1.15]">
            {title}
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">{description}</p>
        </div>
      </div>

      {banner && (
        <>
          <img
            src={banner}
            alt=""
            className="h-56 w-full object-cover object-[72%_center] sm:h-80 xl:absolute xl:inset-0 xl:h-full xl:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-linear-to-r from-soft/90 via-soft/50 via-35% to-transparent to-55% xl:block"
          />
        </>
      )}
    </section>
  );
}