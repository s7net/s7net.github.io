import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Box, Left, Right, Top } from "@/components/Iso";
import { at, poly, range, rows, TALL, TILT, TURN } from "@/lib/iso";

// Measured in millimetres, like a real ATX board.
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

type Small = { x: number; y: number; z?: number };
/** A capacitor: a small can with a mark on its lid. */
const Can = ({ x, y, z = 0, r = 3.4, h = 9 }: Small & { r?: number; h?: number }) => {
  const [cx, cy] = at(x, y, z);
  const [rx, ry, up] = [r * TURN * Math.SQRT2, r * TILT * Math.SQRT2, h * TALL].map((n) => Number(n.toFixed(2)));
  return (
    <g className="solid" transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      <path className="face-left" d={`M${-rx} ${-up}V0A${rx} ${ry} 0 0 0 ${rx} 0V${-up}`} />
      <ellipse className="face-top" cy={-up} rx={rx} ry={ry} />
      <path d={`M${-rx * 0.6} ${-up - ry * 0.55}L${rx * 0.6} ${-up + ry * 0.55}`} className="stroke-foreground/50" />
    </g>
  );
};
/** A choke: the square coil next to each power stage. */
const Coil = ({ x, y }: Small) => (
  <>
    <Box x={x} y={y} w={8} d={8} h={6} />
    <Top x={x} y={y} z={6}><path d="M2 2h4v4h-4z" className="stroke-foreground/40" /></Top>
  </>
);
/** A chip with legs on two sides. */
const Chip = ({ x, y, w, d, label }: Small & { w: number; d: number; label?: string }) => (
  <>
    <Top x={x} y={y}><path d={rows(Math.floor((w - 2) / 2.4), 2.4, (o) => `M${2 + o} -2V${d + 2}`)} className="stroke-foreground/45" /></Top>
    <Box x={x} y={y} w={w} d={d} h={2} />
    <Top x={x} y={y} z={2}>
      <circle cx="2.6" cy="2.6" r="0.9" />
      {label && <text x={w / 2 + 1} y={d / 2 + 1.8} textAnchor="middle" className="fill-muted-foreground stroke-none font-mono text-[5px]">{label}</text>}
    </Top>
  </>
);
/** Pins standing in a plastic base, for front panel wires and fans. */
const Pins = ({ x, y, w, d }: Small & { w: number; d: number }) => (
  <>
    <Box x={x} y={y} w={w} d={d} h={2.5} />
    <g className="stroke-foreground/80">
      {range(Math.floor(w / 3)).flatMap((i) => range(Math.floor(d / 3)).map((j) => {
        const [px, py] = at(x + 1.5 + i * 3, y + 1.5 + j * 3, 2.5);
        return <path key={`${i}-${j}`} d={`M${px.toFixed(1)} ${py.toFixed(1)}v-4`} />;
      }))}
    </g>
  </>
);
/** The words printed on the board. */
const Print = ({ x, y, children }: Small & { children: string }) => (
  <text x={x} y={y} className="fill-muted-foreground stroke-none font-mono text-[4.5px]">{children}</text>
);

const Slot = ({ y, w, tone }: { y: number; w: number; tone?: string }) => (
  <>
    <Box x={206 - w} y={y} w={w} d={7} h={9} tone={tone} />
    <Top x={206 - w} y={y} z={9}>
      <path d={`M3 3.5H${w - 15}M${w - 12} 3.5H${w - 3}`} />
      <path d={rows(Math.floor((w - 8) / 3), 3, (o) => `M${4 + o} 1.5v1M${4 + o} 4.5v1`)} className="stroke-foreground/40" />
    </Top>
    {w > 80 && <Box x={206 - w - 6} y={y - 0.5} w={6} d={8} h={6} tone={tone} />}
  </>
);

/* ---------- parts, listed from the back of the board to the front ---------- */

