import { LOGO_URL, cityList, defaultCity, isFilled, site, type CityInfo } from "@/data/site";
import { services } from "@/data/services";

export const SITE_NAME = site.name;
export const SITE_ORIGIN = `https://${site.domain}`;
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("//")) return `https:${path}`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
}) {
  const url = absoluteUrl(path);
  const meta = [
    { title },
    { name: "description", content: description },
    ...(!site.allowSearchIndexing
      ? [
          { name: "robots", content: "noindex, nofollow" },
          { name: "googlebot", content: "noindex, nofollow" },
        ]
      : []),
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "fr_MA" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (image) {
    const imageUrl = absoluteUrl(image);
    meta.push({ property: "og:image", content: imageUrl });
    meta.push({ name: "twitter:image", content: imageUrl });
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

function telSchema(phoneHref?: string) {
  if (!phoneHref?.startsWith("tel:")) return undefined;
  return phoneHref.slice(4);
}

function sameAs() {
  return Object.values(site.socials).filter(isFilled);
}

export function organizationLd() {
  const city = defaultCity;
  const telephone = telSchema(city.phoneHref);
  const email = isFilled(site.email) ? site.email : undefined;
  const logo = absoluteUrl(LOGO_URL);
  const social = sameAs();

  const address = isFilled(city.address)
    ? {
        "@type": "PostalAddress",
        streetAddress: city.address,
        addressLocality: city.name,
        ...(isFilled(city.postalCode) ? { postalCode: city.postalCode } : {}),
        addressCountry: "MA",
      }
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    ...(isFilled(site.legalName) ? { legalName: site.legalName } : {}),
    url: SITE_ORIGIN,
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: logo,
    },
    image: logo,
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(address ? { address } : {}),
    ...(isFilled(site.foundingDate) ? { foundingDate: site.foundingDate } : {}),
    ...(social.length ? { sameAs: social } : {}),
    areaServed: cityList.map((c) => ({ "@type": "City", name: c.name })),
    knowsLanguage: ["fr", "ar"],
    department: cityList
      .filter((c) => Boolean(telSchema(c.phoneHref)))
      .map((c) => localBusinessLd(c, `/${c.path}`, { nested: true })),
    contactPoint: cityList
      .filter((c) => telSchema(c.phoneHref))
      .map((c) => ({
        "@type": "ContactPoint",
        telephone: telSchema(c.phoneHref),
        contactType: "customer service",
        areaServed: c.name,
        availableLanguage: ["French", "Arabic"],
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services antinuisibles",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: absoluteUrl(`/services/${s.slug}`),
        },
      })),
    },
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    inLanguage: "fr-MA",
    description: site.description,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.item),
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceLd({
  name,
  description,
  areaServed,
  url,
  providerId,
}: {
  name: string;
  description: string;
  areaServed: string | string[];
  url: string;
  providerId?: string;
}) {
  const areas = (Array.isArray(areaServed) ? areaServed : [areaServed]).map((city) => ({
    "@type": "City",
    name: city,
  }));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: absoluteUrl(url),
    provider: { "@id": providerId ?? ORG_ID },
    areaServed: areas.length === 1 ? areas[0] : areas,
    ...(isFilled(site.priceRange) ? { offers: { "@type": "Offer", priceRange: site.priceRange } } : {}),
  };
}

export function localBusinessLd(city: CityInfo, path: string, options?: { nested?: boolean }) {
  const telephone = telSchema(city.phoneHref);
  const url = absoluteUrl(path);
  const logo = absoluteUrl(LOGO_URL);
  const email = isFilled(site.email) ? site.email : undefined;
  const social = [isFilled(city.gbpUrl) ? city.gbpUrl : "", ...sameAs()].filter(Boolean);

  const displayName = isFilled(city.gbpName) ? city.gbpName : `${SITE_NAME} ${city.name}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE_ORIGIN}/#${city.slug}`,
    name: displayName,
    ...(isFilled(city.gbpName) ? { alternateName: `${SITE_NAME} ${city.name}` } : {}),
    description: `Lutte contre les nuisibles à ${city.name} : dératisation, désinsectisation et désinfection. مكافحة الحشرات`,
    url,
    image: logo,
    logo,
    parentOrganization: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: city.name },
    knowsLanguage: ["fr", "ar"],
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(isFilled(site.priceRange) ? { priceRange: site.priceRange } : {}),
    ...(social.length ? { sameAs: social } : {}),
  };

  if (isFilled(city.hours)) {
    if (/24h\/24|24\/7|24h/i.test(city.hours)) {
      schema.openingHours = "Mo-Su 00:00-23:59";
      schema.openingHoursSpecification = {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      };
    } else {
      schema.openingHours = city.hours;
    }
  }

  if (isFilled(city.address)) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: city.address,
      addressLocality: city.name,
      ...(isFilled(city.postalCode) ? { postalCode: city.postalCode } : {}),
      addressCountry: "MA",
    };
  }

  if (isFilled(city.lat) && isFilled(city.lng)) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: city.lat,
      longitude: city.lng,
    };
  }

  if (isFilled(city.mapsUrl) || isFilled(city.gbpUrl)) {
    schema.hasMap = isFilled(city.mapsUrl) ? city.mapsUrl : city.gbpUrl;
  }

  if (options?.nested) {
    const { ["@context"]: _context, ...nested } = schema;
    return nested;
  }

  return schema;
}

export function articleLd({
  headline,
  description,
  url,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url: absoluteUrl(url),
    mainEntityOfPage: absoluteUrl(url),
    inLanguage: "fr-MA",
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified || datePublished ? { dateModified: dateModified ?? datePublished } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function contactPageLd(path = "/contact") {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact | ${SITE_NAME}`,
    url: absoluteUrl(path),
    inLanguage: "fr-MA",
    mainEntity: { "@id": ORG_ID },
  };
}

export function aboutPageLd(path = "/a-propos", description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `À propos de ${SITE_NAME}`,
    description,
    url: absoluteUrl(path),
    inLanguage: "fr-MA",
    mainEntity: { "@id": ORG_ID },
  };
}

export function itemListLd(name: string, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}
