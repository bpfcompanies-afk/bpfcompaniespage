import Link from "next/link";
import Logo from "./Logo";
import { routes, site } from "../config/site";

export default function Footer() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-8">
        <div className="grid gap-16 border-b border-line pb-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              ¿Tienes una idea?
              <br />
              <span className="text-neutral-500">Empecemos por el punto.</span>
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-block rounded-full bg-paper px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80"
            >
              Cuéntanos tu idea
            </Link>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-6 text-neutral-500">Sitio</p>
            <ul className="space-y-3">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="hover:text-neutral-400">
                    {r.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-neutral-400">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/legales" className="hover:text-neutral-400">
                  Legales
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-6 text-neutral-500">Contacto</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${site.contact.email}`} className="hover:text-neutral-400">
                  {site.contact.email}
                </a>
              </li>
              <li>{site.contact.phone}</li>
              <li className="text-neutral-500">{site.contact.city}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 pt-10 md:flex-row md:items-center">
          <Logo className="h-10 w-auto" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
            © {new Date().getFullYear()} {site.name} · Desde {site.since}
          </p>
        </div>
      </div>
    </footer>
  );
}
