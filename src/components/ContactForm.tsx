"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { serviceOptions } from "../config/site";

type Status = "idle" | "sending" | "sent" | "error";

const initial = {
  name: "",
  company: "",
  email: "",
  service: serviceOptions[0] as string,
  message: "",
  consent: false,
};

type Props = {
  /** "dark" para usar sobre fondo negro, "light" sobre blanco */
  tone?: "dark" | "light";
};

export default function ContactForm({ tone = "dark" }: Props) {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");

  const dark = tone === "dark";
  const field = `w-full border-0 border-b bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-neutral-500 focus:ring-0 ${
    dark ? "border-neutral-700 focus:border-paper" : "border-neutral-300 focus:border-ink"
  }`;
  const label = "eyebrow text-neutral-500";

  const update = (key: keyof typeof initial, value: string | boolean) =>
    setData((d) => ({ ...d, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setData(initial);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className={`border p-10 ${dark ? "border-line" : "border-neutral-300"}`}>
        <p className="eyebrow mb-4 text-neutral-500">Mensaje recibido</p>
        <p className="text-3xl font-semibold tracking-tight">
          Gracias. Te respondemos en menos de 24 horas.
        </p>
        <p className="mt-4 text-neutral-500">Te enviamos una confirmación a tu correo.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 font-mono text-xs uppercase tracking-[0.2em] underline underline-offset-4"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Nombre *</label>
          <input id="cf-name" required autoComplete="name" className={field} placeholder="Tu nombre"
            value={data.name} onChange={(e) => update("name", e.target.value)} />
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>Empresa</label>
          <input id="cf-company" autoComplete="organization" className={field} placeholder="Opcional"
            value={data.company} onChange={(e) => update("company", e.target.value)} />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className={label}>Email *</label>
          <input id="cf-email" type="email" required autoComplete="email" className={field} placeholder="tu@empresa.com"
            value={data.email} onChange={(e) => update("email", e.target.value)} />
        </div>
        <div>
          <label htmlFor="cf-service" className={label}>Te interesa</label>
          <select id="cf-service" className={`${field} cursor-pointer`}
            value={data.service} onChange={(e) => update("service", e.target.value)}>
            {serviceOptions.map((o) => (
              <option key={o} value={o} className="text-ink">{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>Tu idea *</label>
        <textarea id="cf-message" required rows={4} className={`${field} resize-none`}
          placeholder="Cuéntanos qué quieres construir, plazos y presupuesto aproximado."
          value={data.message} onChange={(e) => update("message", e.target.value)} />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-neutral-500">
        <input type="checkbox" required checked={data.consent}
          onChange={(e) => update("consent", e.target.checked)}
          className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "accent-paper" : "accent-ink"}`} />
        <span>
          Autorizo el tratamiento de mis datos personales según la{" "}
          <Link href="/legales" className="underline underline-offset-2">
            política de tratamiento de datos
          </Link>{" "}
          (Ley 1581 de 2012). *
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm">
          No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] transition-opacity disabled:opacity-50 ${
          dark ? "bg-paper text-ink" : "bg-ink text-paper"
        }`}
      >
        {status === "sending" ? (
          <>Enviando <Loader2 className="h-4 w-4 animate-spin" /></>
        ) : (
          <>Enviar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>
        )}
      </button>
    </form>
  );
}
