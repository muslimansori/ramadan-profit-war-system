export function Stepper({ step }: { step: number }) {
  const labels = ["Data Produk", "Simulasi Profit", "Strategi Iklan"];
  const progress = ((step - 1) / (labels.length - 1)) * 100;

  return (
    <div className="terminalPanel p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[11px] font-black uppercase tracking-[.22em] text-emerald-200/70">
          command route
        </div>
        <div className="chip">step {step}/3</div>
      </div>

      <div className="mb-4 h-2 overflow-hidden rounded-full bg-emerald-500/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-300 to-lime-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {labels.map((label, idx) => {
          const n = idx + 1;
          const active = n === step;
          const done = n < step;

          return (
            <div
              key={label}
              className={[
                "relative overflow-hidden rounded-2xl border px-4 py-3 transition",
                active
                  ? "border-emerald-400/40 bg-emerald-500/10"
                  : done
                  ? "border-emerald-500/20 bg-black/30"
                  : "border-emerald-500/15 bg-black/20 opacity-80",
              ].join(" ")}
            >
              {/* scan glow */}
              {active && (
                <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-emerald-400/10 blur-xl" />
              )}

              <div className="relative z-10 flex items-center gap-3">
                <div
                  className={[
                    "flex h-8 w-8 items-center justify-center rounded-xl border text-xs font-black",
                    active
                      ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-100"
                      : done
                      ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-100"
                      : "border-emerald-500/15 bg-black/30 text-emerald-200/60",
                  ].join(" ")}
                >
                  {done ? "✓" : n}
                </div>

                <div className="min-w-0">
                  <div
                    className={[
                      "truncate text-sm font-black tracking-tight",
                      active ? "text-emerald-50" : "text-emerald-100/80",
                    ].join(" ")}
                  >
                    {label}
                  </div>
                  <div className="mt-0.5 text-[10px] font-black uppercase tracking-[.22em] text-emerald-200/50">
                    {active ? "active" : done ? "done" : "locked"}
                  </div>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <span
                    className={[
                      "h-2 w-2 rounded-full",
                      active
                        ? "bg-emerald-300 shadow-[0_0_0_6px_rgba(34,197,94,.12)]"
                        : done
                        ? "bg-cyan-300/80"
                        : "bg-emerald-200/30",
                    ].join(" ")}
                  />
                  <span className="text-[10px] font-black uppercase tracking-[.22em] text-emerald-200/50">
                    sig
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}