import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/professionnels")({
  head: () => pageMeta({ title: "Services antinuisibles pour professionnels | SOS Antinuisibles", description: "Antinuisibles pour restaurants, hôtels, commerces, bureaux, syndics et entrepôts à Rabat : inspection, traitements et contrats périodiques.", path: "/professionnels" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Une intervention pensée pour votre activité",
    "items": [
      "Restaurants, hôtels, cafés, commerces, bureaux, syndics, résidences, entrepôts et sites industriels : chaque activité impose ses contraintes d'horaires, d'hygiène et de continuité de service."
    ]
  },
  {
    "h2": "Notre prestation",
    "items": [
      "Inspection des locaux et identification des points d'entrée",
      "Traitements préventifs et curatifs",
      "Recommandations d'hygiène et de prévention",
      "Contrats périodiques et planification des interventions",
      "Suivi des besoins et comptes rendus d'intervention"
    ]
  },
  {
    "h2": "Contrats périodiques",
    "items": [
      "La fréquence des visites est définie avec vous selon l'activité, la surface et l'historique du site."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services antinuisibles pour les professionnels" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Services antinuisibles pour les professionnels"}</h1>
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
