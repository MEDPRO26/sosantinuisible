import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/mentions-legales")({
  head: () => pageMeta({ title: "Mentions légales | SOS Antinuisibles", description: "Mentions légales du site SOS Antinuisibles : éditeur, coordonnées, hébergement et propriété intellectuelle.", path: "/mentions-legales" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Éditeur du site",
    "items": [
      "SOS Antinuisibles — [ADRESSE RABAT]. Téléphone Rabat : 0680015903. Email : [EMAIL]."
    ]
  },
  {
    "h2": "Hébergement",
    "items": [
      "[HÉBERGEUR]"
    ]
  },
  {
    "h2": "Propriété intellectuelle",
    "items": [
      "Les textes, visuels et éléments graphiques du site, dont le logo SOS Antinuisibles, sont protégés et ne peuvent être reproduits sans autorisation."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Mentions légales" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Mentions légales"}</h1>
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
