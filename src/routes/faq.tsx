import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, jsonLd, faqLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { FinalCTA } from "@/components/site/sections";
import { services } from "@/data/services";

const general = [
  {
    q: "Intervenez-vous en dehors de Rabat et Agadir ?",
    a: "Notre équipe couvre actuellement Rabat et Agadir. Casablanca et Marrakech ouvriront prochainement. Pour une autre ville, contactez-nous afin de vérifier la faisabilité.",
  },
  {
    q: "Comment obtenir un devis ?",
    a: "Décrivez votre local, le nuisible observé et l'urgence via le formulaire ou WhatsApp. Un devis est établi après analyse, sans engagement.",
  },
  {
    q: "Les traitements sont-ils sans risque pour les occupants ?",
    a: "Les produits utilisés sont homologués et appliqués par des techniciens formés, avec des consignes précises avant et après intervention.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({
      title: "FAQ antinuisibles | SOS Antinuisibles",
      description:
        "Réponses aux questions fréquentes sur la dératisation, la désinsectisation, la désinfection, les délais, les tarifs et le suivi des interventions.",
      path: "/faq",
    }),
    scripts: [
      jsonLd(faqLd(general)),
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "FAQ", item: "/faq" },
        ]),
      ),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <section className="container-page section max-w-3xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Questions fréquentes</h1>
        <div className="mt-8 space-y-10">
          <FaqAccordion items={general} title="Questions générales" />
          {services.slice(0, 6).map((s) => (
            <FaqAccordion key={s.slug} items={s.faq} title={s.name} />
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
