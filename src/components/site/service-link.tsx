import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useCity } from "@/components/city-context";
import { CityPickerDialog } from "@/components/site/city-picker";
import { serviceBySlug } from "@/data/services";
import { type LaunchedCitySlug } from "@/data/site";
import { localizedServiceParam } from "@/lib/city-urls";
import { cn } from "@/lib/utils";

export function ServiceLink({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  const { citySlug, setCity } = useCity();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const localized = serviceBySlug(slug)?.localized ?? false;

  const go = (city: LaunchedCitySlug) => {
    setCity(city);
    void navigate({ to: "/$city", params: { city: localizedServiceParam(slug, city) } });
  };

  if (!localized) {
    return (
      <Link to="/services/$slug" params={{ slug }} className={className}>
        {children}
      </Link>
    );
  }

  if (citySlug) {
    return (
      <Link to="/$city" params={{ city: localizedServiceParam(slug, citySlug) }} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <>
      <button type="button" className={cn("text-left", className)} onClick={() => setOpen(true)}>
        {children}
      </button>
      <CityPickerDialog
        open={open}
        onOpenChange={setOpen}
        title="Où souhaitez-vous ce service ?"
        onPick={go}
      />
    </>
  );
}
