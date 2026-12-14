import { useEffect, useRef } from "react";

/**
 * Fixed full-page canvas: a dot grid that is pushed away from and lit up by the pointer,
 * a soft light that trails the cursor, and ripples on click. When no pointer is active
 * (touch devices, before first move) a virtual cursor drifts slowly so the page still feels alive.
 * Colors reuse the page palette: slate #67779b and accent blue #2563eb.
 */
export default function InteractiveBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, dots = [], raf = 0;
    const ptr = { x: 0, y: 0, sx: 0, sy: 0, active: false, last: 0 };
    const ripples = [];
    const SLATE = [103, 119, 155], BLUE = [37, 99, 235];

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 640 ? 24 : 30;
      const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2, oy = (h - (rows - 1) * gap) / 2;
      dots = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) dots.push({ x: ox + c * gap, y: oy + r * gap, dx: 0, dy: 0 });
      ptr.sx = ptr.x = w / 2; ptr.sy = ptr.y = h / 2;
    };

    const frame = (t) => {
      ctx.clearRect(0, 0, w, h);

      // pointer target: real cursor, or a slow wandering one when idle
      const idle = !ptr.active;
      const tx = idle ? w * (0.5 + 0.34 * Math.sin(t / 4300)) : ptr.x;
      const ty = idle ? h * (0.45 + 0.28 * Math.cos(t / 5200)) : ptr.y;
      ptr.sx += (tx - ptr.sx) * 0.11;
      ptr.sy += (ty - ptr.sy) * 0.11;
      const strength = idle ? 0.55 : 1;

      // trailing light
      const g = ctx.createRadialGradient(ptr.sx, ptr.sy, 0, ptr.sx, ptr.sy, 300);
      g.addColorStop(0, `rgba(37,99,235,${0.10 * strength})`);
      g.addColorStop(0.45, `rgba(103,119,155,${0.07 * strength})`);
      g.addColorStop(1, "rgba(103,119,155,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let i = ripples.length - 1; i >= 0; i--) if (t - ripples[i].t0 > 1100) ripples.splice(i, 1);

      const R = 170;
      for (const d of dots) {
        const vx = d.x - ptr.sx, vy = d.y - ptr.sy;
        const dist = Math.hypot(vx, vy) || 1;
        let f = dist < R ? 1 - dist / R : 0;
        f = f * f * strength;
        let px = (vx / dist) * f * 20, py = (vy / dist) * f * 20;
        let wave = 0;

        for (const rp of ripples) {
          const a = (t - rp.t0) / 1100;
          const rx = d.x - rp.x, ry = d.y - rp.y;
          const rd = Math.hypot(rx, ry) || 1;
          const diff = Math.abs(rd - a * 650);
          if (diff < 55) {
            const k = (1 - diff / 55) * (1 - a);
            wave = Math.max(wave, k);
            px += (rx / rd) * k * 14; py += (ry / rd) * k * 14;
          }
        }

        d.dx += (px - d.dx) * 0.14;
        d.dy += (py - d.dy) * 0.14;

        const m = Math.min(1, f * 1.6 + wave);
        const r = SLATE[0] + (BLUE[0] - SLATE[0]) * m;
        const gg = SLATE[1] + (BLUE[1] - SLATE[1]) * m;
        const b = SLATE[2] + (BLUE[2] - SLATE[2]) * m;
        ctx.fillStyle = `rgba(${r | 0},${gg | 0},${b | 0},${0.32 + f * 0.55 + wave * 0.5})`;
        ctx.beginPath();
        ctx.arc(d.x + d.dx, d.y + d.dy, 1.3 + f * 2.4 + wave * 2, 0, 6.2832);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(103,119,155,0.32)";
      for (const d of dots) { ctx.beginPath(); ctx.arc(d.x, d.y, 1.1, 0, 6.2832); ctx.fill(); }
    };

    const onMove = (e) => {
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.active = true; ptr.last = performance.now();
      if (e.pointerType === "touch") { clearTimeout(onMove.t); onMove.t = setTimeout(() => (ptr.active = false), 900); }
    };
    const onDown = (e) => ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
    const onLeave = () => { ptr.active = false; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame);
    };
    const onResize = () => { build(); if (reduce) drawStatic(); };

    build();
    if (reduce) drawStatic(); else raf = requestAnimationFrame(frame);

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      document.addEventListener("visibilitychange", onVis);
    }
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }} />;
}
