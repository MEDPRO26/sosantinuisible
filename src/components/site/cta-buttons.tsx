import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCity } from "@/components/city-context";
import { CityPickerDialog } from "@/components/site/city-picker";
import { cityInfo, isFilled, type CityInfo } from "@/data/site";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function WhatsAppButton({
  className,
  label = "Envoyer une photo sur WhatsApp",
  city,
}: {
  className?: string;
  label?: string;
  city?: CityInfo | null;
}) {
  const ctx = useCity();
  const [open, setOpen] = useState(false);
  const target = city === undefined ? ctx.city : city;

  if (target && isFilled(target.whatsappHref)) {
    return (
      <a
        href={target.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, "bg-whatsapp text-navy-foreground hover:bg-whatsapp/90", className)}
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        {label}
      </a>
    );
  }

  if (city) {
    return (
      <Link
        to="/demande-devis"
        className={cn(base, "bg-whatsapp text-navy-foreground hover:bg-whatsapp/90", className)}
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        {label}
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(base, "bg-whatsapp text-navy-foreground hover:bg-whatsapp/90", className)}
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        {label}
      </button>
      <CityPickerDialog
        open={open}
        onOpenChange={setOpen}
        title="WhatsApp - choisissez votre ville"
        onPick={(slug) => {
          ctx.setCity(slug);
          const href = cityInfo[slug].whatsappHref;
          if (isFilled(href)) window.open(href, "_blank", "noopener,noreferrer");
        }}
      />
    </>
  );
}

export function CallButton({
  className,
  label,
  city,
}: {
  className?: string;
  label?: string;
  city?: CityInfo | null;
}) {
  const ctx = useCity();
  const [open, setOpen] = useState(false);
  const target = city === undefined ? ctx.city : city;

  if (target && isFilled(target.phoneHref)) {
    return (
      <a
        href={target.phoneHref}
        className={cn(base, "border border-navy/15 bg-background text-navy hover:bg-secondary", className)}
      >
        <Phone className="h-4 w-4" aria-hidden />
        {label ?? `Appeler ${target.name} - ${target.phone}`}
      </a>
    );
  }

  if (city) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(base, "border border-navy/15 bg-background text-navy hover:bg-secondary", className)}
      >
        <Phone className="h-4 w-4" aria-hidden />
        {label ?? "Appeler"}
      </button>
      <CityPickerDialog
        open={open}
        onOpenChange={setOpen}
        title="Appel - choisissez votre ville"
        onPick={(slug) => {
          ctx.setCity(slug);
          const href = cityInfo[slug].phoneHref;
          if (isFilled(href)) window.location.href = href;
        }}
      />
    </>
  );
}

export function OrangeLink({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={to} className={cn(base, "bg-orange text-orange-foreground hover:bg-orange/90", className)}>
      {children}
    </a>
  );
}
