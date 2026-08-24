import type { QuoteInput } from "./quote-schema";

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function phoneHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.startsWith("212") ? digits : digits.replace(/^0/, "212")}`;
}

function waHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("212") ? digits : digits.replace(/^0/, "212");
  return `https://wa.me/${intl}`;
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0 4px;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#7a8494;">
        ${esc(label)}
      </td>
    </tr>
    <tr>
      <td style="padding:0 0 14px;font-size:16px;line-height:1.4;color:#021336;border-bottom:1px solid #e8ecf1;">
        ${value}
      </td>
    </tr>`;
}

export function quoteEmailHtml(d: QuoteInput) {
  const phone = esc(d.telephone);
  const tel = phoneHref(d.telephone);
  const wa = waHref(d.telephone);
  const urgent = /urgent/i.test(d.urgence);
  const city = d.quartier ? `${d.ville} (${d.quartier})` : d.ville;

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Demande de devis</title>
  </head>
  <body style="margin:0;padding:0;background:#f3f5f8;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e8ee;">
            <tr>
              <td style="background:#021336;padding:28px 28px 24px;">
                <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#f97316;">
                  SOS Antinuisibles
                </p>
                <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;color:#ffffff;">
                  Nouvelle demande de devis
                </h1>
                <p style="margin:10px 0 0;font-size:14px;color:#c5cedb;">
                  ${esc(d.nuisible)} · ${esc(d.ville)} · ${esc(d.local)}
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 28px 8px;">
                <span style="display:inline-block;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;background:${urgent ? "#fff1e8" : "#eef6f2"};color:${urgent ? "#c2410c" : "#0f766e"};">
                  ${esc(d.urgence)}
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 28px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Nom", esc(d.nom))}
                  ${row(
                    "Téléphone",
                    `<a href="${tel}" style="color:#ea580c;font-weight:700;text-decoration:none;">${phone}</a>`,
                  )}
                  ${d.email ? row("Email", `<a href="mailto:${esc(d.email)}" style="color:#ea580c;text-decoration:none;">${esc(d.email)}</a>`) : ""}
                  ${row("Ville", esc(city))}
                  ${row("Type de local", esc(d.local))}
                  ${row("Nuisible observé", esc(d.nuisible))}
                  ${row("Contact préféré", esc(d.contact))}
                </table>
              </td>
            </tr>
            ${
              d.message
                ? `<tr>
              <td style="padding:8px 28px 20px;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#7a8494;">Description</p>
                <p style="margin:0;padding:14px 16px;background:#f7f8fb;border-radius:12px;font-size:15px;line-height:1.55;color:#021336;">
                  ${esc(d.message).replaceAll("\n", "<br />")}
                </p>
              </td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding:8px 28px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding-right:8px;">
                      <a href="${tel}" style="display:inline-block;padding:12px 16px;border-radius:10px;background:#021336;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">
                        Appeler
                      </a>
                    </td>
                    <td>
                      <a href="${wa}" style="display:inline-block;padding:12px 16px;border-radius:10px;background:#16a34a;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">
                        WhatsApp
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background:#f7f8fb;border-top:1px solid #e8ecf1;font-size:12px;color:#7a8494;">
                Envoyé depuis le formulaire sosantinuisibles.ma
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
