type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** "dark" cuando la sección tiene fondo negro */
  tone?: "light" | "dark";
};

export default function SectionHeader({ eyebrow, title, intro, tone = "light" }: Props) {
  return (
    <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12" data-reveal>
      <p className="eyebrow text-neutral-500 md:col-span-4">{eyebrow}</p>
      <div className="md:col-span-8">
        <h2 className="text-4xl font-semibold leading-[1] tracking-[-0.03em] text-balance md:text-6xl">{title}</h2>
        {intro && (
          <p className={`mt-6 max-w-xl text-lg ${tone === "dark" ? "text-neutral-400" : "text-neutral-600"}`}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
