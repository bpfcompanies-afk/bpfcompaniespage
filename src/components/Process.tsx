import { process } from "../config/content";
import SectionHeader from "./SectionHeader";

export default function Process() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeader
          eyebrow="Cómo trabajamos"
          title="Un proceso que puedes ver en cada paso."
        />

        <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
          {process.map((step, i) => (
            <li key={step.title} className="relative" data-reveal>
              {/* Línea hacia el siguiente paso */}
              {i < process.length - 1 && (
                <span className="absolute top-6 left-12 -right-8 hidden h-px bg-neutral-300 md:block" aria-hidden="true" />
              )}
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-ink bg-paper font-mono text-xs font-bold">
                {i + 1}
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-neutral-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
