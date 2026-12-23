"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { redactedProjects } from "../../config/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Convierte "Plataforma de [conciliación]" en texto con barras de censura.
function RedactedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="mx-0.5 inline-block select-none bg-ink align-middle text-transparent" aria-label="información confidencial">
            {part.slice(1, -1).replace(/./g, "█")}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function CardFront({ index, industry, text }: { index: number; industry: string; text: string }) {
  return (
    <>
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
        <span>Exp. {String(index + 1).padStart(3, "0")}</span>
        <span>{industry}</span>
      </div>
      <p className="mt-5 text-base leading-snug font-semibold tracking-tight md:mt-6 md:text-xl">
        <RedactedText text={text} />
      </p>
      <span className="mt-auto self-start border-2 border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] -rotate-3">
        Bajo NDA
      </span>
    </>
  );
}

const TILT = 12; // grados: la cámara mira el anillo desde abajo

/**
 * Anillo 3D de expedientes censurados que gira solo; el scroll lo acelera.
 * La cámara está por debajo del anillo: las tarjetas cercanas quedan arriba
 * y las del fondo, más abajo y desenfocadas.
 */
export default function RedactedCarousel() {
  const stage = useRef<HTMLDivElement>(null);
  const spinner = useRef<HTMLDivElement>(null);
  const push = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ring = spinner.current;
        const el = stage.current;
        if (!ring || !el) return;
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
        const step = 360 / cards.length;

        // Radio según el ancho de tarjeta para que el anillo quede cerrado sin superponerse
        const layout = () => {
          const w = cards[0].offsetWidth;
          const radius = (w / 2 / Math.tan(Math.PI / cards.length)) * 1.3;
          cards.forEach((card, i) => {
            card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
          });
          // El centro del anillo va hacia el fondo: la tarjeta de adelante queda a escala 1
          if (push.current) push.current.style.transform = `translateZ(${-radius}px)`;
        };
        layout();
        window.addEventListener("resize", layout);

        let angle = 0;
        let boost = 0;
        let speedFactor = 1;
        const baseSpeed = 9; // grados por segundo

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            boost = gsap.utils.clamp(-120, 120, self.getVelocity() / 12);
          },
        });

        const tick = (_time: number, delta: number) => {
          if (!st.isActive) return;
          const dt = delta / 1000;
          boost *= 0.94;
          angle -= (baseSpeed * speedFactor + boost) * dt;
          ring.style.transform = `rotateY(${angle}deg)`;
          // Profundidad: las tarjetas del fondo se atenúan y desenfocan
          cards.forEach((card, i) => {
            const front = Math.cos(((i * step + angle) * Math.PI) / 180); // 1 adelante, -1 atrás
            const depth = (1 - front) / 2;
            // Se aplica a cada cara: opacity/filter en la tarjeta aplanaría su 3D
            const opacity = String(1 - depth * 0.55);
            const filter = depth > 0.05 ? `blur(${(depth * 5).toFixed(1)}px)` : "none";
            for (const face of card.children as HTMLCollectionOf<HTMLElement>) {
              face.style.opacity = opacity;
              face.style.filter = filter;
            }
          });
        };
        gsap.ticker.add(tick);
        tick(0, 0);

        const slow = () => gsap.to({ v: speedFactor }, { v: 0.15, duration: 0.6, onUpdate() { speedFactor = this.targets()[0].v; } });
        const resume = () => gsap.to({ v: speedFactor }, { v: 1, duration: 0.8, onUpdate() { speedFactor = this.targets()[0].v; } });
        el.addEventListener("pointerenter", slow);
        el.addEventListener("pointerleave", resume);

        return () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("resize", layout);
          el.removeEventListener("pointerenter", slow);
          el.removeEventListener("pointerleave", resume);
        };
      });
    },
    { scope: stage }
  );

  return (
    <>
      {/* Anillo 3D */}
      <div
        ref={stage}
        className="relative h-[360px] [perspective:1000px] md:h-[520px] md:[perspective:1600px] motion-reduce:hidden"
        aria-label="Proyectos bajo confidencialidad"
        role="region"
      >
        <div ref={push} className="absolute inset-0 [transform-style:preserve-3d]">
        <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `rotateX(${TILT}deg)` }}>
          <div ref={spinner} className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]">
            {redactedProjects.map((p, i) => (
              <div
                key={i}
                data-card
                className="absolute -top-[110px] -left-[80px] h-[220px] w-[160px] [transform-style:preserve-3d] md:-top-[160px] md:-left-[120px] md:h-[320px] md:w-[240px]"
              >
                {/* Frente */}
                <article className="absolute inset-0 flex flex-col bg-paper p-4 text-ink [backface-visibility:hidden] md:p-6">
                  <CardFront index={i} industry={p.industry} text={p.text} />
                </article>
                {/* Reverso: el expediente cerrado */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center border border-neutral-500 bg-neutral-800 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                >
                  <span className="border-2 border-neutral-300 px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.25em] text-neutral-200 -rotate-6">
                    Confidencial
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Sin animaciones: cuadrícula estática */}
      <ul className="hidden gap-5 md:grid-cols-2 lg:grid-cols-3 motion-reduce:grid">
        {redactedProjects.map((p, i) => (
          <li key={i} className="flex min-h-64 flex-col bg-paper p-7 text-ink">
            <CardFront index={i} industry={p.industry} text={p.text} />
          </li>
        ))}
      </ul>
    </>
  );
}
