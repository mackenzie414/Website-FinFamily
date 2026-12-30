import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";

// Lokal: kosong (diteruskan proxy Vite). Online: isi VITE_CHAT_URL.
const API = import.meta.env.VITE_CHAT_URL ?? "";

type Pesan = { dari: "user" | "bot"; teks: string };

export default function ChatWidget() {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState<Pesan[]>([
    { dari: "bot", teks: "Halo! Ada yang bisa FinFamily bantu?" },
  ]);
  const [teks, setTeks] = useState("");
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const akhir = useRef<HTMLDivElement>(null);

  useEffect(() => {
    akhir.current?.scrollIntoView({ block: "nearest" });
  }, [pesan, buka]);

  async function kirim(isi: string) {
    if (!isi || sibuk) return;
    setPesan((p) => [...p, { dari: "user", teks: isi }]);
    setTeks("");
    setKonfirmasi(false);
    setSibuk(true);
    try {
      const r = await fetch(`${API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ pesan: isi }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const data: { balasan: string; konfirmasi: boolean } = await r.json();
      setPesan((p) => [...p, { dari: "bot", teks: data.balasan }]);
      setKonfirmasi(data.konfirmasi);
    } catch {
      setPesan((p) => [...p, { dari: "bot", teks: "Gagal menghubungi server." }]);
    } finally {
      setSibuk(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    kirim(teks.trim());
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {buka && (
        <div className="flex h-[min(32rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
          <div className="bg-primary px-4 py-3 font-bold text-white">Asisten FinFamily</div>

          <div className="flex-1 space-y-2 overflow-y-auto bg-soft p-3 text-sm" aria-live="polite">
            {pesan.map((m, i) => (
              <p
                key={i}
                className={`w-fit max-w-[85%] rounded-2xl px-3 py-2 whitespace-pre-wrap ${
                  m.dari === "user" ? "ml-auto bg-primary text-white" : "bg-white"
                }`}
              >
                {m.teks}
              </p>
            ))}
            {sibuk && <p className="text-muted">Mengetik…</p>}
            <div ref={akhir} />
          </div>

          {konfirmasi && (
            <div className="flex gap-2 border-t border-line p-2">
              <button onClick={() => kirim("simpan")} className="flex-1 rounded-full bg-primary py-2 text-sm font-semibold text-white">
                Simpan
              </button>
              <button onClick={() => kirim("batal")} className="flex-1 rounded-full border border-line py-2 text-sm font-semibold">
                Batal
              </button>
            </div>
          )}

          <form onSubmit={submit} className="flex gap-2 border-t border-line p-2">
            <input
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              maxLength={500}
              placeholder="Tulis pesan..."
              aria-label="Tulis pesan"
              className="min-w-0 flex-1 rounded-full border border-line px-4 py-2 text-sm"
            />
            <button disabled={sibuk} aria-label="Kirim" className="rounded-full bg-primary p-2.5 text-white disabled:opacity-50">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setBuka(!buka)}
        aria-label={buka ? "Tutup chat" : "Buka chat"}
        className="rounded-full bg-primary p-4 text-white shadow-lg"
      >
        {buka ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}