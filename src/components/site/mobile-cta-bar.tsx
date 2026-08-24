import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { useCity } from "@/components/city-context";
import { CityPickerDialog } from "@/components/site/city-picker";
import { cityInfo, isFilled } from "@/data/site";

export function MobileCTABar() {
  const { city, setCity } = useCity();
  const [open, setOpen] = useState<"call" | "wa" | null>(null);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 divide-x divide-border">
        {city && isFilled(city.phoneHref) ? (
          <a
            href={city.phoneHref}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
          >
            <Phone className="h-5 w-5 text-orange" aria-hidden />
            Appeler
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setOpen("call")}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
          >
            <Phone className="h-5 w-5 text-orange" aria-hidden />
            Appeler
          </button>
        )}
        {city && isFilled(city.whatsappHref) ? (
          <a
            href={city.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
          >
            <MessageCircle className="h-5 w-5 text-whatsapp" aria-hidden />
            WhatsApp
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setOpen("wa")}
            className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
          >
            <MessageCircle className="h-5 w-5 text-whatsapp" aria-hidden />
            WhatsApp
          </button>
        )}
        <Link
          to="/demande-devis"
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
        >
          <FileText className="h-5 w-5 text-orange" aria-hidden />
          Devis
        </Link>
      </div>
      <CityPickerDialog
        open={open !== null}
        onOpenChange={(next) => {
          if (!next) setOpen(null);
        }}
        title={open === "wa" ? "WhatsApp - choisissez votre ville" : "Appel - choisissez votre ville"}
        onPick={(slug) => {
          setCity(slug);
          const next = cityInfo[slug];
          if (open === "wa" && isFilled(next.whatsappHref)) {
            window.open(next.whatsappHref, "_blank", "noopener,noreferrer");
          }
          if (open === "call" && isFilled(next.phoneHref)) {
            window.location.href = next.phoneHref;
          }
        }}
      />
    </div>
  );
}
