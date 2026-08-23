import { createServerFn } from "@tanstack/react-start";
import { quoteMessage, quoteSchema } from "@/lib/quote-schema";

export const sendQuoteRequest = createServerFn({ method: "POST" })
  .validator((input) => quoteSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.RESEND_TO;
    const from = process.env.RESEND_FROM ?? "SOS Antinuisibles <onboarding@resend.dev>";

    if (!apiKey || !to) {
      throw new Error("L'envoi d'email n'est pas encore configuré.");
    }

    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const text = quoteMessage(data);

    const { error } = await resend.emails.send({
      from,
      to,
      ...(data.email ? { replyTo: data.email } : {}),
      subject: `Devis ${data.ville} — ${data.nuisible} (${data.urgence})`,
      text,
      html: `<pre style="font-family:ui-sans-serif,system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
    });

    if (error) {
      console.error(error);
      throw new Error("L'envoi de la demande a échoué. Réessayez ou contactez-nous par téléphone.");
    }

    return { ok: true as const };
  });

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
