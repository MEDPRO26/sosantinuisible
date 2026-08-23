import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/restaurants-hotels")({
  head: () => pageMeta({ title: "Antinuisibles pour restaurants et hôtels | SOS Antinuisibles", description: "Interventions antinuisibles pour restaurants, cafés et hôtels à Rabat : cuisines, réserves, chambres et parties communes.", path: "/restaurants-hotels" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Des zones à surveiller en priorité",
    "items": [
      "Cuisines et plonges : chaleur et humidité permanentes",
      "Réserves et zones de livraison",
      "Locaux poubelles",
      "Chambres et parties communes pour l'hôtellerie"
    ]
  },
  {
    "h2": "Des interventions discrètes",
    "items": [
      "Les passages sont planifiés en dehors des heures de service, par zones, afin de limiter l'impact sur l'exploitation."
    ]
  },
  {
    "h2": "Prévention et suivi",
    "items": [
      "Un plan de prévention documenté et des visites régulières évitent les interventions d'urgence en pleine activité."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Restaurants, cafés et hôtels" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Restaurants, cafés et hôtels"}</h1>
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
