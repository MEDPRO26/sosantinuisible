import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta, jsonLd, breadcrumbLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { cityList } from "@/data/site";
import { cities, cityOnlyPages } from "@/data/cities";
import { serviceBySlug, services } from "@/data/services";
import { publishedPosts } from "@/data/blog";
import { localizedServiceParam } from "@/lib/city-urls";

export const Route = createFileRoute("/plan-du-site")({
  head: () => ({
    ...pageMeta({
      title: "Plan du site | SOS Antinuisibles",
      description:
        "Plan du site SOS Antinuisibles : pages, services, interventions à Rabat et Agadir, actualité et informations légales.",
      path: "/plan-du-site",
    }),
    scripts: [
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "Plan du site", item: "/plan-du-site" },
        ]),
      ),
    ],
  }),
  component: Page,
});

const pages = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Tous les services", to: "/services" },
  { label: "Particuliers", to: "/particuliers" },
  { label: "Professionnels", to: "/professionnels" },
  { label: "Restaurants et hôtels", to: "/restaurants-hotels" },
  { label: "Syndics et résidences", to: "/syndics-residences" },
  { label: "Zones d'intervention", to: "/zones-intervention" },
  { label: "Questions fréquentes", to: "/faq" },
  { label: "Contact", to: "/contact" },
  { label: "Demande de devis", to: "/demande-devis" },
] as const;

const legal = [
  { label: "Politique de confidentialité", to: "/politique-confidentialite" },
  { label: "Mentions légales", to: "/mentions-legales" },
  { label: "Conditions d'utilisation", to: "/conditions-utilisation" },
] as const;

const linkClass = "text-sm text-navy hover:text-orange";

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Plan du site" }]} />
      <article className="container-page section max-w-4xl">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Plan du site</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Retrouvez l'ensemble des pages publiques de SOS Antinuisibles : services, interventions à
          Rabat et Agadir, conseils et informations légales.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Pages principales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {pages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className={linkClass}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Services</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {cityList.map((c) => {
          const content = cities[c.slug as keyof typeof cities];
          const localServices = content ? Object.keys(content.services) : [];
          return (
            <section key={c.slug} className="mt-10">
              <h2 className="text-xl font-bold text-navy">Interventions à {c.name}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                <li>
                  <Link to="/$city" params={{ city: c.path }} className={linkClass}>
                    SOS Antinuisibles {c.name}
                  </Link>
                </li>
                {localServices.map((slug) => {
                  const label = serviceBySlug(slug)?.name ?? cityOnlyPages[slug]?.name ?? slug;
                  return (
                    <li key={slug}>
                      <Link
                        to="/$city"
                        params={{ city: localizedServiceParam(slug, c.slug) }}
                        className={linkClass}
                      >
                        {label} à {c.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Actualité</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            <li>
              <Link to="/actualite" className={linkClass}>
                Tous les articles
              </Link>
            </li>
            {publishedPosts.map((p) => (
              <li key={p.slug}>
                <Link to="/actualite/$slug" params={{ slug: p.slug }} className={linkClass}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy">Informations légales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {legal.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className={linkClass}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
