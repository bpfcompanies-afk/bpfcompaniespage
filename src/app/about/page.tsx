import type { Metadata } from "next";
import Link from "next/link";
import CountUp from "@/src/components/CountUp";
import PageHero from "@/src/components/PageHero";
import SectionHeader from "@/src/components/SectionHeader";
import Logo from "@/src/components/Logo";
import { principles } from "@/src/config/content";
import { site } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "BpfCompanies es una fábrica de software en Bogotá. Desde 2021 hemos entregado más de 50 proyectos en fintech, salud, retail, IoT y robótica.",
};

const pieces = [
  { name: "Personas", text: "Escuchamos antes de escribir una línea de código. La tecnología es para quien la usa." },
  { name: "Futuro", text: "Construimos para que tu producto crezca: arquitectura que escala y código que se puede mantener." },
  { name: "Código", text: "Ingeniería seria: pruebas, revisiones y despliegues automatizados en cada proyecto." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Nosotros"
        title="Creemos en las personas, el futuro y el código."
        intro={`Somos una fábrica de software en ${site.contact.city}. Desde ${site.since} convertimos ideas en productos digitales para empresas que necesitan resolver en serio.`}
      />

      {/* Cifras */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <dl className="grid gap-10 border-y border-ink py-12 sm:grid-cols-3" data-reveal>
            {[
              { value: site.projects, prefix: "+", from: 0, label: "proyectos entregados" },
              { value: site.since, prefix: "", from: 2000, label: "construyendo desde" },
              { value: site.industries.length, prefix: "", from: 0, label: "industrias" },
            ].map(({ value, prefix, from, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-6xl font-semibold tracking-[-0.04em] md:text-8xl">
                  <CountUp value={value} from={from} prefix={prefix} />
                </dd>
                <dd className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* El logo como manifiesto */}
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-28 sm:px-8 md:grid-cols-12 md:pb-40">
          <div className="md:col-span-5" data-reveal>
            <p className="eyebrow mb-8 text-neutral-500">Nuestra marca</p>
            <Logo className="w-48 md:w-64" />
          </div>
          <div className="md:col-span-7">
            <p className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl" data-reveal>
              Nuestro logo está hecho de piezas simples: tres círculos y una F. Así trabajamos: tomamos
              problemas complejos y los resolvemos con piezas claras que encajan.
            </p>
            <ul className="mt-14 divide-y divide-neutral-300 border-y border-neutral-300">
              {pieces.map((p, i) => (
                <li key={p.name} className="grid grid-cols-[auto_1fr] gap-6 py-6 md:grid-cols-[auto_12rem_1fr]" data-reveal>
                  <span className="font-mono text-xs text-neutral-500 pt-1.5">0{i + 1}</span>
                  <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="col-start-2 text-neutral-600 md:col-start-3">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Principios */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader tone="dark" eyebrow="Principios" title="Lo que no negociamos." />
          <ul className="grid border-t border-l border-line md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="border-r border-b border-line p-8 md:p-12" data-reveal>
                <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
                <h3 className="mt-10 text-3xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 max-w-md text-neutral-400">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Misión */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <SectionHeader eyebrow="Misión" title="Impulsar la transformación digital con software que funciona." />
          <div className="grid gap-10 md:grid-cols-12" data-reveal>
            <p className="text-lg leading-relaxed text-neutral-700 md:col-span-6 md:col-start-5">
              Desarrollamos software de alta calidad, con inteligencia artificial y business intelligence,
              para optimizar procesos y potenciar negocios. Combinamos talento humano con tecnología
              moderna para que las empresas lideren su industria, y creamos productos propios como{" "}
              <Link href="/gema" className="underline underline-offset-4">GEMA</Link> para llevar esa
              tecnología a más organizaciones.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-24 sm:px-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <p className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            ¿Quieres trabajar con nosotros?
          </p>
          <Link
            href="/contact"
            className="shrink-0 self-start rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80 md:self-auto"
          >
            Hablemos
          </Link>
        </div>
      </section>
    </main>
  );
}
