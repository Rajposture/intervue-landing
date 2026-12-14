import { motion } from "motion/react";

/**
 * Card with a soft spotlight that follows the pointer (React Bits "SpotlightCard" pattern).
 * Renders any element via `as` and forwards motion props (whileHover, variants, ...).
 */
export default function SpotlightCard({ as = "div", className = "", onPointerMove, children, ...rest }) {
  const Tag = motion[as];
  const handleMove = (e) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    onPointerMove?.(e);
  };
  return (
    <Tag className={`spotlight ${className}`} onPointerMove={handleMove} {...rest}>
      {children}
    </Tag>
  );
}
