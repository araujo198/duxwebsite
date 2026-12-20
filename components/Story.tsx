"use client";
import { useRef, useState } from "react";
import { Atom, Code, Medal, Mic, Presentation, Trophy, Wrench, type LucideIcon } from "lucide-react";
import { events } from "./events";
import Media from "./Media";
import { rest, tilt } from "./tilt";

const sky = [{"img": "palestras", "kicker": "01 · APRENDER", "title": "Palestras & Workshops", "text": "Palestras de alto nível, keynotes e sessões técnicas práticas.", "more": "Keynotes e painéis definem o rumo e, depois, laboratórios em pequenos grupos permitem construir com as ideias. Tratamos de oradores, programa, salas, equipamento e transmissão.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver detalhes"}, {"img": "hackathons", "kicker": "02 · COMPETIR", "title": "Hackathons & Olimpíadas", "text": "Competições intensas que desafiam o talento e aceleram a resolução de problemas.", "more": "Desafios com tempo para equipas ou individuais. Desenhamos os problemas, as regras e os critérios de avaliação, reunimos mentores e conduzimos a pontuação até à entrega de prémios.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver detalhes"}, {"img": "science-tech-fairs", "kicker": "03 · EXPLORAR", "title": "Feiras de Ciência & Tecnologia", "text": "Exposições imersivas que unem academia, indústria e sociedade.", "more": "Espaços de exposição onde universidades, empresas e público se encontram. Planeamos a planta, o acolhimento de expositores, as demonstrações ao vivo e a circulação de visitantes.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver detalhes"}];
const orbit = [{"img": "olimpiadas", "kicker": "01 · COMPETIR", "title": "Olimpíadas", "text": "Competições científicas que revelam e desafiam talento.", "more": "Provas teóricas e práticas por nível. Tratamos do regulamento, das questões, da correcção e da entrega de prémios.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver mais"}, {"img": "hackathons", "kicker": "02 · CONSTRUIR", "title": "Hackathons", "text": "Equipas a criar soluções contra o relógio.", "more": "Definimos os desafios, reunimos mentores e organizamos a avaliação e a apresentação final.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver mais"}, {"img": "palestras", "kicker": "03 · INSPIRAR", "title": "Palestras", "text": "Oradores que inspiram novas ideias.", "more": "Convites a oradores, programa, moderação, som, imagem e transmissão.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver mais"}, {"img": "workshops", "kicker": "04 · PRATICAR", "title": "Workshops", "text": "Sessões práticas para aprender fazendo.", "more": "Grupos pequenos, facilitadores, materiais e exercícios orientados.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver mais"}, {"img": "feiras", "kicker": "05 · EXPLORAR", "title": "Feiras", "text": "Exposições que unem academia, indústria e sociedade.", "more": "Planta do espaço, acolhimento de expositores, demonstrações e circulação de visitantes.", "cta": "Planear este evento", "close": "Fechar", "view": "Ver mais"}];
const skyFloat = [["6px", "7s", "0s"], ["8px", "6.4s", "-2.4s"], ["7px", "7.6s", "-4.6s"]];
const skyIcons = [Presentation, Trophy, Atom];
const orbitIcons = [Medal, Code, Mic, Wrench, Atom];

