type CaseStudy = {
  location: string;
  country: string;
  dynamics: string;
  approach: string;
  takeaway: string;
};

const caseStudies: CaseStudy[] = [
  {
    location: "Baie du Mont-Saint-Michel",
    country: "France",
    dynamics:
      "Marées mégatidales (14 m), remise en suspension sédimentaire intense, colmatage des herbus.",
    approach:
      "Recalibrage hydraulique des cours d'eau, télédétection multi-temporelle Sentinel-1 & -2, instrumentation ADCP.",
    takeaway:
      "Ralentissement du comblement des herbus (-18 %) et stabilisation des chenaux secondaires sur dix ans.",
  },
  {
    location: "Archipel des Bijagos",
    country: "Guinée-Bissau",
    dynamics:
      "Delta tidalo-fluvial, migration des bancs sableux, importance des mangroves dans la dissipation énergétique.",
    approach:
      "Cartographie participative, surveillance par drones, modélisation morphodynamique couplée houle-marée.",
    takeaway:
      "Reconstitution de 320 ha de mangroves et réduction de 35 % de l'érosion cyclonique sur les villages de front.",
  },
  {
    location: "Delta du Mékong",
    country: "Vietnam",
    dynamics:
      "Subsidence anthropique, déficit sédimentaire fluvial, intense transport longshore lié à la mousson.",
    approach:
      "Stations GNSS permanentes, suivi granulométrique haute fréquence, récifs modulaires bio-inspirés.",
    takeaway:
      "Taux de recul maîtrisé sous 50 m/an sur 42 km de côtes prioritaires, amélioration de la biodiversité benthique.",
  },
];

export function CaseStudies() {
  return (
    <section className="rounded-3xl border border-slate-800/50 bg-slate-900/40 p-6 shadow-[0_30px_65px_rgba(8,47,73,0.35)] sm:p-10">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
        <header className="max-w-lg space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-slate-400">
            Études de cas
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Leçons tirées de terrains contrastés
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/90">
            Ces synthèses s&apos;appuient sur des missions pluridisciplinaires,
            mêlant observations in situ, modélisation et savoirs locaux. Elles
            offrent des repères opérationnels pour élaborer des stratégies
            adaptatives contextualisées.
          </p>
        </header>
        <div className="grid flex-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {caseStudies.map((study) => (
            <article
              key={study.location}
              className="group flex flex-col justify-between rounded-3xl border border-slate-700/60 bg-gradient-to-br from-slate-950/80 via-slate-900/80 to-slate-900/40 p-6 shadow-lagoon transition hover:border-lagoon-200/70 hover:shadow-[0_35px_70px_rgba(56,189,248,0.45)]"
            >
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.35em] text-lagoon-200">
                  {study.country}
                </p>
                <h3 className="text-lg font-semibold text-white group-hover:text-lagoon-100">
                  {study.location}
                </h3>
                <p className="text-sm text-slate-300/90">{study.dynamics}</p>
              </div>
              <div className="mt-4 space-y-3 rounded-2xl border border-slate-700/50 bg-slate-950/60 p-4 text-xs text-slate-300/90">
                <div>
                  <p className="font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Approche
                  </p>
                  <p className="mt-1 font-medium text-slate-200/90">{study.approach}</p>
                </div>
                <div>
                  <p className="font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Enseignement
                  </p>
                  <p className="mt-1 font-medium text-emerald-200/90">{study.takeaway}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
