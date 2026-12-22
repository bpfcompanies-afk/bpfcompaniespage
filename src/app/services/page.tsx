import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/src/components/PageHero";
import Process from "@/src/components/Process";
import ServiceStack from "@/src/components/services/ServiceStack";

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

      <ServiceStack />

      <Process />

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
    </main>
  );
}
