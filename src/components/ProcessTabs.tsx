"use client";

import { useMemo, useState } from "react";

type Process = {
  id: string;
  title: string;
  short: string;
  description: string;
  drivers: string[];
  indicators: string[];
};

const processes: Process[] = [
  {
    id: "erosion",
    title: "Erosion marine",
    short: "Récession des rivages par l'énergie hydrodynamique.",
    description:
      "Les tempêtes, la houle de tempêtes et l'élévation du niveau marin intensifient le recul des falaises et l'abaissement des plages. L'érosion devient critique lorsque l'alimentation sédimentaire ne compense plus les pertes.",
    drivers: [
      "Surcotes et vagues incidentes &gt; 3 m",
      "Fréquence des tempêtes de catégorie 4 et 5",
      "Forçages anthropiques : ouvrages transversaux, dragages",
      "Subsidence locale &gt; 2 mm/an",
    ],
    indicators: [
      "Taux de recul topographique (RTK-GPS)",
      "Niveau zéros hydro-sédimentaires",
      "Analyse granulométrique des plages",
    ],
  },
  {
    id: "transport",
    title: "Transit sédimentaire",
    short: "Déplacement longitudinal et transversal des sédiments.",
    description:
      "Le courant de dérive littorale redistribue les sables suivant la direction dominante des houles. L'équilibre morphologique repose sur l'ajustement entre apports fluviaux, stocks dunaires et dépôts sous-marins.",
    drivers: [
      "Angle d'incidence moyen de la houle (15°–30°)",
      "Débit solide des fleuves côtiers",
      "Mobilité éolienne des dunes et cordons",
      "Forçages anthropiques : barrages, extraction de granulats",
    ],
    indicators: [
      "Volume transporté (m³/an) via profils bathymétriques",
      "Indices de réfraction et de diffraction",
      "Suivi Lagrangien par traceurs RFID",
    ],
  },
  {
    id: "accretion",
    title: "Accrétion et nourrissages",
    short: "Construction de formes littorales par dépôt.",
    description:
      "Les plages, flèches sableuses et marais maritimes se développent lorsque les apports sédimentaires dépassent l'export. Les stratégies de gestion (nourrissages, récifs artificiels) visent à amplifier ces bilans positifs.",
    drivers: [
      "Périodes calmes &gt; 120 jours/an",
      "Apports sédimentaires terrigènes pérennes",
      "Présence de végétation pionnière fixatrice (Ammophila)",
      "Ingénierie douce : récifs modulaires, pieux excentrés",
    ],
    indicators: [
      "Accroissement volumique 3D (LiDAR + photogrammétrie)",
      "Taux de colonisation végétale",
      "Évolution du niveau moyen de plage (EMB)",
    ],
  },
];

export function ProcessTabs() {
  const [active, setActive] = useState<Process["id"]>("erosion");

  const activeProcess = useMemo(
    () => processes.find((p) => p.id === active) ?? processes[0],
    [active],
  );

  return (
    <section
      id="processus"
      className="rounded-3xl border border-slate-800/60 bg-slate-900/60 shadow-tide backdrop-blur-xl"
    >
      <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:py-14">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.55em] text-slate-400">
            Processus morphodynamiques
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Trois moteurs pour façonner les littoraux
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/90">
            Chaque tronçon côtier résulte d&apos;une combinaison spécifique
            d&apos;érosion, de transport et d&apos;accrétion. La compréhension
            fine de ces mécanismes permet d&apos;anticiper les trajectoires et
            de concevoir des stratégies d&apos;adaptation plus résilientes.
          </p>
          <div className="grid gap-3">
            {processes.map((process) => (
              <button
                key={process.id}
                type="button"
                onClick={() => setActive(process.id)}
                className={`flex flex-col rounded-2xl border px-4 py-4 text-left transition ${
                  process.id === active
                    ? "border-lagoon-300/80 bg-lagoon-300/10 text-white shadow-lagoon"
                    : "border-slate-700/70 bg-slate-900/50 text-slate-300 hover:border-slate-500/70 hover:text-white"
                }`}
              >
                <span className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  {String(processes.indexOf(process) + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-semibold">{process.title}</span>
                <span className="mt-1 text-sm text-slate-300/90">
                  {process.short}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-slate-700/60 bg-slate-950/70 p-8">
          <div className="absolute -right-24 top-1/2 size-[24rem] -translate-y-1/2 rounded-full bg-gradient-radial from-lagoon-400/20 to-transparent blur-3xl" />
          <div className="relative z-10 space-y-5">
            <h3 className="text-2xl font-semibold text-white">
              {activeProcess.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300/95">
              {activeProcess.description}
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                  Facteurs clefs
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-200/90">
                  {activeProcess.drivers.map((driver) => (
                    <li key={driver} className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-lagoon-300" />
                      <span dangerouslySetInnerHTML={{ __html: driver }} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                  Indicateurs de suivi
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-200/90">
                  {activeProcess.indicators.map((indicator) => (
                    <li key={indicator} className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-emerald-300" />
                      <span>{indicator}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
