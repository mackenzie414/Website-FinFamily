import { useState } from "react";
import { ArrowRight, Check, Users } from "lucide-react";
import { roles } from "../data/content";

export default function Roles() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = roles[activeIndex];

  return (
    <section className="bg-soft px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          Ruang Keluarga
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Beda peran, satu tujuan
        </h2>
        <p className="mt-3 text-muted">
          Setiap anggota punya akses sesuai perannya.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-[320px_1fr]">
          <div className="space-y-2 rounded-3xl border border-line bg-white p-3">
            {roles.map((role, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={role.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl p-3 text-left ${isActive ? "bg-peach text-primary" : "hover:bg-soft"}`}
                >
                  <span>
                    <span className="block font-bold">{role.name}</span>
                    {!isActive && (
                      <span className="block text-xs text-muted">{role.description}</span>
                    )}
                  </span>
                  {isActive && <ArrowRight className="size-4" />}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-line bg-white p-6">
            <span className="flex size-10 items-center justify-center rounded-xl bg-peach text-primary">
              <Users className="size-5" />
            </span>
            <h3 className="mt-4 text-2xl font-bold">{activeRole.name}</h3>
            <p className="mt-3 text-lg text-muted">{activeRole.description}</p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
              {activeRole.points.map((point) => (
                <li key={point} className="flex items-center gap-1">
                  <Check className="size-4 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}