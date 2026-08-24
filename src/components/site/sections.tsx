import { Link } from "@tanstack/react-router";
import {
  Search,
  ShieldCheck,
  Users,
  FileText,
  Repeat,
  MessageSquare,
  Camera,
  ClipboardList,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { services, pests, type Service } from "@/data/services";
import { cityList, comingSoonCities, isFilled, type LaunchedCitySlug } from "@/data/site";
import { WhatsAppButton, CallButton } from "./cta-buttons";
import { ServiceLink } from "./service-link";
import { localizedServiceParam } from "@/lib/city-urls";
import { useCity } from "@/components/city-context";
import rabatImg from "@/assets/deratisation-desinsectisation-appartements-rabat.jpg";
import casaImg from "@/assets/deratisation-desinsectisation-casablanca.jpg";
import marrakechImg from "@/assets/deratisation-desinsectisation-marrakech.webp";
import agadirImg from "@/assets/deratisation-desinsectisation-agadir.webp";

const cityImages: Record<string, string> = {
  rabat: rabatImg,
  casablanca: casaImg,
  marrakech: marrakechImg,
  agadir: agadirImg,
};

function ComingSoonBadge() {
  return (
    <span className="absolute left-4 top-4 rounded-full bg-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-foreground">
      Ouverture prochaine
    </span>
  );
}

function CityCover({
  slug,
  name,
  comingSoon,
}: {
  slug: string;
  name: string;
  comingSoon?: boolean;
}) {
  const src = cityImages[slug];
  return (
    <div className="relative">
      {src ? (
        <img
          src={src}
          alt={
            comingSoon
              ? `Dératisation et désinsectisation à ${name} - ouverture prochaine`
              : `Dératisation et désinsectisation à ${name}`
          }
          width={1200}
          height={800}
          loading="lazy"
          className={`h-44 w-full object-cover ${comingSoon ? "opacity-80" : ""}`}
        />
      ) : (
        <div className="flex h-44 w-full items-center justify-center surface-navy">
          <p className="text-lg font-bold">{name}</p>
        </div>
      )}
      {comingSoon && <ComingSoonBadge />}
    </div>
  );
}

/* ---------------- Barre de confiance ---------------- */

const trust = [
  { icon: Search, label: "Diagnostic du problème" },
  { icon: ShieldCheck, label: "Traitement adapté" },
  { icon: Users, label: "Particuliers et professionnels" },
  { icon: FileText, label: "Devis sur demande" },
  { icon: Repeat, label: "Prévention des récidives" },
];

export function TrustBar() {
  return (
    <section className="border-y border-border bg-surface" aria-label="Nos engagements">
      <div className="container-page grid grid-cols-2 gap-4 py-6 md:grid-cols-5">
        {trust.map((t) => (
          <div key={t.label} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange/10">
              <t.icon className="h-4.5 w-4.5 text-orange" aria-hidden />
            </span>
            <span className="text-[13px] font-semibold leading-tight text-navy">{t.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Processus ---------------- */

const steps = [
  {
    icon: MessageSquare,
    title: "Décrivez le problème",
    text: "Par téléphone, WhatsApp ou formulaire : ville, type de local et nuisible observé.",
  },
  {
    icon: Camera,
    title: "Envoyez une photo",
    text: "Une photo du nuisible ou des traces permet une première orientation.",
  },
  {
    icon: ClipboardList,
    title: "Recevez une recommandation",
    text: "Notre équipe propose le service adapté et établit un devis sur demande.",
  },
  {
    icon: CalendarCheck,
    title: "Organisez l'intervention",
    text: "Le rendez-vous est planifié, avec les consignes de préparation et de prévention.",
  },
];

export function ProcessSteps({ title = "Comment fonctionne l'intervention ?" }: { title?: string }) {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">{title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-xl border border-border bg-card p-5 shadow-card">
              <span className="absolute right-4 top-4 text-3xl font-extrabold text-orange/15">
                {i + 1}
              </span>
              <s.icon className="h-6 w-6 text-orange" aria-hidden />
              <h3 className="mt-3 text-base font-bold text-navy">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Cartes ---------------- */

export function ServiceCard({ service, city }: { service: Service; city?: LaunchedCitySlug }) {
  const inner = (
    <>
      <h3 className="text-base font-bold text-navy">
        {service.name}
        {city && (
          <span className="text-local"> - {cityList.find((c) => c.slug === city)?.name}</span>
        )}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
        En savoir plus
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </>
  );

  const className =
    "group flex flex-col rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-lift";

  if (city) {
    return (
      <Link
        to="/$city"
        params={{ city: localizedServiceParam(service.slug, city) }}
        className={className}
      >
        {inner}
      </Link>
    );
  }

  return (
    <ServiceLink slug={service.slug} className={className}>
      {inner}
    </ServiceLink>
  );
}

export function PestGrid() {
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">Quel nuisible vous concerne ?</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Sélectionnez le nuisible observé pour accéder au traitement correspondant. En cas de doute,
          envoyez-nous une photo.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {pests.map((p) => (
            <ServiceLink
              key={p.slug}
              slug={p.slug}
              className="rounded-xl border border-border bg-card p-4 text-center shadow-card transition-colors hover:border-orange"
            >
              <span className="text-2xl" aria-hidden>
                {p.emoji}
              </span>
              <span className="mt-2 block text-sm font-semibold text-navy">{p.name}</span>
            </ServiceLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CityCards() {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">Nos zones d'intervention</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          SOS Antinuisibles intervient actuellement à Rabat et Agadir. Des agences à Casablanca et
          Marrakech ouvriront prochainement.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {cityList.map((c) => (
            <Link
              key={c.slug}
              to="/$city"
              params={{ city: c.path }}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
            >
              <CityCover slug={c.slug} name={c.name} />
              <div className="p-5">
                <h3 className="text-lg font-bold text-navy">
                  SOS Antinuisibles <span className="text-local">{c.name}</span>
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Dératisation, désinsectisation et désinfection à {c.name} - {c.quartiers}
                </p>
                <p className="mt-3 text-sm font-semibold text-orange">
                  {isFilled(c.phone) ? c.phone : "Devis sur demande"}
                </p>
              </div>
            </Link>
          ))}
          {comingSoonCities.map((c) => (
            <div
              key={c.slug}
              className="overflow-hidden rounded-2xl border border-dashed border-border bg-card shadow-card"
            >
              <CityCover slug={c.slug} name={c.name} comingSoon />
              <div className="p-5">
                <h3 className="text-lg font-bold text-navy">
                  SOS Antinuisibles <span className="text-local">{c.name}</span>
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Dératisation, désinsectisation et désinfection à {c.name}. Ouverture prochaine.
                </p>
                <p className="mt-3 text-sm font-semibold text-muted-foreground">Ouverture prochaine</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sections de conversion ---------------- */

export function WhatsAppSection() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="rounded-2xl surface-navy p-7 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Vous ne savez pas quel nuisible se trouve dans votre local ?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-foreground/80">
                Envoyez-nous une photo sur WhatsApp avec votre ville et le type de local concerné.
                Notre équipe vous orientera vers la solution adaptée.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {cityList.map((c) =>
                isFilled(c.whatsappHref) ? (
                  <WhatsAppButton
                    key={c.slug}
                    city={c}
                    label={`WhatsApp ${c.name}${c.phone ? ` - ${c.phone}` : ""}`}
                    className="w-full"
                  />
                ) : (
                  <Link
                    key={c.slug}
                    to="/demande-devis"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-whatsapp px-5 py-3 text-sm font-semibold text-navy-foreground"
                  >
                    Devis {c.name}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA({ city }: { city?: LaunchedCitySlug }) {
  const { city: current } = useCity();
  const target = city ? cityList.find((c) => c.slug === city) : current;
  return (
    <section className="section bg-surface">
      <div className="container-page">
        <div className="rounded-2xl border border-border bg-card p-7 shadow-card sm:p-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                Demandez votre devis {target ? `à ${target.name}` : "au Maroc"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Indiquez votre ville, le type de local et le nuisible observé. Notre équipe vous
                répond et organise l'intervention adaptée à votre situation.
              </p>
              {target ? (
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  <li>• Ville : {target.name}</li>
                  {isFilled(target.phone) ? <li>• Téléphone : {target.phone}</li> : null}
                  {isFilled(target.hours) ? <li>• Horaires : {target.hours}</li> : null}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-muted-foreground">
                  Interventions actuellement à Rabat et Agadir.
                </p>
              )}
            </div>
            <div className="flex flex-col justify-center gap-2">
              <Link
                to="/demande-devis"
                className="inline-flex items-center justify-center rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground hover:bg-orange/90"
              >
                Demander un devis
              </Link>
              <WhatsAppButton city={target} className="w-full" />
              <CallButton city={target} className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({
  city,
  title = "Nos services",
  slugs,
}: {
  city?: LaunchedCitySlug;
  title?: string;
  slugs?: string[];
}) {
  const list = slugs ? services.filter((s) => slugs.includes(s.slug)) : services;
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-navy sm:text-3xl">{title}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <ServiceCard key={s.slug} service={s} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
}
