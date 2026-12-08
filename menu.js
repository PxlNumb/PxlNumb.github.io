// Monta o menu estilo XMB a partir do conteudo.js. Você não precisa editar este arquivo.
// Navegação: toque/arraste, setas do teclado, roda do mouse, clique nos ícones e itens.

(function () {
  const c = CONTEUDO;
  const palco = document.getElementById("palco");

  const ICONES = {
    perfil: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-4 4-6 7.5-6s6.6 2 7.5 6"/>',
    sobre: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.2"/><circle cx="12" cy="7.9" r="1" fill="currentColor" stroke="none"/>',
    habilidades: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
    projetos: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3"/>',
    servicos: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4"/>',
    pedidos: '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5v-1h6v1M8.6 11.2l1.5 1.5 3-3M8.6 17h6.8"/>',
    trofeus: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3 3 0 0 0 8 10.5M16 6h3.5v1.5a3 3 0 0 1-3.5 3M12 13v4M10 17h4v3h-4zM8.5 20h7"/>',
    experiencia: '<path d="M3.5 11h17v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"/><path d="m3.7 7.6 15.9-3.4.7 3.2L4.4 10.8z"/><path d="m8.3 6.6 1.9 3.4M13.4 5.6l1.9 3.4"/>',
    contato: '<path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  };

  // Cores dos troféus (como no PS3)
  const NIVEIS = { bronze: "#d6905a", prata: "#cfd6e0", ouro: "#f3c964", platina: "#bfe8ff" };
  const SVG_TROFEU = '<svg class="tsvg" viewBox="0 0 24 24" aria-hidden="true">' + ICONES.trofeus + "</svg>";

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }
  function host(u) {
    try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; }
  }

  // Copia um texto para a área de transferência e avisa no próprio botão
  function copiar(texto, btn, rotulo) {
    const ok = () => { btn.textContent = "Copiado ✓"; setTimeout(() => { btn.textContent = rotulo; }, 1800); };
    const falhou = () => { btn.textContent = "Copie: " + texto; };
    const alternativa = () => {
      try {
        const t = document.createElement("textarea");
        t.value = texto;
        t.setAttribute("readonly", "");
        t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(t);
        t.select();
        t.setSelectionRange(0, texto.length);
        const feito = document.execCommand("copy");
        t.remove();
        feito ? ok() : falhou();
      } catch (e) { falhou(); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok, alternativa);
    else alternativa();
  }

  // ---------- sons do menu (gerados pelo navegador, sem arquivos) ----------
  const somLigado = c.som !== false;
  let audioCtx = null, liberado = false, mudo = false;
  try { mudo = localStorage.getItem("som-mudo") === "1"; } catch (e) { /* sem armazenamento: segue sem lembrar */ }

  function contextoAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function tic(tipo) {
    if (!somLigado || mudo || !liberado) return;
    const a = contextoAudio();
    if (!a) return;
    const t = a.currentTime;
    const o = a.createOscillator(), g = a.createGain();
    const f = tipo === "cat" ? 640 : 940;
    o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.08);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + 0.13);
  }
  // Navegadores só liberam som depois do primeiro toque ou tecla
  function liberar() {
    if (liberado) return;
    liberado = true;
    contextoAudio();
  }
  window.addEventListener("pointerdown", liberar, { capture: true, once: true });
  window.addEventListener("keydown", liberar, { capture: true, once: true });

  // Reconhece links do YouTube e do Vimeo e devolve miniatura + endereço do player
  function lerVideo(u) {
    if (!u) return null;
    try {
      const x = new URL(u);
      const h = x.hostname.replace(/^www\.|^m\./, "");
      let id = null, vertical = false;
      if (h === "youtu.be") id = x.pathname.slice(1).split("/")[0];
      else if (h === "youtube.com" || h === "music.youtube.com") {
        if (x.pathname === "/watch") id = x.searchParams.get("v");
        else {
          const m = x.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/);
          if (m) { id = m[2]; vertical = m[1] === "shorts"; }
        }
      }
      if (id && /^[\w-]{6,20}$/.test(id)) {
        return {
          thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
          embed: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1",
          vertical,
        };
      }
      if (h === "vimeo.com") {
        const m = x.pathname.match(/\/(\d+)/);
        if (m) return { thumb: null, embed: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1", vertical: false };
      }
    } catch (e) { /* link inválido: cai no botão "Assistir" */ }
    return null;
  }

  // Para o vídeo quando o item deixa de estar selecionado
  function pararVideo(li) {
    const b = li._video;
    if (b && b.classList.contains("ativo")) {
      b.classList.remove("ativo");
      const f = b.querySelector("iframe");
      if (f) f.remove();
    }
  }

  // ---------- dados das categorias ----------
  const cats = [];
  function addCat(nome, icone, itens) {
    if (itens.length) cats.push({ nome, icone, itens });
  }

  // E-mail e Discord são opcionais: só aparecem se estiverem preenchidos no conteudo.js
  const contatos = [];
  if (c.perfil.email) {
    contatos.push({ titulo: "E-mail", sub: [c.perfil.email], acoes: [{ txt: "Enviar e-mail", url: "mailto:" + c.perfil.email }] });
  }
  if (c.perfil.discord) {
    contatos.push({
      titulo: "Discord",
      sub: [c.perfil.discord, "Me chame por lá"],
      acoes: [{ txt: "Copiar usuário", copiar: c.perfil.discord }],
    });
  }

  // Disponibilidade: "aberto", "ocupado" ou "" (não mostrar)
  const perfilItens = [
    { titulo: c.perfil.nome, sub: [c.perfil.cargo, c.perfil.bio].filter(Boolean), img: c.perfil.foto },
  ];
  if (c.disponibilidade === "aberto") {
    perfilItens.push({ titulo: "Aberto a novos projetos", sub: ["Disponibilidade", "Pode me chamar para um orçamento."], tile: "●", cor: "#8dffa8" });
  } else if (c.disponibilidade === "ocupado") {
    perfilItens.push({ titulo: "Agenda cheia", sub: ["Disponibilidade", "No momento não estou aceitando novos projetos."], tile: "●", cor: "#ff9a9a" });
  }
  addCat("Perfil", "perfil", perfilItens);

  addCat("Sobre", "sobre", (c.sobre || []).map((s, i) =>
    typeof s === "string"
      ? { titulo: i === 0 ? "Sobre mim" : "Mais sobre mim", sub: [s] }
      : { titulo: s.titulo, sub: [s.texto] }
  ));

  addCat("Habilidades", "habilidades", (c.habilidades || []).map((h) =>
    typeof h === "string" ? { titulo: h, sub: [] } : { titulo: h.nome, sub: h.descricao ? [h.descricao] : [] }
  ));

  addCat("Projetos", "projetos", (c.projetos || []).map((p) => {
    const acoes = [];
    const video = lerVideo(p.video);
    if (p.video) acoes.push({ txt: video ? "Abrir vídeo" : "Assistir", url: p.video });
    if (p.link) acoes.push({ txt: "Ver projeto", url: p.link });
    if (p.codigo) acoes.push({ txt: "Código", url: p.codigo });
    return {
      titulo: p.titulo,
      sub: [p.descricao, (p.tags || []).join(" · ")].filter(Boolean),
      img: p.imagem || (video && video.thumb) || "",
      video,
      acoes,
    };
  }));

  // Serviços e preços (tabela por tempo de vídeo)
  const sv = c.servicos || {};
  const servicosItens = [];
  if (sv.intro) servicosItens.push({ titulo: "O que eu edito", sub: [sv.intro, sv.nota].filter(Boolean), tile: "✎" });
  (sv.precos || []).forEach((p) => {
    servicosItens.push({ titulo: p.tempo + "  ·  " + p.preco, sub: p.detalhe ? [p.detalhe] : [], tile: "R$" });
  });
  addCat("Serviços", "servicos", servicosItens);

  // Como funciona o pedido
  addCat("Pedidos", "pedidos", (c.pedido || []).map((s, i) => ({
    titulo: s.titulo, sub: [s.texto].filter(Boolean), tile: String(i + 1),
  })));

  // Troféus (bronze, prata, ouro, platina)
  addCat("Troféus", "trofeus", (c.trofeus || []).map((t) => ({
    titulo: t.titulo,
    sub: [t.descricao, t.nivel ? "Troféu de " + t.nivel : ""].filter(Boolean),
    tileSvg: SVG_TROFEU,
    cor: NIVEIS[t.nivel] || NIVEIS.bronze,
  })));

  addCat("Experiência", "experiencia", (c.experiencia || []).map((x) => ({
    titulo: x.cargo,
    sub: [[x.empresa, x.periodo].filter(Boolean).join(" · "), x.descricao].filter(Boolean),
  })));

  addCat("Contato", "contato", contatos.concat((c.links || []).map((l) => ({
    titulo: l.nome, sub: [host(l.url)], acoes: [{ txt: "Abrir", url: l.url }],
  }))));

  // ---------- DOM ----------
  cats.forEach((cat, i) => {
    const sec = el("section", "cat");
    const btn = el("button", "cat-icone");
    btn.type = "button";
    btn.setAttribute("aria-label", cat.nome);
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONES[cat.icone] + "</svg>";
    const nome = el("span", "cat-nome", cat.nome);
    const ul = el("ul", "itens");

    cat.lis = cat.itens.map((it, j) => {
      const li = el("li", "item");
      const tb = el("div", "tilebox");
      const tile = el("div", "tile");
      const inicial = (it.titulo || "?").trim().charAt(0).toUpperCase();
      if (it.img) {
        const im = el("img");
        im.alt = ""; im.loading = "lazy";
        im.onerror = () => { im.remove(); tile.textContent = inicial; };
        im.src = it.img;
        tile.appendChild(im);
      } else if (it.tileSvg) {
        tile.innerHTML = it.tileSvg; // só usado com ícones definidos neste arquivo
      } else {
        tile.textContent = it.tile || inicial;
      }
      if (it.cor) tile.style.color = it.cor;
      tb.appendChild(tile);

      const tx = el("div", "texto");
      tx.appendChild(el("span", "titulo", it.titulo));
      const det = el("div", "detalhe");
      (it.sub || []).forEach((s) => det.appendChild(el("p", "sub", s)));
      if (it.video) {
        const v = it.video;
        const b = el("button", "video" + (v.vertical ? " vertical" : ""));
        b.type = "button";
        b.setAttribute("aria-label", "Reproduzir vídeo: " + it.titulo);
        if (v.thumb) b.style.backgroundImage = 'url("' + v.thumb + '")';
        b.appendChild(el("span", "play"));
        b.addEventListener("click", () => {
          if (b.classList.contains("ativo")) return;
          const f = document.createElement("iframe");
          f.src = v.embed;
          f.title = it.titulo;
          f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          f.allowFullscreen = true;
          b.classList.add("ativo");
          b.appendChild(f);
        });
        li._video = b;
        det.appendChild(b);
      }
      if (it.acoes && it.acoes.length) {
        const ac = el("div", "acoes");
        it.acoes.forEach((a) => {
          if (a.copiar) {
            const bt = el("button", "chip", a.txt);
            bt.type = "button";
            bt.addEventListener("click", () => copiar(a.copiar, bt, a.txt));
            ac.appendChild(bt);
            return;
          }
          const externo = !a.url.startsWith("mailto:");
          const k = el("a", "chip", a.txt + (externo ? " ↗" : ""));
          k.href = a.url;
          if (externo) { k.target = "_blank"; k.rel = "noopener noreferrer"; }
          ac.appendChild(k);
        });
        det.appendChild(ac);
      }
      tx.appendChild(det);
      li.append(tb, tx);
      li.dataset.i = i;
      li.dataset.j = j;
      ul.appendChild(li);
      return li;
    });

    sec.append(btn, nome, ul);
    palco.appendChild(sec);
    cat.sec = sec;
    cat.btn = btn;
    btn.dataset.i = i;
  });

  // ---------- estado e layout ----------
  const temVideo = (c.projetos || []).some((p) => lerVideo(p.video));
  let sel = 0;
  const idx = cats.map(() => 0);

  function layout() {
    const w = palco.clientWidth, h = palco.clientHeight, m = w < 640;
    const H = m ? 60 : 68;
    const ic = m ? 54 : 68;
    const ancora = m ? Math.max(62, w * 0.19) : Math.max(120, Math.min(w * 0.2, 300));
    const gap = m ? 76 : Math.max(100, Math.min(w * 0.095, 150));
    const folga = m ? 26 : 40;
    const barraY = Math.max(m ? 86 : 100, Math.min(h * 0.24, 200));
    const topoItens = m ? 132 : 150;
    // Em tela grande a prévia do vídeo fica ao lado do texto; no celular, embaixo dele
    const disp = w - (ancora + 50) - 16;
    const lateral = w >= 900 && temVideo;
    const vw = lateral ? Math.min(400, Math.max(260, disp * 0.42)) : 0;
    const larg = Math.max(120, lateral ? disp - vw - 28 : Math.min(560, disp));

    palco.style.setProperty("--H", H + "px");
    palco.style.setProperty("--ic", ic + "px");
    palco.style.setProperty("--larg", larg + "px");
    palco.style.setProperty("--vw", vw + "px");

    cats.forEach((cat, i) => {
      const d = i - sel;
      const x = ancora + d * gap + (d > 0 ? folga : 0);
      cat.sec.style.transform = "translate(" + x + "px," + barraY + "px)";
      cat.sec.style.opacity = i === sel ? 1 : Math.abs(d) > 4 ? 0 : 0.62;
      cat.sec.classList.toggle("sel", i === sel);
      cat.btn.setAttribute("aria-current", i === sel ? "true" : "false");

      const k = idx[i];
      cat.lis.forEach((li, j) => {
        li.classList.toggle("sel", j === k);
        if (j !== k || i !== sel) pararVideo(li);
      });
      const ext = Math.max(0, cat.lis[k].offsetHeight - H) + 8;
      cat.lis.forEach((li, j) => {
        const dj = j - k;
        li.style.transform = "translateY(" + (topoItens + dj * H + (dj > 0 ? ext : 0)) + "px)";
        li.style.opacity = dj === 0 ? 1 : dj > 0 ? 0.8 : dj === -1 ? 0.3 : 0;
        li.style.pointerEvents = i === sel && dj >= -1 ? "auto" : "none";
      });
    });
  }

  function irCat(n) {
    const novo = Math.max(0, Math.min(cats.length - 1, n));
    if (novo === sel) return;
    sel = novo;
    tic("cat");
    layout();
  }
  function irItem(n) {
    const total = cats[sel].lis.length;
    const novo = Math.max(0, Math.min(total - 1, n));
    if (novo === idx[sel]) return;
    idx[sel] = novo;
    tic("item");
    layout();
  }
  function abrir() {
    const chip = cats[sel].lis[idx[sel]].querySelector(".chip");
    if (chip) chip.click();
  }

  // ---------- interações ----------
  palco.addEventListener("click", (e) => {
    if (moveu) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.target.closest("a, .video, .chip")) return; // botões e vídeo funcionam normalmente
    const btn = e.target.closest(".cat-icone");
    if (btn) { irCat(Number(btn.dataset.i)); return; }
    const li = e.target.closest(".item");
    if (!li) return;
    const i = Number(li.dataset.i), j = Number(li.dataset.j);
    if (i !== sel) { irCat(i); return; }
    if (j !== idx[sel]) { irItem(j); return; }
    abrir();
  }, true);

  document.addEventListener("keydown", (e) => {
    const tecla = e.key;
    if (tecla === "ArrowRight") irCat(sel + 1);
    else if (tecla === "ArrowLeft") irCat(sel - 1);
    else if (tecla === "ArrowDown") irItem(idx[sel] + 1);
    else if (tecla === "ArrowUp") irItem(idx[sel] - 1);
    else if (tecla === "Enter" && !e.target.closest("button, a")) abrir();
    else return;
    e.preventDefault();
  });

  let ultimaRoda = 0;
  palco.addEventListener("wheel", (e) => {
    e.preventDefault();
    const agora = performance.now();
    if (agora - ultimaRoda < 140) return;
    ultimaRoda = agora;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) irCat(sel + (e.deltaX > 0 ? 1 : -1));
    else irItem(idx[sel] + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  // Arrastar: horizontal troca de categoria, vertical troca de item
  let sx = 0, sy = 0, ativo = false, moveu = false;
  palco.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; ativo = true; moveu = false; });
  palco.addEventListener("pointermove", (e) => {
    if (!ativo) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) {
      moveu = true; ativo = false;
      irCat(sel + (dx < 0 ? 1 : -1));
    } else if (Math.abs(dy) > 38 && Math.abs(dy) > Math.abs(dx)) {
      moveu = true; sx = e.clientX; sy = e.clientY;
      irItem(idx[sel] + (dy < 0 ? 1 : -1));
    }
  });
  const fim = () => { ativo = false; };
  palco.addEventListener("pointerup", fim);
  palco.addEventListener("pointercancel", fim);

  // ---------- botão de som ----------
  const botaoSom = document.getElementById("som");
  if (botaoSom) {
    if (!somLigado) {
      botaoSom.remove();
    } else {
      const ICONE_SOM = '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>';
      const ICONE_MUDO = '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="m15.5 9.5 5 5M20.5 9.5l-5 5"/>';
      const atualizarSom = () => {
        botaoSom.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (mudo ? ICONE_MUDO : ICONE_SOM) + "</svg>";
        botaoSom.setAttribute("aria-pressed", mudo ? "true" : "false");
        botaoSom.setAttribute("aria-label", mudo ? "Ligar sons do menu" : "Silenciar sons do menu");
      };
      atualizarSom();
      botaoSom.addEventListener("click", () => {
        liberar();
        mudo = !mudo;
        try { localStorage.setItem("som-mudo", mudo ? "1" : "0"); } catch (e) { /* ignora */ }
        atualizarSom();
        tic("item");
      });
    }
  }

  // ---------- relógio ----------
  const relogio = document.getElementById("relogio");
  function hora() {
    const d = new Date();
    relogio.textContent =
      d.toLocaleDateString("pt-BR", { day: "numeric", month: "numeric" }) + "  " +
      d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  }
  hora();
  setInterval(hora, 15000);

  // ---------- título e início ----------
  document.title = c.site.titulo;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", c.site.descricao);

  layout();
  window.addEventListener("resize", layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
