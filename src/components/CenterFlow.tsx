import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Center Flow
 * A central hub with pulses traveling along curved connections.
 */

export type FlowNode = {
  id: string;
  label: string;
  icon: string; // url
  x: number; // percent 0-100
  y: number; // percent 0-100
};

type CenterFlowProps = {
  className?: string;
  centerIcon?: React.ReactNode;
  nodes: FlowNode[];
  pulseColor?: string;
  lineColor?: string;
};

function buildPath(cx: number, cy: number, x: number, y: number) {
  // Quadratic-ish curve via cubic: pull control points toward the midpoint with a gentle offset
  const mx = (cx + x) / 2;
  const my = (cy + y) / 2;
  // offset perpendicular slightly for a nice curve
  const dx = x - cx;
  const dy = y - cy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const curve = len * 0.12;
  const c1x = mx + nx * curve * 0.3;
  const c1y = my + ny * curve * 0.3;
  return `M ${cx},${cy} Q ${c1x.toFixed(2)},${c1y.toFixed(2)} ${x},${y}`;
}

export default function CenterFlow({
  className,
  centerIcon,
  nodes,
  pulseColor = "#8fe3c2",
  lineColor = "rgba(125, 196, 170, 0.35)",
}: CenterFlowProps) {
  const cx = 50;
  const cy = 50;

  const style = {
    "--cf-pulse": pulseColor,
    "--cf-line": lineColor,
  } as CSSProperties;

  return (
    <div className={cn("cf", className)} style={style}>
      <svg className="cf-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="cf-glow" x="-10%" y="-10%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="0.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {nodes.map((n, i) => {
          const d = buildPath(cx, cy, n.x, n.y);
          const id = `cf-path-${n.id}`;
          const dur = 2.4 + (i % 3) * 0.3;
          return (
            <g key={n.id}>
              <path id={id} className="cf-path" d={d} />
              <g filter="url(#cf-glow)">
                <circle className="cf-pulse" r="1.1">
                  <animateMotion dur={`${dur}s`} repeatCount="indefinite">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                </circle>
                <circle className="cf-pulse cf-pulse-soft" r="0.75">
                  <animateMotion dur={`${dur}s`} begin={`${dur / 2}s`} repeatCount="indefinite">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                </circle>
              </g>
            </g>
          );
        })}
      </svg>

      <div className="cf-center" aria-hidden="true">
        <div className="cf-center-ring" />
        <div className="cf-center-core">{centerIcon}</div>
      </div>

      {nodes.map((n) => (
        <div key={n.id} className="cf-node" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <span className="cf-node-icon">
            <img src={n.icon} alt={n.label} loading="lazy" />
          </span>
          <span className="cf-node-label">{n.label}</span>
        </div>
      ))}
    </div>
  );
}
