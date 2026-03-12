export function ResultCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-500/18 bg-black/35 p-6 backdrop-blur-xl">
      {/* left neon rail */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-400 via-cyan-300 to-lime-300 opacity-90" />
      {/* subtle scan */}
      <div className="pointer-events-none absolute -top-24 right-0 h-52 w-52 rounded-full bg-emerald-400/10 blur-2xl" />

      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[.22em] text-emerald-200/55">
            intel packet
          </div>
          <h4 className="mt-1 text-sm font-black uppercase tracking-[.18em] text-emerald-50">
            {title}
          </h4>
        </div>
        <span className="chip">live</span>
      </div>

      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-3 text-sm leading-relaxed text-emerald-50/90">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(34,197,94,.12)]" />
            <span className="opacity-95">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}