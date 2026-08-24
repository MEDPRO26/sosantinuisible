import { Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { FinalCTA, ProcessSteps } from "@/components/site/sections";
import { WhatsAppButton, CallButton } from "@/components/site/cta-buttons";
import { cityOnlyPages, type CityServiceContent } from "@/data/cities";
import { type Service } from "@/data/services";
import { isFilled, type CityInfo, type LaunchedCitySlug } from "@/data/site";
import inspection from "@/assets/inspection-desinsectisation-cuisine-professionnelle-rabat.jpg";

export function CityServicePage({
  content,
  info,
  service,
  serviceSlug,
}: {
  content: CityServiceContent;
  info: CityInfo;
  service: Service | null;
  serviceSlug: string;
}) {
  const c = content;
  const label = service?.name ?? cityOnlyPages[serviceSlug]?.name ?? "";
  const order = c.order ?? ["probleme", "methode", "clients", "zones", "prevention"];

  const sections: Record<string, React.ReactNode> = {
    probleme: (
      <section key="probleme" className="section">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Reconnaître le problème</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {(service?.signs ?? []).map((t: string) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
              {!service &&
                c.contexte.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                    <span>{t}</span>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy">Situations locales fréquentes</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {c.contexte.map((t) => (
                <li key={t} className="rounded-lg border border-border bg-card px-3 py-2.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    ),
    methode: <ProcessSteps key="methode" title={`Notre méthode d'intervention à ${info.name}`} />,
    clients: (
      <section key="clients" className="section bg-surface">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy">Types de clients concernés</h2>
          <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
            {(service?.clients ?? [
              "Maisons et appartements",
              "Restaurants et cafés",
              "Hôtels",
              "Commerces",
              "Bureaux",
              "Syndics et résidences",
              "Entrepôts et établissements professionnels",
            ]).map((t: string) => (
              <li key={t} className="rounded-lg border border-border bg-card px-3 py-2.5">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    zones: (
      <section key="zones" className="section">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-navy">Zones desservies à {info.name}</h2>
          <p className="mt-3 text-sm text-muted-foreground">{info.quartiers}</p>
          {isFilled(info.phone) ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Téléphone {info.name} : <strong className="text-navy">{info.phone}</strong>
              {isFilled(info.hours) ? ` - Horaires : ${info.hours}` : ""}
            </p>
          ) : null}
        </div>
      </section>
    ),
    prevention: (
      <section key="prevention" className="section bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Conseils de prévention</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {(service?.prevention ?? [
                "Limiter l'accès à la nourriture et aux déchets",
                "Fermer les points d'entrée visibles",
                "Contrôler régulièrement les zones sensibles",
              ]).map((t: string) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-local" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Ces conseils ne remplacent pas une inspection professionnelle.
            </p>
          </div>
          <FaqAccordion items={c.faq} title={`Questions fréquentes - ${info.name}`} />
        </div>
      </section>
    ),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: info.name, to: "/$city", params: { city: info.path } },
          { label: label || c.h1 },
        ]}
      />
      <section className="container-page grid gap-8 pt-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="inline-flex rounded-full bg-local/10 px-3 py-1 text-xs font-bold text-local">
            {info.name}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">{c.h1}</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/demande-devis"
              className="rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
            >
              Demander un devis
            </Link>
            <WhatsAppButton city={info} />
            <CallButton city={info} />
          </div>
        </div>
        <img
          src={inspection}
          alt={`Inspection et désinsectisation d'une cuisine professionnelle à ${info.name}`}
          width={1600}
          height={1072}
          className="h-56 w-full rounded-2xl object-cover shadow-card lg:h-full"
        />
      </section>

      {order.map((key) => sections[key])}

      <FinalCTA city={info.slug as LaunchedCitySlug} />
    </>
  );
}
