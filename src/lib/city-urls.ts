import { cities } from "@/data/cities";
import {
  cityInfo,
  isCityLaunched,
  launchedCityByPath,
  launchedCitySlugs,
  type LaunchedCitySlug,
} from "@/data/site";

export function localizedServiceParam(service: string, city: string) {
  return `${service}-${city}`;
}

export function localizedServicePath(service: string, city: string) {
  return `/${localizedServiceParam(service, city)}`;
}

export function parseLocalizedServicePath(path: string): { service: string; city: LaunchedCitySlug } | undefined {
  const segment = path.replace(/^\//, "");
  const citiesLongestFirst = [...launchedCitySlugs].sort((a, b) => b.length - a.length);

  for (const city of citiesLongestFirst) {
    const suffix = `-${city}`;
    if (!segment.endsWith(suffix)) continue;
    const service = segment.slice(0, -suffix.length);
    if (service && cities[city]?.services[service]) {
      return { service, city };
    }
  }
}

export function isPublishedCityService(city: string, service: string): city is LaunchedCitySlug {
  return isCityLaunched(city) && Boolean(cities[city]?.services[service]);
}

/** Where to send the user when they pick a city in the header. */
export function cityNavigationTarget(pathname: string, city: LaunchedCitySlug) {
  const segment = pathname.replace(/^\//, "").split("/")[0] ?? "";
  const localized = parseLocalizedServicePath(segment);
  if (localized && cities[city]?.services[localized.service]) {
    return { to: "/$city" as const, params: { city: localizedServiceParam(localized.service, city) } };
  }
  const catalog = pathname.match(/^\/services\/([^/]+)\/?$/);
  if (catalog?.[1] && cities[city]?.services[catalog[1]]) {
    return { to: "/$city" as const, params: { city: localizedServiceParam(catalog[1], city) } };
  }
  return { to: "/$city" as const, params: { city: cityInfo[city].path } };
}

export function isCityScopedPath(pathname: string) {
  const segment = pathname.replace(/^\//, "").split("/")[0] ?? "";
  return Boolean(launchedCityByPath(segment) || parseLocalizedServicePath(segment));
}
