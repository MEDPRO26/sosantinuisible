import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X, MapPin, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { useCity } from "@/components/city-context";
import { cityList, comingSoonCities, isFilled, type CitySlug } from "@/data/site";
import { services } from "@/data/services";
import { ServiceLink } from "@/components/site/service-link";
import { WhatsAppButton } from "@/components/site/cta-buttons";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Accueil", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Particuliers", to: "/particuliers" },
  { label: "Professionnels", to: "/professionnels" },
  { label: "Zones", to: "/zones-intervention" },
  { label: "À propos", to: "/a-propos" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const { city, citySlug, goToCity } = useCity();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="hidden bg-navy text-navy-foreground md:block">
        <div className="container-page flex items-center justify-between gap-4 py-1.5 text-xs">
          <p className="text-navy-foreground/80">
            Dératisation, désinsectisation et désinfection - particuliers et professionnels
          </p>
          <div className="flex items-center gap-4">
            {cityList
              .filter((c) => isFilled(c.phone))
              .map((c) => (
                <a key={c.slug} href={c.phoneHref} className="inline-flex items-center gap-1.5 hover:text-orange">
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  <span className="font-semibold">{c.name}</span> {c.phone}
                </a>
              ))}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-border bg-background/95 backdrop-blur transition-all",
          scrolled ? "py-1.5 shadow-card" : "py-3",
        )}
      >
        <div className="container-page flex items-center justify-between gap-3">
          <Logo compact />

          <nav className="hidden min-w-0 items-center lg:flex" aria-label="Navigation principale">
            <Link
              to="/"
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-navy hover:bg-secondary"
              activeProps={{ className: "bg-secondary" }}
              activeOptions={{ exact: true }}
            >
              Accueil
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-navy hover:bg-secondary"
              >
                Services <ChevronDown className="h-3.5 w-3.5" aria-hidden />
              </Link>
              {servicesOpen && (
                <div className="absolute left-0 top-full w-[420px] rounded-xl border border-border bg-popover p-2 shadow-lift">
                  <div className="grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <ServiceLink
                        key={s.slug}
                        slug={s.slug}
                        className="rounded-md px-3 py-2 text-sm text-navy hover:bg-secondary"
                      >
                        {s.name}
                      </ServiceLink>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {navItems.slice(2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-navy hover:bg-secondary"
                activeProps={{ className: "bg-secondary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <label className="sr-only" htmlFor="city-select">
              Choisissez une ville
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-local" aria-hidden />
              <select
                id="city-select"
                value={citySlug ?? ""}
                onChange={(e) => goToCity((e.target.value || null) as CitySlug | null)}
                className="h-10 max-w-[11.5rem] rounded-lg border border-border bg-background pl-8 pr-3 text-sm font-semibold text-navy"
              >
                <option value="">Choisir une ville</option>
                {cityList.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
                {comingSoonCities.map((c) => (
                  <option key={c.slug} value={c.slug} disabled>
                    {c.name} - Prochainement
                  </option>
                ))}
              </select>
            </div>
            <WhatsAppButton
              label="WhatsApp"
              className="h-10 shrink-0 whitespace-nowrap px-3.5 py-0"
            />
            <Link
              to="/demande-devis"
              className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-orange px-4 text-sm font-semibold text-orange-foreground hover:bg-orange/90"
            >
              Demander un devis
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-navy lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-navy/40 lg:hidden" onClick={() => setOpen(false)}>
          <div
            className="ml-auto flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-background p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-secondary p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Choisissez une ville
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {cityList.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => {
                      goToCity(c.slug);
                      setOpen(false);
                    }}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-sm font-semibold",
                      citySlug === c.slug
                        ? "border-local bg-local text-local-foreground"
                        : "border-border bg-background text-navy",
                    )}
                  >
                    {c.name}
                  </button>
                ))}
                {comingSoonCities.map((c) => (
                  <span
                    key={c.slug}
                    className="rounded-lg border border-dashed border-border px-3 py-2 text-center text-sm font-semibold text-muted-foreground"
                  >
                    {c.name}
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wide text-orange">
                      Prochainement
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <nav className="mt-4 flex flex-col" aria-label="Navigation mobile">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-base font-medium text-navy"
                >
                  {item.label}
                </Link>
              ))}
              {cityList.map((c) => (
                <Link
                  key={c.slug}
                  to="/$city"
                  params={{ city: c.path }}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-base font-medium text-local"
                >
                  SOS Antinuisibles {c.name}
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-2">
              <Link
                to="/demande-devis"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-orange px-4 py-3 text-center text-sm font-semibold text-orange-foreground"
              >
                Demander un devis
              </Link>
              <WhatsAppButton className="w-full" />
              {city && isFilled(city.phoneHref) ? (
                <a
                  href={city.phoneHref}
                  className="rounded-lg border border-border px-4 py-3 text-center text-sm font-semibold text-navy"
                >
                  Appeler {city.name} - {city.phone}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
