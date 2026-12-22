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
  // Nube de anillos que despliega hacia tres nodos
  return (
    <>
      <circle data-draw cx={150} cy={150} r={60} {...S} />
      <circle data-draw cx={240} cy={130} r={75} {...S} />
      <circle data-draw cx={300} cy={180} r={45} {...S} />
      <line data-draw x1={90} y1={215} x2={330} y2={215} {...S} />
      {[120, 200, 280].map((x) => (
        <g key={x}>
          <line data-draw x1={x} y1={215} x2={x} y2={300} {...S} strokeWidth={3} />
          <circle data-draw cx={x} cy={325} r={22} {...S} />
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

function Staff() {
  // Tu equipo (anillo) y los ingenieros que se suman a él
  const members = [0, 72, 144, 216].map((deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return { cx: 180 + Math.cos(a) * 110, cy: 210 + Math.sin(a) * 110 };
  });
  return (
    <>
      <circle data-draw cx={180} cy={210} r={110} {...S} strokeWidth={3} />
      {members.map((m) => <circle key={`${m.cx}`} cx={m.cx} cy={m.cy} r={24} fill="currentColor" />)}
      <line data-draw x1={360} y1={60} x2={300} y2={120} {...S} />
      <circle data-draw cx={278} cy={143} r={24} {...S} />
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
