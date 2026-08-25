import logoAsset from "@/assets/logo-sos-antinuisibles.webp";

export const LOGO_URL = logoAsset;

export const site = {
  name: "SOS Antinuisibles",
  nameUpper: "SOS ANTINUISIBLES",
  domain: "sosantinuisibles.ma",
  baseline: "Dératisation, désinsectisation, désinfection",
  baselineAr: "مكافحة الحشرات",
  email: "[EMAIL]",
  hours: "[HORAIRES]",
  legalName: "",
  ice: "",
  rc: "",
  ifTax: "",
  foundingDate: "",
  priceRange: "",
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  description:
    "SOS Antinuisibles accompagne les particuliers et les professionnels au Maroc - actuellement à Rabat et Agadir - pour identifier, traiter et prévenir les problèmes de nuisibles.",
  /** Set to true when the site is ready to appear in Google. */
  allowSearchIndexing: true,
} as const;

/** True when a field has a real value, not a [PLACEHOLDER]. */
export const isFilled = (value?: string): value is string =>
  Boolean(value?.trim() && !value.trim().startsWith("["));

export type CitySlug = "rabat" | "casablanca" | "marrakech" | "agadir";

/** Add a slug here when that city launches. */
export const launchedCitySlugs = ["rabat", "agadir"] as const;
export type LaunchedCitySlug = (typeof launchedCitySlugs)[number];

export const isCityLaunched = (slug: string): slug is LaunchedCitySlug =>
  (launchedCitySlugs as readonly string[]).includes(slug);

/** Visible on zone cards, but pages and contact stay unpublished. */
export const comingSoonCitySlugs = ["casablanca", "marrakech"] as const;

export type CityInfo = {
  slug: CitySlug;
  /** Public city page URL segment, e.g. deratisation-desinsectisation-desinfection-rabat */
  path: string;
  name: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  address: string;
  postalCode: string;
  hours: string;
  quartiers: string;
  mapsUrl: string;
  gbpUrl: string;
  /** Exact Google Business Profile name, if different from "SOS Antinuisibles {city}". */
  gbpName?: string;
  lat: string;
  lng: string;
};

export const formatCityAddress = (city: Pick<CityInfo, "address" | "name" | "postalCode">) => {
  if (!isFilled(city.address)) return "";
  const locality = isFilled(city.postalCode) ? `${city.name} ${city.postalCode}` : city.name;
  return `${city.address}, ${locality}, Maroc`;
};

const cityPagePath = (slug: CitySlug) =>
  `deratisation-desinsectisation-desinfection-${slug}`;

const waLink = (number: string, city: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(
    `Bonjour SOS Antinuisibles, je suis à ${city}. Voici une photo du nuisible et le type de local concerné :`,
  )}`;

export const cityInfo: Record<CitySlug, CityInfo> = {
  rabat: {
    slug: "rabat",
    path: cityPagePath("rabat"),
    name: "Rabat",
    phone: "0680015903",
    phoneHref: "tel:+212680015903",
    whatsapp: "212680015903",
    whatsappHref: waLink("212680015903", "Rabat"),
    address: "[ADRESSE RABAT]",
    postalCode: "[CODE POSTAL RABAT]",
    hours: "[HORAIRES]",
    quartiers: "Agdal, Hay Riad, Souissi, Madinat Al Irfane, Hassan, Prestigia et les environs de Rabat",
    mapsUrl: "[LIEN GOOGLE MAPS RABAT]",
    gbpUrl: "[LIEN GOOGLE BUSINESS PROFILE RABAT]",
    lat: "[LATITUDE RABAT]",
    lng: "[LONGITUDE RABAT]",
  },
  casablanca: {
    slug: "casablanca",
    path: cityPagePath("casablanca"),
    name: "Casablanca",
    phone: "0607347328",
    phoneHref: "tel:+212607347328",
    whatsapp: "212607347328",
    whatsappHref: waLink("212607347328", "Casablanca"),
    address: "[ADRESSE CASABLANCA]",
    postalCode: "[CODE POSTAL CASABLANCA]",
    hours: "[HORAIRES]",
    quartiers: "Ouverture prochaine à Casablanca et sa périphérie",
    mapsUrl: "[LIEN GOOGLE MAPS CASABLANCA]",
    gbpUrl: "[LIEN GOOGLE BUSINESS PROFILE CASABLANCA]",
    lat: "[LATITUDE CASABLANCA]",
    lng: "[LONGITUDE CASABLANCA]",
  },
  marrakech: {
    slug: "marrakech",
    path: cityPagePath("marrakech"),
    name: "Marrakech",
    phone: "",
    phoneHref: "",
    whatsapp: "",
    whatsappHref: "",
    address: "[ADRESSE MARRAKECH]",
    postalCode: "[CODE POSTAL MARRAKECH]",
    hours: "[HORAIRES]",
    quartiers: "Ouverture prochaine à Marrakech et sa périphérie",
    mapsUrl: "[LIEN GOOGLE MAPS MARRAKECH]",
    gbpUrl: "[LIEN GOOGLE BUSINESS PROFILE MARRAKECH]",
    lat: "[LATITUDE MARRAKECH]",
    lng: "[LONGITUDE MARRAKECH]",
  },
  agadir: {
    slug: "agadir",
    path: cityPagePath("agadir"),
    name: "Agadir",
    phone: "0755806923",
    phoneHref: "tel:+212755806923",
    whatsapp: "212755806923",
    whatsappHref: waLink("212755806923", "Agadir"),
    address: "Mokhtar SOUSSI II",
    postalCode: "80000",
    hours: "24h/24, 7j/7",
    quartiers: "Talborjt, Founty, Hay Mohammadi, Dakhla, Anza, Tikiouine et les environs d'Agadir",
    mapsUrl: "[LIEN GOOGLE MAPS AGADIR]",
    gbpUrl: "[LIEN GOOGLE BUSINESS PROFILE AGADIR]",
    gbpName:
      "SOS Antinuisibles | Dératisation, désinsectisation et désinfection | مكافحة الحشرات",
    lat: "[LATITUDE AGADIR]",
    lng: "[LONGITUDE AGADIR]",
  },
};

export const cityList = launchedCitySlugs.map((slug) => cityInfo[slug]);
export const comingSoonCities = comingSoonCitySlugs.map((slug) => cityInfo[slug]);

export const launchedCityByPath = (path: string): LaunchedCitySlug | undefined => {
  const match = (Object.values(cityInfo) as CityInfo[]).find((c) => c.path === path);
  return match && isCityLaunched(match.slug) ? match.slug : undefined;
};

export const defaultCity = cityInfo.rabat;

export const localTypes = [
  "Maison",
  "Appartement",
  "Villa",
  "Restaurant",
  "Hôtel",
  "Café",
  "Commerce",
  "Bureau",
  "Résidence / syndic",
  "Entrepôt",
  "Autre",
];

export const pestOptions = [
  "Rat",
  "Souris",
  "Cafard / blatte",
  "Punaise de lit",
  "Fourmi",
  "Moustique",
  "Termite",
  "Pigeon",
  "Reptile",
  "Autre",
  "Je ne sais pas",
];

export const urgencyOptions = [
  "Je souhaite un devis",
  "Problème récent",
  "Problème installé",
  "Situation urgente",
];