export default function Story({ ready }: { ready: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [card, setCard] = useState<(typeof orbit)[number]>(sky[0]);
  const button = (c: (typeof orbit)[number] & { kicker?: string }, Icon: LucideIcon) => (
    <button type="button" aria-haspopup="dialog" className="story hit" onPointerMove={tilt} onPointerLeave={rest} onClick={() => { setCard(c); dialog.current?.showModal(); }}>
      <Media name={c.img} />
      <Icon aria-hidden strokeWidth={1.25} className="mb-4 h-10 w-10 text-[#00D2FF]" />
      {c.kicker && <span className="kicker">{c.kicker}</span>}
      <span className="block text-2xl font-medium">{c.title}</span>
      <span className="mt-3 block font-light text-white/75">{c.text}</span>
      <span className="pill">{c.view}</span>
    </button>
  );
  const ev = events[card.title === "Hackathons & Olimpíadas" ? "hackathons-olympiads" : card.img === "science-tech-fairs" ? "feiras" : card.img];
  const close = () => {
    const d = dialog.current;
    if (!d?.open || d.dataset.closing) return;
    d.dataset.closing = "true";
    setTimeout(() => d.close(), 280);
  };
  return (
    <>
      <div className="layer center" data-from="-1" data-to="0.22" data-on={ready}>
        <h1 className="[text-shadow:0_0_40px_#00D2FF99]">
          <span className="block text-7xl font-bold tracking-[0.2em] sm:text-9xl">DUX</span>
          <span className="mt-4 block text-xl sm:text-3xl">
            {["Ciência.", "Tecnologia.", "Experiência."].map((w, i) => <span key={w} className="word mx-1" style={{ transitionDelay: `${i * 350}ms` }}>{w}</span>)}
          </span>
        </h1>
      </div>
      <div className="layer top center" data-from="0.25" data-to="0.48"><h2 className="text-3xl font-semibold sm:text-5xl">Iniciativas</h2></div>
      {sky.map((c, i) => (
        <div key={c.title} className={`layer ${i === 1 ? "right" : "left"}`} data-rise data-from={0.25 + i * 0.077} data-to={0.25 + (i + 1) * 0.077}><div className="float" style={{ "--amp": skyFloat[i][0], "--dur": skyFloat[i][1], "--delay": skyFloat[i][2] } as React.CSSProperties}>{button(c, skyIcons[i])}</div></div>
      ))}
      <div className="layer center" data-from="0.5" data-to="0.92">
        <h2 className="text-3xl font-semibold sm:text-5xl">Iniciativas</h2>
        {orbit.map((c, i) => <div key={c.title} className="slot" data-orbit={i}><div className="float">{button(c, orbitIcons[i])}</div></div>)}
      </div>
      <div className="layer center" data-from="0.93" data-to="2">
        <a href="mailto:duxxangola@gmail.com" className="cta hit rounded-full px-10 py-5 text-xl font-semibold text-[#050505]">Organize o seu próximo evento</a>
        <p className="mt-8 text-white/80">Faça parceria com a DUX para criar experiências científicas e tecnológicas inesquecíveis</p>
      </div>
      <dialog ref={dialog} aria-labelledby="modal-title" className="modal md" onCancel={(e) => { e.preventDefault(); close(); }} onClose={() => delete dialog.current!.dataset.closing} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="md-bg"><img src={`/images/${ev.bg}.jpg`} alt="" /></div>
        <button type="button" className="md-x" onClick={close}>{card.close} ×</button>
        <div className="md-body">
          <div className="md-inner">
            <p className="md-kicker">{card.kicker}</p>
            <h2 id="modal-title">{card.title}</h2>
            <p className="md-desc">{card.more}</p>
            <p className="md-sec">Próximas edições</p>
            {ev.rows.map((r) => (
              <div className="md-row" key={r.title} data-open={r.action} role={r.action ? "button" : undefined} tabIndex={r.action ? 0 : undefined}>
                <img src={`/images/${r.thumb}.jpg`} alt="" />
                <div>
                  <h3>{r.title}</h3>
                  <div className="md-meta"><span><small>DATA</small>{r.date}</span><span><small>LOCAL</small>{r.place}</span><span><small>FORMATO</small>{r.format}</span></div>
                </div>
                <span className="md-status">{r.status}</span>
              </div>
            ))}
            <p className="md-note">Datas e locais em confirmação.</p>
            <div className="md-actions">
              <a className="md-primary" href={`mailto:duxxangola@gmail.com?subject=${encodeURIComponent("Planear este evento: " + card.title)}`}>{card.cta} <span aria-hidden>→</span></a>
              <button type="button" className="md-ghost" onClick={close}>{card.close}</button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
