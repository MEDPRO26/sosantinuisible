import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { cityList, isFilled, localTypes, pestOptions, urgencyOptions } from "@/data/site";
import { cn } from "@/lib/utils";
import { quoteMessage, quoteSchema } from "@/lib/quote-schema";
import { sendQuoteRequest } from "@/server/send-quote";

type Errors = Partial<Record<string, string>>;

const field =
  "mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-navy outline-none focus:border-orange focus:ring-2 focus:ring-orange/20";
const labelCls = "block text-sm font-semibold text-navy";

export function QuoteForm({ defaultCity }: { defaultCity?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | { ville: string; message: string }>(null);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;
    const parsed = quoteSchema.safeParse({ ...raw, consentement: fd.get("consentement") === "on" });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setSending(true);
    try {
      await sendQuoteRequest({ data: parsed.data });
      setSent({ ville: parsed.data.ville, message: quoteMessage(parsed.data) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setSubmitError(
        "L'envoi de la demande a échoué. Réessayez ou contactez-nous par téléphone ou WhatsApp.",
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    const city =
      cityList.find((c) => c.name.toLowerCase() === sent.ville.toLowerCase()) ??
      cityList.find((c) => isFilled(c.whatsapp)) ??
      cityList[0];
    const canWhatsapp = city && isFilled(city.whatsapp);
    const canCall = city && isFilled(city.phoneHref);
    return (
      <div className="rounded-2xl border border-local/30 bg-local/5 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-local" aria-hidden />
        <h2 className="mt-3 text-xl font-bold text-navy">Votre demande a bien été envoyée</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
          Nous vous recontactons rapidement. Pour joindre une photo du nuisible, continuez sur
          WhatsApp{city ? ` ou contactez notre équipe de ${city.name}` : ""}.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {canWhatsapp ? (
            <a
              href={`https://wa.me/${city.whatsapp}?text=${encodeURIComponent(sent.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-whatsapp px-5 py-3 text-sm font-semibold text-navy-foreground"
            >
              Continuer sur WhatsApp
            </a>
          ) : null}
          {canCall ? (
            <a
              href={city.phoneHref}
              className="rounded-lg bg-orange px-5 py-3 text-sm font-semibold text-orange-foreground"
            >
              Appeler {city.name} - {city.phone}
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="mt-4 text-xs font-semibold text-muted-foreground underline"
        >
          Modifier ma demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="nom">
            Nom complet *
          </label>
          <input id="nom" name="nom" className={field} autoComplete="name" maxLength={80} />
          <FieldError message={errors.nom} />
        </div>
        <div>
          <label className={labelCls} htmlFor="telephone">
            Téléphone *
          </label>
          <input
            id="telephone"
            name="telephone"
            className={field}
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
          />
          <FieldError message={errors.telephone} />
        </div>
        <div>
          <label className={labelCls} htmlFor="email">
            Email (facultatif)
          </label>
          <input id="email" name="email" className={field} autoComplete="email" maxLength={120} />
          <FieldError message={errors.email} />
        </div>
        <div>
          <label className={labelCls} htmlFor="ville">
            Ville *
          </label>
          <input
            id="ville"
            name="ville"
            className={field}
            autoComplete="address-level2"
            maxLength={80}
            placeholder="Ex. Rabat ou Agadir"
            defaultValue={defaultCity ?? ""}
          />
          <FieldError message={errors.ville} />
        </div>
        <div>
          <label className={labelCls} htmlFor="quartier">
            Quartier
          </label>
          <input id="quartier" name="quartier" className={field} maxLength={80} />
        </div>
        <div>
          <label className={labelCls} htmlFor="local">
            Type de local *
          </label>
          <select id="local" name="local" className={field} defaultValue="">
            <option value="">Sélectionnez</option>
            {localTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError message={errors.local} />
        </div>
        <div>
          <label className={labelCls} htmlFor="nuisible">
            Nuisible observé *
          </label>
          <select id="nuisible" name="nuisible" className={field} defaultValue="">
            <option value="">Sélectionnez</option>
            {pestOptions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError message={errors.nuisible} />
        </div>
        <div>
          <label className={labelCls} htmlFor="urgence">
            Niveau d'urgence *
          </label>
          <select id="urgence" name="urgence" className={field} defaultValue={urgencyOptions[0]}>
            {urgencyOptions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError message={errors.urgence} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="message">
            Décrivez le problème
          </label>
          <textarea id="message" name="message" rows={4} className={field} maxLength={1000} />
          <FieldError message={errors.message} />
        </div>
        <div className="sm:col-span-2">
          <span className={labelCls}>Préférence de contact *</span>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-navy">
            {["WhatsApp", "Téléphone", "Email"].map((c, i) => (
              <label key={c} className="inline-flex items-center gap-2">
                <input type="radio" name="contact" value={c} defaultChecked={i === 0} /> {c}
              </label>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-lg bg-secondary p-3 text-xs text-muted-foreground">
        Pour joindre une ou plusieurs photos du nuisible, poursuivez sur WhatsApp après l'envoi du
        formulaire : c'est le moyen le plus rapide de nous transmettre des images.
      </p>

      {/* Champ anti-spam masqué */}
      <div className="hidden" aria-hidden>
        <label htmlFor="societe">Ne pas remplir</label>
        <input id="societe" name="societe" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <input type="checkbox" name="consentement" className="mt-1" />
        <span>
          J'accepte que mes informations soient utilisées pour traiter ma demande, conformément à la
          politique de confidentialité. *
        </span>
      </label>
      <FieldError message={errors.consentement} />
      {submitError ? <p className="mt-3 text-sm font-medium text-destructive">{submitError}</p> : null}

      <button
        type="submit"
        disabled={sending}
        className={cn(
          "mt-5 w-full rounded-lg bg-orange px-5 py-3.5 text-sm font-bold text-orange-foreground",
          "transition-colors hover:bg-orange/90 disabled:opacity-60",
        )}
      >
        {sending ? "Envoi en cours…" : "Demander mon devis"}
      </button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-destructive">{message}</p>;
}
