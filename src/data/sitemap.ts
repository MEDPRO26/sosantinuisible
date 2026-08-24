import { publishedPosts } from "./blog";
import { cities } from "./cities";
import { services } from "./services";
import { cityList, site } from "./site";
import { localizedServicePath } from "@/lib/city-urls";

export type SitemapEntry = {
  path: string;
  lastmod?: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority: number;
};

const staticPages: SitemapEntry[] = [
  { path: "/", priority: 1, changefreq: "weekly" },
  { path: "/a-propos", priority: 0.7, changefreq: "monthly" },
  { path: "/services", priority: 0.9, changefreq: "weekly" },
  { path: "/particuliers", priority: 0.7, changefreq: "monthly" },
  { path: "/professionnels", priority: 0.7, changefreq: "monthly" },
  { path: "/restaurants-hotels", priority: 0.6, changefreq: "monthly" },
  { path: "/syndics-residences", priority: 0.6, changefreq: "monthly" },
  { path: "/zones-intervention", priority: 0.6, changefreq: "monthly" },
  { path: "/faq", priority: 0.5, changefreq: "monthly" },
  { path: "/contact", priority: 0.7, changefreq: "monthly" },
  { path: "/demande-devis", priority: 0.7, changefreq: "monthly" },
  { path: "/actualite", priority: 0.6, changefreq: "weekly" },
  { path: "/plan-du-site", priority: 0.3, changefreq: "monthly" },
  { path: "/politique-confidentialite", priority: 0.2, changefreq: "yearly" },
  { path: "/mentions-legales", priority: 0.2, changefreq: "yearly" },
  { path: "/conditions-utilisation", priority: 0.2, changefreq: "yearly" },
];

export function getSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [...staticPages];

  for (const service of services) {
    entries.push({
      path: `/services/${service.slug}`,
      priority: service.group === "principal" ? 0.8 : 0.7,
      changefreq: "monthly",
    });
  }

  for (const city of cityList) {
    entries.push({
      path: `/${city.path}`,
      priority: 0.9,
      changefreq: "weekly",
    });
    const content = cities[city.slug as keyof typeof cities];
    if (!content) continue;
    for (const slug of Object.keys(content.services)) {
      entries.push({
        path: localizedServicePath(slug, city.slug),
        priority: 0.8,
        changefreq: "monthly",
      });
    }
  }

  for (const post of publishedPosts) {
    entries.push({
      path: `/actualite/${post.slug}`,
      lastmod: post.date,
      priority: 0.5,
      changefreq: "monthly",
    });
  }

  return entries;
}

export function sitemapXml(lastmod = new Date().toISOString().slice(0, 10)): string {
  const origin = `https://${site.domain}`;
  const urls = getSitemapEntries()
    .map((entry) => {
      const loc = entry.path === "/" ? `${origin}/` : `${origin}${entry.path}`;
      return `  <url>
    <loc>${esc(loc)}</loc>
    <lastmod>${entry.lastmod ?? lastmod}</lastmod>
    <changefreq>${entry.changefreq ?? "monthly"}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
