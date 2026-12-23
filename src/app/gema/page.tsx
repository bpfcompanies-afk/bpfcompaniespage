import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/src/components/CountUp";
import GemaMark from "@/src/components/gema/GemaMark";
import PageHero from "@/src/components/PageHero";
import SectionHeader from "@/src/components/SectionHeader";
import { gemaModules, gemaPlans } from "@/src/config/content";
import { site } from "@/src/config/site";

export const metadata: Metadata = {
  title: "GEMA — Plataforma modular de gestión",
  description:
    "GEMA es la plataforma modular de BpfCompanies: activos fijos, inventario, compras, caja menor, IoT, gestión médica, formularios y seguridad. Activa los módulos que necesitas o pide uno nuevo.",
};

const steps = [
  {
    title: "Activa lo que necesitas",
    text: "Elige entre los módulos que ya existen. Sin instalar nada y con tu equipo trabajando desde el primer día.",
  },
  {
    title: "¿Falta algo? Lo construimos",
    text: "Si tu operación necesita un módulo que no existe, lo desarrollamos en poco tiempo y a bajo costo.",
  },
  {
    title: "La plataforma crece",
    text: "Cada módulo nuevo se suma a GEMA. Por eso cuesta menos: el desarrollo se comparte y la plataforma mejora para todos.",
  },
];

const comparison = [
  ["Tiempo de arranque", "Inmediato con módulos existentes", "Según el alcance del proyecto"],
  ["Costo", "Bajo, por suscripción", "Proyecto completo"],
  ["Módulos nuevos", "Rápidos y económicos", "Construidos desde cero"],
  ["Propiedad del código", "De GEMA", "100% tuya"],
  ["Ideal para", "Gestión y operación", "Productos que son tu ventaja"],
];

export default function GemaPage() {
  return (
    <main>
      <PageHero
        eyebrow="GEMA · Plataforma modular"
        title="Gestión sin caos. Módulos que encajan."
        intro="GEMA es nuestra plataforma de gestión. Cambia hojas de cálculo y procesos manuales por módulos conectados que funcionan como un solo sistema."
        aside={<GemaMark />}
      >
        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={site.gema.site}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80"
          >
            Visitar GEMA <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="rounded-full border border-neutral-600 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-paper"
          >
            Solicitar demo
          </Link>
        </div>
      </PageHero>

      {/* Cómo funciona */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader eyebrow="Cómo funciona" title="Tres pasos, una sola plataforma." />

          <div className="grid gap-16 md:grid-cols-12">
            <ol className="space-y-12 md:col-span-6">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[auto_1fr] gap-6" data-reveal>
                  <span className="font-mono text-xs text-neutral-500 pt-2">0{i + 1}</span>
                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-3 text-lg text-neutral-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Diagrama: módulos existentes + uno nuevo */}
            <div className="md:col-span-5 md:col-start-8" data-reveal aria-hidden="true">
              <div className="grid grid-cols-3 gap-3">
                {gemaModules.map((m) => (
                  <div key={m.name} className="flex aspect-square flex-col justify-between bg-ink p-3 text-paper">
                    <span className="h-3 w-3 rounded-full border-2 border-paper" />
                    <span className="font-mono text-[10px] uppercase leading-tight tracking-wider">{m.name}</span>
                  </div>
                ))}
                <div className="flex aspect-square flex-col justify-between border-2 border-dashed border-ink p-3">
                  <span className="text-2xl leading-none">+</span>
                  <span className="font-mono text-[10px] uppercase leading-tight tracking-wider">Tu módulo</span>
                </div>
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                {gemaModules.length} módulos hoy · y contando
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Módulos */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader
            tone="dark"
            eyebrow="Módulos"
            title="Todo conectado. Nada complicado."
            intro="Módulos independientes que comparten datos, usuarios y permisos."
          />
          <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
            {gemaModules.map((m, i) => (
              <li key={m.name} className="border-r border-b border-line p-7" data-reveal>
                <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{m.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparación */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader
            eyebrow="El modelo"
            title="¿GEMA o desarrollo a la medida?"
            intro="Las dos rutas son nuestras. Te recomendamos la que de verdad te conviene."
          />
          <div className="overflow-x-auto" data-reveal>
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="py-4 pr-6 font-mono text-xs font-normal uppercase tracking-[0.2em] text-neutral-500" scope="col"></th>
                  <th className="py-4 pr-6 text-2xl font-semibold tracking-tight" scope="col">GEMA</th>
                  <th className="py-4 text-2xl font-semibold tracking-tight" scope="col">A la medida</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, gema, custom]) => (
                  <tr key={label} className="border-b border-neutral-300">
                    <th scope="row" className="py-5 pr-6 font-mono text-xs font-normal uppercase tracking-[0.2em] text-neutral-500">
                      {label}
                    </th>
                    <td className="py-5 pr-6 text-lg">{gema}</td>
                    <td className="py-5 text-lg text-neutral-600">{custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section className="border-t border-neutral-300 bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader
            eyebrow="Planes"
            title="Paga por lo que usas."
            intro="Planes mensuales o por 3, 6 y 12 meses. Arma el tuyo en la calculadora de GEMA y recibe una cotización personalizada."
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {gemaPlans.map((p, i) => (
              <li
                key={p.name}
                data-reveal
                className={`flex flex-col p-8 ${i === 2 ? "bg-ink text-paper" : "border border-ink"}`}
              >
                <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
                <h3 className="mt-12 text-3xl font-semibold tracking-tight">{p.name}</h3>
                <p className={`mt-3 ${i === 2 ? "text-neutral-400" : "text-neutral-600"}`}>{p.text}</p>
              </li>
            ))}
          </ul>
          <a
            href={`${site.gema.site}pricecalculator`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-opacity hover:opacity-80"
            data-reveal
          >
            Armar mi plan <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Cierre */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40" data-reveal>
          <p className="eyebrow mb-8 text-neutral-500">Lo que antes tomaba 4 horas en Excel</p>
          <p className="text-[clamp(3rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            ahora toma
            <br />
            {/* Cuenta hacia atrás desde 240 (4 horas) hasta 15 minutos */}
            <CountUp value={15} from={240} duration={2.2} /> minutos.
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80"
            >
              Hablar con nosotros
            </Link>
            <a
              href={site.gema.app}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-paper"
            >
              Ya soy cliente <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
