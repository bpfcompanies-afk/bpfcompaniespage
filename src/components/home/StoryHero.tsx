"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { LOGO_VIEWBOX, logoParts as p } from "../Logo";
import { site } from "../../config/site";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

const chapters = [
  {
    tag: "00 — El problema",
    title: "Tu idea lleva meses esperando.",
    text: "En una libreta, en un Excel, en una reunión que se aplazó. Sin equipo, sin tiempo, sin saber por dónde empezar.",
  },
  {
    tag: "01 — La idea",
    title: "Todo empieza con un punto.",
    text: "Nos sentamos contigo a entender el problema real, no solo el que está en el brief.",
  },
  {
    tag: "02 — La forma",
    title: "Le damos estructura.",
    text: "Arquitectura, alcance y prototipos. Decidimos qué construir primero y qué puede esperar.",
  },
  {
    tag: "03 — El código",
    title: "La convertimos en software.",
    text: "Sprints de dos semanas con avances que puedes ver y probar. Sin cajas negras.",
  },
  {
    tag: "04 — Producción",
    title: "La llevamos al mundo.",
    text: "Despliegue seguro, monitoreo y soporte. Tu producto en manos de usuarios reales.",
  },
  {
    tag: "05 — Escala",
    title: "Y la hacemos crecer.",
    text: "",
  },
];

const codeLines = [
  "const idea = new Producto({",
  '  usuarios: "reales",',
  '  entregas: "cada 2 semanas",',
  "});",
  "await idea.lanzar();",
];

// Guías de wireframe (en coordenadas del logo)
const guides = [
  "M -120 232 H 800",
  "M -120 605 H 800",
  "M -120 418 H 800",
  "M 145 -80 V 840",
  "M 340 -80 V 840",
  "M 536 -80 V 840",
];

const hidden = { opacity: 0, visibility: "hidden" as const };

// Anillo como trazo explícito: empieza en las 12 y avanza en sentido horario
// (sweep-flag = 1), para que el barrido siempre vaya a favor de las manecillas.
const ringPath = ({ cx, cy, r }: { cx: number; cy: number; r: number }) =>
  `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r}`;

const rings = [
  { id: "top", ...p.ringTop },
  { id: "right", ...p.ringRight },
  { id: "bottom", ...p.ringBottom },
] as const;

