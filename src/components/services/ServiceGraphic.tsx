// Un gráfico por servicio, hecho con la geometría del logo: círculos y líneas rectas.
// Cada trazo lleva data-draw para que ServiceStack lo dibuje al entrar la pantalla.

// El relleno toma el color del fondo para tapar las líneas que llegan a cada círculo
const S = { fill: "var(--g-bg, none)", stroke: "currentColor", strokeWidth: 6, strokeLinecap: "round" as const };

function Software() {
  // Arquitectura: capas de nodos conectadas
  const top = [80, 200, 320];
  const mid = [140, 260];
  return (
    <>
      {top.map((x) => mid.map((m) => <line key={`${x}-${m}`} data-draw x1={x} y1={90} x2={m} y2={200} {...S} strokeWidth={3} />))}
      {mid.map((m) => <line key={`b-${m}`} data-draw x1={m} y1={200} x2={200} y2={310} {...S} strokeWidth={3} />)}
      {top.map((x) => <circle key={x} data-draw cx={x} cy={90} r={26} {...S} />)}
      {mid.map((m) => <circle key={m} data-draw cx={m} cy={200} r={26} {...S} />)}
      <circle data-draw cx={200} cy={310} r={40} {...S} />
    </>
  );
}

function Ideas() {
  // De un punto a un producto: punto → línea → anillo
  return (
    <>
      <circle data-pop cx={60} cy={200} r={14} fill="currentColor" />
      <line data-draw x1={60} y1={200} x2={180} y2={200} {...S} />
      <circle data-draw cx={270} cy={200} r={90} {...S} strokeWidth={24} />
    </>
  );
}

function Movil() {
  // Teléfono con módulos dentro
  const cells = [0, 1].flatMap((c) => [0, 1, 2].map((r) => ({ cx: 165 + c * 70, cy: 135 + r * 70 })));
  return (
    <>
      <rect data-draw x={110} y={40} width={180} height={320} rx={36} {...S} />
      <line data-draw x1={175} y1={70} x2={225} y2={70} {...S} />
      {cells.map((c) => <circle key={`${c.cx}-${c.cy}`} data-draw cx={c.cx} cy={c.cy} r={22} {...S} />)}
      <circle data-draw cx={200} cy={325} r={10} {...S} />
    </>
  );
}

function Cloud() {
  // Nube hecha de anillos: se dibujan los cuatro y luego sus interiores (color de fondo)
  // tapan los cruces, dejando solo el contorno exterior. Abajo, la línea base y tres nodos.
  const puffs = [
    { cx: 120, cy: 170, r: 50 },
    { cx: 190, cy: 130, r: 70 },
    { cx: 262, cy: 155, r: 58 },
    { cx: 320, cy: 190, r: 34 },
  ];
  const nodes = [110, 200, 290];
  return (
    <>
      {puffs.map((p) => <circle key={p.cx} data-draw {...p} {...S} strokeWidth={12} fill="none" />)}
      {puffs.map((p) => <circle key={`m-${p.cx}`} cx={p.cx} cy={p.cy} r={p.r - 6} fill="var(--g-bg)" />)}
      {/* Corta la parte baja de los anillos para que la nube quede plana */}
      <rect x={60} y={193} width={300} height={40} fill="var(--g-bg)" />
      <line data-draw x1={74} y1={190} x2={354} y2={190} {...S} />
      {nodes.map((x) => <line key={`l-${x}`} data-draw x1={x} y1={190} x2={x} y2={290} {...S} strokeWidth={3} />)}
      {nodes.map((x) => <circle key={x} data-draw cx={x} cy={312} r={22} {...S} />)}
    </>
  );
}

function IA() {
  // Red neuronal: tres capas totalmente conectadas
  const layers = [
    [100, 200, 300],
    [70, 160, 240, 330],
    [150, 250],
  ];
  const xs = [70, 200, 330];
  return (
    <>
      {layers.slice(0, -1).map((layer, li) =>
        layer.map((y1) =>
          layers[li + 1].map((y2) => (
            <line key={`${li}-${y1}-${y2}`} data-draw x1={xs[li]} y1={y1} x2={xs[li + 1]} y2={y2} {...S} strokeWidth={2} />
          ))
        )
      )}
      {layers.map((layer, li) => layer.map((y) => <circle key={`${li}-${y}`} data-draw cx={xs[li]} cy={y} r={18} {...S} />))}
    </>
  );
}

function Staff() {
  // Tu equipo (anillos) + un ingeniero de BPF (círculo lleno) = un solo equipo conectado
  const top = [60, 140, 220];
  const bottom = [80, 160, 240];
  return (
    <>
      {/* Antes: tu equipo + BPF */}
      <line data-draw x1={60} y1={120} x2={220} y2={120} {...S} strokeWidth={3} />
      {top.map((x) => <circle key={x} data-draw cx={x} cy={120} r={26} {...S} />)}
      <line data-draw x1={268} y1={120} x2={302} y2={120} {...S} />
      <line data-draw x1={285} y1={103} x2={285} y2={137} {...S} />
      <circle data-pop cx={345} cy={120} r={29} fill="currentColor" />

      {/* Igual */}
      <line data-draw x1={175} y1={195} x2={225} y2={195} {...S} />
      <line data-draw x1={175} y1={213} x2={225} y2={213} {...S} />

      {/* Después: un solo equipo */}
      <line data-draw x1={80} y1={290} x2={320} y2={290} {...S} strokeWidth={3} />
      {bottom.map((x) => <circle key={x} data-draw cx={x} cy={290} r={26} {...S} />)}
      <circle data-pop cx={320} cy={290} r={29} fill="currentColor" />
    </>
  );
}

const graphics: Record<string, () => React.JSX.Element> = {
  software: Software,
  ideas: Ideas,
  movil: Movil,
  cloud: Cloud,
  ia: IA,
  staff: Staff,
};

export default function ServiceGraphic({ id, bg, className = "" }: { id: string; bg: string; className?: string }) {
  const Graphic = graphics[id];
  if (!Graphic) return null;
  return (
    <svg viewBox="0 0 400 400" className={className} style={{ ["--g-bg" as string]: bg }} aria-hidden="true">
      <Graphic />
    </svg>
  );
}
