import { User } from "lucide-react";
import { partners, team } from "./team";
import Reveal from "./Reveal";
import Testimonials from "./Testimonials";

const OPENLAB = (
  <svg className="ol" viewBox="0 0 1440 250" role="img" aria-label="OpenLab"><g className="ol-bars"><path d="M1 210 94 67h73L77 210z"/><path d="M86 246 240 2h84L168 246z"/><path d="M238 210 334 58h92L328 210z"/></g><text x="474" y="200" fontSize="220" fontWeight="600" textLength="957" lengthAdjust="spacingAndGlyphs"><tspan className="ol-open">Open</tspan><tspan className="ol-lab">Lab</tspan></text></svg>
);

export default function Team() {
  return (
    <>
      <section className="px-6 text-center">
        <Reveal>
          <p className="eyebrow">Quem somos</p>
          <h2 className="text-4xl font-medium sm:text-5xl">Equipa</h2>
          <div className="team-grid">
            {team.map((m) => (
              <div className="team-m" key={m.photo}>
                <div className="team-photo"><User aria-hidden strokeWidth={1.25} /><img src={m.photo} alt={m.name} onError={(e) => (e.currentTarget.style.display = "none")} /></div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
                <p className="team-about">{m.about}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <Testimonials />
      <section data-no-particles className="px-6 text-center">
        <p className="eyebrow">Parceiros</p>
        <div className="partners">
          {partners.map((p) => (
            <span className={`logo${p.logo ? " has-img" : ""}`} key={p.name} aria-label={p.name} style={p.caps ? { letterSpacing: "0.18em", textTransform: "uppercase", fontSize: "1.05rem" } : undefined}>
              {p.mark === "openlab" ? OPENLAB : p.logo ? <img src={p.logo} alt={p.name} /> : p.parts.map(([t, w]) => <span key={t} style={{ fontWeight: w }}>{t}</span>)}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
