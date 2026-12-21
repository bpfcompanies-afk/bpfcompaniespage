"use client";

import { useEffect, useState } from "react";

type Props = { items: { id: string; title: string }[] };

/** Índice fijo que resalta el servicio visible en pantalla. */
export default function ServiceIndex({ items }: Props) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Servicios" className="sticky top-28">
      <ol className="space-y-3">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`flex items-baseline gap-4 transition-colors ${isActive ? "text-ink" : "text-neutral-400 hover:text-ink"}`}
              >
                <span className="font-mono text-xs">0{i + 1}</span>
                <span className="text-lg font-medium">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
