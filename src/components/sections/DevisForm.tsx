"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { track } from "@vercel/analytics";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { services, site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "w-full rounded-xl border border-line bg-ice-light px-4 text-[15px] text-azure-950 placeholder:text-muted/70 transition-all duration-200 focus:border-azure-400 focus:outline-none focus:ring-[3px] focus:ring-azure-500/15";

export function DevisForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [form, setForm] = useState({
    phone: "",
    email: "",
    serviceType: "",
    message: "",
    urgent: false,
    company: "", // honeypot
  });

  const valid =
    name.trim().length > 1 &&
    form.phone.trim().length > 5 &&
    /.+@.+\..+/.test(form.email) &&
    form.serviceType !== "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid || status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, ...form }),
      });
      if (!res.ok) throw new Error("request failed");
      track("devis_submitted", {
        service: form.serviceType,
        urgent: form.urgent,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setName("");
    setForm({
      phone: "",
      email: "",
      serviceType: "",
      message: "",
      urgent: false,
      company: "",
    });
    setStatus("idle");
  }

  return (
    <div className="rounded-2xl border border-line bg-ice p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="py-10 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-azure-500 text-white"
            >
              <Icon name="check" size={32} stroke={2.5} />
            </motion.span>
            <h3 className="mt-6 font-display text-3xl text-azure-950">
              Demande envoyée !
            </h3>
            <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted">
              Merci {name.split(" ")[0] || ""}. Nous vous rappelons au plus vite.
              Pour une urgence, appelez le{" "}
              <a
                href={`tel:${site.phone.tel}`}
                className="font-semibold text-azure-700 underline-offset-2 hover:underline"
              >
                {site.phone.display}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-7 rounded-full border border-azure-900/15 px-5 py-2.5 text-sm font-semibold text-azure-950 transition-colors hover:border-azure-500 hover:text-azure-700"
            >
              Nouvelle demande
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            <Field label="Nom" htmlFor="df-name" required>
              <input
                id="df-name"
                type="text"
                autoComplete="name"
                placeholder="Votre nom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={cn(fieldBase, "h-12")}
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Téléphone" htmlFor="df-phone" required>
                <input
                  id="df-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="06 12 34 56 78"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  className={cn(fieldBase, "h-12")}
                />
              </Field>
              <Field label="E-mail" htmlFor="df-email" required>
                <input
                  id="df-email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@exemple.fr"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={cn(fieldBase, "h-12")}
                />
              </Field>
            </div>

            <Field label="Type de besoin" htmlFor="df-service" required>
              <select
                id="df-service"
                value={form.serviceType}
                onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                required
                className={cn(fieldBase, "h-12 appearance-none bg-[length:1rem] pr-10")}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%235b6b7e' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 0.9rem center",
                }}
              >
                <option value="" disabled>
                  Sélectionnez…
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Autre">Autre</option>
              </select>
            </Field>

            <Field label="Décrivez votre besoin" htmlFor="df-message">
              <textarea
                id="df-message"
                rows={4}
                placeholder="Une fuite sous l’évier depuis ce matin…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={cn(fieldBase, "resize-none py-3")}
              />
            </Field>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-ink/80">
              <input
                type="checkbox"
                checked={form.urgent}
                onChange={(e) => setForm({ ...form, urgent: e.target.checked })}
                className="h-5 w-5 rounded border-line text-azure-600 accent-azure-600"
              />
              C’est une urgence, intervention prioritaire
            </label>

            {/* Honeypot, hidden from real users */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            {status === "error" && (
              <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                Une erreur est survenue. Réessayez ou appelez le {site.phone.display}.
              </p>
            )}

            <button
              type="submit"
              disabled={!valid || status === "submitting"}
              className="inline-flex h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-azure-500 text-base font-semibold text-white transition-all duration-200 hover:bg-azure-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "submitting" ? (
                "Envoi en cours…"
              ) : (
                <>
                  Envoyer ma demande
                  <Icon name="arrow" size={18} />
                </>
              )}
            </button>
            <p className="text-center text-xs text-muted">
              Devis gratuit et sans engagement. Réponse rapide.
            </p>
            <p className="text-center text-[11px] leading-relaxed text-muted/80">
              En envoyant ce formulaire, vous acceptez que vos données soient
              utilisées pour traiter votre demande. Voir nos{" "}
              <Link
                href="/mentions-legales"
                className="underline underline-offset-2 hover:text-azure-700"
              >
                mentions légales
              </Link>
              .
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-azure-950">
        {label}
        {required && <span className="ml-0.5 text-azure-600">*</span>}
      </label>
      {children}
    </div>
  );
}
