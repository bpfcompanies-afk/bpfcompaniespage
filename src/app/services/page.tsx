import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/src/components/PageHero";
import Process from "@/src/components/Process";
import ServiceIndex from "@/src/components/services/ServiceIndex";
import { services } from "@/src/config/content";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Fábrica de software, MVPs, apps móviles, cloud & DevOps, inteligencia artificial y staff augmentation. Desarrollo a la medida en Bogotá, Colombia.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Servicios"
        title="Código que resuelve problemas de negocio."
        intro="No vendemos horas de programación. Entendemos qué necesitas lograr y construimos la tecnología que te lleva ahí."
      />

      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 md:grid-cols-12 md:py-40">
          <aside className="hidden md:col-span-4 md:block">
            <ServiceIndex items={services.map(({ id, title }) => ({ id, title }))} />
          </aside>

          <div className="md:col-span-8">
            {services.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 border-t border-ink py-14 first:border-t-0 first:pt-0 md:py-20"
                data-reveal
              >
                <p className="font-mono text-xs text-neutral-500">0{i + 1} / 0{services.length}</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">{s.title}</h2>
                <p className="mt-4 text-xl text-neutral-500">{s.summary}</p>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-700">{s.details}</p>

                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-4 text-neutral-500">Qué incluye</p>
                    <ul className="divide-y divide-neutral-300 border-y border-neutral-300">
                      {s.includes.map((item) => (
                        <li key={item} className="py-3">{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-4 text-neutral-500">Tecnologías</p>
                    <ul className="flex flex-wrap gap-2">
                      {s.stack.map((t) => (
                        <li key={t} className="rounded-full border border-neutral-400 px-3 py-1 font-mono text-xs">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="group mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]"
                >
                  Cotizar {s.title.toLowerCase()}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-24 sm:px-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <div>
            <p className="eyebrow mb-4 text-neutral-500">¿Necesitas algo de gestión?</p>
            <p className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              Antes de construir desde cero, mira si GEMA ya lo resuelve.
            </p>
          </div>
          <Link
            href="/gema"
            className="shrink-0 self-start rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80 md:self-auto"
          >
            Conocer GEMA
          </Link>
        </div>
      </section>

      <Process />
    </main>
  );
}
