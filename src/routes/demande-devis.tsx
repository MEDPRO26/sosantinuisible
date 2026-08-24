import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { QuoteForm } from "@/components/site/quote-form";
import { useCity } from "@/components/city-context";

export const Route = createFileRoute("/demande-devis")({
  head: () =>
    pageMeta({
      title: "Demande de devis antinuisibles | SOS Antinuisibles",
      description:
        "Demandez votre devis de dératisation, désinsectisation ou désinfection à Rabat. Décrivez votre local et le nuisible observé.",
      path: "/demande-devis",
    }),
  component: Page,
});

function Page() {
  const { city } = useCity();
  return (
    <>
      <Breadcrumbs items={[{ label: "Demande de devis" }]} />
      <section className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Demandez votre devis</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Décrivez votre situation en quelques champs. Notre équipe vous répond, vous conseille et
          organise l'intervention adaptée. Le devis est établi sur demande, sans engagement.
        </p>
        <div className="mt-8">
          <QuoteForm defaultCity={city?.name} />
        </div>
      </section>
    </>
  );
}
