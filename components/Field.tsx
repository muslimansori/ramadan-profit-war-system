import type { ReactNode } from "react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <label className="text-[10px] font-black uppercase tracking-[.22em] text-emerald-200/70">
          {label}
        </label>
        {hint && <span className="chip">{hint}</span>}
      </div>

      <div className="rounded-2xl border border-emerald-500/18 bg-black/35 p-2 transition focus-within:border-emerald-400/35">
        {children}
      </div>
    </div>
  );
}