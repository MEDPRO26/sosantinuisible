import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { launchedCityByPath, cityInfo, isCityLaunched, type CityInfo, type CitySlug, type LaunchedCitySlug } from "@/data/site";
import { cityNavigationTarget, isCityScopedPath, parseLocalizedServicePath } from "@/lib/city-urls";

type CityCtx = {
  city: CityInfo | null;
  citySlug: LaunchedCitySlug | null;
  setCity: (slug: CitySlug | null) => void;
  goToCity: (slug: CitySlug | null) => void;
};

const Ctx = createContext<CityCtx | null>(null);

export function CityProvider({ children }: { children: ReactNode }) {
  const [citySlug, setCitySlug] = useState<LaunchedCitySlug | null>(null);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const segment = pathname.replace(/^\//, "").split("/")[0] ?? "";
    const fromLanding = launchedCityByPath(segment);
    const fromService = parseLocalizedServicePath(segment)?.city;
    const next = fromLanding ?? fromService;
    if (!next) return;
    setCitySlug(next);
  }, [pathname]);

  const value = useMemo<CityCtx>(
    () => ({
      city: citySlug ? cityInfo[citySlug] : null,
      citySlug,
      setCity: (slug) => {
        if (slug === null) {
          setCitySlug(null);
          return;
        }
        if (!isCityLaunched(slug)) return;
        setCitySlug(slug);
      },
      goToCity: (slug) => {
        if (slug === null) {
          setCitySlug(null);
          if (isCityScopedPath(pathname)) {
            void navigate({ to: "/" });
          }
          return;
        }
        if (!isCityLaunched(slug)) return;
        setCitySlug(slug);
        const target = cityNavigationTarget(pathname, slug);
        if (pathname.replace(/\/$/, "") !== `/${target.params.city}`) {
          void navigate(target);
        }
      },
    }),
    [citySlug, navigate, pathname],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCity() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCity doit être utilisé dans CityProvider");
  return ctx;
}
