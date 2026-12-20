// @ts-nocheck
export function initOverlays({ events, src, quimica: Q }) {
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbzb8ZhjoZ2LBssyyS_g6nJv9sXWVjeskaZW6ORtFhfRpKbmO66uxn3gOr0pinjfWst4/exec";
  const WA = "244959685067", MAIL = "duxxangola@gmail.com";
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const closeD = (d) => { if (d.dataset.closing) return; d.dataset.closing = "true"; setTimeout(() => d.close(), 280); };
  const copy = async (text, btn) => {
    try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch {} t.remove(); }
    const old = btn.textContent; btn.textContent = "Copiado ✓"; setTimeout(() => (btn.textContent = old), 1600);
  };
  function drawer({ kicker, title, bg }) {
    const d = el(`<dialog class="modal md" aria-label="${esc(title)}"><div class="md-bg"><img src="${src(bg)}" alt=""></div><button type="button" class="md-x">Fechar ×</button><div class="md-body"><div class="md-inner"><p class="md-kicker">${esc(kicker)}</p><h2>${esc(title)}</h2><div class="md-content"></div></div></div></dialog>`);
    d.querySelector(".md-x").onclick = () => closeD(d);
    d.onclick = (e) => e.target === d && closeD(d);
    d.addEventListener("cancel", (e) => { e.preventDefault(); closeD(d); });
    d.addEventListener("close", () => d.remove());
    document.body.append(d); d.showModal();
    return d.querySelector(".md-content");
  }
  const rowHtml = (r) => `<div class="md-row"${r.action ? ` data-open="${r.action}" role="button" tabindex="0"` : ""}><img src="${src(r.thumb)}" alt=""><div><h3>${r.title}</h3><div class="md-meta"><span><small>DATA</small>${r.date}</span><span><small>LOCAL</small>${r.place}</span><span><small>FORMATO</small>${r.format}</span></div></div><span class="md-status">${r.status}</span></div>`;
  const PILLARS = {
    lectures: ["palestras", "01 · APRENDER", "Palestras & Workshops", "Keynotes e painéis definem o rumo e, depois, laboratórios em pequenos grupos permitem construir com as ideias. Tratamos de oradores, programa, salas, equipamento e transmissão."],
    olympiads: ["hackathons-olympiads", "02 · COMPETIR", "Hackathons & Olimpíadas", "Desafios com tempo para equipas ou individuais. Desenhamos os problemas, as regras e os critérios de avaliação, reunimos mentores e conduzimos a pontuação até à entrega de prémios."],
    fairs: ["feiras", "03 · EXPLORAR", "Feiras de Ciência & Tecnologia", "Espaços de exposição onde universidades, empresas e público se encontram. Planeamos a planta, o acolhimento de expositores, as demonstrações ao vivo e a circulação de visitantes."],
  };
  function pillar(k) {
    const [key, kicker, title, more] = PILLARS[k], ev = events[key];
    const slot = drawer({ kicker, title, bg: ev.bg });
    slot.innerHTML = `<p class="md-desc">${more}</p><p class="md-sec">Próximas edições</p>${ev.rows.map(rowHtml).join("")}<p class="md-note">Datas e locais em confirmação.</p><div class="md-actions"><a class="md-primary" href="mailto:${MAIL}?subject=${encodeURIComponent("Planear este evento: " + title)}">Planear este evento <span aria-hidden="true">→</span></a><button type="button" class="md-ghost" data-x>Fechar</button></div>`;
  }
  const fieldHtml = (f) => `<label class="md-field"><span>${f.label}</span>${f.options ? `<select name="${f.id}"><option value="">Seleccionar</option>${f.options.map((o) => `<option>${o}</option>`).join("")}</select>` : f.area ? `<textarea name="${f.id}" rows="4"></textarea>` : `<input name="${f.id}" type="${f.type || "text"}" placeholder="${f.ph || ""}">`}<small class="err" hidden></small></label>`;
  function mountForm(slot, { fields, summaryTitle, submit, payload, ok }) {
    slot.innerHTML = `<form class="md-form" novalidate>${fields.map(fieldHtml).join("")}<p class="md-msg" role="status" aria-live="polite" hidden></p><div class="md-actions"><button class="md-primary" type="submit">${submit} <span aria-hidden="true">→</span></button><button type="button" class="md-ghost" data-x>Fechar</button></div></form>`;
    const form = slot.querySelector("form"), msg = form.querySelector(".md-msg"), btn = form.querySelector('[type="submit"]'), label = btn.innerHTML;
    const show = (html, kind) => { msg.hidden = false; msg.className = "md-msg " + kind; msg.innerHTML = html; };
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (form.dataset.busy) return;
      msg.hidden = true;
      let bad = null; const data = {}, v = {};
      fields.forEach((f) => {
        const input = form.elements[f.id], val = input.value.trim(), err = input.parentElement.querySelector(".err");
        let m = "";
        if (!val && !f.optional) m = "Campo obrigatório";
        else if (val && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) m = "Email inválido";
        else if (val && f.gmail && !/^[^\s@]+@gmail\.com$/i.test(val)) m = "Use um endereço Gmail (@gmail.com)";
        err.hidden = !m; err.textContent = m; input.setAttribute("aria-invalid", String(!!m));
        if (m && !bad) bad = input;
        data[f.label] = val; v[f.id] = val;
      });
      if (bad) return bad.focus();
      const summary = summaryTitle + "\n" + fields.map((f) => `${f.label}: ${data[f.label] || "-"}`).join("\n");
      form.dataset.busy = "1"; btn.disabled = true; btn.textContent = "A enviar...";
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
      try {
        await fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload(v)), signal: ctl.signal });
        form.reset();
        show(ok, "ok");
      } catch {
        try { const k = "dux-submissions", a = JSON.parse(localStorage.getItem(k) || "[]"); a.push({ at: new Date().toISOString(), title: summaryTitle, data }); localStorage.setItem(k, JSON.stringify(a)); } catch {}
        show(`Não foi possível enviar neste momento. Tente novamente ou contacte-nos por <a href="https://wa.me/${WA}?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener">WhatsApp (959685067)</a> ou <a href="mailto:${MAIL}?subject=${encodeURIComponent(summaryTitle)}&body=${encodeURIComponent(summary)}">Gmail (${MAIL})</a>.`, "err");
      } finally {
        clearTimeout(timer); delete form.dataset.busy; btn.disabled = false; btn.innerHTML = label;
      }
    };
    form.elements[fields[0].id].focus();
  }
  const CHEM = [{ id: "escola", label: "Escola" }, { id: "nome", label: "Nome" }, { id: "classe", label: "Classe", ph: "ex.: 11.ª" }, { id: "encarregado", label: "Nome do encarregado" }, { id: "professor", label: "Nome do professor de Química" }, { id: "gmail", label: "Gmail", type: "email", ph: "nome@gmail.com", gmail: true }];
  function inscricaoQuimica() {
    const slot = drawer({ kicker: "INSCRIÇÃO · ENSINO SECUNDÁRIO", title: "Olimpíada de Química 2027", bg: "science-tech-fairs" });
    mountForm(slot, { fields: CHEM, summaryTitle: "Inscrição · Olimpíada de Química 2027", submit: "Submeter inscrição", payload: (v) => ({ tipo: "Olimpíada de Química 2027", escola: v.escola, nome: v.nome, classe: v.classe, encarregado: v.encarregado, professor: v.professor, gmail: v.gmail, mensagem: "" }), ok: "Inscrição recebida com sucesso! Entraremos em contacto através do teu Gmail." });
  }
  function quimica() {
    const slot = drawer({ kicker: "OLIMPÍADAS · ENSINO SECUNDÁRIO", title: "Olimpíada de Química 2027", bg: "science-tech-fairs" });
    slot.innerHTML = `<div class="md-meta md-meta4">${Q.meta.map(([k, v]) => `<span><small>${k}</small>${v}</span>`).join("")}</div><div class="md-prose">${Q.prose.map(([h, t]) => `<h4>${h}</h4><p>${t}</p>`).join("")}</div><div class="md-actions"><button type="button" class="md-primary" data-open="quimica-form">Inscrição <span aria-hidden="true">→</span></button><button type="button" class="md-ghost" data-x>Fechar</button></div>`;
  }
  const crow = (label, value, links) => `<div class="md-crow"><div><small class="md-lab">${label}</small><div>${value}</div></div><div class="md-btns">${links}</div></div>`;
  function contact() {
    const slot = drawer({ kicker: "PARTICIPE · CONTACTOS", title: "Fale connosco", bg: "contactos" });
    slot.innerHTML = `<p class="md-desc">Fale connosco sobre o seu próximo evento. Respondemos pelo canal que preferir.</p><div class="md-clist">` +
      crow("WhatsApp", "959685067", `<a class="md-mini" target="_blank" rel="noopener" href="https://wa.me/${WA}">Abrir</a><button type="button" class="md-mini" data-copy="959685067">Copiar</button>`) +
      crow("Telemóvel", "935982261", `<a class="md-mini" href="tel:+244935982261">Ligar</a><button type="button" class="md-mini" data-copy="935982261">Copiar</button>`) +
      crow("Gmail", MAIL, `<a class="md-mini" href="mailto:${MAIL}">Escrever</a><button type="button" class="md-mini" data-copy="${MAIL}">Copiar</button>`) +
      `</div><p class="md-sec">Deixe uma mensagem</p><div class="md-fslot"></div>`;
    mountForm(slot.querySelector(".md-fslot"), { fields: [{ id: "nome", label: "Nome" }, { id: "contacto", label: "Gmail ou telemóvel" }, { id: "msg", label: "Mensagem", area: true }], summaryTitle: "Mensagem · Contacto DUX", submit: "Enviar mensagem", payload: (v) => ({ tipo: "Mensagem · Contacto", escola: "", nome: v.nome, classe: "", encarregado: "", professor: "", gmail: v.contacto.includes("@") ? v.contacto : "", mensagem: `Contacto: ${v.contacto}\n${v.msg}` }), ok: "Mensagem enviada com sucesso! Responderemos em breve." });
  }
  function partner() {
    const slot = drawer({ kicker: "PARTICIPE · PARCEIROS", title: "Ser parceiro", bg: "parceiros" });
    slot.innerHTML = `<p class="md-desc">Apoie a ciência e a tecnologia como patrocinador ou instituição parceira. Conte-nos quem é e como quer apoiar.</p><div class="md-fslot"></div>`;
    mountForm(slot.querySelector(".md-fslot"), { fields: [{ id: "inst", label: "Instituição" }, { id: "resp", label: "Nome do responsável" }, { id: "email", label: "Email", type: "email", ph: "nome@exemplo.com" }, { id: "tel", label: "Telemóvel", optional: true }, { id: "apoio", label: "Tipo de apoio", options: ["Patrocínio", "Apoio em espécie", "Parceria institucional"] }, { id: "msg", label: "Mensagem", area: true, optional: true }], summaryTitle: "Proposta de parceria · DUX", submit: "Enviar proposta", payload: (v) => ({ tipo: "Proposta de parceria", escola: v.inst, nome: v.resp, classe: "", encarregado: "", professor: "", gmail: v.email, mensagem: `Apoio: ${v.apoio}${v.tel ? " · Telemóvel: " + v.tel : ""}${v.msg ? "\n" + v.msg : ""}` }), ok: "Proposta recebida com sucesso! Entraremos em contacto através do email indicado." });
  }
  function register() {
    const slot = drawer({ kicker: "PARTICIPE · INSCRIÇÕES", title: "Inscrever-me", bg: "inscricoes" });
    slot.innerHTML = `<p class="md-desc">Registe-se para participar nos próximos eventos da DUX.</p><button type="button" class="md-link" data-open="quimica">Olimpíada de Química 2027 · 27 de fevereiro de 2027 <span aria-hidden="true">→</span></button><div class="md-fslot"></div>`;
    mountForm(slot.querySelector(".md-fslot"), { fields: [{ id: "nome", label: "Nome" }, { id: "email", label: "Email", type: "email", ph: "nome@exemplo.com" }, { id: "tel", label: "Telemóvel", optional: true }, { id: "esc", label: "Escola ou instituição" }, { id: "ev", label: "Evento de interesse", options: ["Palestras", "Workshops", "Hackathons", "Olimpíadas", "Feiras"] }, { id: "mod", label: "Modalidade", options: ["Individual", "Em equipa"] }], summaryTitle: "Inscrição em evento · DUX", submit: "Submeter inscrição", payload: (v) => ({ tipo: "Inscrição em evento", escola: v.esc, nome: v.nome, classe: "", encarregado: "", professor: "", gmail: v.email, mensagem: `Evento: ${v.ev} · Modalidade: ${v.mod}${v.tel ? " · Telemóvel: " + v.tel : ""}` }), ok: "Inscrição recebida com sucesso! Entraremos em contacto através do email indicado." });
  }
  const act = (t) => { const [a, b] = t.split(":"); ({ pillar: () => pillar(b), quimica, "quimica-form": inscricaoQuimica, contact, partner, register }[a] || (() => {}))(); };
  const onClick = (e) => {
    const x = e.target.closest("[data-x]"); if (x) return closeD(x.closest("dialog"));
    const c = e.target.closest("[data-copy]"); if (c) return copy(c.dataset.copy, c);
    const t = e.target.closest("[data-open]"); if (t) act(t.dataset.open);
  };
  const onKey = (e) => { const t = e.target.closest?.("[data-open]"); if (t && t === e.target && !/^(BUTTON|A)$/.test(t.tagName) && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); act(t.dataset.open); } };
  const onOpen = (e) => act(e.detail);
  document.addEventListener("click", onClick); document.addEventListener("keydown", onKey); document.addEventListener("dux:open", onOpen);
  return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); document.removeEventListener("dux:open", onOpen); };
}
