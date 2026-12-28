import { Link } from "react-router-dom";
import { ChevronRight, Play } from "lucide-react";
import logo from "../assets/logo.png";

const groups = [
  {
    title: "Jelajahi",
    links: [
      { label: "Fitur", to: "/fitur" },
      { label: "Cara Kerja", to: "/cara-kerja" },
      { label: "Tentang", to: "/tentang" },
      { label: "Bantuan", to: "/bantuan" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Kebijakan Privasi", to: "/kebijakan-privasi" },
      { label: "Syarat & Ketentuan", to: "/syarat-ketentuan" },
      { label: "Hapus Akun", to: "/hapus-akun" },
    ],
  },
];

const ring = "absolute rounded-full border border-orange-300/10";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-footer px-4 pb-8 pt-16 text-white">
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-orange-300 via-orange-500 to-primary" />

      {/* Corak latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-32 size-96 rounded-full bg-orange-500/15 blur-3xl" />
        <div className={`${ring} -bottom-48 -right-24 size-96`} />
        <div className={`${ring} -bottom-60 -right-36 size-[30rem]`} />
      </div>

      <div className="relative mx-auto max-w-[1140px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block rounded-2xl bg-white px-4 py-3">
              <img src={logo} alt="FinFamily" className="h-16 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-orange-100/80">
              Catat pengeluaran, atur batas belanja, dan wujudkan rencana keluarga dalam satu aplikasi.
            </p>
            <Link
              to="/#daftar"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold hover:bg-orange-600"
            >
              <Play className="size-3 fill-current" />
              Segera di Google Play
            </Link>
          </div>

          {groups.map((group) => (
            <nav key={group.title}>
              <h3 className="text-sm font-bold uppercase tracking-widest text-orange-300">
                {group.title}
              </h3>
              <div className="mt-2 h-0.5 w-8 rounded-full bg-primary" />
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 text-orange-50/80 hover:text-white"
                    >
                      <ChevronRight className="size-3 text-orange-400 transition-transform group-hover:translate-x-1" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-orange-100/60">
          <p>© 2026 Tim FinFamily.</p>
          <Link to="/bantuan" className="hover:text-white">
            Kontak tim: Bantuan
          </Link>
        </div>
      </div>
    </footer>
  );
}