// Datos del sitio en un solo lugar. Cambia aquí y se actualiza en toda la web.

export const site = {
  name: "BpfCompanies",
  url: "https://bpfcompanies.com",
  description:
    "Fábrica de software en Bogotá. Convertimos ideas en productos digitales: software a medida, apps móviles, cloud, IA y GEMA, nuestra plataforma modular.",
  since: 2021,
  projects: 50,
  industries: ["Fintech", "Salud", "Retail", "IoT", "Robótica"],
  contact: {
    email: "bpfcompanies@gmail.com",
    phone: "+57 310 793 55 04",
    whatsapp: "573107935504",
    city: "Bogotá, Colombia",
  },
  // Deja href vacío mientras la red no exista: el enlace no se muestra.
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "X", href: "" },
    { label: "TikTok", href: "" },
  ],
  gema: {
    site: "https://gema-page.bpfcompanies.com/",
    app: "https://gema.bpfcompanies.com/",
  },
} as const;

export const routes = [
  { href: "/", label: "Inicio" },
  { href: "/services", label: "Servicios" },
  { href: "/#gema", label: "GEMA" },
  { href: "/about", label: "Nosotros" },
] as const;

export const serviceOptions = [
  "Software a medida",
  "Constructor de ideas / MVP",
  "Aplicación móvil",
  "Cloud & DevOps",
  "Inteligencia Artificial",
  "Staff Augmentation",
  "GEMA",
  "Otro",
] as const;

export const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Hola, vi su página web y me gustaría más información."
)}`;
