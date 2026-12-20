"use client";
import { useEffect, useRef, useState } from "react";
import Story from "./Story";
import { updateLayers } from "./layers";

// Added more footage? Number the files on from 248 and raise FRAME_COUNT.
const FRAME_COUNT = 247;
const SCROLL_PX = 4500;
// Swap in sharper frames by dropping them into public/dux/ with the same numbering.
// "webp" (quality 85 to 90) or "jpg"; 1920x1080 or larger is recommended.
const FRAME_EXT = "jpg";
const src = (i: number) => `/dux/ezgif-frame-${String(i + 1).padStart(3, "0")}.${FRAME_EXT}`;

export default function ScrollHero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const [done, setDone] = useState(0);
  const [failed, setFailed] = useState(0);
  const ready = done === FRAME_COUNT && failed === 0;

  useEffect(() => {
    let alive = true;
    frames.current = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.onload = () => alive && setDone((n) => n + 1);
      img.onerror = () => { if (alive) { setFailed((n) => n + 1); setDone((n) => n + 1); } };
      img.src = src(i);
      return img;
    });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    if (!ready) return;
    const c = canvas.current!, ctx = c.getContext("2d")!;
    let raf = 0, last = -1;

    const render = () => {
      raf = 0;
      const el = section.current!;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - c.clientHeight)));
      // The final frame holds for the last 7%, behind the closing call to action.
      const i = Math.round(Math.min(1, p / 0.93) * (FRAME_COUNT - 1));
      updateLayers(overlay.current!, p);
      if (i === last) return;
      last = i;
      const img = frames.current[i];
      // Cover on landscape screens, full width on portrait, ratio always kept.
      const fit = c.width > c.height ? Math.max : Math.min;
      const s = fit(c.width / img.naturalWidth, c.height / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, Math.round((c.width - w) / 2), Math.round((c.height - h) / 2), Math.ceil(w), Math.ceil(h));
    };
    const request = () => { raf ||= requestAnimationFrame(render); };
    const resize = () => {
      const d = Math.min(window.devicePixelRatio, 2);
      c.width = c.clientWidth * d;
      c.height = c.clientHeight * d;
      last = -1;
      request();
    };
    const parallax = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      overlay.current!.style.setProperty("--px", String((e.clientX / innerWidth) * 2 - 1));
      overlay.current!.style.setProperty("--py", String((e.clientY / innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", parallax);
    resize();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", parallax);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", resize);
    };
  }, [ready]);

  const pct = Math.round((done / FRAME_COUNT) * 100);

  return (
    <>
      <div aria-hidden={ready} className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#050505] px-6 text-center transition-all duration-1000 ${ready ? "invisible opacity-0" : ""}`}>
        <p className="text-3xl font-semibold tracking-[0.3em]">DUX</p>
        <div role="progressbar" aria-valuenow={pct} className="h-0.5 w-64 bg-white/10">
          <div className="h-full bg-[#00D2FF] shadow-[0_0_12px_#00D2FF]" style={{ width: `${pct}%` }} />
        </div>
        <p className="tabular-nums text-white/60">{pct}%</p>
        {failed > 0 && <p role="alert" className="max-w-sm text-[#FFB84D]">{failed} imagens não carregaram. Verifique se os ficheiros JPG estão em public/dux/ e recarregue a página.</p>}
      </div>

      <section ref={section} aria-label="Viagem da órbita ao Rio de Janeiro" style={{ height: `calc(${SCROLL_PX}px + 100vh)` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden supports-[height:100dvh]:h-[100dvh]">
          <canvas ref={canvas} className="hero-canvas h-full w-full" />
          <div ref={overlay} className="pointer-events-none absolute inset-0">
            <Story ready={ready} />
          </div>
        </div>
      </section>
    </>
  );
}
