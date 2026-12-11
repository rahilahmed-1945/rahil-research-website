import type { ReactNode } from "react";

type Variant = "default" | "accent" | "dashed";

export function Box({
  x,
  y,
  w,
  h,
  title,
  lines = [],
  label,
  variant = "default",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  /** Small mono label above the title, e.g. "UNTRUSTED". */
  label?: string;
  variant?: Variant;
}) {
  const cls = variant === "accent" ? "d-box-accent" : variant === "dashed" ? "d-box-dashed" : "d-box";
  const pad = 14;
  const labelY = y + 20;
  const titleY = label ? labelY + 19 : y + 24;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} className={cls} />
      {label && (
        <text x={x + pad} y={labelY} className="d-mono">
          {label}
        </text>
      )}
      <text x={x + pad} y={titleY} className="d-title">
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + pad} y={titleY + 19 + i * 17} className="d-sub">
          {l}
        </text>
      ))}
    </g>
  );
}

/** Arrow along an SVG path (points list). */
export function Edge({
  points,
  dashed = false,
  marker,
  label,
  labelAt,
}: {
  points: [number, number][];
  dashed?: boolean;
  marker: string;
  label?: string;
  labelAt?: [number, number];
}) {
  const d = points.map(([px, py], i) => `${i === 0 ? "M" : "L"}${px} ${py}`).join(" ");
  return (
    <g>
      <path d={d} className={dashed ? "d-edge-dashed" : "d-edge"} markerEnd={`url(#${marker})`} />
      {label && labelAt && (
        <text x={labelAt[0]} y={labelAt[1]} className="d-mono">
          {label}
        </text>
      )}
    </g>
  );
}

export function Diagram({
  id,
  width,
  height,
  title,
  desc,
  children,
  caption,
}: {
  id: string;
  width: number;
  height: number;
  title: string;
  desc: string;
  children: ReactNode;
  caption: string;
}) {
  return (
    <figure className="my-2">
      <div className="overflow-x-auto rounded-[4px] border border-line bg-bg/40 p-3 sm:p-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${id}-t ${id}-d`}
          className="diagram block h-auto w-full min-w-[640px]"
        >
          <title id={`${id}-t`}>{title}</title>
          <desc id={`${id}-d`}>{desc}</desc>
          <defs>
            <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="d-arrowhead" />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.86rem] leading-relaxed text-faint">{caption}</figcaption>
    </figure>
  );
}
