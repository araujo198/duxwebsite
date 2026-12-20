"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

// Placeholder messages: replace with real ones (and real names) before launch.
const items = [
  {
    "name": "Mara Chaves",
    "badge": "Comunidade",
    "text": "Cresci a ver a ciência como algo distante. Num evento da DUX percebi que também é para mim: conversei com especialistas, testei ideias e saí com vontade de aprender mais. Obrigada por abrirem esta porta à nossa comunidade.",
    "sig": "Com gratidão, Mara Chaves"
  },
  {
    "name": "Agostinho Chignhui",
    "badge": "Química",
    "text": "Preparar-me para a Olimpíada de Química foi um desafio que me fez estudar com outro método. Aprendi a explicar o que penso e a resolver problemas com calma. Recomendo a todos os colegas do Secundário.",
    "sig": "Um abraço, Agostinho Chignhui"
  },
  {
    "name": "Ana Carolina",
    "badge": "Liceu N.º 233",
    "text": "Vimos os nossos alunos regressarem entusiasmados e com perguntas novas para a sala de aula. A organização foi clara e próxima, e o apoio à escola fez toda a diferença.",
    "sig": "Com estima, Ana Carolina"
  },
  {
    "name": "Jorge Mbemba",
    "badge": "Parceria",
    "text": "Apoiar a DUX permitiu-nos acompanhar de perto o efeito dos eventos nos jovens. A comunicação foi transparente e o resultado foi visível: mais curiosidade, mais participação e novas oportunidades.",
    "sig": "Cordialmente, Jorge Mbemba"
  },
  {
    "name": "Carlos Ndiaye",
    "badge": "OpenLab",
    "text": "Foi uma colaboração de mãos na massa, com grupos pequenos e materiais bem preparados. Vimos os participantes construir os primeiros protótipos e quiseram continuar a experimentar.",
    "sig": "Com os melhores cumprimentos, Carlos Ndiaye"
  }
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [cw, setCw] = useState(1200);
  const [open, setOpen] = useState<number | null>(null);
  const fan = useRef<HTMLDivElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const x0 = useRef(0);
  const moved = useRef(false);
  const n = items.length, half = Math.floor(n / 2);
  const w = Math.min(520, cw * 0.86), step = cw >= 700 ? w * 0.68 : w * 0.9;
  const go = (d: number) => setI((i + d + n) % n);

  useEffect(() => {
    const m = () => setCw(fan.current!.clientWidth);
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);
  useEffect(() => { if (open !== null) dlg.current?.showModal(); }, [open]);

  return (
    <section id="mensagens" className="px-6 text-center">
      <Reveal>
        <p className="eyebrow">O que dizem sobre nós</p>
        <h2 className="text-4xl font-bold sm:text-5xl">Mensagens da Comunidade</h2>
      </Reveal>
      <div
        ref={fan} className="t-fan" tabIndex={0} aria-roledescription="carrossel" aria-label="Mensagens da comunidade"
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
        onPointerDown={(e) => { x0.current = e.clientX; moved.current = false; }}
        onPointerUp={(e) => { const dx = e.clientX - x0.current; if (Math.abs(dx) > 50) { moved.current = true; go(dx < 0 ? 1 : -1); } }}
      >
        {items.map((it, k) => {
          const d = ((k - i + half) % n + n) % n - half, a = Math.abs(d);
          return (
            <article
              key={it.name} className="t-card" data-c={a === 0}
              style={{ width: w, transform: `translateX(calc(-50% + ${d * step}px)) translateY(${a * 16}px) rotate(${Math.sign(d) * (a === 1 ? 3 : 6)}deg) scale(${1 - 0.06 * a})`, opacity: a === 0 ? 1 : a === 1 ? 0.55 : 0.3, zIndex: 10 - a }}
              onClick={() => { if (a !== 0 && !moved.current) setI(k); }}
              aria-hidden={a !== 0}
            >
              <div className="t-top"><h3>{it.name}</h3><span className="t-badge">{it.badge}</span></div>
              <p>“{it.text}”</p>
              <span className="t-sig">{it.sig}</span>
              <button type="button" className="t-more" tabIndex={a === 0 ? 0 : -1} onClick={(e) => { if (a === 0) { e.stopPropagation(); setOpen(k); } }}>Ler mais</button>
            </article>
          );
        })}
      </div>
      <div className="t-nav">
        <button type="button" className="t-arrow" aria-label="Mensagem anterior" onClick={() => go(-1)}>‹</button>
        {items.map((it, k) => <button type="button" key={it.name} className="t-dot" aria-label={`Mensagem ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />)}
        <button type="button" className="t-arrow" aria-label="Mensagem seguinte" onClick={() => go(1)}>›</button>
      </div>
      <dialog ref={dlg} className="msg-modal" aria-labelledby="msg-title" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}>
        {open !== null && (<><span className="t-badge">{items[open].badge}</span><h3 id="msg-title" style={{ marginTop: 14 }}>{items[open].name}</h3><p>“{items[open].text}”</p><p className="t-sig">{items[open].sig}</p></>)}
        <button type="button" onClick={() => dlg.current?.close()}>Fechar</button>
      </dialog>
    </section>
  );
}
