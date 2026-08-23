import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/conditions-utilisation")({
  head: () => pageMeta({ title: "Conditions d'utilisation | SOS Antinuisibles", description: "Conditions d'utilisation du site SOS Antinuisibles : usage du site, informations publiées et demandes de devis.", path: "/conditions-utilisation" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Utilisation du site",
    "items": [
      "Le site présente les services de SOS Antinuisibles. Les informations publiées sont indicatives et ne remplacent pas une inspection sur place."
    ]
  },
  {
    "h2": "Demandes de devis",
    "items": [
      "Une demande envoyée via le site ne constitue pas un engagement contractuel. Toute intervention fait l'objet d'un échange préalable et d'un devis."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Conditions d'utilisation" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Conditions d'utilisation"}</h1>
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
