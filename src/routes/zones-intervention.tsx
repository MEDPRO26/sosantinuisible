import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";
import { cityList, comingSoonCities, isFilled } from "@/data/site";

export const Route = createFileRoute("/zones-intervention")({
  head: () =>
    pageMeta({
      title: "Zones d'intervention | SOS Antinuisibles",
      description:
        "Nos équipes interviennent à Rabat et Agadir. Des agences SOS Antinuisibles à Casablanca et Marrakech ouvriront prochainement.",
      path: "/zones-intervention",
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Zones d'intervention" }]} />
      <section className="container-page section">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Nos zones d'intervention</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Notre équipe intervient à Rabat et Agadir. Des agences à Casablanca et Marrakech sont en
          préparation.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {cityList.map((c) => (
            <div key={c.slug} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h2 className="text-xl font-bold text-navy">{c.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{c.quartiers}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {isFilled(c.phone) ? (
                  <>
                    Téléphone : <strong className="text-navy">{c.phone}</strong>
                    {isFilled(c.hours) ? ` - ${c.hours}` : ""}
                  </>
                ) : (
                  "Devis sur demande"
                )}
              </p>
              <Link
                to="/$city"
                params={{ city: c.path }}
                className="mt-4 inline-flex rounded-lg bg-orange px-4 py-2.5 text-sm font-semibold text-orange-foreground"
              >
                Voir la page {c.name}
              </Link>
            </div>
          ))}
          {comingSoonCities.map((c) => (
            <div
              key={c.slug}
              className="rounded-2xl border border-dashed border-border bg-card p-6 shadow-card"
            >
              <p className="inline-flex rounded-full bg-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-foreground">
                Ouverture prochaine
              </p>
              <h2 className="mt-3 text-xl font-bold text-navy">{c.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Dératisation, désinsectisation et désinfection à {c.name}. Ouverture prochaine.
              </p>
            </div>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
