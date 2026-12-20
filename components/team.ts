// Drop real photos into public/images/team/ and keep these names (or edit them).
export const team = [
  { name: "Araújo Neves", role: "Tecnologia & Engenharia", about: "sistemas, protótipos e infraestrutura técnica", photo: "/images/team/araujo-neves.jpg" },
  { name: "Francisco Alfredo", role: "Operações & Logística", about: "execução de eventos, equipas e produção no terreno", photo: "/images/team/francisco-alfredo.jpg" },
  { name: "Agnelo", role: "Direção & Produto", about: "visão estratégica, plataformas e experiências digitais", photo: "/images/team/agnelo.jpg" },
  { name: "Clara Leonora", role: "Parcerias & Comunicação", about: "relações institucionais, escolas e divulgação", photo: "/images/team/clara-leonora.jpg" },
];

// Partner marks. Set `logo` to an SVG or PNG path (e.g. "/images/partners/openlab.svg") to replace
// the text wordmark; parts are [text, font weight]. Add or remove entries freely.
export const partners: { name: string; logo: string; mark?: "openlab"; parts: [string, number][]; caps?: boolean }[] = [
  { name: "Liceu N.º 233", logo: "/images/partners/liceu-233.png", parts: [['Liceu', 700], [' N.º 233', 300]] },
  { name: "OpenLab", logo: "", mark: "openlab", parts: [['Open', 300], ['Lab', 700]] },
  { name: "Katav", logo: "", parts: [['Katav', 700]], caps: true },
  { name: "AnkiWeb", logo: "", parts: [['Anki', 700], ['Web', 300]] },
];
