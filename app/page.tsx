"use client";

import React, { useState, useMemo } from "react";
import { Stepper } from "@/components/Stepper";
import { Field } from "@/components/Field";
import { ResultCard } from "@/components/ResultCard";
import { generateOutputs, type Inputs } from "@/lib/logic";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(n)));

function Chart({ data }: { data: number[] }) {
  const width = 420;
  const height = 130;
  const maxX = Math.max(1, data.length - 1);
  const maxY = Math.max(1, ...data);

  const points = data
    .map((y, i) => {
      const x = (i / maxX) * width;
      const yPos = height - (y / maxY) * height;
      return `${x},${yPos}`;
    })
    .join(" ");

  return (
    <div className="panel p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Live Projection
          </div>
          <div className="text-lg font-black tracking-tight text-white">
            Proyeksi Performa
          </div>
        </div>
        <span className="chip">signal</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {Array.from({ length: 4 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={(i / 3) * height}
            x2={width}
            y2={(i / 3) * height}
            stroke="rgba(148,163,184,0.18)"
            strokeDasharray="5"
            strokeWidth="1"
          />
        ))}

        <polyline
          points={points}
          fill="none"
          stroke="rgba(99,102,241,0.95)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const inputBase =
  "w-full bg-transparent px-3 py-3 text-sm text-white/90 outline-none placeholder:text-slate-500";
const inputMono =
  "w-full bg-transparent px-3 py-3 text-sm font-mono text-white/90 outline-none placeholder:text-slate-500";

export default function Page() {
  const [step, setStep] = useState(1);
  const [unlocked, setUnlocked] = useState(false);

  const [inputs, setInputs] = useState<Inputs>({
    productName: "",
    price: 150000,
    cogs: 65000,
    dailyBudget: 100000,
    goalDays: 14,
    targetAudience: "",
    objective: "sales",
  });

  const outputs = useMemo(() => generateOutputs(inputs), [inputs]);

  const chartData = [10, 18, 28, 34, 52, 64, 82, 100];
  const totalSpend = inputs.dailyBudget * inputs.goalDays;
  const marginPerUnit = outputs.profit.marginPerUnit;
  const profitMargin = outputs.profit.marginPct;

  return (
    <div className="min-h-screen pb-24">
      {/* TOPBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white font-black shadow-[0_18px_45px_-25px_rgba(99,102,241,0.95)]">
                RW
              </div>
              <div className="pointer-events-none absolute -inset-2 rounded-3xl bg-indigo-500/10 blur-xl" />
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white">
                Profit War System
              </h1>
              <div className="mt-1 flex items-center gap-2">
                <span className="chip">decision support</span>
                <span className="chip">dark ops ui</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="btnGhost">
              Save PDF
            </button>
            <button
              onClick={() =>
                navigator.clipboard.writeText(
                  JSON.stringify({ inputs, outputs }, null, 2)
                )
              }
              className="btnPrimary"
            >
              Copy JSON
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pt-8">
        {/* STEPPER */}
        <div className="mb-8">
          <Stepper step={step} />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* LEFT PANEL */}
          <section className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="panel p-7">
              <div className="panelHeader">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                    Mission Parameters
                  </div>
                  <div className="text-lg font-black text-white">
                    Control Panel
                  </div>
                </div>
                <span className="chip">INPUT_REQ</span>
              </div>

              <div className="mt-6 space-y-6">
                <Field label="Identity / Nama Produk" hint="Contoh: Kurma Ajwa">
                  <input
                    type="text"
                    className={inputBase}
                    placeholder="Masukkan nama produk..."
                    value={inputs.productName}
                    onChange={(e) =>
                      setInputs({ ...inputs, productName: e.target.value })
                    }
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Harga Jual" hint="IDR">
                    <input
                      type="number"
                      className={inputMono}
                      value={inputs.price}
                      onChange={(e) =>
                        setInputs({ ...inputs, price: Number(e.target.value) })
                      }
                    />
                  </Field>

                  <Field label="Modal / HPP" hint="IDR">
                    <input
                      type="number"
                      className={inputMono}
                      value={inputs.cogs}
                      onChange={(e) =>
                        setInputs({ ...inputs, cogs: Number(e.target.value) })
                      }
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Budget Ads Harian" hint="IDR">
                    <input
                      type="number"
                      className={inputMono + " text-indigo-300 font-extrabold"}
                      value={inputs.dailyBudget}
                      onChange={(e) =>
                        setInputs({
                          ...inputs,
                          dailyBudget: Number(e.target.value),
                        })
                      }
                    />
                  </Field>

                  <Field label="Durasi Iklan" hint="Hari">
                    <input
                      type="number"
                      className={inputMono}
                      value={inputs.goalDays}
                      onChange={(e) =>
                        setInputs({ ...inputs, goalDays: Number(e.target.value) })
                      }
                    />
                  </Field>
                </div>

                <Field label="Target Audience" hint="Demografi & Minat">
                  <input
                    type="text"
                    className={inputBase}
                    placeholder="Contoh: Ibu muda, 25–35, minat parenting..."
                    value={inputs.targetAudience}
                    onChange={(e) =>
                      setInputs({ ...inputs, targetAudience: e.target.value })
                    }
                  />
                </Field>

                <Field label="Objective Iklan" hint="Meta Ads">
                  <select
                    className="w-full cursor-pointer bg-transparent px-3 py-3 text-sm font-bold text-white/90 outline-none"
                    value={inputs.objective}
                    onChange={(e) =>
                      setInputs({
                        ...inputs,
                        objective: e.target.value as Inputs["objective"],
                      })
                    }
                  >
                    <option className="bg-[#0b1220]" value="sales">
                      Sales / Conversions
                    </option>
                    <option className="bg-[#0b1220]" value="leads">
                      Leads / Pesan
                    </option>
                  </select>
                </Field>

                {/* Tabs */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className={[
                      "rounded-2xl border px-3 py-3 text-[11px] font-black uppercase tracking-widest transition",
                      step === 1
                        ? "border-indigo-500/40 bg-indigo-500/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]",
                    ].join(" ")}
                  >
                    Tinjau 1
                  </button>

                  <button
                    onClick={() => setStep(2)}
                    className={[
                      "rounded-2xl border px-3 py-3 text-[11px] font-black uppercase tracking-widest transition",
                      step === 2
                        ? "border-amber-500/40 bg-amber-500/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]",
                    ].join(" ")}
                  >
                    Tinjau 2
                  </button>

                  <button
                    onClick={() => (unlocked ? setStep(3) : null)}
                    disabled={!unlocked}
                    className={[
                      "rounded-2xl border px-3 py-3 text-[11px] font-black uppercase tracking-widest transition",
                      step === 3
                        ? "border-emerald-500/40 bg-emerald-500/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]",
                      !unlocked && "cursor-not-allowed opacity-60",
                    ].join(" ")}
                  >
                    Tinjau 3 {!unlocked ? "🔒" : ""}
                  </button>
                </div>

                {!unlocked && (
                  <button
                    onClick={() => setUnlocked(true)}
                    className="mt-2 w-full rounded-2xl border border-dashed border-indigo-500/35 bg-indigo-500/10 py-3 text-[11px] font-black uppercase tracking-widest text-indigo-200 hover:bg-indigo-500/15 transition"
                  >
                    Buka Akses Eksekusi (Demo)
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* RIGHT PANEL */}
          <section className="lg:col-span-7 space-y-6">
            {/* KPI */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="kpiCard">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  Total Spend
                </div>
                <div className="mt-2 text-2xl font-black text-white">
                  {formatCurrency(totalSpend)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {inputs.goalDays} hari × {formatCurrency(inputs.dailyBudget)}
                </div>
              </div>

              <div className="kpiCard">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  Margin / Unit
                </div>
                <div className="mt-2 text-2xl font-black text-emerald-300">
                  {formatCurrency(marginPerUnit)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Setelah HPP (belum ongkir/fee)
                </div>
              </div>

              <div className="kpiCard">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  Profit %
                </div>
                <div className="mt-2 text-2xl font-black text-amber-300">
                  {profitMargin.toFixed(1)}%
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Rasio margin terhadap harga
                </div>
              </div>
            </div>

            {/* OUTPUT PANEL */}
            <div className="panel p-8 sm:p-10">
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="mb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                      Offer Lab
                    </div>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-white">
                      Strategi Penawaran
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                      Rakit offer yang susah ditolak: positioning → bundling →
                      hook.
                    </p>
                  </div>

                  <ResultCard title="Positioning Produk" items={outputs.offer.positioning} />
                  <ResultCard title="Strategi Bundling" items={outputs.offer.bundling} />
                  <ResultCard title="Ide Hook Copywriting" items={outputs.offer.hooks} />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="mb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                      Finance Lab
                    </div>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-white">
                      Laboratorium Finansial
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                      Biar nggak boncos: tau target unit & ROAS minimum sebelum
                      gas iklan.
                    </p>
                  </div>

                  <ResultCard
                    title="Peta Profit & Break Even"
                    items={[
                      `Margin Bersih: ${formatCurrency(outputs.profit.marginPerUnit)} (${outputs.profit.marginPct.toFixed(
                        1
                      )}%)`,
                      `Target Harian (Nutup Iklan): Laku ${
                        Number.isFinite(outputs.profit.beUnitsToCoverAdsPerDay)
                          ? outputs.profit.beUnitsToCoverAdsPerDay.toFixed(1)
                          : "∞"
                      } unit/hari.`,
                      `Target Total: Minimal laku ${
                        Number.isFinite(outputs.profit.beUnitsToTarget)
                          ? outputs.profit.beUnitsToTarget.toFixed(0)
                          : "∞"
                      } unit selama ${inputs.goalDays} hari.`,
                      `Minimal ROAS (Balik Modal): ${
                        Number.isFinite(outputs.profit.roasMin)
                          ? outputs.profit.roasMin.toFixed(2)
                          : "∞"
                      }`,
                    ]}
                  />

                  <ResultCard
                    title="Trik Menaikkan Keuntungan"
                    items={outputs.offer.priceTweaks}
                  />

                  {outputs.profit.warning.length > 0 && (
                    <div className="rounded-3xl border border-red-500/25 bg-red-500/10 p-6">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="text-xs font-extrabold uppercase tracking-widest text-red-200">
                          Peringatan Kritis
                        </div>
                        <span className="chip text-red-200/90">⚠ risk</span>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {outputs.profit.warning.map((w, i) => (
                          <li key={i} className="text-sm text-red-100/90">
                            • {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-7 animate-in fade-in duration-500">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
                        Execution SOP
                      </div>
                      <h2 className="mt-2 text-3xl font-black tracking-tight text-white">
                        SOP Eksekusi Iklan
                      </h2>
                      <p className="mt-2 text-sm text-slate-400">
                        Struktur taktis siap contek ke Ads Manager.
                      </p>
                    </div>

                    <div className="chip border-emerald-500/25 bg-emerald-500/10 text-emerald-200">
                      cleared
                    </div>
                  </div>

                  <div className="grid gap-6">
                    <ResultCard title="1. Setup Kampanye" items={outputs.ads.campaignStructure} />
                    <ResultCard title="2. Pembagian Budget" items={outputs.ads.budgetSplit} />
                    <ResultCard title="3. Aturan Cut-Loss (Matiin Iklan)" items={outputs.ads.killRules} />
                    <ResultCard title="4. Aturan Scale (Naikin Budget)" items={outputs.ads.scaleRules} />
                  </div>

                  <Chart data={chartData} />
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}