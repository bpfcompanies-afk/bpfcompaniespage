import { site } from "../../config/site";
import SectionHeader from "../SectionHeader";
import RedactedCarousel from "./RedactedCarousel";

export default function Redacted() {
  return (
    <section className="overflow-x-clip bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeader
          tone="dark"
          eyebrow="Lo que no podemos mostrarte"
          title={`+${site.projects} proyectos. Cero nombres.`}
          intro="Nuestros clientes confían en nosotros su operación, sus datos y sus ideas. Por eso trabajamos bajo acuerdos de confidencialidad y no publicamos su información."
        />

        <RedactedCarousel />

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
