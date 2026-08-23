import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMeta, jsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FinalCTA } from "@/components/site/sections";
import { publishedPosts } from "@/data/blog";

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("fr-MA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const Route = createFileRoute("/actualite/")({
  head: () => ({
    ...pageMeta({
      title: "Actualité antinuisibles | SOS Antinuisibles",
      description:
        "Actualité et conseils SOS Antinuisibles : reconnaître, prévenir et traiter les infestations de rats, cafards, punaises de lit et termites au Maroc.",
      path: "/actualite",
    }),
    scripts: [
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "Actualité", item: "/actualite" },
        ]),
      ),
      jsonLd(
        itemListLd(
          "Actualité SOS Antinuisibles",
          publishedPosts.map((p) => ({ name: p.title, url: `/actualite/${p.slug}` })),
        ),
      ),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Actualité" }]} />
      <section className="container-page section">
        <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Actualité</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Conseils et articles pour reconnaître un nuisible, préparer une intervention et limiter
          les récidives à Rabat.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publishedPosts.map((p) => (
            <Link
              key={p.slug}
              to="/actualite/$slug"
              params={{ slug: p.slug }}
              className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-lift"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-local">
                {p.category}
              </p>
              <h2 className="mt-2 text-base font-bold text-navy">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <p className="mt-3 text-xs text-muted-foreground">{formatDate(p.date)}</p>
            </Link>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
