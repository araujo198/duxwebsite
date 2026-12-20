const items = [{"title": "Contactos", "img": "contactos", "open": "contact", "meta": ["WhatsApp 959685067", "Telemóvel 935982261", "duxxangola@gmail.com"]}, {"title": "Parceiros", "img": "parceiros", "open": "partner", "meta": ["Empresas e instituições", "Patrocínio ou em espécie"]}, {"title": "Inscrições", "img": "inscricoes", "open": "register", "meta": ["Estudantes e profissionais", "Individual ou em equipa"]}];

export default function Bottom() {
  return (
    <section id="participe" data-no-particles className="px-6">
      <p className="eyebrow">Participe</p>
      <div className="grid">
        {items.map((c) => (
          <div className="poster-wrap" key={c.title}>
            <button type="button" className="poster" data-open={c.open} aria-label={c.title}>
              <img src={`/images/${c.img}.jpg`} alt="" />
              <span className="poster-foot"><span className="poster-title">{c.title}</span><span className="poster-go" aria-hidden>→</span></span>
            </button>
            <p className="poster-meta">{c.meta.map((m, k) => <span key={m}>{k > 0 && " · "}{m}</span>)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
