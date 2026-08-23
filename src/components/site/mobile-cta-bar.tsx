import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { useCity } from "@/components/city-context";

export function MobileCTABar() {
  const { city } = useCity();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href={city.phoneHref}
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
        >
          <Phone className="h-5 w-5 text-orange" aria-hidden />
          Appeler
        </a>
        <a
          href={city.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
        >
          <MessageCircle className="h-5 w-5 text-whatsapp" aria-hidden />
          WhatsApp
        </a>
        <Link
          to="/demande-devis"
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-navy"
        >
          <FileText className="h-5 w-5 text-orange" aria-hidden />
          Devis
        </Link>
      </div>
    </div>
  );
}
