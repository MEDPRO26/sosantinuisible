import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { pageMeta, jsonLd, faqLd, breadcrumbLd, localBusinessLd, serviceLd, SITE_ORIGIN } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { CityServicePage } from "@/components/site/city-service-page";
import { FinalCTA, ProcessSteps } from "@/components/site/sections";
import { WhatsAppButton, CallButton } from "@/components/site/cta-buttons";
import { cities, cityOnlyPages, type CityContent } from "@/data/cities";
import { formatCityAddress, isFilled, isCityLaunched, launchedCityByPath } from "@/data/site";
import { localizedServiceParam, parseLocalizedServicePath } from "@/lib/city-urls";
import { serviceBySlug } from "@/data/services";
import rabatImg from "@/assets/deratisation-desinsectisation-appartements-rabat.jpg";
import casaImg from "@/assets/deratisation-desinsectisation-casablanca.jpg";
import agadirImg from "@/assets/deratisation-desinsectisation-agadir.webp";
import inspectionImg from "@/assets/inspection-desinsectisation-cuisine-professionnelle-rabat.jpg";

const images: Record<string, string> = { rabat: rabatImg, casablanca: casaImg, agadir: agadirImg };

const featuredChecks = [
  "Diagnostic avant traitement",
  "Traitement adapté au local",
  "Prévention des récidives",
];

export const Route = createFileRoute("/$city/")({
  loader: ({ params }) => {
    const landingSlug = launchedCityByPath(params.city);
    if (landingSlug) {
      return { kind: "city" as const, city: cities[landingSlug] };
    }
    const localized = parseLocalizedServicePath(params.city);
    if (localized) {
      const city = cities[localized.city];
      const content = city.services[localized.service];
      if (!content) throw notFound();
      return {
        kind: "service" as const,
        content,
        info: city.info,
        service: serviceBySlug(localized.service) ?? null,
        serviceSlug: localized.service,
      };
    }
    throw notFound();
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    }
    if (loaderData.kind === "service") {
      const c = loaderData.content;
      const path = `/${params.city}`;
      return {
        ...pageMeta({ title: c.title, description: c.description, path }),
        scripts: [
          jsonLd(localBusinessLd(loaderData.info, `/${loaderData.info.path}`)),
          jsonLd(
            serviceLd({
              name: c.h1,
              description: c.description,
              areaServed: loaderData.info.name,
              url: path,
              providerId: `${SITE_ORIGIN}/#${loaderData.info.slug}`,
            }),
          ),
          jsonLd(faqLd(c.faq)),
          jsonLd(
            breadcrumbLd([
              { name: "Accueil", item: "/" },
              { name: loaderData.info.name, item: `/${loaderData.info.path}` },
              { name: c.h1, item: path },
            ]),
          ),
        ],
      };
    }
    const c = loaderData.city;
    return {
      ...pageMeta({ title: c.title, description: c.description, path: `/${params.city}` }),
      scripts: [
        jsonLd(localBusinessLd(c.info, `/${params.city}`)),
        jsonLd(faqLd(c.faq)),
        jsonLd(
          breadcrumbLd([
            { name: "Accueil", item: "/" },
            { name: c.info.name, item: `/${params.city}` },
          ]),
        ),
      ],
    };
  },
  component: Page,
});

function Page() {
  const data = Route.useLoaderData();
  if (data.kind === "service") {
    return (
      <CityServicePage
        content={data.content}
        info={data.info}
        service={data.service}
        serviceSlug={data.serviceSlug}
      />
    );
  }
  return <CityLanding city={data.city} />;
}

