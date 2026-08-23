import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { cityInfo, defaultCity, isCityLaunched, type CityInfo, type CitySlug } from "@/data/site";

type CityCtx = {
  city: CityInfo;
  citySlug: CitySlug;
  setCity: (slug: CitySlug) => void;
};

const Ctx = createContext<CityCtx | null>(null);

const STORAGE_KEY = "sos-ville";

export function CityProvider({ children }: { children: ReactNode }) {
  const [citySlug, setCitySlug] = useState<CitySlug>(defaultCity.slug);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isCityLaunched(stored)) setCitySlug(stored);
  }, []);

  const value = useMemo<CityCtx>(
    () => ({
      city: cityInfo[citySlug],
      citySlug,
      setCity: (slug) => {
        if (!isCityLaunched(slug)) return;
        setCitySlug(slug);
        window.localStorage.setItem(STORAGE_KEY, slug);
      },
    }),
    [citySlug],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCity() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCity doit être utilisé dans CityProvider");
  return ctx;
}
