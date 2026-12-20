import type { CSSProperties, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

/**
 * Frame Border
 * A crisp, glowing animated border that frames any content.
 */
type FrameBorderProps = PropsWithChildren<{
  className?: string;
  color?: string;
  glowColor?: string;
  duration?: number;
  radius?: number;
  borderWidth?: number;
}>;

export default function FrameBorder({
  children,
  className,
  color = "#8fe3c2",
  glowColor = "rgba(125, 196, 170, 0.35)",
  duration = 4.8,
  radius = 18,
  borderWidth = 2,
}: FrameBorderProps) {
  const style = {
    "--fb-color": color,
    "--fb-glow": glowColor,
    "--fb-duration": `${duration}s`,
    "--fb-radius": `${radius}px`,
    "--fb-width": `${borderWidth}px`,
  } as CSSProperties;

  return (
    <div className={cn("fb", className)} style={style}>
      <div className="fb-border" aria-hidden="true" />
      <div className="fb-glow" aria-hidden="true" />
      <div className="fb-inner">{children}</div>
    </div>
  );
}
