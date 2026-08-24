import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MapPin, Search, ShieldCheck, Users } from "lucide-react";
import { pageMeta, jsonLd, breadcrumbLd, aboutPageLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA, ProcessSteps } from "@/components/site/sections";
import { CallButton, WhatsAppButton } from "@/components/site/cta-buttons";
import { cityList, comingSoonCities, defaultCity } from "@/data/site";
import technicianImg from "@/assets/desinsectisation-cafards-technicien-rabat.webp";
import inspectionImg from "@/assets/inspection-desinsectisation-cuisine-professionnelle-rabat.jpg";

const description =
  "SOS Antinuisibles est une entreprise de lutte contre les nuisibles à Rabat : dératisation, désinsectisation et désinfection pour particuliers et professionnels.";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    ...pageMeta({
      title: "À propos | SOS Antinuisibles Rabat",
      description,
      path: "/a-propos",
    }),
    scripts: [
      jsonLd(aboutPageLd("/a-propos", description)),
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "À propos", item: "/a-propos" },
        ]),
      ),
    ],
  }),
  component: Page,
});

const method = [
  {
    icon: Search,
    title: "Identifier le nuisible",
    text: "Rats, souris, cafards, punaises de lit, fourmis, moustiques ou pigeons : le traitement commence par une identification précise, sur photo puis sur place.",
  },
  {
    icon: ShieldCheck,
    title: "Traiter le local",
    text: "L'intervention est adaptée au logement, au commerce ou à l'établissement : points d'entrée, contraintes d'activité et consignes de sécurité pour les occupants.",
  },
  {
    icon: Users,
    title: "Limiter les récidives",
    text: "Après le traitement, nous expliquons les gestes de prévention à mettre en place autour des déchets, de l'humidité, des accès et des abords du bâtiment.",
  },
];

const publics = [
  "Particuliers : maisons, appartements et villas",
  "Syndics et résidences",
  "Restaurants, cafés et hôtels",
  "Commerces et bureaux",
  "Établissements professionnels et entrepôts",
];

const engagements = [
  "Diagnostic avant tout traitement",
  "Produits homologués, appliqués par des techniciens formés",
  "Consignes claires avant et après l'intervention",
  "Devis sur demande, sans engagement",
  "Suivi et recommandations pour éviter le retour du nuisible",
];

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "À propos" }]} />

      <section className="container-page grid items-center gap-10 py-8 lg:grid-cols-[1.15fr_1fr] lg:py-12">
        <div>
          <p className="inline-flex rounded-full bg-local/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-local">
            Entreprise antinuisibles à Rabat
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            À propos de <span className="text-orange">SOS Antinuisibles</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            SOS Antinuisibles accompagne les particuliers et les professionnels à Rabat pour
            identifier un nuisible, traiter le local concerné et réduire les risques de récidive.
            Notre métier couvre la dératisation, la désinsectisation et la désinfection.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <CallButton
              city={defaultCity}
              label={defaultCity.phone}
              className="bg-navy text-navy-foreground hover:bg-navy/90"
            />
            <WhatsAppButton city={defaultCity} label="WhatsApp" />
          </div>
        </div>
        <div className="relative">
          <img
            src={technicianImg}
            alt="Technicien SOS Antinuisibles en désinsectisation de cafards à Rabat"
            width={1024}
            height={1024}
            className="h-72 w-full rounded-2xl object-cover shadow-lift lg:h-[420px]"
          />
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lift">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-local/10">
              <MapPin className="h-5 w-5 text-local" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold text-navy">Basés à Rabat</p>
              <p className="text-xs text-muted-foreground">Interventions chez les particuliers et les professionnels</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Qui nous sommes</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              SOS Antinuisibles est une entreprise marocaine de lutte contre les nuisibles. Nous
              intervenons aujourd'hui à Rabat et dans sa périphérie, auprès des logements, des
              commerces, des restaurants, des hôtels et des syndics.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Un appartement en immeuble, une villa avec jardin ou une cuisine professionnelle ne
              présentent pas les mêmes points d'entrée ni les mêmes contraintes. C'est pourquoi
              chaque demande commence par une lecture du local, pas par un traitement standard.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Vous pouvez décrire la situation par téléphone, envoyer une photo du nuisible sur
              WhatsApp, ou remplir le formulaire de devis. Notre équipe vous oriente vers le
              service adapté.
            </p>
          </div>
          <img
            src={inspectionImg}
            alt="Inspection et désinsectisation d'une cuisine professionnelle à Rabat"
            width={1600}
            height={1072}
            className="h-64 w-full rounded-2xl object-cover shadow-card lg:h-full"
          />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Notre méthode</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Identifier, traiter, puis prévenir : trois étapes pour une intervention proportionnée au
            problème constaté.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {method.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10">
                  <item.icon className="h-5 w-5 text-orange" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">À qui s'adressent nos interventions</h2>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {publics.map((item) => (
                <li key={item} className="rounded-lg border border-border bg-card px-3 py-2.5">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/particuliers"
                className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-navy hover:bg-secondary"
              >
                Particuliers
              </Link>
              <Link
                to="/professionnels"
                className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-navy hover:bg-secondary"
              >
                Professionnels
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Ce qui guide notre travail</h2>
            <ul className="mt-5 space-y-3">
              {engagements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-local" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">Où nous intervenons</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Notre équipe intervient à Rabat et Agadir. Des agences à Casablanca et Marrakech
            ouvriront prochainement.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cityList.map((c) => (
              <Link
                key={c.slug}
                to="/$city"
                params={{ city: c.path }}
                className="rounded-2xl border border-border bg-card p-5 shadow-card hover:shadow-lift"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-local">En activité</p>
                <h3 className="mt-2 text-lg font-bold text-navy">{c.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.quartiers}</p>
                <p className="mt-3 text-sm font-semibold text-orange">
                  {c.phone || "Devis sur demande"}
                </p>
              </Link>
            ))}
            {comingSoonCities.map((c) => (
              <div
                key={c.slug}
                className="rounded-2xl border border-dashed border-border bg-card p-5 shadow-card"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-orange">Ouverture prochaine</p>
                <h3 className="mt-2 text-lg font-bold text-navy">{c.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.quartiers}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps title="Comment se passe une demande ?" />
      <FinalCTA />
    </>
  );
}
