type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  /** Contenido opcional a la derecha (gráfico o logo). */
  aside?: React.ReactNode;
};

/** Cabecera negra de las páginas internas. */
export default function PageHero({ eyebrow, title, intro, children, aside }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 grid-lines text-white opacity-[0.035]" />
      <div
        className={`relative mx-auto max-w-7xl px-5 pt-40 pb-20 sm:px-8 md:pt-52 md:pb-28 ${
          aside ? "md:grid md:grid-cols-12 md:items-center md:gap-8" : ""
        }`}
      >
        <div className={aside ? "md:col-span-7" : undefined}>
          <p className="eyebrow mb-8 text-neutral-500">{eyebrow}</p>
          <h1 className="max-w-5xl text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance">
            {title}
          </h1>
          {intro && <p className="mt-8 max-w-xl text-lg text-neutral-400 md:text-xl">{intro}</p>}
          {children}
        </div>
        {aside && <div className="mt-16 md:col-span-5 md:mt-0">{aside}</div>}
      </div>
    </section>
  );
}
