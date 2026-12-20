"use client";
import { useEffect, useState } from "react";

const links = [["Início", "home"], ["Sobre", "about"], ["Iniciativas", "initiatives"], ["Formatos", "formats"], ["Notícias", "noticias"], ["Contactos", "contact"]];

function go(id: string) {
  let top = 0;
  const hero = document.querySelector('[aria-label^="Viagem"], #hero');
  if (id === "initiatives" && hero) top = hero.getBoundingClientRect().top + scrollY + (hero.clientHeight - innerHeight) * 0.57;
  const pick = { about: ".editorial > section:nth-of-type(1)", formats: ".editorial > section:nth-of-type(2)", contact: "#participe .poster", noticias: '[data-open="pillar:olympiads"]' }[id as "about" | "formats" | "contact" | "noticias"];
  const el = pick && document.querySelector(pick);
  if (el) top = el.getBoundingClientRect().top + scrollY - (id === "contact" ? 120 : 0) - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
  scrollTo({ top, behavior: "smooth" });
  if (id === "noticias" && el) {
    el.classList.add("flash");
    let t = 0;
    const fin = () => {
      window.removeEventListener("scroll", on);
      setTimeout(() => el.classList.remove("flash"), 900);
      document.dispatchEvent(new CustomEvent("dux:open", { detail: "quimica" }));
    };
    const on = () => { clearTimeout(t); t = window.setTimeout(fin, 160); };
    window.addEventListener("scroll", on, { passive: true });
    t = window.setTimeout(fin, 450);
  }
}

export default function Nav() {
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => setLight((document.querySelector(".editorial")?.getBoundingClientRect().top ?? 1) < -140);
    const scroll = () => setScrolled(scrollY > 24);
    check(); scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check); window.removeEventListener("scroll", scroll);
  }, []);
  const visit = (id: string) => {
    setOpen(false);
    go(id);
  };
  return (
    <header className="nav" data-light={light} data-scrolled={scrolled} data-open={open}>
      <div className="nav-bar">
        <button type="button" className="brand" onClick={() => visit("home")}>DUX</button>
        <button type="button" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Fechar" : "Menu"}</button>
        <nav aria-label="Principal" className="hidden md:flex">
          <div className="nav-links">{links.map(([label, id]) => <button type="button" key={id} onClick={() => visit(id)}>{label}{id === "noticias" && <span className="badge" role="img" aria-label="1 novidade">1</span>}</button>)}</div>
        </nav>
      </div>
      {open && <nav aria-label="Menu" className="md:hidden"><div className="nav-links">{links.map(([label, id]) => <button type="button" key={id} onClick={() => visit(id)}>{label}{id === "noticias" && <span className="badge" role="img" aria-label="1 novidade">1</span>}</button>)}</div></nav>}
    </header>
  );
}
