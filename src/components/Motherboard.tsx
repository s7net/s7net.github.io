import { Fragment, type CSSProperties, type ReactNode } from "react";

// The board is drawn in millimetres: x runs down to the right, y down to the left, z up.
const SCALE = 1.2;
const TURN = Math.SQRT1_2 * SCALE;
const FLAT = 0.62;
const TALL = Math.sqrt(1 - FLAT * FLAT) * SCALE;
const OX = 437;
const OY = 128;

const at = (x: number, y: number, z = 0) => [OX + (x - y) * TURN, OY + (x + y) * TURN * FLAT - z * TALL];
const poly = (...points: number[][]) => points.map(([x, y, z]) => at(x, y, z).map((n) => n.toFixed(1)).join()).join(" ");

// Groups whose children are drawn flat on one side of a part, in millimetres.
const plane = (a: number, b: number, c: number, d: number, origin: number[]) =>
  `matrix(${[a, b, c, d, ...origin].map((n) => n.toFixed(4)).join(" ")})`;
type Side = { x: number; y: number; z?: number; children: ReactNode };
const Top = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, TURN * FLAT, -TURN, TURN * FLAT, at(x, y, z))}>{children}</g>;
/** Faces down-left. Starts at its upper left corner. */
const Left = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, TURN * FLAT, 0, TALL, at(x, y, z))}>{children}</g>;
/** Faces down-right. Starts at its upper left corner. */
const Right = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, -TURN * FLAT, 0, TALL, at(x, y, z))}>{children}</g>;

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: string };
const Box = ({ x, y, z = 0, w, d, h, tone = "" }: BoxProps) => (
  <g className={`solid ${tone}`}>
    <polygon className="face-left" points={poly([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} />
    <polygon className="face-right" points={poly([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} />
    <polygon className="face-top" points={poly([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
  </g>
);

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const rows = (n: number, step: number, line: (offset: number) => string) => range(n).map((i) => line(i * step)).join("");

const Fan = ({ r, blades = 9 }: { r: number; blades?: number }) => (
  <>
    <circle r={r} className="glow fill-background" />
    <g className="anim fan">
      {range(blades).map((i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / blades})`}
          d={`M${r * 0.3} 0C${r * 0.5} ${-r * 0.28} ${r * 0.8} ${-r * 0.3} ${r * 0.93} ${-r * 0.12}C${r * 0.8} ${r * 0.02} ${r * 0.55} ${r * 0.12} ${r * 0.27} ${r * 0.16}Z`}
          className="fill-foreground/15"
        />
      ))}
      <circle r={r * 0.32} className="fill-secondary" />
      <circle r={r * 0.12} />
    </g>
  </>
);

/* ---------- parts, listed from the back of the board to the front ---------- */

const traces = [
  ...range(9).map((i) => `M${82 + i * 0.6} ${178 + i * 7}H96`), // memory to CPU
  ...range(6).map((i) => `M${128 + i * 4} 184V${172 - i * 3}L${118 + i * 12} ${162 - i * 3}V108`), // CPU to graphics card
  ...range(5).map((i) => `M${100 + i * 4} 184V${166 - i * 3}L${84 - i * 4} ${150 - i * 3}V${76 - i * 2}`), // CPU to chipset
  ...range(5).map((i) => `M80 ${38 + i * 6}H${96 + i * 3}L${110 + i * 3} ${24 + i * 6}H204`), // chipset to slots
  ...range(4).map((i) => `M34 ${42 + i * 7}H12`),
];

const BoardBase = () => (
  <>
    <Box x={0} y={0} z={-5} w={244} d={305} h={5} tone="pcb" />
    <Top x={0} y={0}>
      <rect x="4" y="4" width="236" height="297" rx="2" className="stroke-foreground/15" />
      {[[10, 10], [10, 150], [10, 295], [156, 10], [156, 158], [234, 10], [205, 295]].map(([x, y]) => (
        <g key={`${x}-${y}`}><circle cx={x} cy={y} r="5" className="stroke-foreground/40" /><circle cx={x} cy={y} r="2.4" className="fill-background" /></g>
      ))}
      <g className="stroke-foreground/25">{traces.map((d) => <path key={d} d={d} />)}</g>
      <g className="power">
        {traces.map((d, i) => (
          <path key={d} d={d} pathLength={100} className="anim pulse" style={{ "--delay": `${-((i * 7) % 24) / 10}s` } as CSSProperties} />
        ))}
      </g>
      {/* CPU socket */}
      <rect x="92" y="182" width="56" height="56" rx="2" className="fill-secondary stroke-foreground/70" />
      <rect x="98" y="188" width="44" height="44" className="fill-background" />
      <path d={rows(10, 4, (o) => `M102 ${192 + o}h36`)} strokeDasharray="1.4 3" className="stroke-foreground/60" />
      <rect x="112" y="202" width="16" height="16" className="fill-secondary" />
      <path d="M150 186v48l4 3" />
      {/* SSD seat */}
      <rect x="86" y="132" width="88" height="22" strokeDasharray="4 4" className="stroke-foreground/40" />
      <circle cx="88" cy="143" r="2.5" />
      {/* clock battery, small parts */}
      <circle cx="222" cy="128" r="10" className="fill-secondary" /><circle cx="222" cy="128" r="7.5" />
      <path d={rows(8, 7, (o) => `M${30 + o} 12h4v5h-4zM${150 + o} 258h4v4h-4z`)} className="stroke-foreground/40" />
      <text x="196" y="146" className="fill-muted-foreground stroke-none font-mono text-[7px]">s7net.ir</text>
    </Top>
    <Box x={34} y={32} w={48} d={48} h={8} />
    <Top x={34} y={32} z={8}>
      <path d={rows(7, 6, (o) => `M6 ${6 + o}h36`)} className="stroke-foreground/35" />
    </Top>
    {[0, 1].map((i) => <Box key={i} x={2} y={36 + i * 24} w={10} d={18} h={12} />)}
    {[[16, 40], [44, 90], [74, 40]].map(([y, w]) => (
      <Fragment key={y}>
        <Box x={206 - w} y={y} w={w} d={7} h={9} />
        <Top x={206 - w} y={y} z={9}><path d={`M3 3.5H${w - 3}`} /></Top>
      </Fragment>
    ))}
    <Box x={116} y={99} w={90} d={7} h={9} tone="bright" />
    <Top x={116} y={99} z={9}><path d="M3 3.5H87" /></Top>
    <Box x={168} y={134} w={6} d={18} h={4} />
    <Box x={3} y={178} w={9} d={54} h={11} />
    {range(4).map((i) => (
      <Fragment key={i}>
        <Box x={28 + i * 13} y={148} w={7} d={138} h={5} />
        <Top x={28 + i * 13} y={148} z={5}><path d="M3.5 4V134" /></Top>
      </Fragment>
    ))}
  </>
);

const Graphics = () => (
  <>
    <path d={`M${poly([122, 103, 12], [122, 103, 2], [200, 103, 2], [200, 103, 12])}`} className="fill-secondary" />
    <Box x={2} y={58} z={12} w={236} d={48} h={92} />
    <Top x={2} y={58} z={104}>
      <path d={rows(16, 5, (o) => `M${10 + o} 10V38`)} className="stroke-foreground/35" />
      <text x="112" y="31" className="fill-foreground stroke-none font-mono text-[19px] font-semibold">GPU</text>
      <path d="M176 14h28v14h-28zM183 14v14M190 14v14M197 14v14M176 21h28" />
    </Top>
    <Left x={2} y={106} z={104}>
      <path d="M8 8H150L164 22V84H8Z" className="fill-foreground/5" />
      <path d={rows(9, 9, (o) => `M${22 + o} 74l26-56`)} className="stroke-foreground/30" />
      <path d="M118 66h36M118 72h24" className="stroke-foreground/40" />
      <g transform="translate(200 46)"><Fan r={31} blades={11} /></g>
      <rect x="166" y="12" width="68" height="68" rx="8" />
    </Left>
    <Box x={238} y={56} z={4} w={3} d={52} h={102} />
    <Right x={241} y={108} z={106}>
      {range(4).map((i) => <rect key={i} x="30" y={12 + i * 20} width="9" height="15" rx="1.5" className="fill-background" />)}
      <path d={rows(9, 9, (o) => `M8 ${14 + o}h12`)} />
    </Right>
  </>
);

const Storage = () => (
  <>
    <Box x={88} y={132} z={3} w={82} d={22} h={2.5} tone="bright" />
    <Top x={88} y={132} z={5.5}>
      <rect x="6" y="4" width="19" height="14" className="fill-background" />
      <rect x="29" y="4" width="19" height="14" className="fill-background" />
      <rect x="53" y="6" width="11" height="10" className="fill-background" />
      <path d={rows(7, 2.6, (o) => `M74 ${3 + o}h6`)} />
    </Top>
  </>
);

const Stick = ({ i }: { i: number }) => {
  const x = 29 + i * 13;
  return (
    <>
      <Box x={x} y={150} z={4} w={5} d={134} h={34} tone={i % 2 ? "bright" : ""} />
      <Right x={x + 5} y={284} z={38}>
        <path d="M4 6H52L58 11H76L82 6H130V24H4Z" className="fill-foreground/10" />
        <path d={rows(3, 5, (o) => `M9 ${11 + o}h36M90 ${11 + o}h36`)} className="stroke-foreground/40" />
        <path d="M4 2H130" className="glow" />
        <path d={rows(30, 4.2, (o) => `M${5 + o} 29v4`)} />
      </Right>
    </>
  );
};

const Processor = () => (
  <>
    <Box x={99} y={189} z={2} w={42} d={42} h={2} />
    <Box x={103} y={193} z={4} w={34} d={34} h={4} tone="bright" />
    <Top x={103} y={193} z={8}>
      <text x="17" y="17" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[9px] font-semibold">CPU</text>
      <text x="17" y="25" textAnchor="middle" className="fill-muted-foreground stroke-none font-mono text-[5.5px]">s7net</text>
      <path d="M3 31l3 0-3-3z" className="fill-foreground" />
    </Top>
  </>
);

const Cooler = () => (
  <>
    <Box x={84} y={174} z={9} w={72} d={72} h={24} />
    <Left x={84} y={246} z={33}><path d={rows(17, 4.2, (o) => `M${2.5 + o} 0V24`)} className="stroke-foreground/45" /></Left>
    <Right x={156} y={246} z={33}><path d={rows(17, 4.2, (o) => `M${2.5 + o} 0V24`)} className="stroke-foreground/45" /></Right>
    <Box x={79} y={169} z={33} w={82} d={82} h={15} tone="bright" />
    <Top x={120} y={210} z={48}>
      <Fan r={37} />
      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <circle key={`${a}${b}`} cx={a * 35} cy={b * 35} r="2.5" />))}
    </Top>
  </>
);

/** Stands in front of the drop-in parts, so it is drawn after them. */
const BoardFront = () => (
  <>
    <Box x={168} y={170} w={20} d={80} h={18} />
    <Top x={168} y={170} z={18}><path d={rows(9, 8, (o) => `M3 ${8 + o}h14`)} /></Top>
    <Box x={86} y={266} w={78} d={17} h={16} />
    <Left x={86} y={283} z={16}><path d={rows(9, 8, (o) => `M${7 + o} 3v10`)} /></Left>
    <Box x={176} y={278} w={22} d={11} h={11} />
    <Box x={212} y={152} w={32} d={140} h={32} />
    <Top x={212} y={152} z={32}>
      <path d="M6 6H26V134H6Z" className="stroke-foreground/35" />
      <path d={rows(6, 8, (o) => `M10 ${14 + o}l12 6`)} className="stroke-foreground/45" />
    </Top>
    <Right x={244} y={292} z={32}>
      <g className="fill-background">
        <path d="M6 7h16v7H6zM6 19h16v7H6zM28 7h16v7H28zM28 19h16v7H28zM50 7h17v19H50zM73 7h16v7H73zM73 19h16v7H73z" />
        <path d="M54 7v4h9V7M9 10.500h10M9 22.500h10M31 10.500h10M31 22.500h10M76 10.500h10M76 22.500h10" />
        {[100, 112, 124].flatMap((x) => [10, 22].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" />))}
      </g>
    </Right>
  </>
);

// Both cables leave to the left: one over the back of the board, one past its front corner.
const cable = (x: number, y: number, z: number, bend: string) => `M${at(x, y, z).join(" ")}${bend}`;
const BoardPower = () => (
  <>
    <Box x={2} y={177} z={8} w={11} d={56} h={16} tone="bright" />
    {range(6).map((i) => <path key={i} d={cable(7.5, 184 + i * 8, 24, "c0 -46 -34 -70 -90 -84s-150 -22 -1200 -22")} className="wire" />)}
  </>
);
const ProcessorPower = () => (
  <>
    <Box x={175} y={277} z={8} w={24} d={13} h={15} tone="bright" />
    {range(4).map((i) => <path key={i} d={cable(179 + i * 5, 283, 23, "c0 -34 -26 -40 -58 -22s-90 86 -190 96s-300 8 -1000 8")} className="wire" />)}
  </>
);

/** A part that drops onto the board: --lift is its height above the seat, set by the stage as the page scrolls. */
const Part = ({ step, late = 0, color, seat, children }: { step: number; late?: number; color: string; seat?: number[][]; children: ReactNode }) => (
  <g data-step={step} data-late={late} className="part" style={{ "--job": color } as CSSProperties}>
    <g className="guides">
      {seat?.map((corner) => {
        const [x, y] = at(corner[0], corner[1], corner[2]);
        return <path key={corner.join()} d="M0 0V-1" style={{ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scaleY(var(--lift))` }} />;
      })}
    </g>
    <g className="part-body">{children}</g>
  </g>
);

const corners = (x: number, y: number, w: number, d: number, z = 0) => [[x, y + d, z], [x + w, y + d, z], [x + w, y, z]];

/* ---------- jobs running through the machine ---------- */

const MID = 285;
const jobs = [
  { from: "git push", to: "deployed", color: "#52a8ff" },
  { from: "new server", to: "secured", color: "#bf7af0" },
  { from: "database", to: "backed up", color: "#ffb224" },
  { from: "playbook", to: "configured", color: "#0ac7b4" },
  { from: "domain", to: "SSL issued", color: "#62c073" },
  { from: "container", to: "running", color: "#00cae6" },
  { from: "attack", to: "blocked", color: "#f75f8f" },
  { from: "server down", to: "alert sent", color: "#ff6166" },
].map((job, i, all) => {
  const y = 62 + i * 58;
  const mid = MID + (y - MID) * 0.3;
  const curveIn = `H20C160 ${y} 190 ${mid} 400 ${mid}`;
  const curveOut = `M400 ${mid}C610 ${mid} 640 ${y} 780 ${y}H`;
  // Neighbouring rows start far apart in time, so their labels never meet.
  const delay = (((i * 3) % all.length) * 10) / all.length;
  return {
    ...job,
    style: { "--job": job.color, "--delay": `${delay}s` } as CSSProperties,
    rail: `M-1600 ${y}${curveIn}${curveOut}2400`,
    ends: [
      { label: job.from, d: `M-160 ${y}${curveIn}`, beam: "beam-in", node: "node-in", labelY: -15 },
      // Lower rows leave downhill, so a label above the light would sit on its own trail.
      { label: job.to, d: `${curveOut}960`, beam: "beam-out", node: "node-out", labelY: y > MID ? 26 : -15 },
    ],
  };
});

/** An ATX motherboard as a line drawing. BuildStage drops the parts onto it. */
const Motherboard = ({ className }: { className?: string }) => (
  <svg viewBox="55 25 690 490" aria-hidden className={`board fill-none stroke-foreground/60 ${className}`} strokeLinejoin="round">
    <defs>
      {/* Also used by the small cubes and the name in the footer. */}
      <pattern id="hatch-top" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-55)">
        <path d="M0 0V7" className="stroke-foreground/25" />
      </pattern>
      <pattern id="hatch-left" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <path d="M0 0V4.5" className="stroke-foreground/45" />
      </pattern>
    </defs>

    {jobs.map(({ from, rail }) => <path key={from} d={rail} className="stroke-border" />)}
    <g className="jobs stroke-none">
      {jobs.map(({ from, style, ends }) => (
        <g key={from} style={style}>
          {ends.map(({ label, d, beam, node, labelY }) => (
            <g key={node}>
              <path d={d} pathLength={100} className={`anim beam ${beam}`} />
              <g className={`anim node ${node}`} style={{ offsetPath: `path("${d}")` }}>
                <circle r="9" fill="var(--job)" opacity="0.2" />
                <circle r="3.5" fill="var(--job)" />
                <text y={labelY} textAnchor="middle" className="fill-foreground font-mono text-[13px]">{label}</text>
              </g>
            </g>
          ))}
        </g>
      ))}
    </g>

    <BoardBase />
    <Part step={5} color="#62c073" seat={corners(2, 58, 236, 48)}><Graphics /></Part>
    <Part step={4} color="#ffb224" seat={corners(88, 132, 82, 22)}><Storage /></Part>
    <Part step={6} color="#ff6166" seat={corners(2, 177, 11, 56, 11)}><BoardPower /></Part>
    {range(4).map((i) => (
      <Part key={i} step={3} late={i} color="#bf7af0" seat={corners(29 + i * 13, 150, 5, 134, 5)}><Stick i={i} /></Part>
    ))}
    <Part step={1} color="#52a8ff" seat={corners(99, 189, 42, 42)}><Processor /></Part>
    <Part step={2} color="#00cae6" seat={corners(84, 174, 72, 72)}><Cooler /></Part>
    <BoardFront />
    <Part step={6} late={1} color="#ff6166" seat={corners(175, 277, 24, 13, 11)}><ProcessorPower /></Part>
  </svg>
);

export default Motherboard;
