import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCity } from "@/components/city-context";
import type { CityInfo } from "@/data/site";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function WhatsAppButton({
  className,
  label = "Envoyer une photo sur WhatsApp",
  city,
}: {
  className?: string;
  label?: string;
  city?: CityInfo;
}) {
  const ctx = useCity();
  const target = city ?? ctx.city;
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

export function CallButton({
  className,
  label,
  city,
}: {
  className?: string;
  label?: string;
  city?: CityInfo;
}) {
  const ctx = useCity();
  const target = city ?? ctx.city;
  return (
    <a
      href={target.phoneHref}
      className={cn(base, "border border-navy/15 bg-background text-navy hover:bg-secondary", className)}
    >
      <Phone className="h-4 w-4" aria-hidden />
      {label ?? `Appeler ${target.name} — ${target.phone}`}
    </a>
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
