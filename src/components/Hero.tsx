export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-950/70 shadow-lagoon backdrop-blur-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),rgba(15,23,42,0.1)_55%)]" />
      <div className="relative z-10 grid gap-10 px-8 py-16 md:grid-cols-[3fr_2fr] md:gap-16 md:px-12 lg:px-16 lg:py-20">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-slate-300/80">
            Science littorale
          </p>
          <h1 className="text-4xl font-semibold text-balance text-white sm:text-5xl lg:text-6xl">
            Cartographier et comprendre la <span className="text-lagoon-300">géomorphologie littorale</span>
          </h1>
          <p className="max-w-xl text-lg text-slate-300/90">
            Explorez les mécanismes qui façonnent les littoraux : dynamique des
            vagues, budgets sédimentaires, risques côtiers et stratégies
            d&apos;adaptation. Une compilation pédagogique pour chercheurs,
            gestionnaires et enseignants.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              className="inline-flex items-center rounded-full bg-lagoon-400/90 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lagoon-300"
              href="#processus"
            >
              Naviguer à travers les processus
            </a>
            <a
              className="inline-flex items-center rounded-full border border-slate-600/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-lagoon-300/80 hover:text-lagoon-100"
              href="#terrain"
            >
              Outils de terrain
            </a>
          </div>
        </div>
        <div className="relative flex items-center">
          <div className="glass-panel relative w-full rounded-3xl px-6 py-8">
            <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-lagoon-200">
              Indicateurs clés
            </h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-300/90">Indice d&apos;exposition dynamique</dt>
                <dd className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lagoon-100">
                  0,72
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-300/90">Taux moyen de recul (1950-2024)</dt>
                <dd className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-red-200">
                  -1,8 m/an
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-300/90">Budget sédimentaire estimé</dt>
                <dd className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                  +64 000 m³/an
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-300/90">Fenêtre de marée morphogène</dt>
                <dd className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
                  4h10 &lt; MHT &lt; 6h20
                </dd>
              </div>
            </dl>
            <div className="mt-8 rounded-2xl border border-lagoon-400/30 bg-lagoon-400/10 px-5 py-4 text-xs text-lagoon-100">
              Mise à jour 2025&nbsp;&mdash; données consolidées à partir de NDVI
              Sentinel-2, bathymétrie LIDAR et stations houlographes SHOM.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
