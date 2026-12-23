"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { routes, site } from "../config/site";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Franja desenfocada detrás de la barra para que el contenido no se cruce con los enlaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 backdrop-blur-lg [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
      />
      {/* mix-blend-difference: la barra se ve blanca sobre negro y negra sobre blanco */}
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label={`${site.name} — inicio`} className="flex items-center gap-3">
            <Logo className="h-9 w-auto" />
            <span className="hidden font-mono text-xs uppercase tracking-[0.25em] sm:inline">
              BpfCompanies
            </span>
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {routes.map((route) => {
              const active = pathname === route.href;
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={active ? "page" : undefined}
                    className="group relative font-mono text-xs uppercase tracking-[0.2em]"
                  >
                    {route.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="hidden rounded-full border border-current px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black lg:inline-block"
          >
            Hablemos
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={isOpen}
          >
            <Menu size={26} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Menú móvil a pantalla completa */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-ink text-paper transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex h-20 items-center justify-between px-5">
          <Logo className="h-9 w-auto" />
          <button type="button" onClick={() => setIsOpen(false)} aria-label="Cerrar menú">
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-2 px-5">
          {[...routes, { href: "/contact", label: "Hablemos" }].map((route, i) => (
            <li key={route.href}>
              <Link
                href={route.href}
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                className="flex items-baseline gap-4 py-2 text-5xl font-semibold tracking-tight"
              >
                <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
                {route.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="px-5 pb-8 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
          {site.contact.city}
        </p>
      </div>
    </>
  );
}
