import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/particuliers")({
  head: () => pageMeta({ title: "Services antinuisibles pour particuliers | SOS Antinuisibles", description: "Dératisation, désinsectisation et désinfection pour maisons, appartements et villas à Rabat. Diagnostic, traitement adapté et prévention.", path: "/particuliers" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Un accompagnement adapté au logement",
    "items": [
      "Une maison, un appartement en étage ou une villa avec jardin ne présentent ni les mêmes points d'entrée ni les mêmes risques. L'intervention démarre par une lecture du logement et des zones concernées."
    ]
  },
  {
    "h2": "Les situations les plus fréquentes",
    "items": [
      "Rongeurs dans la cuisine, la cave ou les combles",
      "Cafards dans la cuisine ou la salle de bain",
      "Punaises de lit dans les chambres",
      "Fourmis ou moustiques liés aux abords du logement"
    ]
  },
  {
    "h2": "Comment se déroule une demande",
    "items": [
      "Vous décrivez la situation par téléphone, WhatsApp ou formulaire, vous pouvez joindre une photo, puis nous vous proposons le service adapté et un devis sur demande."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services antinuisibles pour les particuliers" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Services antinuisibles pour les particuliers"}</h1>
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
