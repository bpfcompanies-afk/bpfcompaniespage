"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Órbitas con la geometría del logo de BPF: anillos (algunos punteados) y puntos que giran
const orbits = [
  { r: 175, w: 1.5, dash: "4 12", duration: 40, dir: 1, dot: 6 },
  { r: 215, w: 1, dash: undefined, duration: 60, dir: -1, dot: 9 },
  { r: 250, w: 1.5, dash: "2 18", duration: 80, dir: 1, dot: 0 },
];

/** Logo de GEMA con órbitas girando alrededor, para el hero de /gema. */
export default function GemaMark() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // El origen va antes del tween: si se pasa solo en el "to", el estado inicial escala desde la esquina
        gsap.set(q("[data-orbit]"), { svgOrigin: "300 300" });
        gsap
          .timeline()
          .fromTo(q("[data-orbit]"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.15, ease: "power3.out" })
          .fromTo(q("[data-mark]"), { scale: 0.7, autoAlpha: 0, y: 30 }, { scale: 1, autoAlpha: 1, y: 0, duration: 1, ease: "back.out(1.6)" }, 0.2);

        q("[data-spin]").forEach((el: Element) => {
          const dir = Number((el as HTMLElement).dataset.spin);
          gsap.to(el, { rotation: 360 * dir, svgOrigin: "300 300", duration: Number((el as HTMLElement).dataset.duration), ease: "none", repeat: -1 });
        });

        // Flota suavemente
        gsap.to(q("[data-float]"), { y: -14, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative mx-auto aspect-square w-full max-w-[280px] md:max-w-[460px]" aria-hidden="true">
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full text-neutral-600">
        {orbits.map((o) => (
          <g key={o.r} data-orbit>
            <g data-spin={o.dir} data-duration={o.duration}>
              <circle cx={300} cy={300} r={o.r} fill="none" stroke="currentColor" strokeWidth={o.w} strokeDasharray={o.dash} />
              {o.dot > 0 && <circle cx={300} cy={300 - o.r} r={o.dot} fill="#fafaf9" />}
            </g>
          </g>
        ))}
      </svg>
      <div data-float className="absolute inset-0 flex items-center justify-center">
        <div data-mark className="w-[42%]">
          <Image src="/gema-icon.png" alt="" width={603} height={842} priority className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
