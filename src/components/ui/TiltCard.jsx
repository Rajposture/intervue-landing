import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";

/** 3D tilt that follows the pointer over the card, with a moving highlight. Ignored on touch and reduced motion. */
export default function TiltCard({ children, className, max = 6 }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), spring);
  const hx = useTransform(x, [-0.5, 0.5], ["15%", "85%"]);
  const hy = useTransform(y, [-0.5, 0.5], ["15%", "85%"]);
  const glare = useTransform([hx, hy], ([a, b]) => `radial-gradient(420px circle at ${a} ${b}, rgba(255,255,255,.28), transparent 60%)`);

  const move = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <motion.div className={className} onPointerMove={move} onPointerLeave={leave}
      style={{ rotateX, rotateY, transformPerspective: 1200, position: "relative" }}>
      {children}
      {!reduce && <motion.div aria-hidden="true" style={{ background: glare, position: "absolute", inset: 0, borderRadius: 32, pointerEvents: "none", mixBlendMode: "soft-light" }} />}
    </motion.div>
  );
}
