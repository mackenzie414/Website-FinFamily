import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const links = [
  { label: "Beranda", to: "/" },
  { label: "Fitur", to: "/fitur" },
  { label: "Cara Kerja", to: "/cara-kerja" },
  { label: "Tentang", to: "/tentang" },
  { label: "Bantuan", to: "/bantuan" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="fixed inset-x-0 top-4 z-20 px-4 md:top-6">
      <div className="relative mx-auto flex h-16 max-w-[1140px] items-center justify-between rounded-full border border-white bg-white/85 pl-5 pr-3 shadow-xl shadow-orange-900/10 backdrop-blur-md">
        <Link to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="FinFamily" className="h-10 w-auto" />
        </Link>

        <nav
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-3xl bg-white p-3 shadow-lg md:static md:mt-0 md:flex md:flex-row md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((link) => {
            const isActive = pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isActive ? "bg-peach text-primary" : "text-muted hover:bg-soft hover:text-primary"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/#daftar"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Unduh
            <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            className="md:hidden"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}