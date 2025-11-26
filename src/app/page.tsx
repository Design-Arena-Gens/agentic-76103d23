import { CaseStudies } from "@/components/CaseStudies";
import { FieldToolkit } from "@/components/FieldToolkit";
import { Hero } from "@/components/Hero";
import { KnowledgeGrid } from "@/components/KnowledgeGrid";
import { ProcessTabs } from "@/components/ProcessTabs";
import { ResourceLinks } from "@/components/ResourceLinks";
import { SedimentBudget } from "@/components/SedimentBudget";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-20 px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
      <Hero />

      <section className="rounded-3xl border border-slate-800/50 bg-slate-900/60 px-6 py-10 shadow-[0_32px_70px_rgba(15,23,42,0.45)] sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[2.2fr_1fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-slate-400">
              Comprendre le littoral
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              De la cellule sédimentaire au système socio-écologique
            </h2>
            <p className="text-sm leading-relaxed text-slate-300/90">
              La géomorphologie littorale étudie la façon dont vagues, marées,
              courants, vents et interventions humaines sculptent la frange
              côtière. Elle mobilise des observations multi-échelles pour
              caractériser l&apos;évolution des plages, dunes, falaises et
              marais maritimes, en tenant compte des dynamiques socio-économiques
              qui conditionnent l&apos;occupation du littoral.
            </p>
            <p className="text-sm leading-relaxed text-slate-300/90">
              Les trajectoires futures dépendront de l&apos;élévation du niveau
              marin, de la modification des régimes de tempêtes, mais aussi des
              politiques de gestion : relocalisation, rechargement, solutions
              fondées sur la nature. Cet atlas vous propose une lecture
              contextualisée pour concilier compréhension scientifique et action.
            </p>
          </div>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6">
            <div className="absolute -top-10 right-0 size-40 rounded-full bg-gradient-radial from-lagoon-300/40 to-transparent blur-3xl" />
            <dl className="relative z-10 grid gap-4 text-sm">
              {[
                {
                  label: "Cellules sédimentaires analysées",
                  value: "162",
                  detail: "Données globales + campagnes ciblées",
                },
                {
                  label: "Longueur de côtes instrumentées",
                  value: "840 km",
                  detail: "Profils permanents & stations houlographes",
                },
                {
                  label: "Sites pilotes",
                  value: "24",
                  detail: "Approches intégrées combinant nature & ingénierie",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-700/60 bg-slate-950/60 px-4 py-4"
                >
                  <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-2xl font-semibold text-lagoon-200">
                    {item.value}
                  </dd>
                  <p className="text-xs text-slate-400">{item.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ProcessTabs />

      <KnowledgeGrid />

      <SedimentBudget />

      <CaseStudies />

      <FieldToolkit />

      <ResourceLinks />

      <footer className="pb-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Atlas Géomorphologie Littorale · Synthèse
        pédagogique et scientifique.
      </footer>
    </main>
  );
}
