import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/** Thin reading-progress bar pinned to the top, driven by Motion's useScroll. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX: reduce ? scrollYProgress : scaleX }} aria-hidden="true" />;
}
