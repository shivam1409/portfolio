"use client";

import { useEffect, useMemo, useRef } from "react";

type Variant = "stars";

export default function BackgroundFX({ variant = "stars" }: { variant?: Variant }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const reduceMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMouse = (e: MouseEvent) => {
      mouse.current.x = e.clientX / w - 0.5;
      mouse.current.y = e.clientY / h - 0.5;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouse);

    const N = Math.min(220, Math.floor((w * h) / 12000));
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const stars = Array.from({ length: N }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: rand(0.2, 1.0),          // depth
      r: rand(0.3, 1.2),          // radius
      tw: rand(0.004, 0.015),     // twinkle
      a0: Math.random() * Math.PI * 2,
    }));

    const bg = () => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#0b1220"); // deep navy
      g.addColorStop(1, "#030712"); // near black
      return g;
    };

    const draw = (t: number) => {
      ctx.fillStyle = bg();
      ctx.fillRect(0, 0, w, h);

      for (const s of stars) {
        const parX = mouse.current.x * (1 - s.z) * 20;
        const parY = mouse.current.y * (1 - s.z) * 20;
        const alpha = 0.4 + 0.6 * Math.abs(Math.sin(s.a0 + t * s.tw));
        ctx.beginPath();
        ctx.arc(s.x + parX, s.y + parY, s.r * s.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }

      // rare shooting star
      if (Math.random() < 0.02) {
        const sx = Math.random() * w;
        const sy = Math.random() * h * 0.5;
        const len = rand(40, 120);
        const grd = ctx.createLinearGradient(sx, sy, sx + len, sy + len * 0.2);
        grd.addColorStop(0, "rgba(255,255,255,0.7)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grd;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + len, sy + len * 0.2);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (reduceMotion) {
        ctx.fillStyle = bg();
        ctx.fillRect(0, 0, w, h);
      } else {
        draw(now / 1000);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [variant, reduceMotion]);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none" />;
}
