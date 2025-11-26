const resources = [
  {
    label: "Guide méthodologique SHOM - Surveillance du trait de côte",
    url: "https://www.shom.fr/",
    tag: "Méthodes officielles",
  },
  {
    label: "OpenEarth - Delft Hydraulics",
    url: "https://publicwiki.deltares.nl/display/OET/OpenEarth",
    tag: "Modélisation",
  },
  {
    label: "Observatoire National du Trait de Côte (ONF - CEREMA)",
    url: "https://www.onf.fr/",
    tag: "Réseau français",
  },
  {
    label: "Programme BlueCoast - Monitoring littoral UK",
    url: "https://projects.noc.ac.uk/bluecoast/",
    tag: "Recherche",
  },
];

export function ResourceLinks() {
  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-950/80 px-6 py-10 shadow-[0_40px_80px_rgba(8,47,73,0.45)] sm:px-10 lg:px-16 lg:py-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-lg space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.45em] text-slate-500">
            Ressources stratégiques
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Approfondir la géomorphologie littorale
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/90">
            Sélection de référentiels et plateformes pour prolonger vos
            investigations, alimenter vos modèles ou monter des ateliers
            pédagogiques sur le fonctionnement des littoraux.
          </p>
        </div>
        <div className="flex-1 space-y-4">
          {resources.map((resource) => (
            <a
              key={resource.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-3xl border border-slate-700/60 bg-slate-900/70 px-5 py-4 transition hover:border-lagoon-200/80 hover:bg-slate-900"
              href={resource.url}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-lagoon-200">
                {resource.tag}
              </span>
              <span className="mt-2 text-base font-semibold text-white group-hover:text-lagoon-100">
                {resource.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
