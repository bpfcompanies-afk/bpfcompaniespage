import { redactedProjects } from "../../config/content";
import { site } from "../../config/site";
import SectionHeader from "../SectionHeader";

// Convierte "Plataforma de [conciliación]" en texto con barras de censura.
function RedactedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="mx-0.5 inline-block select-none bg-ink align-middle text-transparent" aria-label="información confidencial">
            {part.slice(1, -1).replace(/./g, "█")}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function Redacted() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeader
          tone="dark"
          eyebrow="Lo que no podemos mostrarte"
          title={`+${site.projects} proyectos. Cero nombres.`}
          intro="Nuestros clientes confían en nosotros su operación, sus datos y sus ideas. Por eso trabajamos bajo acuerdos de confidencialidad y no publicamos su información."
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {redactedProjects.map((p, i) => (
            <li
              key={i}
              data-reveal
              className="group relative flex min-h-64 flex-col bg-paper p-7 text-ink"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                <span>Exp. {String(i + 1).padStart(3, "0")}</span>
                <span>{p.industry}</span>
              </div>
              <p className="mt-8 text-2xl leading-snug font-semibold tracking-tight">
                <RedactedText text={p.text} />
              </p>
              <span className="mt-auto self-start border-2 border-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] -rotate-3 transition-transform duration-300 group-hover:rotate-0">
                Bajo NDA
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-8 border-t border-line pt-10 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <p className="eyebrow mb-4 text-neutral-500">Industrias</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-2xl font-semibold tracking-tight md:text-3xl">
              {site.industries.map((ind) => (
                <li key={ind}>{ind}</li>
              ))}
            </ul>
          </div>
          <p className="max-w-xs font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-neutral-500">
            Firmamos el NDA antes de conocer los detalles de tu proyecto.
          </p>
        </div>
      </div>
    </section>
  );
}
