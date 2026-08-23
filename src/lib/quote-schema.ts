import { z } from "zod";

export const quoteSchema = z.object({
  nom: z.string().trim().min(2, "Indiquez votre nom").max(80, "Nom trop long"),
  telephone: z
    .string()
    .trim()
    .regex(/^[0-9+\s().-]{8,20}$/, "Numéro de téléphone invalide"),
  email: z.union([z.string().trim().email("Email invalide").max(120), z.literal("")]),
  ville: z.string().trim().min(2, "Indiquez votre ville").max(80, "Ville trop longue"),
  quartier: z.string().trim().max(80).optional(),
  local: z.string().min(1, "Sélectionnez un type de local"),
  nuisible: z.string().min(1, "Sélectionnez un nuisible"),
  urgence: z.string().min(1, "Sélectionnez un niveau"),
  message: z.string().trim().max(1000, "Message trop long (1000 caractères maximum)"),
  contact: z.string().min(1),
  consentement: z.literal(true, { errorMap: () => ({ message: "Votre consentement est requis" }) }),
  societe: z.string().max(0).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function quoteMessage(d: QuoteInput) {
  return [
    "Demande de devis — SOS Antinuisibles",
    `Nom : ${d.nom}`,
    `Téléphone : ${d.telephone}`,
    d.email ? `Email : ${d.email}` : null,
    `Ville : ${d.ville}${d.quartier ? ` (${d.quartier})` : ""}`,
    `Type de local : ${d.local}`,
    `Nuisible : ${d.nuisible}`,
    `Niveau : ${d.urgence}`,
    `Contact préféré : ${d.contact}`,
    d.message ? `Description : ${d.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
