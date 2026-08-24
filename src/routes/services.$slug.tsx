import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { pageMeta, jsonLd, faqLd, breadcrumbLd, serviceLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { FinalCTA, ProcessSteps } from "@/components/site/sections";
import { serviceBySlug, services, type Service } from "@/data/services";
import { cityList, comingSoonCities } from "@/data/site";
import { localizedServiceParam } from "@/lib/city-urls";
import inspection from "@/assets/inspection-desinsectisation-cuisine-professionnelle-rabat.jpg";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service introuvable" }, { name: "robots", content: "noindex" }] };
    }
    const s = loaderData.service;
    return {
      ...pageMeta({
        title: `${s.name} au Maroc | SOS Antinuisibles`,
        description: s.short,
        path: `/services/${params.slug}`,
      }),
      scripts: [
        jsonLd(
          serviceLd({
            name: s.name,
            description: s.short,
            areaServed: cityList.map((c) => c.name),
            url: `/services/${params.slug}`,
          }),
        ),
        jsonLd(faqLd(s.faq)),
        jsonLd(
          breadcrumbLd([
            { name: "Accueil", item: "/" },
            { name: "Services", item: "/services" },
            { name: s.name, item: `/services/${params.slug}` },
          ]),
        ),
      ],
    };
  },
  component: Page,
});

function Page() {
  const s = Route.useLoaderData().service as Service;
  return (
    <>
      <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: s.name }]} />
      <section className="container-page grid gap-8 pt-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">{s.name}</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/demande-devis"
              className="rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
            >
              Demander un devis
            </Link>
            {s.localized && (
              <div className="mt-4 w-full">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Choisissez une ville
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {cityList.map((c) => (
                    <Link
                      key={c.slug}
                      to="/$city"
                      params={{ city: localizedServiceParam(s.slug, c.slug) }}
                      className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-navy hover:border-orange"
                    >
                      {s.name} à {c.name}
                    </Link>
                  ))}
                  {comingSoonCities.map((c) => (
                    <span
                      key={c.slug}
                      className="rounded-lg border border-dashed border-border px-5 py-3 text-sm font-semibold text-muted-foreground"
                    >
                      {c.name} - Prochainement
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <img
          src={inspection}
          alt={`${s.name} : inspection d'une cuisine professionnelle à Rabat`}
          width={1600}
          height={1072}
          loading="lazy"
          className="h-56 w-full rounded-2xl object-cover shadow-card lg:h-full"
        />
      </section>

      <section className="section">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Comment reconnaître le problème</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {s.signs.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy">Types de locaux concernés</h2>
            <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {s.clients.map((t) => (
                <li key={t} className="rounded-lg border border-border bg-card px-3 py-2">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps title="Le déroulement d'une intervention" />

      <section className="section bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Conseils de prévention</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {s.prevention.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-local" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Ces conseils réduisent les risques mais ne remplacent pas une inspection
              professionnelle.
            </p>
          </div>
          <FaqAccordion items={s.faq} title="Questions fréquentes" />
        </div>
      </section>

      <section className="container-page pb-4">
        <h2 className="text-lg font-bold text-navy">Autres services</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {services
            .filter((x) => x.slug !== s.slug)
            .slice(0, 8)
            .map((x) => (
              <Link
                key={x.slug}
                to="/services/$slug"
                params={{ slug: x.slug }}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-navy hover:border-orange"
              >
                {x.name}
              </Link>
            ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
