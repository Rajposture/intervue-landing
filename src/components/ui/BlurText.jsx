import { motion, useReducedMotion } from "motion/react";

/**
 * Word-by-word blur reveal (React Bits "BlurText" pattern).
 * segments: [{ text, style? }, { br: true }]
 */
export default function BlurText({ as = "h1", segments, className, style, delay = 70, duration = 0.55 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  const tokens = [];
  segments.forEach((seg) => {
    if (seg.br) return tokens.push({ br: true });
    seg.text.split(/\s+/).filter(Boolean).forEach((word) => tokens.push({ word, style: seg.style }));
  });
  const label = segments.map((s) => (s.br ? " " : s.text)).join("").replace(/\s+/g, " ").trim();

  let n = 0;
  return (
    <Tag
      className={className}
      style={style}
      aria-label={label}
      initial={reduce ? false : "hidden"}
      animate="visible"
    >
      {tokens.map((t, i) => {
        if (t.br) return <br key={i} aria-hidden="true" />;
        const next = tokens[i + 1];
        const idx = n++;
        return (
          <span key={i} aria-hidden="true">
            <motion.span
              style={{ display: "inline-block", willChange: "transform, filter, opacity", ...t.style }}
              variants={{
                hidden: { opacity: 0, filter: "blur(10px)", y: 16 },
                visible: {
                  opacity: 1, filter: "blur(0px)", y: 0,
                  transition: { duration, delay: idx * (delay / 1000), ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {t.word}
            </motion.span>
            {next && !next.br ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
