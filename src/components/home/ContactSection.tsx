import ContactForm from "../ContactForm";
import { site, whatsappUrl } from "../../config/site";

export default function ContactSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Heading = heading;
  return (
    <section id="contacto" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-8 md:grid-cols-12 md:py-40" data-reveal>
        <div className="md:col-span-5">
          <p className="eyebrow mb-6 text-neutral-500">Contacto</p>
          <Heading className="text-4xl font-semibold leading-[1] tracking-[-0.03em] text-balance md:text-6xl">
            Cuéntanos tu idea. Nosotros ponemos el resto.
          </Heading>
          <p className="mt-6 max-w-sm text-neutral-400">
            Respondemos en menos de 24 horas. Si tu proyecto es confidencial, firmamos un NDA antes de
            entrar en detalles.
          </p>
          <ul className="mt-12 space-y-4 font-mono text-sm">
            <li>
              <a href={`mailto:${site.contact.email}`} className="break-all hover:text-neutral-400">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400">
                WhatsApp {site.contact.phone}
              </a>
            </li>
            <li className="text-neutral-500">{site.contact.city}</li>
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ContactForm tone="dark" />
        </div>
      </div>
    </section>
  );
}
