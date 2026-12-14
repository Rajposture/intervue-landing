import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Number that counts up once it scrolls into view (React Bits "CountUp" pattern). */
export default function CountUp({ to, decimals = 0, prefix = "", suffix = "", duration = 1.6, separator = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  const fmt = (v) => {
    const [int, dec] = v.toFixed(decimals).split(".");
    const withSep = separator ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : int;
    return `${prefix}${withSep}${dec ? "." + dec : ""}${suffix}`;
  };

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = fmt(v); },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to]);

  return <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(reduce ? to : 0)}</span>;
}
