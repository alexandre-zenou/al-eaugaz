import { Resend } from "resend";
import { site } from "@/lib/site";

/** Validated devis payload (mirrors the Zod schema in the route handler). */
export type DevisPayload = {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
  urgent: boolean;
};

// Sender must be on a domain verified in Resend. Until aleaugaz.fr is
// verified, Resend's shared onboarding sender works (delivers to the account
// owner only, in test mode). Override with DEVIS_FROM once the domain is set up.
const FROM = process.env.DEVIS_FROM ?? `${site.name} <onboarding@resend.dev>`;
// Where leads land. Defaults to the public address until a real inbox is set.
const TO = process.env.DEVIS_TO ?? site.email;

/** Escape user input before interpolating into HTML (email XSS guard). */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:7px 0;color:#5b6b7e;font-size:13px;width:120px;vertical-align:top">${label}</td>
    <td style="padding:7px 0;color:#0b1f38;font-size:15px;font-weight:600">${value}</td>
  </tr>`;
}

/** Lead notification sent to the plumber. */
function leadEmailHtml(d: DevisPayload): string {
  const urgent = d.urgent
    ? `<p style="margin:0 0 16px;background:#fde8e8;color:#a11111;padding:7px 12px;border-radius:6px;font-size:13px;font-weight:700">⚠ Demande signalée urgente</p>`
    : "";
  const message = d.message
    ? row("Message", esc(d.message).replace(/\n/g, "<br>"))
    : "";
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f3f8fc">
    <div style="background:#0b1c40;padding:20px 24px;border-radius:12px 12px 0 0">
      <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#22c0e6">Nouvelle demande de devis</p>
      <h1 style="margin:6px 0 0;font-size:22px;color:#f3f8fc">${esc(d.serviceType)}</h1>
    </div>
    <div style="background:#ffffff;padding:24px;border-radius:0 0 12px 12px;border:1px solid #dce8f1;border-top:0">
      ${urgent}
      <table style="width:100%;border-collapse:collapse">
        ${row("Nom", esc(d.name))}
        ${row("Téléphone", `<a href="tel:${esc(d.phone)}" style="color:#1d57d6;text-decoration:none">${esc(d.phone)}</a>`)}
        ${row("E-mail", `<a href="mailto:${esc(d.email)}" style="color:#1d57d6;text-decoration:none">${esc(d.email)}</a>`)}
        ${row("Service", esc(d.serviceType))}
        ${message}
      </table>
      <p style="margin:20px 0 0;color:#5b6b7e;font-size:13px">Répondez directement à cet e-mail pour recontacter le client.</p>
    </div>
  </div>`;
}

/** Auto-confirmation sent to the prospect. */
function prospectEmailHtml(d: DevisPayload): string {
  const firstName = esc(d.name.split(" ")[0] ?? "");
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f3f8fc">
    <div style="background:#ffffff;padding:28px 24px;border-radius:12px;border:1px solid #dce8f1">
      <p style="margin:0 0 4px;font-size:20px;font-weight:700;color:#0b1c40">${esc(site.name)}</p>
      <p style="margin:0 0 20px;font-size:13px;color:#5b6b7e">${esc(site.tagline)}</p>
      <h1 style="margin:0 0 12px;font-size:21px;color:#0b1f38">Merci ${firstName}, votre demande est bien reçue.</h1>
      <p style="margin:0 0 16px;color:#33485c;font-size:15px;line-height:1.6">
        Nous revenons vers vous au plus vite au sujet de votre demande
        (<strong>${esc(d.serviceType)}</strong>). Pour une urgence, appelez-nous
        directement au
        <a href="tel:${site.phone.tel}" style="color:#1d57d6;font-weight:600;text-decoration:none">${site.phone.display}</a>.
      </p>
      <p style="margin:0;color:#5b6b7e;font-size:13px">À très vite,<br>L'équipe ${esc(site.name)}</p>
    </div>
  </div>`;
}

function getResend(): Resend {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(key);
}

/**
 * Sends the plumber lead notification (critical) and a prospect auto-confirmation
 * (best-effort). Throws only if the lead notification itself cannot be delivered,
 * so a failed auto-reply never loses a captured lead.
 */
export async function sendDevisEmails(data: DevisPayload): Promise<void> {
  const resend = getResend();

  const notify = await resend.emails.send({
    from: FROM,
    to: [TO],
    replyTo: data.email,
    subject: `${data.urgent ? "🔴 URGENCE · " : ""}Devis ${data.serviceType} · ${data.name}`,
    html: leadEmailHtml(data),
  });
  if (notify.error) {
    throw new Error(`Resend notify: ${notify.error.message}`);
  }

  try {
    const confirm = await resend.emails.send({
      from: FROM,
      to: [data.email],
      subject: `Votre demande de devis · ${site.name}`,
      html: prospectEmailHtml(data),
    });
    if (confirm.error) {
      console.error("devis auto-confirm failed:", confirm.error.message);
    }
  } catch (error) {
    console.error("devis auto-confirm threw:", error);
  }
}
