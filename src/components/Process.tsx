"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { process } from "../config/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Fila compartida por todos los paneles: el tramo de línea y el círculo del paso.
// Al estar a la misma altura en cada panel, los tramos forman una sola línea continua.
function Rail({ label, last = false }: { label: string; last?: boolean }) {
  // En el último panel la línea termina en el círculo en vez de seguir hasta el borde
  const span = last ? "left-0 w-[calc(1.25rem+24px)] sm:w-[calc(2rem+24px)]" : "inset-x-0";
  return (
    <div className="relative flex h-12 items-center">
      <span className={`absolute top-1/2 h-px bg-neutral-300 ${span}`} aria-hidden="true" />
      <span data-seg className={`absolute top-1/2 h-[3px] -translate-y-1/2 origin-left bg-ink ${span}`} aria-hidden="true" />
      <span
        data-node
        className="relative z-10 ml-5 flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-ink bg-paper font-mono text-xs font-bold transition-colors duration-300 sm:ml-8 data-[active=true]:bg-ink data-[active=true]:text-paper"
      >
        {label}
      </span>
    </div>
  );
}

const numeral =
  "block font-semibold leading-[0.8] tracking-[-0.06em] text-[clamp(6rem,24vh,15rem)] text-transparent [-webkit-text-stroke:1.5px_#0a0a0a]";

/**
 * "Cómo trabajamos" contado en horizontal: la sección se fija y el scroll
 * vertical desplaza los pasos de derecha a izquierda.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-node]"), { attr: { "data-active": "true" } });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;

        // Desplazamiento horizontal principal
        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // La línea se dibuja con su borde de avance siempre en el centro de la pantalla
        gsap.set(q("[data-seg]"), { scaleX: 0 });
        q("[data-panel]").forEach((panel: Element) => {
          const seg = panel.querySelector("[data-seg]");
          const node = panel.querySelector("[data-node]");
          const num = panel.querySelector("[data-num]");
          const content = panel.querySelector("[data-content]");

          if (seg) {
            gsap.to(seg, {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scroll,
                start: "left 50%",
                // En el cierre la línea termina en el círculo final, no en el borde del panel
                end: () =>
                  panel.hasAttribute("data-last") && node instanceof HTMLElement
                    ? `left+=${node.offsetLeft + node.offsetWidth / 2} 50%`
                    : "right 50%",
                scrub: true,
              },
            });
          }
          if (node) {
            ScrollTrigger.create({
              trigger: node,
              containerAnimation: scroll,
              start: "center 50%",
              onEnter: () => node.setAttribute("data-active", "true"),
              onLeaveBack: () => node.setAttribute("data-active", "false"),
            });
          }
          if (num) {
            gsap.fromTo(num, { xPercent: 25 }, {
              xPercent: -25,
              ease: "none",
              scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
            });
          }
          if (content) {
            gsap.fromTo(content, { autoAlpha: 0, y: 60 }, {
              autoAlpha: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left 85%", end: "left 45%", scrub: true },
            });
          }
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Cómo trabajamos"
      className="relative h-svh overflow-hidden border-t border-neutral-300 bg-paper text-ink motion-reduce:h-auto"
    >
      <div
        ref={track}
        className="flex h-full w-max items-stretch pt-20 motion-reduce:w-full motion-reduce:flex-col motion-reduce:pt-0"
      >
        {/* Intro */}
        <div className="flex w-[85vw] shrink-0 flex-col justify-center px-5 sm:px-8 md:w-[58vw] md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] motion-reduce:w-full motion-reduce:py-24">
          <p className="eyebrow mb-6 text-neutral-500">Cómo trabajamos</p>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-balance md:text-7xl">
            Un proceso que puedes ver en cada paso.
          </h2>
          <p className="mt-6 max-w-sm text-lg text-neutral-600">
            Cuatro etapas, cero cajas negras. Así llevamos tu idea de un punto a un producto.
          </p>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 motion-reduce:hidden">
            Sigue bajando →
          </p>
        </div>

        {/* Pasos */}
        {process.map((step, i) => (
          <article
            key={step.title}
            data-panel
            className="grid w-[85vw] shrink-0 grid-rows-[1fr_auto_1fr] md:w-[55vw] motion-reduce:w-full motion-reduce:py-12"
          >
            <div className="self-end overflow-hidden px-5 sm:px-8" aria-hidden="true">
              <span data-num className={numeral}>0{i + 1}</span>
            </div>
            <div className="my-8">
              <Rail label={String(i + 1)} />
            </div>
            <div data-content className="max-w-md self-start px-5 sm:px-8">
              <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">{step.title}</h3>
              <p className="mt-4 text-lg text-neutral-600">{step.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.outputs.map((o) => (
                  <li key={o} className="rounded-full border border-neutral-400 px-3 py-1 font-mono text-xs">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        {/* Cierre: la línea termina en un punto */}
        <article
          data-panel
          data-last
          className="grid w-[85vw] shrink-0 grid-rows-[1fr_auto_1fr] md:w-[62vw] motion-reduce:w-full motion-reduce:py-12"
        >
          <div className="self-end px-5 sm:px-8" aria-hidden="true">
            <span className={`${numeral} opacity-0`}>00</span>
          </div>
          <div className="my-8">
            <Rail label="●" last />
          </div>
          <div data-content className="self-start px-5 sm:px-8">
            <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">¿Empezamos?</h3>
            <p className="mt-4 max-w-sm text-lg text-neutral-600">El primer paso es una conversación de 30 minutos.</p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-opacity hover:opacity-80"
            >
              Cuéntanos tu idea
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
