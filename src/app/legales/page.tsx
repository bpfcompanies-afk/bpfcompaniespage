import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import PageHero from "@/src/components/PageHero";

export const metadata: Metadata = {
  title: "Legales",
  description: "Términos y condiciones, política de tratamiento de datos, cookies y acuerdo de confidencialidad de BpfCompanies.",
};

const legalDocs = [
  {
    title: "Términos y condiciones",
    description: "Reglas de uso, derechos y responsabilidades al usar nuestros servicios.",
    file: "TÉRMINOS Y CONDICIONES - BPFCompanies.pdf",
  },
  {
    title: "Política de tratamiento de datos personales",
    description: "Cómo recopilamos, usamos y protegemos tus datos, conforme a la Ley 1581 de 2012.",
    file: "POLÍTICA DE TRATAMIENTO DE DATOS PERSONALES - BPFCompanies.pdf",
  },
  {
    title: "Política de cookies",
    description: "Qué cookies usamos y para qué.",
    file: "POLÍTICA DE COOKIES - BPFCompanies.pdf",
  },
  {
    title: "Acuerdo general de confidencialidad",
    description: "Nuestro compromiso de confidencialidad (NDA) con la información de clientes y proyectos.",
    file: "ACUERDO GENERAL DE CONFIDENCIALIDAD - BPFCompanies.pdf",
  },
];

function fileSize(file: string): string | null {
  try {
    const bytes = fs.statSync(path.join(process.cwd(), "public", "docs", file)).size;
    return `${Math.round(bytes / 1024)} KB`;
  } catch {
    return null;
  }
}

export default function LegalPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legales"
        title="Transparencia, también en la letra pequeña."
        intro="Descarga la documentación legal que rige el uso de nuestros servicios y el tratamiento de tu información."
      />

      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 md:py-40">
          <ul className="border-t border-ink">
            {legalDocs.map((doc, i) => {
              const size = fileSize(doc.file);
              return (
                <li key={doc.file} data-reveal>
                  <a
                    href={`/docs/${encodeURIComponent(doc.file)}`}
                    download
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-ink py-8 md:grid-cols-12"
                  >
                    <span className="font-mono text-xs text-neutral-500 md:col-span-1">0{i + 1}</span>
                    <span className="md:col-span-8">
                      <span className="block text-2xl font-semibold tracking-tight md:text-3xl">{doc.title}</span>
                      <span className="mt-2 block text-neutral-600">{doc.description}</span>
                    </span>
                    <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] md:col-span-3 md:justify-self-end">
                      <span className="hidden sm:inline">PDF{size ? ` · ${size}` : ""}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                        <ArrowDown className="h-4 w-4" />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="mt-16 text-neutral-600" data-reveal>
            ¿Dudas sobre algún documento?{" "}
            <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
              Escríbenos
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
