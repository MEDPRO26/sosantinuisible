import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/syndics-residences")({
  head: () => pageMeta({ title: "Antinuisibles pour syndics et résidences | SOS Antinuisibles", description: "Accompagnement des syndics et résidences à Rabat : parties communes, locaux poubelles, gaines techniques et coordination des interventions.", path: "/syndics-residences" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Traiter l'immeuble, pas seulement un logement",
    "items": [
      "Dans une résidence, un traitement isolé montre vite ses limites. Les parties communes, gaines techniques et locaux poubelles font partie du périmètre à contrôler."
    ]
  },
  {
    "h2": "Notre rôle auprès du syndic",
    "items": [
      "Inspection des parties communes",
      "Traitement coordonné avec les logements concernés",
      "Recommandations pour limiter les récidives",
      "Plan de prévention annuel possible"
    ]
  },
  {
    "h2": "Organisation",
    "items": [
      "Les interventions sont planifiées avec le gestionnaire et communiquées aux résidents avant chaque passage."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Syndics et résidences" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Syndics et résidences"}</h1>
        {blocks.map((b) => (
          <section key={b.h2} className="mt-8">
            <h2 className="text-xl font-bold text-navy">{b.h2}</h2>
            {b.items.length === 1 ? (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.items[0]}</p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {b.items.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
      <FinalCTA />
    </>
  );
}
