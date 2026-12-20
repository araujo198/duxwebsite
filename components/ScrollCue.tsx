"use client";
import { useEffect, useRef } from "react";

export default function ScrollCue() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => { ref.current!.dataset.gone = String(scrollY > 8); };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div ref={ref} aria-hidden className="cue"><div className="cue-in"><span>Desliza e conhece o mundo DUX</span><i /></div></div>;
}
