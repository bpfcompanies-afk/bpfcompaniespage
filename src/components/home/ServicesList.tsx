import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../../config/content";
import SectionHeader from "../SectionHeader";

export default function ServicesList() {
  return (
    <section className="border-t border-neutral-300 bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
        <SectionHeader
          eyebrow="Servicios"
          title="Todo lo que tu idea necesita para salir al mundo."
        />

        <ul className="border-t border-ink">
          {services.map((s, i) => (
            <li key={s.id} data-reveal>
              <Link
                href={`/services#${s.id}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 overflow-hidden border-b border-ink py-7 md:grid-cols-12 md:py-9"
              >
                {/* Relleno negro que sube al pasar el cursor */}
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
                <span className="relative font-mono text-xs text-neutral-500 md:col-span-1 md:pl-4">
                  0{i + 1}
                </span>
                <span className="relative text-3xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-paper md:col-span-5 md:text-5xl">
                  {s.title}
                </span>
                <span className="relative hidden text-neutral-600 transition-colors duration-300 group-hover:text-neutral-400 md:col-span-5 md:block">
                  {s.summary}
                </span>
                <ArrowUpRight className="relative h-6 w-6 transition-all duration-300 group-hover:rotate-45 group-hover:text-paper md:col-span-1 md:mr-4 md:justify-self-end" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
