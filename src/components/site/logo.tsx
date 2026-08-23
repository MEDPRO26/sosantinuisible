import { Link } from "@tanstack/react-router";
import { LOGO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
}: {
  className?: string;
  city?: string;
  variant?: "dark" | "light";
}) {
  return (
    <Link to="/" className={cn("flex items-center", className)} aria-label="SOS Antinuisibles — accueil">
      <img
        src={LOGO_URL}
        alt="Logo SOS Antinuisibles"
        width={88}
        height={88}
        className="h-[4.5rem] w-[4.5rem] shrink-0 object-contain sm:h-[5.5rem] sm:w-[5.5rem]"
      />
    </Link>
  );
}
