import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, jsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicesGrid, FinalCTA, ProcessSteps } from "@/components/site/sections";
import { services } from "@/data/services";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...pageMeta({
      title: "Nos services antinuisibles | SOS Antinuisibles",
      description:
        "Dératisation, désinsectisation, désinfection, traitements spécialisés, inspection et prévention pour particuliers et professionnels à Rabat.",
      path: "/services",
    }),
    scripts: [
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "Services", item: "/services" },
        ]),
      ),
      jsonLd(
        itemListLd(
          "Services antinuisibles",
          services.map((s) => ({ name: s.name, url: `/services/${s.slug}` })),
        ),
      ),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services" }]} />
      <div className="container-page pt-6">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">
          Tous nos services de lutte contre les nuisibles
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Chaque service commence par l'identification du nuisible et l'analyse du local concerné.
          Les traitements sont ensuite choisis en fonction de l'espèce, du bâtiment et de la présence
          d'occupants.
        </p>
      </div>
      <ServicesGrid title="Catalogue des services" />
      <ProcessSteps />
      <FinalCTA />
    </>
  );
}