const traces = [
  ...range(9).map((i) => `M${82 + i * 0.6} ${178 + i * 7}H96`), // memory to CPU
  ...range(6).map((i) => `M${128 + i * 4} 184V${172 - i * 3}L${118 + i * 12} ${162 - i * 3}V108`), // CPU to graphics card
  ...range(5).map((i) => `M${100 + i * 4} 184V${166 - i * 3}L${84 - i * 4} ${150 - i * 3}V${76 - i * 2}`), // CPU to chipset
  ...range(5).map((i) => `M80 ${38 + i * 6}H${96 + i * 3}L${110 + i * 3} ${24 + i * 6}H204`), // chipset to slots
  ...range(4).map((i) => `M34 ${42 + i * 7}H12`),
  ...range(8).map((i) => `M${40 + i * 4} 32V${26 - (i % 4) * 2}L${44 + i * 14} ${20 - (i % 4) * 2}V12`), // chipset to the pins at the edge
  ...range(5).map((i) => `M${102 + i * 6} 238v${10 + (i % 2) * 3}`), // power stages to CPU
  ...range(5).map((i) => `M148 ${190 + i * 9}h10`),
  ...range(4).map((i) => `M206 ${22 + i * 4}h${8 + i * 2}`), // sound
];

const BoardBase = () => (
  <>
    <Box x={0} y={0} z={-5} w={244} d={305} h={5} tone="pcb" />
    <Left x={0} y={305}><path d="M0 2.5H244" className="stroke-foreground/25" /></Left>
    <Right x={244} y={305}><path d="M0 2.5H305" className="stroke-foreground/25" /></Right>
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
      <path d={rows(14, 2.9, (o) => `M100 ${191 + o}h40`)} strokeDasharray="1 1.9" className="stroke-foreground/60" />
      <rect x="112" y="202" width="16" height="16" className="fill-secondary" />
      <path d="M150 186v48l4 3M92 176h56M96 176v6M144 176v6" />
      {[[88, 178], [152, 178], [88, 242], [152, 242]].map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="3.6" /><circle cx={x} cy={y} r="1.5" /></g>)}
      {/* SSD seat */}
      <rect x="86" y="132" width="88" height="22" strokeDasharray="4 4" className="stroke-foreground/40" />
      <circle cx="88" cy="143" r="2.5" />
      {/* clock battery, small parts */}
      <circle cx="222" cy="128" r="10" className="fill-secondary" /><circle cx="222" cy="128" r="7.5" />
      <path d="M218 128h8M222 124v8" className="stroke-foreground/50" />
      <path
        d={rows(9, 6, (o) => `M${98 + o} 166h3v1.8h-3z`) + rows(6, 7, (o) => `M86 ${188 + o}h1.8v3h-1.8z`) + rows(7, 5, (o) => `M${40 + o} 86h2.6v1.6h-2.6zM${38 + o} 91h2.6v1.6h-2.6z`) + rows(6, 6, (o) => `M88 ${40 + o}h1.6v2.6h-1.6z`) + rows(5, 6, (o) => `M${180 + o} 118h3v1.8h-3zM${180 + o} 124h3v1.8h-3z`)}
        className="stroke-foreground/40"
      />
      <path d="M206 14V66L212 72H240" strokeDasharray="2 2" className="stroke-foreground/35" />
      <path d={rows(9, 3, (o) => `M${24 + o} 112v10`)} className="stroke-foreground/30" />
      <circle cx="17" cy="140" r="3" /><circle cx="17" cy="140" r="1.4" />
      <text x="180" y="146" className="fill-muted-foreground stroke-none font-mono text-[7px]">s7net.ir</text>
      <Print x={118} y={114}>PCIEX16_1</Print>
      <Print x={90} y={130}>M.2_1</Print>
      <Print x={138} y={90}>PCIEX1</Print>
      <Print x={26} y={146}>DDR5_A1 B1</Print>
      <Print x={14} y={174}>ATX_24P</Print>
      <Print x={210} y={80}>AUDIO</Print>
      <Print x={14} y={30}>SATA</Print>
    </Top>
    <Box x={34} y={32} w={48} d={48} h={8} />
    <Top x={34} y={32} z={8}>
      <path d={rows(7, 6, (o) => `M6 ${6 + o}h36`)} className="stroke-foreground/35" />
      <rect x="10" y="17" width="28" height="13" rx="1.5" className="fill-background" />
      <text x="24" y="26" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[8px] font-semibold">S7</text>
      {[4, 44].flatMap((x) => [3, 45].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
    </Top>
    <Left x={34} y={80} z={8}><path d={rows(11, 4, (o) => `M${4 + o} 0V8`)} className="stroke-foreground/45" /></Left>
    <Right x={82} y={80} z={8}><path d={rows(11, 4, (o) => `M${4 + o} 0V8`)} className="stroke-foreground/45" /></Right>
    {range(2).map((i) => (
      <Fragment key={i}>
        <Box x={2} y={36 + i * 24} w={10} d={18} h={12} />
        <Top x={2} y={36 + i * 24} z={12}><path d="M2 9H10M4 2v5M4 11v5" className="stroke-foreground/50" /></Top>
      </Fragment>
    ))}
    {/* pins for the case along the back edge */}
    {[[40, 21], [68, 15], [92, 15], [114, 24], [166, 12]].map(([x, w]) => <Pins key={x} x={x} y={4} w={w} d={6} />)}
    {/* sound */}
    <Chip x={216} y={20} w={14} d={14} label="HD" />
    {range(4).map((i) => <Can key={i} x={212 + i * 7.5} y={46} r={2.8} h={7} />)}
    {range(3).map((i) => <Can key={i} x={215 + i * 8} y={58} r={2.8} h={7} />)}
    <Chip x={98} y={6} w={12} d={8} />
    <Slot y={16} w={40} />
    <Slot y={44} w={90} />
    {/* a second SSD seat, under its cover */}
    <Box x={104} y={56} w={86} d={14} h={4} tone="bright" />
    <Top x={104} y={56} z={4}>
      <path d={rows(9, 4, (o) => `M${8 + o} 3l4 8`)} className="stroke-foreground/45" />
      <text x="54" y="9.5" className="fill-muted-foreground stroke-none font-mono text-[6px]">M.2_2</text>
      <circle cx="81" cy="7" r="2" />
    </Top>
    <Slot y={74} w={40} />
    <Slot y={99} w={90} tone="bright" />
    <Chip x={52} y={98} w={16} d={11} label="BIOS" />
    <Chip x={88} y={92} w={11} d={11} />
    <Chip x={212} y={100} w={13} d={13} label="LAN" />
    {/* power button and the two digits that show errors */}
    <Box x={7} y={96} w={10} d={10} h={3} />
    <Top x={12} y={101} z={3}><circle r="3.2" /></Top>
    <Box x={6} y={112} w={12} d={18} h={3} />
    <Top x={6} y={112} z={3}><path d="M3 3h6v5h-6zM3 10h6v5h-6zM6 3v5" stroke="#ff6166" /></Top>
    {[[90, 120], [100, 120], [214, 142], [224, 142], [84, 164]].map(([x, y]) => <Can key={`${x}-${y}`} x={x} y={y} />)}
    <Box x={168} y={134} w={6} d={18} h={4} />
    <Box x={3} y={178} w={9} d={54} h={11} />
    <Top x={3} y={178} z={11}><path d={rows(12, 4.3, (o) => `M1.5 ${2 + o}h2.5v2.5h-2.5zM5.2 ${2 + o}h2.5v2.5h-2.5z`)} className="stroke-foreground/60" /></Top>
    {range(3).map((i) => <Can key={i} x={19} y={184 + i * 10} r={3} h={8} />)}
    <Pins x={4} y={240} w={6} d={12} />
    <Pins x={4} y={258} w={6} d={12} />
    {range(4).map((i) => (
      <Fragment key={i}>
        <Box x={28 + i * 13} y={148} w={7} d={138} h={5} />
        <Top x={28 + i * 13} y={148} z={5}><path d="M3.5 6V78M3.5 82V132" /></Top>
        {[148, 283].map((y) => <Box key={y} x={28 + i * 13} y={y} w={7} d={3} h={9} />)}
      </Fragment>
    ))}
  </>
);

const Graphics = () => (
  <>
    <path d={`M${poly([122, 103, 12], [122, 103, 2], [200, 103, 2], [200, 103, 12])}`} className="fill-secondary" />
    <Left x={122} y={103} z={12}><path d={rows(25, 3, (o) => `M${3 + o} 3V10`)} stroke="#ffb224" strokeOpacity="0.7" /></Left>
    <Box x={2} y={58} z={12} w={236} d={48} h={92} />
    <Top x={2} y={58} z={104}>
      <path d={rows(14, 5, (o) => `M${10 + o} 10V38`)} className="stroke-foreground/35" />
      <text x="112" y="31" className="fill-foreground stroke-none font-mono text-[19px] font-semibold">GPU</text>
      <path d="M4 4H232V44H4Z" className="stroke-foreground/20" />
      <path d="M176 14h28v14h-28zM183 14v14M190 14v14M197 14v14M176 21h28M184 28v3h12v-3" />
      <path d={rows(5, 4, (o) => `M${212 + o} 10V38`)} className="stroke-foreground/35" />
      {[[7, 7], [7, 41], [90, 7], [90, 41], [168, 7], [168, 41], [229, 7], [229, 41]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" className="stroke-foreground/50" />)}
    </Top>
    <Left x={2} y={106} z={104}>
      {/* the cooling fins behind the fans */}
      <path d={rows(56, 4, (o) => `M${8 + o} 6V86`)} className="stroke-foreground/20" />
      <path d="M4 4H232V88H4Z" />
      {[42, 118, 194].map((x) => (
        <g key={x} transform={`translate(${x} 46)`}>
          <path d="M-22 -38H22L36 -24V24L22 38H-22L-36 24V-24Z" className="fill-secondary" />
          <Fan r={32} blades={11} />
          {[-1, 1].flatMap((a) => [-1, 1].map((b) => <circle key={`${a}${b}`} cx={a * 26} cy={b * 31} r="1.6" className="stroke-foreground/60" />))}
        </g>
      ))}
      <path d="M74 8l12 0-6 12zM74 84h12l-6-12zM150 8h12l-6 12zM150 84h12l-6-12z" className="fill-foreground/10" />
    </Left>
    <Box x={238} y={56} z={4} w={3} d={52} h={102} />
    <Right x={241} y={108} z={106}>
      {range(4).map((i) => <rect key={i} x="30" y={12 + i * 20} width="9" height="15" rx="1.5" className="fill-background" />)}
      {range(4).map((i) => <path key={i} d={`M33 ${15 + i * 20}v9`} className="stroke-foreground/50" />)}
      <path d={rows(17, 4.6, (o) => `M7 ${13 + o}h14`)} />
      <circle cx="14" cy="6" r="2" /><circle cx="38" cy="6" r="2" />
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
      <path d={rows(7, 2.6, (o) => `M74 ${3 + o}h6`)} stroke="#ffb224" strokeOpacity="0.8" />
      <path d="M6 1.8h42M6 20h58" className="stroke-foreground/30" />
      <text x="27" y="12.5" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[6px]">NVMe</text>
      <path d={rows(5, 2.4, (o) => `M67 ${5 + o}h2.5`)} className="stroke-foreground/50" />
      <path d="M0 8.5a2.5 2.5 0 0 1 0 5" />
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
        <path d={rows(42, 3, (o) => (o > 60 && o < 66 ? "" : `M${5 + o} 29v4`))} stroke="#ffb224" strokeOpacity="0.7" />
        <text x="67" y="20" textAnchor="middle" className="fill-foreground stroke-none font-mono text-[7px]">DDR5</text>
        <path d="M4 26.5H130" className="stroke-foreground/30" />
      </Right>
    </>
  );
};

const Processor = () => (
  <>
    <Box x={99} y={189} z={2} w={42} d={42} h={2} />
    <Top x={99} y={189} z={4}>
      <path d={rows(12, 3, (o) => `M${3.5 + o} 1v2M${3.5 + o} 39v2M1 ${3.5 + o}h2M39 ${3.5 + o}h2`)} stroke="#ffb224" strokeOpacity="0.7" />
    </Top>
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
    <Box x={98} y={188} z={8} w={44} d={44} h={3} tone="bright" />
    <Box x={84} y={174} z={11} w={72} d={72} h={22} />
    <Left x={84} y={246} z={33}>
      <path d={rows(23, 3, (o) => `M${3 + o} 0V22`)} className="stroke-foreground/45" />
      {[14, 28, 44, 58].map((x) => <circle key={x} cx={x} cy="14" r="3" className="fill-secondary" />)}
    </Left>
    <Right x={156} y={246} z={33}><path d={rows(23, 3, (o) => `M${3 + o} 0V22`)} className="stroke-foreground/45" /></Right>
    <Box x={79} y={169} z={33} w={82} d={82} h={15} tone="bright" />
    <Left x={79} y={251} z={48}><path d="M0 4H82M0 11H82M10 4v7M72 4v7" className="stroke-foreground/35" /></Left>
    <Right x={161} y={251} z={48}><path d="M0 4H82M0 11H82M10 4v7M72 4v7" className="stroke-foreground/35" /></Right>
    <Top x={120} y={210} z={48}>
      <circle r="39.5" className="stroke-foreground/35" />
      <Fan r={37} />
      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <circle key={`${a}${b}`} cx={a * 35} cy={b * 35} r="2.5" />))}
    </Top>
  </>
);

