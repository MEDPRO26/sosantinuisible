import { MapPin } from "lucide-react";
import { cityList, comingSoonCities, type LaunchedCitySlug } from "@/data/site";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function CityPickerDialog({
  open,
  onOpenChange,
  title = "Choisissez votre ville",
  description = "Les interventions sont disponibles à Rabat et Agadir. Casablanca et Marrakech ouvriront prochainement.",
  onPick,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  onPick: (slug: LaunchedCitySlug) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-navy">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          {cityList.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => {
                onPick(c.slug as LaunchedCitySlug);
                onOpenChange(false);
              }}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left hover:border-orange hover:bg-secondary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-local/10">
                <MapPin className="h-4 w-4 text-local" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-bold text-navy">{c.name}</span>
                <span className="text-xs text-muted-foreground">Services disponibles</span>
              </span>
            </button>
          ))}
          {comingSoonCities.map((c) => (
            <div
              key={c.slug}
              className="flex items-center justify-between rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3"
            >
              <span className="text-sm font-semibold text-navy">{c.name}</span>
              <span className="rounded-full bg-orange px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-foreground">
                Prochainement
              </span>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
