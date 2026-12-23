"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Número que cuenta desde `from` hasta `value` cuando entra en pantalla.
 * El HTML inicial ya trae el valor final (sin JS, lectores de pantalla y SEO lo ven completo).
 */
export default function CountUp({ value, from = 0, prefix = "", suffix = "", duration = 1.6, className = "" }: Props) {
  const el = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const node = el.current;
        if (!node) return;
        const counter = { v: from };
        const render = () => {
          node.textContent = `${prefix}${Math.round(counter.v)}${suffix}`;
        };
        render();
        gsap.to(counter, {
          v: value,
          duration,
          ease: "power3.out",
          onUpdate: render,
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
        });
        return () => {
          node.textContent = `${prefix}${value}${suffix}`;
        };
      });
    },
    { scope: el }
  );

  return (
    <span ref={el} className={`tabular-nums ${className}`}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
