"use client";
import { useEffect, useRef } from "react";

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, ctx = c.getContext("2d")!;
    const dots = Array.from({ length: 45 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.5, v: Math.random() * 0.00012 + 0.00004, color: i % 3 ? "#00D2FF" : "#FFE2B8" }));
    let raf = 0;
    const size = () => { c.width = c.clientWidth; c.height = c.clientHeight; };
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const d of dots) {
        d.y = (d.y - d.v + 1) % 1;
        ctx.beginPath();
        ctx.arc(d.x * c.width, d.y * c.height, d.r, 0, Math.PI * 2);
        ctx.fillStyle = ctx.shadowColor = d.color;
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    // Keep the particles off the pillars and participate sections.
    const hidden = new Set<Element>();
    c.style.transition = "opacity .5s";
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? hidden.add(e.target) : hidden.delete(e.target)));
      c.style.opacity = hidden.size ? "0" : "";
    });
    document.querySelectorAll("[data-no-particles]").forEach((n) => io.observe(n));
    size(); tick();
    window.addEventListener("resize", size);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full opacity-30" />;
}
