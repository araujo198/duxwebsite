import { Atom, Presentation, Trophy } from "lucide-react";
import ScrollHero from "@/components/ScrollHero";
import Reveal from "@/components/Reveal";
import Bottom from "@/components/Bottom";
import Media from "@/components/Media";
import Overlays from "@/components/Overlays";
import Team from "@/components/Team";
import About from "@/components/About";
import Nav from "@/components/Nav";
import ScrollCue from "@/components/ScrollCue";
import Particles from "@/components/Particles";

const pillars = [
  { Icon: Presentation, title: "Palestras & Workshops", open: "pillar:lectures", img: "palestras", text: "Palestras de alto nível, keynotes e sessões técnicas práticas." },
  { Icon: Trophy, title: "Hackathons & Olimpíadas", open: "pillar:olympiads", img: "hackathons", text: "Competições intensas que desafiam o talento e aceleram a resolução de problemas." },
  { Icon: Atom, title: "Feiras de Ciência & Tecnologia", open: "pillar:fairs", img: "feiras", text: "Exposições imersivas que unem academia, indústria e sociedade." },
];

export default function Page() {
  return (
    <main>
      <Nav />
      <Overlays />
      <ScrollCue />
      <Particles />
      <ScrollHero />

      <div className="editorial">
      <About />

      <section id="pilares" data-no-particles className="mx-auto max-w-6xl px-6 py-32">
        <Reveal><p className="eyebrow">O que organizamos</p><h2 className="mb-16 text-center text-3xl font-semibold sm:text-5xl">Os Nossos Pilares</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ Icon, title, text, img, open }, i) => (
            <Reveal key={title} delay={i * 180} className="h-full">
              <article role="button" tabIndex={0} data-open={open} className="glass h-full rounded-2xl p-8 md:p-10">
                <Media name={img} />
                <Icon aria-hidden strokeWidth={1.25} className="mb-10 h-10 w-10 text-[#00D2FF]" />
                <h3 className="text-2xl font-medium">{title}</h3>
                <p className="mt-4 font-light leading-relaxed text-white/65">{text}</p>
                <span className="action">Ver detalhes <span aria-hidden>→</span></span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="flex min-h-[80vh] items-center justify-center bg-[radial-gradient(ellipse_at_center,#0077FF2e,#FFB84D0d_40%,transparent_70%)] px-6 py-32 text-center">
        <Reveal>
          <p className="eyebrow">Trabalhe connosco</p>
          <a href="mailto:duxxangola@gmail.com" className="cta inline-block rounded-full px-8 py-5 text-xl font-semibold text-[#050505] sm:px-14 sm:py-7 sm:text-2xl">Organize o seu próximo evento</a>
          <p className="mt-8 text-sm text-white/60 sm:text-base">Faça parceria com a DUX para criar experiências científicas e tecnológicas inesquecíveis</p>
        </Reveal>
      </section>
      <Bottom />
      <Team />
      <footer data-no-particles><span>© 2026 DUX</span><span>Eventos científicos e tecnológicos</span></footer>
      </div>
    </main>
  );
}
