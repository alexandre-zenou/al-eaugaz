import { NextResponse } from "next/server";
import { z } from "zod";
import { sendDevisEmails } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

/** Devis (quote request) payload: validated at the boundary. */
const devisSchema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(120),
  phone: z.string().trim().min(6, "Téléphone invalide").max(40),
  email: z.email("E-mail invalide").max(160),
  serviceType: z.string().trim().min(1).max(80),
  message: z.string().trim().max(2000).optional().default(""),
  urgent: z.boolean().optional().default(false),
  // Honeypot: real users never fill this.
  company: z.string().max(0).optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const parsed = devisSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Veuillez vérifier les champs du formulaire." },
      { status: 422 },
    );
  }

  // Honeypot tripped → silently accept (drop the bot).
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  // Best-effort abuse guard (per-IP; see rate-limit.ts).
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`devis:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: "Trop de demandes. Patientez une minute ou appelez-nous." },
      { status: 429 },
    );
  }

  // Deliver: lead email to the plumber + auto-confirmation to the prospect.
  try {
    await sendDevisEmails(parsed.data);
  } catch (error) {
    console.error("devis delivery failed:", error);
    return NextResponse.json(
      { error: "Votre demande n’a pas pu être envoyée. Appelez-nous directement." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
