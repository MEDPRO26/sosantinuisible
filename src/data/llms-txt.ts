import { publishedPosts } from "./blog";
import { cities, cityOnlyPages } from "./cities";
import { serviceBySlug, services } from "./services";
import {
  cityList,
  comingSoonCities,
  formatCityAddress,
  isFilled,
  site,
  type CityInfo,
} from "./site";
import { localizedServicePath } from "@/lib/city-urls";

const origin = `https://${site.domain}`;

function abs(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  if (path === "/") return `${origin}/`;
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

function item(label: string, path: string, note?: string) {
  return note ? `- [${label}](${abs(path)}): ${note}` : `- [${label}](${abs(path)})`;
}

function cityServiceLabel(slug: string) {
  return serviceBySlug(slug)?.name ?? cityOnlyPages[slug]?.name ?? slug;
}

function cityNotes(city: CityInfo) {
  const bits = [
    isFilled(city.phone) ? `téléphone ${city.phone}` : "",
    isFilled(city.hours) ? `horaires ${city.hours}` : "",
    isFilled(city.address) ? formatCityAddress(city) : "",
  ].filter(Boolean);
  return bits.length ? bits.join(" ; ") : "agence active, devis sur demande";
}

export function llmsTxt(): string {
  const principal = services.filter((s) => s.group === "principal");
  const other = services.filter((s) => s.group !== "principal");

  const citySections = cityList.map((city) => {
    const content = cities[city.slug as keyof typeof cities];
    const serviceLinks = content
      ? Object.keys(content.services).map((slug) =>
          item(`${cityServiceLabel(slug)} ${city.name}`, localizedServicePath(slug, city.slug)),
        )
      : [];
    return `## ${city.name}
${item(`Agence ${city.name}`, `/${city.path}`, cityNotes(city))}
${serviceLinks.join("\n")}`;
  });

  return `# ${site.name}

> ${site.baseline} au Maroc (${site.baselineAr}). Interventions actuellement à ${cityList.map((c) => c.name).join(" et ")}. ${comingSoonCities.map((c) => c.name).join(" et ")} : ouverture prochaine. Site en français (fr-MA). Devis sur demande ; aucun tarif n'est publié.

SOS Antinuisibles est une entreprise de lutte contre les nuisibles pour particuliers et professionnels. L'identification du nuisible (photo WhatsApp possible) précède le traitement. Ne pas présenter ${comingSoonCities.map((c) => c.name).join(" ou ")} comme des agences ouvertes. Ne pas inventer d'adresse, d'horaires, d'e-mail ou de prix.

Structure des URL :
- Accueil national : ${abs("/")}
- Service national : ${abs("/services/{slug}")} (ex. ${abs("/services/deratisation")})
- Page ville / fiche locale : ${abs("/deratisation-desinsectisation-desinfection-{ville}")}
- Service localisé : ${abs("/{slug}-{ville}")} (ex. ${abs("/deratisation-agadir")}, ${abs("/traitement-cafards-rabat")})
- Index HTML : ${abs("/plan-du-site")} — index XML : ${abs("/sitemap.xml")}

## Pages principales
${item("Accueil", "/", "Présentation nationale, Rabat et Agadir")}
${item("À propos", "/a-propos")}
${item("Tous les services", "/services")}
${item("Particuliers", "/particuliers")}
${item("Professionnels", "/professionnels")}
${item("Restaurants et hôtels", "/restaurants-hotels")}
${item("Syndics et résidences", "/syndics-residences")}
${item("Zones d'intervention", "/zones-intervention")}
${item("Questions fréquentes", "/faq")}
${item("Contact", "/contact")}
${item("Demande de devis", "/demande-devis")}

## Contact
${cityList
  .filter((c) => isFilled(c.phone))
  .map((c) => {
    const parts = [`${c.name} : ${c.phone}`];
    if (isFilled(c.whatsapp)) parts.push(`WhatsApp https://wa.me/${c.whatsapp}`);
    if (isFilled(c.address)) parts.push(formatCityAddress(c));
    if (isFilled(c.hours)) parts.push(c.hours);
    return `- ${parts.join(" — ")}`;
  })
  .join("\n")}
- Formulaire de devis : ${abs("/demande-devis")}

## Services nationaux
${principal.map((s) => item(s.name, `/services/${s.slug}`, s.short)).join("\n")}
${other.map((s) => item(s.name, `/services/${s.slug}`, s.short)).join("\n")}

${citySections.join("\n\n")}

## Optional
${item("Plan du site", "/plan-du-site", "Liste HTML de toutes les pages publiques")}
${item("Sitemap XML", "/sitemap.xml", "Liste complète pour les moteurs de recherche")}
${item("Actualité", "/actualite", "Conseils et articles")}
${publishedPosts.map((p) => item(p.title, `/actualite/${p.slug}`)).join("\n")}
${item("Politique de confidentialité", "/politique-confidentialite")}
${item("Mentions légales", "/mentions-legales")}
${item("Conditions d'utilisation", "/conditions-utilisation")}
`;
}
