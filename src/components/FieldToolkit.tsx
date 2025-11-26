const toolkit = [
  {
    category: "Acquisition topographique",
    tools: [
      "Ligne GNSS RTK multi-constellation",
      "Station totale robotisée",
      "LIDAR bathymétrique héliporté",
    ],
    application:
      "Cartographie haute résolution des profils de plage et des fronts de falaises.",
  },
  {
    category: "Observation hydrosédimentaire",
    tools: [
      "Bouées houlographes directionnelles",
      "ADCP 1200 kHz fond de chenal",
      "Capteurs turbides optiques synchronisés",
    ],
    application:
      "Suivi du forçage hydrodynamique, modélisation des flux et détection des pics de turbidité.",
  },
  {
    category: "Télédétection et IA",
    tools: [
      "Constellations Sentinel & PlanetScope",
      "Relevés photogrammétriques par drone RTK",
      "Segmentation sémantique (UNet, Segment Anything)",
    ],
    application:
      "Détection automatisée des lignes de rivage, classification des habitats et suivi des nourrissages.",
  },
];

export function FieldToolkit() {
  return (
    <section
      id="terrain"
      className="rounded-3xl border border-slate-800/60 bg-slate-950/70 px-6 py-10 shadow-lagoon sm:px-10 lg:px-14 lg:py-16"
    >
      <div className="max-w-3xl space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.45em] text-slate-400">
          Protocole de terrain
        </p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Un arsenal méthodologique pour qualifier les marges côtières
        </h2>
        <p className="text-sm leading-relaxed text-slate-300/95">
          Les programmes de monitoring combinent mesures in situ, télédétection
          et intelligence artificielle. L&apos;objectif est de produire des
          séries temporelles cohérentes pour alimenter la modélisation et éclairer
          les décisions d&apos;aménagement.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {toolkit.map((item) => (
          <article
            key={item.category}
            className="h-full rounded-3xl border border-slate-700/50 bg-slate-900/60 p-6 transition hover:border-lagoon-200/70"
          >
            <h3 className="text-lg font-semibold text-white">{item.category}</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300/90">
              {item.tools.map((tool) => (
                <li key={tool} className="flex items-start gap-2">
                  <span className="mt-1 size-1.5 rounded-full bg-lagoon-300" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl border border-slate-700/40 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-300/80">
              {item.application}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
