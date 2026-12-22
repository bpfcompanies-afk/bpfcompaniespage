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
      <circle cx={60} cy={200} r={14} fill="currentColor" />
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
  // Una nube (un solo contorno) que despliega hacia tres servidores
  return (
    <>
      <path
        data-draw
        d="M 95 220 A 48 48 0 0 1 128 140 A 72 72 0 0 1 266 132 A 55 55 0 0 1 305 220 Z"
        {...S}
        strokeLinejoin="round"
      />
      {[110, 200, 290].map((x) => (
        <g key={x}>
          <line data-draw x1={x} y1={220} x2={x} y2={268} {...S} strokeWidth={3} />
          <rect data-draw x={x - 36} y={268} width={72} height={56} rx={10} {...S} />
          <line data-draw x1={x - 20} y1={296} x2={x + 4} y2={296} {...S} strokeWidth={4} />
          <circle cx={x + 19} cy={296} r={6} fill="currentColor" />
        </g>
      ))}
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

// Persona: cabeza (círculo) y hombros (medio círculo)
function Person({ x, y, filled }: { x: number; y: number; filled: boolean }) {
  const fill = filled ? "currentColor" : "var(--g-bg, none)";
  return (
    <g>
      <circle data-draw cx={x} cy={y} r={20} {...S} strokeWidth={5} fill={fill} />
      <path data-draw d={`M ${x - 34} ${y + 72} A 34 34 0 0 1 ${x + 34} ${y + 72} Z`} {...S} strokeWidth={5} fill={fill} />
    </g>
  );
}

function Staff() {
  // Un solo equipo: tus personas (rellenas) y los ingenieros de BPF que se suman (contorno)
  const mono = { fontFamily: "var(--font-geist-mono), monospace", fontSize: 13, letterSpacing: 3, fill: "currentColor" };
  return (
    <>
      <rect data-draw x={20} y={120} width={360} height={150} rx={24} {...S} fill="none" strokeWidth={3} />
      {[70, 150, 230].map((x) => <Person key={x} x={x} y={165} filled />)}
      <Person x={320} y={165} filled={false} />
      {/* El que llega: entra al equipo desde arriba */}
      <line x1={320} y1={40} x2={320} y2={112} {...S} strokeWidth={3} strokeDasharray="2 10" />
      <text x={150} y={312} textAnchor="middle" {...mono} stroke="none">TU EQUIPO</text>
      <text x={320} y={312} textAnchor="middle" {...mono} stroke="none">+ BPF</text>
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
