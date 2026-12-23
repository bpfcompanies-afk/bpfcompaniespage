import type { Metadata } from "next";
import ContactSection from "@/src/components/home/ContactSection";
import SectionHeader from "@/src/components/SectionHeader";
import { faqs } from "@/src/config/content";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Cuéntanos tu idea. Respondemos en menos de 24 horas y firmamos NDA si tu proyecto es confidencial.",
};

const nextSteps = [
  { title: "Te respondemos", text: "En menos de 24 horas, por correo o WhatsApp." },
  { title: "Videollamada corta", text: "30 minutos para entender qué necesitas. Sin costo." },
  { title: "NDA si lo necesitas", text: "Firmamos confidencialidad antes de entrar en detalles." },
  { title: "Propuesta clara", text: "Alcance, cronograma y costo, por escrito." },
];

export default function ContactPage() {
  return (
    <main>
      <div className="pt-12 bg-ink">
        <ContactSection heading="h1" />
      </div>

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader eyebrow="Después de escribirnos" title="Qué pasa cuando nos contactas." />
          <ol className="grid border-t border-l border-ink sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="border-r border-b border-ink p-7" data-reveal>
                <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-neutral-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-neutral-300 bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader eyebrow="Preguntas frecuentes" title="Lo que suelen preguntarnos." />
          <div className="border-t border-ink md:ml-[33.333%]">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink" data-reveal>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="absolute top-1/2 left-0 h-px w-4 bg-ink" />
                    <span className="absolute top-0 left-1/2 h-4 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
