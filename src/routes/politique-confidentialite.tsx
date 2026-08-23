import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";

export const Route = createFileRoute("/politique-confidentialite")({
  head: () => pageMeta({ title: "Politique de confidentialité | SOS Antinuisibles", description: "Politique de confidentialité de SOS Antinuisibles : données collectées via les formulaires, finalité, conservation et exercice de vos droits.", path: "/politique-confidentialite" }),
  component: Page,
});

const blocks: { h2: string; items: string[] }[] = [
  {
    "h2": "Données collectées",
    "items": [
      "Les informations transmises via le formulaire de devis ou de contact sont utilisées uniquement pour traiter votre demande."
    ]
  },
  {
    "h2": "Conservation",
    "items": [
      "Les données sont conservées le temps nécessaire au traitement de la demande et au suivi éventuel de l'intervention."
    ]
  },
  {
    "h2": "Vos droits",
    "items": [
      "Vous pouvez demander l'accès, la rectification ou la suppression de vos données à l'adresse suivante : [EMAIL]."
    ]
  },
  {
    "h2": "Cookies",
    "items": [
      "Le site utilise des cookies techniques nécessaires à son fonctionnement. Les cookies de mesure d'audience ne sont déposés qu'après acceptation."
    ]
  }
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Politique de confidentialité" }]} />
      <article className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{"Politique de confidentialité"}</h1>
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
