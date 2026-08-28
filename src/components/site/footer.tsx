import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { LOGO_URL, cityList, formatCityAddress, isFilled, site } from "@/data/site";
import { services } from "@/data/services";
import { ServiceLink } from "@/components/site/service-link";
import { localizedServiceParam } from "@/lib/city-urls";

const legal = [
  { label: "Politique de confidentialité", to: "/politique-confidentialite" },
  { label: "Mentions légales", to: "/mentions-legales" },
  { label: "Conditions d'utilisation", to: "/conditions-utilisation" },
  { label: "Plan du site", to: "/plan-du-site" },
];

export function Footer() {
  return (
    <footer className="mt-16 surface-navy pb-24 pt-14 lg:pb-10">
      <div className="container-page grid gap-10 lg:grid-cols-4">
        <div>
          <img
            src={LOGO_URL}
            alt="Logo SOS Antinuisibles"
            width={128}
            height={128}
            loading="lazy"
            className="h-32 w-32 rounded-xl bg-white object-contain"
          />
          <p className="mt-4 text-sm leading-relaxed text-navy-foreground/75">
            {site.description}
          </p>
          <p className="mt-3 flex flex-col gap-2">
            <Link to="/a-propos" className="text-sm font-semibold text-navy-foreground hover:text-orange">
              À propos de SOS Antinuisibles
            </Link>
            <Link to="/actualite" className="text-sm font-semibold text-navy-foreground hover:text-orange">
              Actualité
            </Link>
            <Link to="/plan-du-site" className="text-sm font-semibold text-navy-foreground hover:text-orange">
              Plan du site
            </Link>
          </p>
          {isFilled(site.email) ? (
            <p className="mt-3 text-sm text-navy-foreground/75">
              <Mail className="mr-2 inline h-4 w-4" aria-hidden />
              {site.email}
            </p>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-orange">Nos services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 9).map((s) => (
              <li key={s.slug}>
                <ServiceLink slug={s.slug} className="text-navy-foreground/80 hover:text-orange">
                  {s.name}
                </ServiceLink>
              </li>
            ))}
            <li>
              <Link to="/services" className="font-semibold text-navy-foreground hover:text-orange">
                Tous les services
              </Link>
            </li>
          </ul>
        </div>

        {cityList.map((c) => (
          <div key={c.slug}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-orange">
              SOS Antinuisibles <span className="text-local">{c.name}</span>
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
              {isFilled(c.phone) ? (
                <li>
                  <a href={c.phoneHref} className="inline-flex items-center gap-2 hover:text-orange">
                    <Phone className="h-4 w-4" aria-hidden /> {c.phone}
                  </a>
                </li>
              ) : null}
              {isFilled(c.whatsappHref) ? (
                <li>
                  <a
                    href={c.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-orange"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {c.name}
                  </a>
                </li>
              ) : null}
              {isFilled(c.address) ? (
                <li className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {formatCityAddress(c)}
                </li>
              ) : null}
              {isFilled(c.hours) ? (
                <li className="inline-flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {c.hours}
                </li>
              ) : null}
              <li>
                <Link
                  to="/$city"
                  params={{ city: c.path }}
                  className="font-semibold text-navy-foreground hover:text-orange"
                >
                  Page {c.name}
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  to="/$city"
                  params={{ city: localizedServiceParam("deratisation", c.slug) }}
                  className="hover:text-orange"
                >
                  Dératisation {c.name}
                </Link>
              </li>
              <li>
                <Link
                  to="/$city"
                  params={{ city: localizedServiceParam("desinsectisation", c.slug) }}
                  className="hover:text-orange"
                >
                  Désinsectisation {c.name}
                </Link>
              </li>
              <li>
                <Link
                  to="/$city"
                  params={{ city: localizedServiceParam("desinfection", c.slug) }}
                  className="hover:text-orange"
                >
                  Désinfection {c.name}
                </Link>
              </li>
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-navy-foreground/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} SOS Antinuisibles - {site.domain}
          <span className="mx-1.5" aria-hidden>
            ·
          </span>
          <a
            href="https://www.itagroupe.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange"
          >
            Créé par ITA Groupe
          </a>
        </p>
        <ul className="flex flex-wrap gap-4">
          {legal.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-orange">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
