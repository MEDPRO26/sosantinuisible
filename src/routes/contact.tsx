import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, jsonLd, breadcrumbLd, contactPageLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { QuoteForm } from "@/components/site/quote-form";
import { cityList, formatCityAddress, isFilled, site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageMeta({
      title: "Contact | SOS Antinuisibles",
      description:
        "Contactez SOS Antinuisibles à Rabat et Agadir par téléphone, WhatsApp ou formulaire pour une intervention antinuisibles.",
      path: "/contact",
    }),
    scripts: [
      jsonLd(contactPageLd()),
      jsonLd(
        breadcrumbLd([
          { name: "Accueil", item: "/" },
          { name: "Contact", item: "/contact" },
        ]),
      ),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <section className="container-page section grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="text-3xl font-extrabold text-navy sm:text-4xl">Contactez notre équipe</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Indiquez votre ville et le type de local concerné. Vous pouvez aussi envoyer une photo du
            nuisible sur WhatsApp pour une première orientation.
          </p>
          <div className="mt-6 space-y-4">
            {cityList.map((c) => (
              <div key={c.slug} className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h2 className="text-lg font-bold text-navy">
                  SOS Antinuisibles <span className="text-local">{c.name}</span>
                </h2>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {isFilled(c.phone) ? (
                    <li>
                      Téléphone :{" "}
                      <a href={c.phoneHref} className="font-semibold text-orange">
                        {c.phone}
                      </a>
                    </li>
                  ) : null}
                  {isFilled(c.whatsappHref) ? (
                    <li>
                      WhatsApp :{" "}
                      <a
                        href={c.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-orange"
                      >
                        Envoyer une photo
                      </a>
                    </li>
                  ) : (
                    <li>Devis sur demande via le formulaire.</li>
                  )}
                  {isFilled(c.address) ? <li>Adresse : {formatCityAddress(c)}</li> : null}
                  {isFilled(c.hours) ? <li>Horaires : {c.hours}</li> : null}
                  <li>Zones : {c.quartiers}</li>
                  {isFilled(c.mapsUrl) ? <li>Google Maps : {c.mapsUrl}</li> : null}
                </ul>
              </div>
            ))}
            {isFilled(site.email) ? (
              <p className="text-sm text-muted-foreground">Email : {site.email}</p>
            ) : null}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy">Envoyer une demande</h2>
          <div className="mt-4">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
