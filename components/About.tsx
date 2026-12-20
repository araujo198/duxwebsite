"use client";
import { useState } from "react";
import Reveal from "./Reveal";

const items = [{"label": "O Que Fazemos", "src": "/images/palestras-auditorio.jpg", "text": "Concebemos e produzimos conferências, hackathons, workshops, olimpíadas e feiras de ciência e tecnologia."}, {"label": "Missão", "src": "/images/image_def25c.webp", "text": "Democratizar o acesso à ciência e tecnologia em Angola através de experiências práticas de alto nível."}, {"label": "Visão", "src": "/images/science-tech-fairs.jpg", "text": "Ser a principal plataforma africana de descoberta e aceleração de jovens talentos científicos."}, {"label": "Valores", "src": "/images/contactos.jpg", "text": "Rigor, curiosidade, colaboração, mérito e impacto real na comunidade."}, {"label": "Olimpíadas", "src": "/images/olimpiadas.jpg", "text": "Competições científicas que revelam e desafiam talento, a começar pela Olimpíada de Química 2027."}, {"label": "Hackathons", "src": "/images/hackathons.jpg", "text": "Maratonas de desenvolvimento em que equipas criam soluções contra o relógio, com mentores e júri."}, {"label": "Comunidade", "src": "/images/image_c890b6.webp", "text": "Ligamos estudantes, educadores, instituições e empresas numa rede que partilha conhecimento."}, {"label": "Impacto", "src": "/images/workshops.jpg", "text": "Cada evento é desenhado para deixar competências, contactos e oportunidades reais nas comunidades que servimos."}];
const cards = [["Missão", "Democratizar o acesso à ciência e tecnologia em Angola através de experiências práticas de alto nível."], ["Visão", "Ser a principal plataforma africana de descoberta e aceleração de jovens talentos científicos."], ["Valores", "Rigor, curiosidade, colaboração, mérito e impacto real na comunidade."]];

export default function About() {
  const [i, setI] = useState(0);
  return (
    <section id="sobre" className="about px-6">
      <div className="about-grid">
        <div>
          <div className="hl-grid">
            {items.map((it, k) => (
              <button type="button" key={it.label} className="hl" aria-pressed={i === k} onClick={() => setI(k)}>
                <span className="hl-ring"><img src={it.src} alt="" /></span>
                <span className="hl-label">{it.label}</span>
              </button>
            ))}
          </div>
          <p className="hl-detail" aria-live="polite"><strong>{items[i].label}</strong>{items[i].text}</p>
        </div>
        <Reveal className="about-right">
          <span className="about-photo"><img src="/images/palestras-auditorio.jpg" alt="" /></span>
          <p className="about-eyebrow">Sobre a DUX</p>
          <h2>Onde a Inovação Encontra a Realidade</h2>
          <p className="about-copy">A DUX concebe e produz eventos científicos e tecnológicos de grande impacto em Angola. Das cimeiras e hackathons às olimpíadas e feiras de inovação, ligamos estudantes, educadores, instituições e mentes que moldam o futuro.</p>
          <div className="about-cards">
            {cards.map(([t, x]) => <article className="about-card" key={t}><h3>{t}</h3><p>{x}</p></article>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
