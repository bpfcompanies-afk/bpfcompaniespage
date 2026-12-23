// Monograma BPF reconstruido como formas simples (3 anillos + la F),
// para poder animar cada pieza por separado.
// Proporciones tomadas de public/bpfcompanies.png (679×761).

type LogoProps = {
  className?: string;
  title?: string;
};

export const LOGO_VIEWBOX = "0 0 680 762";

export const logoParts = {
  ringTop: { cx: 145, cy: 232, r: 108 },
  ringBottom: { cx: 145, cy: 605, r: 108 },
  ringRight: { cx: 536, cy: 228, r: 108 },
  ringStroke: 72,
  stem: { x: 300, y: 4, width: 80, height: 758 },
  topBar: { x: 300, y: 4, width: 380, height: 72 },
  midBar: { x: 380, y: 381, width: 150, height: 74 },
} as const;

export default function Logo({ className, title = "BpfCompanies" }: LogoProps) {
  const p = logoParts;
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title}>
      <g fill="none" stroke="currentColor" strokeWidth={p.ringStroke}>
        <circle {...p.ringTop} />
        <circle {...p.ringBottom} />
        <circle {...p.ringRight} />
      </g>
      <g fill="currentColor">
        <rect {...p.stem} />
        <rect {...p.topBar} />
        <rect {...p.midBar} />
      </g>
    </svg>
  );
}
