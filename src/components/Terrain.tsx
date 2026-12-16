import { useEffect, useRef } from "react";
export function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d")!;
    function draw() {
      const w = c.clientWidth,
        h = c.clientHeight,
        d = Math.min(devicePixelRatio, 2);
      c.width = w * d;
      c.height = h * d;
      ctx.scale(d, d);
      const { sin, cos, exp } = Math;
      let seed = 360;
      function random() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      for (let i = 0; i < w * 0.34; i++) {
        ctx.fillStyle = "rgba(122,211,255," + random() * 0.7 + ")";
        const s = random() * 1.65;
        ctx.fillRect(random() * w, random() * h, s, s);
      }
      // Project successive ridges, connecting samples with a fine luminous mesh.
      let prev: number[][] = [];
      for (let j = 0; j < 99; j++) {
        const t = j / 98,
          row: number[][] = [];
        ctx.beginPath();
        for (let i = -25; i <= 185; i++) {
          const u = (i / 160 - 0.5) * (1 + t * 0.42) + 0.5;
          const peak = (center: number, width: number) =>
            exp(-(((u - center) / width) ** 2));
          const ridge =
            0.27 * peak(0.98 - 0.15 * t, 0.14) +
            0.135 * peak(0.67 + 0.16 * t, 0.14) +
            0.11 * peak(0.02 + 0.15 * t, 0.155);
          const y =
            h *
            (0.94 +
              0.21 * t -
              (ridge +
                0.029 * sin(u * 16 + t * 9) +
                0.022 * cos(u * 24 - t * 7) +
                0.013 * sin(42 * u + 5 * t)) *
                (1 - t * 0.31) -
              0.05 * sin(t * 6 + u * 6));
          const x = u * w,
            k = row.length;
          row.push([x, y]);
          if (k) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          if (j && i % 2 === 0) {
            ctx.moveTo(...(prev[k] as [number, number]));
            ctx.lineTo(x, y);
          }
          if (random() < 0.045) {
            ctx.fillStyle = "rgba(89,234,255,.85)";
            ctx.fillRect(x, y, 1.6, 1.6);
          }
        }
        ctx.strokeStyle =
          "rgba(21,191,255," +
          (0.11 + 0.28 * (1 - t) + 0.12 * cos(t * 19)) +
          ")";
        ctx.lineWidth = 0.65;
        ctx.stroke();
        prev = row;
      }
    }
    const observer = new ResizeObserver(draw);
    observer.observe(c);
    return () => observer.disconnect();
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
