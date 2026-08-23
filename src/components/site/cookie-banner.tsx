import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const KEY = "sos-cookies";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const close = (value: string) => {
    window.localStorage.setItem(KEY, value);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-3 bottom-20 z-50 rounded-xl border border-border bg-background p-4 shadow-lift lg:inset-x-auto lg:bottom-4 lg:left-4 lg:max-w-md">
      <p className="text-sm text-navy">
        Ce site utilise des cookies techniques nécessaires à son fonctionnement et, si vous
        l'acceptez, des cookies de mesure d'audience. Voir la{" "}
        <Link to="/politique-confidentialite" className="font-semibold text-orange underline">
          politique de confidentialité
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => close("all")}
          className="rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-orange-foreground"
        >
          Accepter
        </button>
        <button
          type="button"
          onClick={() => close("essential")}
          className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-navy"
        >
          Cookies essentiels uniquement
        </button>
      </div>
    </div>
  );
}
