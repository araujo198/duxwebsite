export function updateLayers(root: HTMLElement, p: number) {
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const W = root.clientWidth, H = root.clientHeight;
  root.querySelectorAll<HTMLElement>("[data-from]").forEach((l) => {
    const a = Number(l.dataset.from), b = Number(l.dataset.to), rise = l.dataset.rise !== undefined;
    const u = (p - a) / (b - a);
    const o = rise ? clamp(Math.min(u / 0.2, (1 - u) / 0.2)) : clamp(Math.min((p - a) / 0.03, (b - p) / 0.03));
    // Sky cards climb from below, then keep drifting up with the descending camera.
    const y = rise ? (1 - clamp(u / 0.4)) ** 2 * H * 0.6 - Math.max(0, u - 0.4) * 90 : (1 - o) * 32;
    l.style.opacity = String(o);
    l.style.visibility = o ? "visible" : "hidden";
    l.style.transform = `translateY(${y}px) scale(${rise ? 0.94 + 0.06 * o : 1})`;
    l.style.filter = rise && o < 1 ? `blur(${(1 - o) * 3}px)` : "none";
    l.dataset.live = String(o > 0.5);
  });
  // Clock sequence: each step dwells, then turns the next card to the top.
  const t = clamp((p - 0.53) / 0.35) * 4, k = Math.floor(t), f = clamp((t - k - 0.25) / 0.5);
  const pos = k + f * f * (3 - 2 * f);
  root.querySelectorAll<HTMLElement>("[data-orbit]").forEach((el) => {
    const angle = ((Number(el.dataset.orbit) - pos) * Math.PI * 2) / 5, d = (Math.cos(angle) + 1) / 2;
    el.style.transform = `perspective(1200px) translate(-50%,-50%) translate(${Math.sin(angle) * Math.min(W * 0.4, 520) * (1 + 0.7 * Math.max(0, -Math.cos(angle)))}px,${-Math.cos(angle) * Math.min(H * 0.23, 200)}px) scale(${0.5 + 0.62 * d}) rotateY(${-Math.sin(angle) * 24}deg)`;
    el.style.opacity = String(d > 0.97 ? 1 : 0.3 + 0.7 * d * d);
    el.style.zIndex = String(Math.round(d * 100));
    el.style.filter = d > 0.97 ? "none" : `blur(${(1 - d) * 3.5}px) brightness(${0.55 + 0.45 * d}) saturate(${0.75 + 0.25 * d})`;
    el.dataset.active = String(d > 0.97);
  });
}
