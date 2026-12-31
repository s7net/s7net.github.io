import type { ReactNode } from "react";
import { at, poly, TALL, TILT, TURN } from "@/lib/iso";

// Groups whose children are drawn flat on one side of a part, in millimetres.
const plane = (a: number, b: number, c: number, d: number, origin: number[]) =>
  `matrix(${[a, b, c, d, ...origin].map((n) => n.toFixed(4)).join(" ")})`;
type Side = { x: number; y: number; z?: number; children: ReactNode };
export const Top = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, TILT, -TURN, TILT, at(x, y, z))}>{children}</g>;
/** Faces down-left. Starts at its upper left corner. */
export const Left = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, TILT, 0, TALL, at(x, y, z))}>{children}</g>;
/** Faces down-right. Starts at its upper left corner. */
export const Right = ({ x, y, z = 0, children }: Side) => <g transform={plane(TURN, -TILT, 0, TALL, at(x, y, z))}>{children}</g>;

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: string };
export const Box = ({ x, y, z = 0, w, d, h, tone = "" }: BoxProps) => (
  <g className={`solid ${tone}`}>
    <polygon className="face-left" points={poly([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} />
    <polygon className="face-right" points={poly([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} />
    <polygon className="face-top" points={poly([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
  </g>
);
