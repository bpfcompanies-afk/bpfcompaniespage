import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "../../config/site";
import { gemaModules } from "../../config/content";


const customPoints = [
  "Software web, apps móviles, cloud e IA",
  "Equipo dedicado y sprints de 2 semanas",
  "Bajo acuerdo de confidencialidad (NDA)",
  "El código y la propiedad intelectual son tuyos",
];

export default function Paths() {
  return (
    <section id="caminos" className="border-t border-neutral-300 bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
        <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12" data-reveal>
          <p className="eyebrow text-neutral-500 md:col-span-4">Dos caminos</p>
          <h2 className="text-4xl font-semibold leading-[1] tracking-[-0.03em] text-balance md:col-span-8 md:text-6xl">
            Llega a tu producto por la ruta que te sirve.
          </h2>
        </div>

        <div className="grid border border-ink md:grid-cols-2" data-reveal>
          {/* A — A la medida */}
          <article className="flex flex-col p-8 md:p-12">
            <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
              <span>A — A la medida</span>
              <span className="text-neutral-500">Tu código</span>
            </div>
            <h3 className="text-5xl font-semibold tracking-[-0.03em] md:text-6xl">Fábrica de software</h3>
            <p className="mt-6 max-w-md text-lg text-neutral-600">
              Construimos tu producto desde cero. Ideal cuando el software es tu ventaja competitiva y
              necesitas que sea 100% tuyo.
            </p>
            <ul className="mt-10 divide-y divide-neutral-300 border-y border-neutral-300">
              {customPoints.map((point, i) => (
                <li key={point} className="flex gap-4 py-3.5">
                  <span className="font-mono text-xs text-neutral-500 pt-1">0{i + 1}</span>
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="group mt-auto inline-flex items-center gap-3 pt-12 font-mono text-xs uppercase tracking-[0.2em]"
            >
              Ver servicios <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </article>

          {/* B — GEMA */}
          <article id="gema" className="bg-ink flex flex-col p-8 text-paper md:p-12">
            <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
              <span>B — Listo para usar</span>
              <span className="text-neutral-500">Plataforma SaaS</span>
            </div>
            <h3 className="text-5xl font-semibold tracking-[-0.03em] md:text-6xl">GEMA</h3>
            <p className="mt-6 max-w-md text-lg text-neutral-400">
              Nuestra plataforma modular de gestión. Activa los módulos que ya existen o pide uno nuevo:
              rápido y a bajo costo.
            </p>
            <ul className="mt-10 flex flex-wrap gap-2">
              {gemaModules.map(({ name: m }) => (
                <li key={m} className="rounded-full border border-neutral-700 px-4 py-1.5 font-mono text-xs">
                  {m}
                </li>
              ))}
              <li className="rounded-full border border-dashed border-neutral-500 px-4 py-1.5 font-mono text-xs text-neutral-400">
                + tu módulo
              </li>
            </ul>
            <p className="mt-10 border-l border-neutral-600 pl-4 text-sm text-neutral-400">
              Cada módulo nuevo se suma a GEMA y queda disponible en la plataforma. Por eso cuesta menos,
              y GEMA mejora para todos.
            </p>
            <div className="mt-auto flex flex-wrap gap-x-8 gap-y-3 pt-12 font-mono text-xs uppercase tracking-[0.2em]">
              <Link href="/gema" className="group inline-flex items-center gap-3">
                Conocer GEMA <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={site.gema.site} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-neutral-400 hover:text-paper">
                Sitio de GEMA <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