function CityLanding({ city: c }: { city: CityContent }) {
  const slug = c.info.slug;
  const featuredSlugs = ["deratisation", "desinsectisation", "desinfection"];
  const otherSlugs = Object.keys(c.services).filter((s) => !featuredSlugs.includes(s));
  const cityName = c.info.name;

  return (
    <>
      <Breadcrumbs items={[{ label: c.info.name }]} />

      <section className="container-page grid items-center gap-10 py-8 lg:grid-cols-[1.15fr_1fr] lg:py-12">
        <div>
          <p className="inline-flex rounded-full bg-local/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-local">
            Expertise locale à {c.info.name}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {c.h1.endsWith(cityName) ? (
              <>
                {c.h1.startsWith("SOS Antinuisibles") ? (
                  <>
                    <span className="text-orange">SOS Antinuisibles</span>
                    {c.h1.slice("SOS Antinuisibles".length, -cityName.length)}
                  </>
                ) : (
                  c.h1.slice(0, -cityName.length)
                )}
                <span className="text-orange">{cityName}</span>
              </>
            ) : c.h1.startsWith("SOS Antinuisibles") ? (
              <>
                <span className="text-orange">SOS Antinuisibles</span>
                {c.h1.slice("SOS Antinuisibles".length)}
              </>
            ) : (
              c.h1
            )}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {c.intro[0]}
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {isFilled(c.info.phone) ? (
              <CallButton
                city={c.info}
                label={c.info.phone}
                className="bg-navy text-navy-foreground hover:bg-navy/90"
              />
            ) : (
              <Link
                to="/demande-devis"
                className="inline-flex items-center justify-center rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
              >
                Demander un devis
              </Link>
            )}
            <WhatsAppButton city={c.info} label="WhatsApp" />
          </div>
          <p className="mt-5 text-sm font-medium text-navy">
            Particuliers et professionnels à {c.info.name} nous font confiance pour identifier,
            traiter et prévenir les infestations.
          </p>
        </div>
        <div className="relative">
          <img
            src={images[slug]}
            alt={`Dératisation et désinsectisation d'appartements à ${c.info.name}`}
            width={1200}
            height={800}
            className="h-72 w-full rounded-2xl object-cover shadow-lift lg:h-[420px]"
          />
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-lift">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-local/10">
              <Clock className="h-5 w-5 text-local" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-bold text-navy">Intervention à {c.info.name}</p>
              <p className="text-xs text-muted-foreground">Particuliers et professionnels</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Nos services d'expertise à {c.info.name}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {c.intro[1]}
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <Link
              to="/$city"
              params={{ city: localizedServiceParam("deratisation", slug) }}
              className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-lift"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange/10">
                <ShieldCheck className="h-5 w-5 text-orange" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold text-navy">Dératisation</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {serviceBySlug("deratisation")?.short}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-navy">
                {featuredChecks.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-local" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                En savoir plus <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>

            <div className="rounded-2xl bg-navy p-6 text-navy-foreground shadow-card">
              <h3 className="text-xl font-bold">Désinsectisation</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/80">
                {serviceBySlug("desinsectisation")?.short}
              </p>
              <Link
                to="/$city"
                params={{ city: localizedServiceParam("desinsectisation", slug) }}
                className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy"
              >
                Commander une intervention
              </Link>
            </div>

            <Link
              to="/$city"
              params={{ city: localizedServiceParam("desinfection", slug) }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-card hover:shadow-lift"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy">Désinfection</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {serviceBySlug("desinfection")?.short}
                </p>
              </div>
              <img
                src={inspectionImg}
                alt={`Inspection et désinsectisation d'une cuisine professionnelle à ${c.info.name}`}
                width={1600}
                height={1072}
                className="h-40 w-full object-cover"
              />
            </Link>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-3xl font-extrabold text-navy">3</p>
                  <p className="mt-1 text-sm font-semibold text-navy">Services principaux</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Dératisation, désinsectisation, désinfection
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-navy">{c.publics.length}</p>
                  <p className="mt-1 text-sm font-semibold text-navy">Types de clients</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Logements, commerces, hôtels et syndics
                  </p>
                </div>
              </div>
              <p className="mt-5 rounded-lg bg-local/10 px-3 py-2.5 text-sm text-navy">
                Diagnostic, traitement adapté et prévention pour limiter les récidives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {c.quartiersList.length > 0 && (
        <section className="section">
          <div className="container-page">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Intervention par quartier à {c.info.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              {c.info.quartiers}. Décrivez votre quartier lors de la demande pour organiser
              l'intervention.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c.quartiersList.map((q) => (
                <div
                  key={q.name}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-4 shadow-card"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-local" aria-hidden />
                  <div>
                    <p className="font-bold text-navy">{q.name}</p>
                    <p className="text-xs text-muted-foreground">{q.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Le contexte local</h2>
            <div className="mt-5 space-y-4">
              {c.contexteLocal.map((b) => (
                <div key={b.title} className="rounded-xl border border-border bg-card p-4">
                  <h3 className="text-base font-bold text-navy">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy">Nos clients à {c.info.name}</h2>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {c.publics.map((p) => (
                <li key={p} className="rounded-lg border border-border bg-card px-3 py-2.5">
                  {p}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-base font-bold text-navy">Zones desservies</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.info.quartiers}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              {isFilled(c.info.phone) ? (
                <>
                  Téléphone {c.info.name} : <strong className="text-navy">{c.info.phone}</strong>
                </>
              ) : null}
              {isFilled(c.info.address) ? (
                <>
                  {isFilled(c.info.phone) ? <br /> : null}
                  Adresse : {formatCityAddress(c.info)}
                </>
              ) : null}
              {isFilled(c.info.hours) ? (
                <>
                  <br />
                  Horaires : {c.info.hours}
                </>
              ) : null}
            </p>
          </div>
        </div>
      </section>

      {otherSlugs.length > 0 && (
        <section className="section">
          <div className="container-page">
            <h2 className="text-2xl font-bold text-navy">Autres services à {c.info.name}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherSlugs.map((s) => {
                const label = serviceBySlug(s)?.name ?? cityOnlyPages[s]?.name ?? s;
                const short = serviceBySlug(s)?.short ?? cityOnlyPages[s]?.short ?? "";
                return (
                  <Link
                    key={s}
                    to="/$city"
                    params={{ city: localizedServiceParam(s, slug) }}
                    className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-lift"
                  >
                    <h3 className="text-base font-bold text-navy">
                      {label} <span className="text-local">- {c.info.name}</span>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{short}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <ProcessSteps title={`Comment se déroule une intervention à ${c.info.name} ?`} />

      <section className="section bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Questions fréquentes</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.intro[2]}</p>
            <div className="mt-6 rounded-2xl bg-navy p-6 text-navy-foreground">
              <p className="text-lg font-bold">Besoin d'aide ?</p>
              <p className="mt-2 text-sm text-navy-foreground/80">
                Décrivez votre situation ou envoyez une photo du nuisible. Notre équipe à{" "}
                {c.info.name} vous oriente vers le bon service.
              </p>
              {isFilled(c.info.phoneHref) ? (
                <a
                  href={c.info.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Appeler un expert
                </a>
              ) : (
                <Link
                  to="/demande-devis"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
                >
                  Demander un devis
                </Link>
              )}
            </div>
          </div>
          <FaqAccordion items={c.faq} />
        </div>
      </section>

      <FinalCTA city={isCityLaunched(c.info.slug) ? c.info.slug : undefined} />
    </>
  );
}
