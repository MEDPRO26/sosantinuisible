import { Link } from "@tanstack/react-router";
import { LOGO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  compact,
}: {
  className?: string;
  city?: string;
  variant?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <Link to="/" className={cn("flex items-center", className)} aria-label="SOS Antinuisibles - accueil">
      <img
        src={LOGO_URL}
        alt="Logo SOS Antinuisibles"
        width={88}
        height={88}
        className={cn(
          "shrink-0 object-contain",
          compact ? "h-14 w-14" : "h-[4.5rem] w-[4.5rem] sm:h-[5.5rem] sm:w-[5.5rem]",
        )}
      />
    </Link>
  );
}
