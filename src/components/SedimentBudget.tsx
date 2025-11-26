"use client";

import { useMemo } from "react";

const budget = [
  { label: "Apports fluviaux", value: 42, type: "gain" },
  { label: "Recyclage dunaire", value: 18, type: "gain" },
  { label: "Nourrissages", value: 12, type: "gain" },
  { label: "Export longshore", value: 28, type: "loss" },
  { label: "Dragage / extraction", value: 16, type: "loss" },
  { label: "Submersion tempête", value: 10, type: "loss" },
];

export function SedimentBudget() {
  const totals = useMemo(() => {
    const gains = budget.filter((b) => b.type === "gain").reduce((acc, curr) => acc + curr.value, 0);
    const losses = budget.filter((b) => b.type === "loss").reduce((acc, curr) => acc + curr.value, 0);
    return {
      gains,
      losses,
      balance: gains - losses,
    };
  }, []);

  return (
    <section className="rounded-3xl border border-slate-800/50 bg-slate-900/50 px-6 py-10 shadow-[0_32px_70px_rgba(8,47,73,0.35)] sm:px-10 lg:px-14 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-slate-400">
            Budget sédimentaire type (10 km de côte sableuse)
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Visualiser les flux pour anticiper les trajectoires morphologiques
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300/90">
            Les budgets sédimentaires synthétisent les gains et pertes annuels.
            Ils constituent un outil d&apos;aide à la décision pour prioriser les
            secteurs à recharger ou à relocaliser.
          </p>
          <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 text-emerald-100">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
                Apports
              </p>
              <p className="mt-2 text-2xl font-semibold">{totals.gains}·10<sup>3</sup> m³/an</p>
            </div>
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-5 py-4 text-rose-100">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-200">
                Pertes
              </p>
              <p className="mt-2 text-2xl font-semibold">{totals.losses}·10<sup>3</sup> m³/an</p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {budget.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
                <span>{item.label}</span>
                <span className="text-sm font-semibold text-slate-200">
                  {item.value}·10<sup>3</sup> m³/an
                </span>
              </div>
              <div className="relative h-3 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`absolute inset-y-0 ${
                    item.type === "gain" ? "bg-emerald-400/80" : "bg-rose-400/80"
                  }`}
                  style={{ width: `${item.value * 2}%` }}
                />
              </div>
            </div>
          ))}
          <div className="mt-6 rounded-3xl border border-slate-700/60 bg-slate-950/70 p-5 text-xs leading-relaxed text-slate-300/80">
            <p>
              Balance annuelle :{" "}
              <span className={`${totals.balance >= 0 ? "text-emerald-200" : "text-rose-200"} font-semibold`}>
                {totals.balance >= 0 ? "+" : ""}
                {totals.balance}·10<sup>3</sup> m³/an
              </span>
              . Les valeurs proviennent d&apos;un jeu de données synthétique inspiré des
              observations in situ menées entre 2014 et 2024.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
