"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { services } from "../../config/content";
import ServiceGraphic from "./ServiceGraphic";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Servicios como pantallas completas apiladas: cada una se queda fija y la
 * siguiente se desliza por encima, alternando blanco y negro.
 */
export default function ServiceStack() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const counterNum = useRef<HTMLSpanElement>(null);
  const counterTitle = useRef<HTMLSpanElement>(null);
  const counterBar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  // Navegación lateral: lleva directo a la posición natural del servicio.
  // Las pantallas fijadas viven dentro de un pin-spacer que conserva su lugar en el flujo.
  const goTo = (i: number) => {
    const panel = root.current?.querySelectorAll<HTMLElement>("[data-service]")[i];
    if (!panel) return;
    const anchor = panel.parentElement?.classList.contains("pin-spacer") ? panel.parentElement : panel;
    const top = anchor.getBoundingClientRect().top + window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // Estado de la navegación lateral (con y sin animaciones)
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => setInView(self.isActive),
      });
      (q("[data-service]") as HTMLElement[]).forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const panels = q("[data-service]") as HTMLElement[];

        // Contador fijo visible solo mientras se recorren los servicios
        ScrollTrigger.create({
          trigger: root.current,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => gsap.to(counter.current, { autoAlpha: self.isActive ? 1 : 0, duration: 0.3 }),
        });

        panels.forEach((panel, i) => {
          const next = panels[i + 1];
          const inner = panel.querySelector("[data-inner]");
          const shade = panel.querySelector("[data-shade]");

          // Fija la pantalla cuando su borde inferior llega abajo (así las altas se leen completas)
          // y la siguiente pasa por encima. La última sale con el scroll normal.
          if (next) {
            ScrollTrigger.create({
              trigger: panel,
              start: () => (panel.offsetHeight > window.innerHeight ? "bottom bottom" : "top top"),
              endTrigger: next,
              end: "top top",
              pin: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
            gsap
              .timeline({
                scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
              })
              .to(inner, { scale: 0.92, yPercent: -4, ease: "none" }, 0)
              .to(shade, { opacity: 0.6, ease: "none" }, 0);
          }

          // Contador
          ScrollTrigger.create({
            trigger: panel,
            start: "top 50%",
            end: "bottom 50%",
            onToggle: (self) => {
              if (!self.isActive) return;
              if (counterNum.current) counterNum.current.textContent = pad(i + 1);
              if (counterTitle.current) counterTitle.current.textContent = services[i].title;
              gsap.to(counterBar.current, { scaleX: (i + 1) / panels.length, duration: 0.5, ease: "power2.out" });
            },
          });

          // El gráfico se dibuja y el contenido entra al llegar la pantalla
          const draws = panel.querySelectorAll("[data-draw]");
          const items = panel.querySelectorAll("[data-in]");
          const pops = panel.querySelectorAll("[data-pop]");
          const enter = gsap
            .timeline({ scrollTrigger: { trigger: panel, start: "top 55%", toggleActions: "play none none reverse" } })
            .fromTo(items, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0)
            .fromTo(draws, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1.1, stagger: 0.04, ease: "power2.inOut" }, 0.1);
          // Los círculos rellenos crecen desde su centro cuando las líneas ya están
          if (pops.length) {
            enter.fromTo(pops, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(2)" }, 0.7);
          }
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative">
      {services.map((s, i) => {
        const dark = i % 2 === 1;
        const muted = dark ? "text-neutral-400" : "text-neutral-600";
        const faint = dark ? "text-neutral-500" : "text-neutral-500";
        const rule = dark ? "border-neutral-700" : "border-neutral-300";
        return (
          <section
            key={s.id}
            id={s.id}
            data-service
            style={{ zIndex: i + 1 }}
            className={`relative flex min-h-svh items-center overflow-hidden ${dark ? "bg-ink text-paper" : "bg-paper text-ink"}`}
          >
            <div
              data-inner
              className="relative mx-auto grid w-full max-w-7xl origin-top gap-10 px-5 pt-28 pb-16 sm:px-8 md:grid-cols-12 md:items-center md:gap-8 md:pt-24 md:pr-20 md:pb-12 xl:pr-8"
            >
              <div className="md:col-span-7">
                <div data-in className="flex items-end gap-6">
                  <span
                    className="block font-semibold leading-[0.8] tracking-[-0.06em] text-transparent text-[clamp(4rem,min(9vw,13svh),7.5rem)]"
                    style={{ WebkitTextStroke: `1.5px ${dark ? "#fafaf9" : "#0a0a0a"}` }}
                    aria-hidden="true"
                  >
                    {pad(i + 1)}
                  </span>
                  <p className={`eyebrow pb-2 ${faint}`}>
                    Servicio {pad(i + 1)} / {pad(services.length)}
                  </p>
                </div>

                <h2 data-in className="mt-4 text-[clamp(2.5rem,min(5.5vw,9svh),5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance">
                  {s.title}
                </h2>
                <p data-in className={`mt-4 text-xl md:text-2xl ${muted}`}>{s.summary}</p>
                <p data-in className={`mt-4 max-w-xl text-base leading-relaxed md:text-lg ${muted}`}>{s.details}</p>

                <div data-in className="mt-6 grid gap-8 sm:grid-cols-2">
                  <ul className={`divide-y border-y text-sm md:text-base ${rule} ${dark ? "divide-neutral-700" : "divide-neutral-300"}`}>
                    {s.includes.map((item) => (
                      <li key={item} className="py-2">{item}</li>
                    ))}
                  </ul>
                  <div>
                    <p className={`eyebrow mb-3 ${faint}`}>Tecnologías</p>
                    <ul className="flex flex-wrap gap-2">
                      {s.stack.map((t) => (
                        <li key={t} className={`rounded-full border px-3 py-1 font-mono text-xs ${dark ? "border-neutral-600" : "border-neutral-400"}`}>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  data-in
                  href="/contact"
                  className={`group mt-8 inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-80 ${
                    dark ? "bg-paper text-ink" : "bg-ink text-paper"
                  }`}
                >
                  Cotizar {s.title.toLowerCase()}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="hidden md:col-span-5 md:block">
                <ServiceGraphic id={s.id} bg={dark ? "#0a0a0a" : "#fafaf9"} className="mx-auto w-full max-w-[min(28rem,55svh)]" />
              </div>
            </div>

            {/* Oscurece la pantalla cuando la siguiente pasa por encima */}
            <span data-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" aria-hidden="true" />
          </section>
        );
      })}

      {/* Navegación lateral por puntos */}
      <nav
        aria-label="Servicios"
        className={`fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 text-white mix-blend-difference transition-opacity duration-300 md:block ${
          inView ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ol className="relative flex flex-col items-center gap-5">
          <span className="absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-white/40" aria-hidden="true" />
          {services.map((s, i) => {
            const current = i === active;
            return (
              <li key={s.id} className="relative">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={s.title}
                  aria-current={current ? "step" : undefined}
                  className="group relative flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className={`flex items-center justify-center rounded-full bg-white font-mono font-bold text-black transition-all duration-300 ${
                      current ? "h-7 w-7 text-[10px]" : "h-2 w-2 text-[0px] group-hover:h-3 group-hover:w-3"
                    }`}
                  >
                    {current ? i + 1 : ""}
                  </span>
                  <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {s.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Contador fijo */}
      <div
        ref={counter}
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none fixed top-24 right-8 z-30 hidden text-right text-white mix-blend-difference md:block"
        aria-hidden="true"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em]">
          <span ref={counterNum}>01</span> / {pad(services.length)} · <span ref={counterTitle}>{services[0].title}</span>
        </p>
        <span className="mt-2 ml-auto block h-px w-48 bg-white/30">
          <span ref={counterBar} className="block h-full origin-left scale-x-0 bg-white" />
        </span>
      </div>
    </div>
  );
}