/** Stands in front of the removable parts, so it is drawn after them. */
const BoardFront = () => (
  <>
    {range(7).map((i) => <Coil key={i} x={158} y={172 + i * 10.6} />)}
    <Box x={168} y={170} w={20} d={80} h={18} />
    <Left x={168} y={250} z={18}><path d="M4 0V12M8 0V12M12 0V12M16 0V12M0 14H20" className="stroke-foreground/45" /></Left>
    <Right x={188} y={250} z={18}><path d={rows(15, 5, (o) => `M${5 + o} 0V12`) + "M0 14H80"} className="stroke-foreground/45" /></Right>
    {range(8).map((i) => <Can key={i} x={194} y={176 + i * 9.5} h={8} />)}
    <Top x={168} y={170} z={18}><path d={rows(9, 8, (o) => `M3 ${8 + o}h14`)} /></Top>
    {range(7).map((i) => <Coil key={i} x={88 + i * 10.6} y={255} />)}
    <Box x={86} y={266} w={78} d={17} h={16} />
    <Top x={86} y={266} z={16}>
      <path d={rows(12, 6, (o) => `M${6 + o} 3V14`)} className="stroke-foreground/45" />
    </Top>
    <Right x={164} y={283} z={16}><path d="M4 0V10M8.5 0V10M13 0V10M0 12H17" className="stroke-foreground/45" /></Right>
    <Left x={86} y={283} z={16}><path d={rows(15, 5, (o) => `M${4 + o} 0V10`) + "M0 12H78"} className="stroke-foreground/45" /></Left>
    {range(7).map((i) => <Can key={i} x={90 + i * 11} y={291} r={3} h={7} />)}
    <Pins x={28} y={293} w={12} d={3} />
    <Pins x={50} y={293} w={12} d={3} />
    <Box x={176} y={278} w={22} d={11} h={11} />
    <Top x={176} y={278} z={11}><path d={rows(4, 5, (o) => `M${2 + o} 1.5h3v3h-3zM${2 + o} 6.5h3v3h-3z`)} className="stroke-foreground/60" /></Top>
    <Box x={212} y={152} w={32} d={140} h={32} />
    <Top x={212} y={152} z={32}>
      <path d="M6 6H26V134H6Z" className="stroke-foreground/35" />
      <path d={rows(7, 5, (o) => `M10 ${12 + o}l12 6`)} className="stroke-foreground/45" />
      <path d={rows(5, 5, (o) => `M10 ${102 + o}l12 6`)} className="stroke-foreground/45" />
      <text transform="translate(20 88) rotate(-90)" className="fill-foreground stroke-none font-mono text-[13px] font-semibold">s7net</text>
    </Top>
    <Right x={244} y={292} z={32}>
      <path d="M2 2H138V30H2Z" className="stroke-foreground/30" />
      <g className="fill-background">
        {/* USB, network, HDMI and DisplayPort, USB-C, sound, aerials */}
        {[6, 24].flatMap((x) => [6, 13, 20].map((y) => <path key={`${x}-${y}`} d={`M${x} ${y}h14v5h-14zM${x + 2.5} ${y + 3}h9`} />))}
        <path d="M43 5h15v12h-15zM46 5v4h9V5M43 19h15v6h-15zM45.5 22.5h10" />
        <path d="M63 6h16v5l-2 2H65l-2-2zM66 9h10M63 17h16v7H65l-2-2zM66 20.5h10" />
        <rect x="84" y="6" width="11" height="5" rx="2.5" /><path d="M87 8.5h5" />
        <rect x="84" y="13" width="11" height="5" rx="2.5" /><path d="M87 15.5h5" />
        <path d="M84 20h11v5h-11zM86 23h7" />
        {[101, 109, 117].flatMap((x) => [10, 20].map((y) => <Fragment key={`${x}-${y}`}><circle cx={x} cy={y} r="3.4" /><circle cx={x} cy={y} r="1.3" /></Fragment>))}
        {[9, 22].map((y) => <Fragment key={y}><circle cx="130" cy={y} r="4.6" /><circle cx="130" cy={y} r="2.8" /><circle cx="130" cy={y} r="0.8" /></Fragment>)}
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

/** A part that comes off the board: --lift is its height above the seat, set by the stage as the page scrolls. */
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

/** An ATX motherboard as a line drawing. BuildStage lifts the parts off it. */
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

    <g transform="translate(437 128)">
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
    </g>
  </svg>
);

export default Motherboard;
