const themes = [
  {
    title: "Morphodynamique saisonnière",
    description:
      "Analyse des alternances barres/sillons, enveloppes de marée et niveaux de fermeture de plage.",
    metrics: ["Modèles XBeach & Delft3D", "Fenêtre spectrale 0,04–0,12 Hz"],
  },
  {
    title: "Interfaces dunes-plages",
    description:
      "Suivi des transferts sableux dune-plage via LIDAR terrestre et photographies obliques géoréférencées.",
    metrics: ["Flux éoliens &lt; 18 m/s", "Stabilité végétale (NDVI)"],
  },
  {
    title: "Milieux estuariens",
    description:
      "Interaction entre marais maritimes, chenaux tidaux et barrages : évolution des zones intertidales.",
    metrics: ["Accrétion 3,2 mm/an", "Capteurs turbides 25 NTU"],
  },
  {
    title: "Gestion intégrée",
    description:
      "Scénarios d&apos;adaptation multi-critères combinant solutions fondées sur la nature et ouvrages hybrides.",
    metrics: ["Analyse coût/risque", "Horizon 2050-2100"],
  },
];

export function KnowledgeGrid() {
  return (
    <section className="rounded-3xl border border-slate-800/40 bg-slate-900/50 p-6 shadow-[0_25px_45px_rgba(12,74,110,0.2)] sm:p-10">
      <div className="grid gap-8 md:grid-cols-2">
        {themes.map((theme) => (
          <article
            key={theme.title}
            className="group rounded-3xl border border-slate-700/40 bg-slate-950/70 p-6 transition hover:border-lagoon-300/60 hover:shadow-lagoon"
          >
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-xl font-semibold text-white">{theme.title}</h3>
              <span className="size-2 rounded-full bg-gradient-to-r from-lagoon-200 to-emerald-200 shadow-[0_0_15px_rgba(56,189,248,0.6)]" />
            </div>
            <p className="text-sm text-slate-300/90">{theme.description}</p>
            <ul className="mt-5 space-y-2 text-xs uppercase tracking-[0.25em] text-slate-400">
              {theme.metrics.map((metric) => (
                <li
                  key={metric}
                  className="rounded-full border border-slate-700/60 px-4 py-2 text-[0.7rem] font-semibold"
                  dangerouslySetInnerHTML={{ __html: metric }}
                />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
