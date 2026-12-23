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

// Pasos del diagrama final: los cuatro del proceso más el punto de llegada
const workflow = [
  ...process.map((step, i) => ({ label: String(i + 1), title: step.title, outputs: step.outputs })),
  { label: "●", title: "¿Empezamos?", outputs: [] as string[] },
];

const numeral =
  "block font-semibold leading-[0.8] tracking-[-0.06em] text-[clamp(4.5rem,18svh,15rem)] md:text-[clamp(6rem,24vh,15rem)] text-transparent [-webkit-text-stroke:1.5px_#0a0a0a]";

/**
 * "Cómo trabajamos" contado en horizontal: la sección se fija y el scroll
 * vertical desplaza los pasos de derecha a izquierda.
 */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-node]"), { attr: { "data-active": "true" } });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        const wrap = stage.current;
        if (!el || !wrap) return;
        const distance = () => el.scrollWidth - window.innerWidth;
        const zoomLength = () => window.innerHeight * 2;

        // Fase 1 + 2 fijadas: recorrido horizontal y luego la vista completa
        const pin = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance() + zoomLength()}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        // Fase 1: desplazamiento horizontal
        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        // Fase 2: la cámara se aleja hasta mostrar el flujo completo (del paso 1 al punto final).
        // Un punto X del track queda en pantalla en: x + escala * (X - distancia).
        // Posición de un elemento en coordenadas del track (independiente de x/scale aplicados)
        const trackX = (node: Element, edge: "left" | "right") => {
          const k = Number(gsap.getProperty(wrap, "scaleX")) || 1;
          return (node.getBoundingClientRect()[edge] - el.getBoundingClientRect().left) / k;
        };
        const firstStep = () => trackX(q("[data-panel]")[0], "left");
        // Borde derecho de la vista: el final del título "¿Empezamos?"
        const lastEdge = () => trackX(q("[data-end-title]")[0], "right") + 24;
        const fitScale = () => (window.innerWidth * 0.9) / (lastEdge() - firstStep());
        const fitX = () => fitScale() * (distance() - firstStep()) + window.innerWidth * 0.05;

        gsap
          .timeline({
            scrollTrigger: {
              // Posiciones absolutas a partir del pin: si se usa la sección como trigger,
              // ScrollTrigger le suma el espacio del propio pin y la fase arrancaría tarde.
              start: () => pin.start + distance(),
              end: () => pin.start + distance() + zoomLength(),
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          })
          .to(wrap, { scale: fitScale, x: fitX, transformOrigin: "0% 50%", ease: "power2.inOut", duration: 1 }, 0)
          .to(q("[data-intro], [data-detail], [data-num]"), { autoAlpha: 0, duration: 0.4 }, 0)
          .fromTo(q("[data-overview]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.6)
          // Al terminar el alejamiento, el track da paso al diagrama nítido en la misma posición
          .to(wrap, { autoAlpha: 0, duration: 0.2 }, 0.95)
          .fromTo(q("[data-diagram]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.95)
          .fromTo(q("[data-ov-node]"), { scale: () => fitScale() }, { scale: 1, ease: "back.out(2)", duration: 0.3, stagger: 0.04 }, 0.95)
          .fromTo(q("[data-ov-text]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04 }, 1.05)
          .to({}, { duration: 0.3 });

        // Coloca cada paso del diagrama exactamente donde queda su círculo al final del alejamiento
        const layoutDiagram = () => {
          const k = fitScale();
          const x0 = fitX();
          const kc = Number(gsap.getProperty(wrap, "scaleY")) || 1;
          const h = wrap.offsetHeight;
          const top = wrap.getBoundingClientRect().top;
          const nodes = q("[data-node]") as HTMLElement[];
          const points = nodes.map((n) => {
            const r = n.getBoundingClientRect();
            const y = (r.top + r.height / 2 - top - h / 2) / kc + h / 2;
            return {
              x: x0 + k * (trackX(n, "left") + n.offsetWidth / 2 - distance()),
              y: h / 2 + k * (y - h / 2),
            };
          });
          const gap = points.length > 1 ? points[1].x - points[0].x : 240;
          q("[data-ov-step]").forEach((item: Element, i: number) => {
            const pt = points[i];
            if (pt) gsap.set(item, { left: pt.x - 24, top: pt.y - 24, width: Math.max(gap - 24, 120) });
          });
          const first = points[0];
          const last = points[points.length - 1];
          if (first && last) {
            gsap.set(q("[data-ov-line]"), { left: first.x, top: first.y - 1.5, width: last.x - first.x });
          }
        };
        layoutDiagram();
        ScrollTrigger.addEventListener("refresh", layoutDiagram);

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

        return () => ScrollTrigger.removeEventListener("refresh", layoutDiagram);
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
      <div ref={stage} className="h-full motion-reduce:h-auto">
      <div
        ref={track}
        className="flex h-full w-max items-stretch pt-20 motion-reduce:w-full motion-reduce:flex-col motion-reduce:pt-0"
      >
        {/* Intro */}
        <div data-intro className="flex w-[85vw] shrink-0 flex-col justify-center px-5 sm:px-8 md:w-[58vw] md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] motion-reduce:w-full motion-reduce:py-24">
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
            className="grid w-[85vw] shrink-0 grid-rows-[minmax(0,2fr)_auto_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] md:w-[55vw] motion-reduce:w-full motion-reduce:py-12"
          >
            <div className="self-end overflow-hidden px-5 sm:px-8" aria-hidden="true">
              <span data-num className={numeral}>0{i + 1}</span>
            </div>
            <div className="my-5 md:my-8">
              <Rail label={String(i + 1)} />
            </div>
            <div data-content className="max-w-md self-start px-5 sm:px-8">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">{step.title}</h3>
              <p data-detail className="mt-3 text-base text-neutral-600 md:mt-4 md:text-lg">{step.text}</p>
              <ul data-detail className="mt-4 flex flex-wrap gap-2 md:mt-6">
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
          className="grid w-[85vw] shrink-0 grid-rows-[minmax(0,2fr)_auto_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] md:w-[62vw] motion-reduce:w-full motion-reduce:py-12"
        >
          <div className="self-end px-5 sm:px-8" aria-hidden="true">
            <span className={`${numeral} opacity-0`}>00</span>
          </div>
          <div className="my-5 md:my-8">
            <Rail label="●" last />
          </div>
          <div data-content className="self-start px-5 sm:px-8">
            <h3 data-end-title className="inline-block text-2xl font-semibold tracking-tight sm:text-3xl md:text-5xl">¿Empezamos?</h3>
            <p data-detail className="mt-4 max-w-sm text-lg text-neutral-600">El primer paso es una conversación de 30 minutos.</p>
            <Link
              data-detail
              href="/contact"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-opacity hover:opacity-80"
            >
              Cuéntanos tu idea
            </Link>
          </div>
        </article>
      </div>
      </div>

      {/* Vista final: el flujo completo */}
      {/* Diagrama final (escritorio): se posiciona por JS sobre los círculos del track */}
      <div
        data-diagram
        aria-hidden="true"
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none absolute inset-0 hidden md:block motion-reduce:hidden"
      >
        <span data-ov-line className="absolute h-[3px] bg-ink" />
        {workflow.map((step) => (
          <div key={step.title} data-ov-step className="absolute">
            <span
              data-ov-node
              className="flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-ink bg-ink font-mono text-xs font-bold text-paper"
            >
              {step.label}
            </span>
            <div data-ov-text className="mt-6">
              <p className="text-xl font-semibold leading-tight tracking-tight lg:text-2xl">{step.title}</p>
              {step.outputs.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {step.outputs.map((o) => (
                    <li key={o} className="rounded-full border border-neutral-400 px-2.5 py-0.5 font-mono text-[11px]">
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        data-overview
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-5 pt-28 pb-10 sm:px-8 motion-reduce:hidden"
      >
        <div>
          <p className="eyebrow mb-4 text-neutral-500">El recorrido completo</p>
          <p className="max-w-2xl text-3xl font-semibold leading-[1] tracking-[-0.03em] text-balance md:text-5xl">
            De un punto a un producto, en cuatro pasos.
          </p>
        </div>
        {/* Diagrama final (móvil): la misma línea, en vertical */}
        <ol className="relative space-y-5 md:hidden">
          <span className="absolute top-4 bottom-4 left-[15px] w-[3px] bg-ink" aria-hidden="true" />
          {workflow.map((step) => (
            <li key={step.title} className="relative flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-bold text-paper">
                {step.label}
              </span>
              <div className="pt-1">
                <p className="text-lg font-semibold leading-tight tracking-tight">{step.title}</p>
                {step.outputs.length > 0 && (
                  <p className="mt-1 font-mono text-[11px] text-neutral-500">{step.outputs.join(" · ")}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="hidden font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 md:block">
            NDA desde el día uno · Entregas cada 2 semanas · Soporte incluido
          </p>
          <Link
            href="/contact"
            className="pointer-events-auto self-start rounded-full bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-opacity hover:opacity-80"
          >
            Cuéntanos tu idea
          </Link>
        </div>
      </div>
    </section>
  );
}
