import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta, jsonLd, faqLd, websiteLd, breadcrumbLd } from "@/lib/seo";
import { cityList, comingSoonCities, site } from "@/data/site";
import { mainServices, services } from "@/data/services";
import {
  TrustBar,
  ProcessSteps,
  ServiceCard,
  PestGrid,
  CityCards,
  WhatsAppSection,
  FinalCTA,
} from "@/components/site/sections";
import { WhatsAppButton } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServiceLink } from "@/components/site/service-link";
import heroImg from "@/assets/desinsectisation-cafards-technicien-rabat.webp";

const homeFaq = [
  {
    q: "Dans quelles villes intervenez-vous ?",
    a: "Nos interventions couvrent actuellement Rabat et Agadir. Des agences à Casablanca et Marrakech ouvriront prochainement.",
  },
  {
    q: "Comment obtenir un devis ?",
    a: "Remplissez le formulaire de devis, appelez notre équipe ou envoyez une photo du nuisible sur WhatsApp en précisant votre ville et le type de local.",
  },
  {
    q: "Pouvez-vous identifier le nuisible à partir d'une photo ?",
    a: "Une photo permet une première orientation. L'identification est confirmée lors de l'inspection sur place.",
  },
  {
    q: "Travaillez-vous avec les restaurants et les hôtels ?",
    a: "Oui, avec des interventions planifiées selon l'activité et la possibilité de mettre en place un contrat périodique.",
  },
  {
    q: "Que faire en attendant l'intervention ?",
    a: "Limitez l'accès à la nourriture, refermez les conteneurs de déchets et évitez de déplacer les meubles ou textiles suspects.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: "SOS Antinuisibles | Dératisation et désinsectisation au Maroc",
      description:
        "SOS Antinuisibles : dératisation, désinsectisation et désinfection au Maroc (Rabat et Agadir) pour particuliers et professionnels. Devis sur demande, photo via WhatsApp.",
      path: "/",
    }),
    scripts: [
      jsonLd(websiteLd()),
      jsonLd(faqLd(homeFaq)),
      jsonLd(breadcrumbLd([{ name: "Accueil", item: "/" }])),
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden surface-navy">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-local" aria-hidden />
              Maroc
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              <span className="text-orange">SOS Antinuisibles</span>
              {" Dératisation, désinsectisation et désinfection au Maroc"}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-foreground/80">
              {site.description}
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link
                to="/demande-devis"
                className="inline-flex items-center justify-center rounded-lg bg-orange px-6 py-3.5 text-sm font-bold text-orange-foreground hover:bg-orange/90"
              >
                Demander un devis
              </Link>
              <WhatsAppButton className="justify-center" />
            </div>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy-foreground/60">
                Choisissez une ville
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {cityList.map((c) => (
                  <Link
                    key={c.slug}
                    to="/$city"
                    params={{ city: c.path }}
                    className="rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold hover:border-local hover:bg-local/15"
                  >
                    Interventions à <span className="text-local">{c.name}</span>
                  </Link>
                ))}
                {comingSoonCities.map((c) => (
                  <span
                    key={c.slug}
                    className="rounded-lg border border-dashed border-white/20 px-4 py-2.5 text-sm font-semibold text-navy-foreground/70"
                  >
                    {c.name} <span className="text-orange">- Prochainement</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <img
              src={heroImg}
              alt="Technicien SOS Antinuisibles en désinsectisation de cafards à Rabat"
              width={1024}
              height={1024}
              className="aspect-square w-full rounded-2xl object-cover shadow-lift"
            />
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Nos trois services principaux</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Chaque intervention commence par l'identification du nuisible et l'analyse du local
            concerné, avant de proposer un traitement adapté.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {mainServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>

          <h3 className="mt-10 text-lg font-bold text-navy">Traitements spécialisés</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {services
                  .filter((s) => s.group !== "principal")
                  .map((s) => (
                    <ServiceLink
                      key={s.slug}
                      slug={s.slug}
                      className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-navy hover:border-orange"
                    >
                      {s.name}
                    </ServiceLink>
                  ))}
              </div>
        </div>
      </section>

      <PestGrid />
      <ProcessSteps />

      <section className="section">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="text-xl font-bold text-navy">Particuliers</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Maisons, appartements et villas : identification du nuisible, traitement adapté au
              logement et conseils de prévention pour limiter les récidives.
            </p>
            <Link
              to="/particuliers"
              className="mt-4 inline-flex rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground"
            >
              Services pour particuliers
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="text-xl font-bold text-navy">Professionnels</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Restaurants, hôtels, commerces, bureaux, syndics et entrepôts : inspection, traitements
              curatifs et préventifs, contrats périodiques et suivi des interventions.
            </p>
            <Link
              to="/professionnels"
              className="mt-4 inline-flex rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-navy-foreground"
            >
              Services pour professionnels
            </Link>
          </div>
        </div>
      </section>

      <CityCards />
      <WhatsAppSection />

      <section className="section bg-surface">
        <div className="container-page max-w-3xl">
          <FaqAccordion items={homeFaq} title="Questions fréquentes" />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