export default function StoryHero() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const captions = q("[data-caption]");
      const mm = gsap.matchMedia();

      // Versión estática: sin pin ni scrub, estado final directo.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(captions, { autoAlpha: 0 });
        gsap.set(captions[captions.length - 1], { autoAlpha: 1 });
        gsap.set(q("[data-ring]"), { autoAlpha: 0 });
        gsap.set(q("[data-ring-solid]"), { autoAlpha: 1 });
        gsap.set(q("[data-fill]"), { opacity: 1 });
        gsap.set(q("[data-outline], [data-guide], [data-dot], [data-code], [data-frame], [data-hint]"), { autoAlpha: 0 });
        gsap.set(q("[data-progress]"), { scaleX: 1 });
        if (counter.current) counter.current.textContent = "05";
      });

      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };
          const last = chapters.length - 1;

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: desktop ? "+=550%" : "+=420%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(last, Math.floor(self.progress * (last + 0.999)));
                if (counter.current) counter.current.textContent = `0${idx}`;
              },
            },
          });

          // Anillos sin dibujar; el barrido los revela
          gsap.set(q("[data-ring]"), { drawSVG: "0% 0%", autoAlpha: 1 });

          // Barrido horario de un anillo; al cerrarlo se cambia por el círculo sólido (sin costura)
          const sweep = (id: string, at: string, duration: number) => {
            tl.fromTo(q(`[data-ring='${id}']`), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration, ease: "power1.inOut" }, at)
              .set(q(`[data-ring-solid='${id}']`), { autoAlpha: 1 }, ">")
              .set(q(`[data-ring='${id}']`), { autoAlpha: 0 }, "<");
          };

          const swap = (from: number, to: number, at: string) => {
            tl.to(captions[from], { autoAlpha: 0, y: -40, duration: 0.5 }, at).fromTo(
              captions[to],
              { autoAlpha: 0, y: 40 },
              { autoAlpha: 1, y: 0, duration: 0.5 },
              ">-0.1"
            );
          };

          tl.to(q("[data-progress]"), { scaleX: 1, ease: "none", duration: 10 }, 0);

          // 00 → 01: aparece el punto y se convierte en el primer anillo
          tl.addLabel("c1", 0.4);
          tl.to(q("[data-hint]"), { autoAlpha: 0, duration: 0.3 }, "c1");
          swap(0, 1, "c1");
          tl.fromTo(q("[data-dot]"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, autoAlpha: 1, duration: 0.4 }, "c1+=0.2")
            .to(q("[data-dot]"), { scale: 0, autoAlpha: 0, duration: 0.4 }, "c1+=1");
          sweep("top", "c1+=0.6", 0.9);

          // 01 → 02: guías y contornos de la F
          tl.addLabel("c2", 2.2);
          swap(1, 2, "c2");
          tl.fromTo(q("[data-guide]"), { drawSVG: "0% 0%", autoAlpha: 1 }, { drawSVG: "0% 100%", autoAlpha: 1, duration: 0.8, stagger: 0.08 }, "c2")
            .fromTo(q("[data-outline]"), { drawSVG: "0% 0%", autoAlpha: 1 }, { drawSVG: "0% 100%", autoAlpha: 1, duration: 0.9, stagger: 0.15 }, "c2+=0.3");

          // 02 → 03: el código se escribe y la F se vuelve sólida
          tl.addLabel("c3", 4);
          swap(2, 3, "c3");
          tl.to(q("[data-code]"), { autoAlpha: 1, duration: 0.2 }, "c3")
            .fromTo(q("[data-code-line]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.4, stagger: 0.18, ease: "steps(14)" }, "c3+=0.1")
            .to(q("[data-fill]"), { opacity: 1, duration: 0.6, stagger: 0.1 }, "c3+=0.6")
            .to(q("[data-outline]"), { autoAlpha: 0, duration: 0.4 }, "c3+=1");

          // 03 → 04: los otros anillos y la ventana de producción
          tl.addLabel("c4", 5.8);
          swap(3, 4, "c4");
          tl.to(q("[data-code]"), { autoAlpha: 0, x: -20, duration: 0.4 }, "c4")
            .to(q("[data-guide]"), { autoAlpha: 0, duration: 0.5 }, "c4")
            .fromTo(q("[data-frame]"), { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, "c4+=0.4");
          sweep("right", "c4+=0.2", 0.8);
          sweep("bottom", "c4+=0.5", 0.8);

          // 04 → 05: el monograma completo, cifras y CTA
          tl.addLabel("c5", 7.8);
          swap(4, 5, "c5");
          tl.to(q("[data-frame]"), { autoAlpha: 0, scale: 1.05, duration: 0.5 }, "c5")
            .to(q("[data-figure]"), { scale: desktop ? 1.08 : 1, duration: 0.8 }, "c5")
            .fromTo(q("[data-stat]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.4 }, "c5+=0.4");

          tl.to({}, { duration: 0.6 }); // respiro antes de soltar el pin
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-label="De una idea a un producto" className="relative h-svh overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 grid-lines text-white opacity-[0.035]" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pt-24 pb-16 sm:px-8 md:grid md:grid-cols-12 md:items-center md:gap-8 md:pt-20">
        {/* Figura: el logo se arma pieza por pieza */}
        <div className="relative order-1 mx-auto flex h-[24svh] w-full items-center justify-center md:order-2 md:col-span-5 md:h-auto">
          <div data-figure className="relative aspect-[680/762] h-full md:h-auto md:w-full md:max-w-[400px]">
            <div
              data-frame
              style={hidden}
              className="absolute -inset-[14%] border border-neutral-700"
            >
              <div className="flex items-center justify-between border-b border-neutral-700 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                <span className="flex gap-1.5">
                  <i className="h-2 w-2 rounded-full border border-neutral-500" />
                  <i className="h-2 w-2 rounded-full border border-neutral-500" />
                  <i className="h-2 w-2 rounded-full border border-neutral-500" />
                </span>
                <span>tu-idea.app</span>
                <span className="flex items-center gap-1.5 text-paper">
                  <i className="h-1.5 w-1.5 rounded-full bg-paper" /> En línea
                </span>
              </div>
            </div>

            <svg viewBox={LOGO_VIEWBOX} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <g stroke="currentColor" strokeWidth={1.5} fill="none" className="text-neutral-700">
                {guides.map((d) => (
                  <path key={d} d={d} data-guide style={hidden} />
                ))}
              </g>

              <circle data-dot cx={p.ringTop.cx} cy={p.ringTop.cy} r={22} fill="currentColor" style={hidden} />

              <g fill="none" stroke="currentColor" strokeWidth={p.ringStroke}>
                {rings.map(({ id, cx, cy, r }) => (
                  <g key={id}>
                    <path data-ring={id} d={ringPath({ cx, cy, r })} style={hidden} />
                    <circle data-ring-solid={id} cx={cx} cy={cy} r={r} style={hidden} />
                  </g>
                ))}
              </g>

              <g fill="none" stroke="currentColor" strokeWidth={3}>
                {[p.stem, p.topBar, p.midBar].map((r, i) => (
                  <rect key={i} {...r} data-outline style={hidden} />
                ))}
              </g>
              <g fill="currentColor">
                {[p.stem, p.topBar, p.midBar].map((r, i) => (
                  <rect key={i} {...r} data-fill opacity={0} />
                ))}
              </g>
            </svg>

            <pre
              data-code
              style={hidden}
              className="absolute -bottom-4 -left-6 border border-neutral-700 bg-ink px-4 py-3 font-mono text-[10px] leading-relaxed text-neutral-300 sm:text-xs md:-bottom-8 md:-left-24"
            >
              {codeLines.map((line) => (
                <span key={line} data-code-line className="block whitespace-pre">
                  {line}
                </span>
              ))}
            </pre>
          </div>
        </div>

        {/* Textos por capítulo, apilados en la misma celda */}
        <div className="order-2 mt-auto grid md:order-1 md:col-span-7 md:mt-0">
          {chapters.map((c, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div key={c.tag} data-caption style={i === 0 ? undefined : hidden} className="[grid-area:1/1]">
                <p className="eyebrow mb-5 text-neutral-500">{c.tag}</p>
                <Heading className="text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance">
                  {c.title}
                  {i === 0 && <span className="cursor-blink ml-1 inline-block w-[0.08em] bg-paper align-baseline">&nbsp;</span>}
                </Heading>
                {c.text && <p className="mt-6 max-w-md text-base text-neutral-400 md:text-lg">{c.text}</p>}

                {i === chapters.length - 1 && (
                  <div className="mt-8">
                    <dl className="flex flex-wrap gap-x-8 gap-y-4 md:gap-x-10">
                      {[
                        [`+${site.projects}`, "proyectos entregados"],
                        [String(site.since), "construyendo desde"],
                        [String(site.industries.length), "industrias"],
                      ].map(([value, label]) => (
                        <div key={label} data-stat>
                          <dt className="sr-only">{label}</dt>
                          <dd className="text-3xl font-semibold tracking-tight md:text-5xl">{value}</dd>
                          <dd className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">{label}</dd>
                        </div>
                      ))}
                    </dl>
                    <div data-stat className="mt-6 flex flex-wrap gap-3 md:mt-8">
                      <Link href="#contacto" className="rounded-full bg-paper px-5 py-3 md:px-7 md:py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-opacity hover:opacity-80">
                        Cuéntanos tu idea
                      </Link>
                      <Link href="#caminos" className="rounded-full border border-neutral-600 px-5 py-3 md:px-7 md:py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-paper">
                        Elige tu camino
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Progreso */}
      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-center gap-4 pl-5 pr-24 pb-6 font-mono text-[11px] tracking-[0.2em] text-neutral-500 sm:pl-8 md:pr-8">
        <span><span ref={counter}>00</span> / 05</span>
        <span className="relative h-px flex-1 bg-neutral-800">
          <span data-progress className="absolute inset-0 origin-left scale-x-0 bg-paper" />
        </span>
        <span data-hint className="hidden uppercase md:inline">Desliza ↓</span>
      </div>
    </section>
  );
}
