// Papel de parede animado: ondas de seda sobre fundo preto, como no menu do PS3.
// Você não precisa editar este arquivo.

(function () {
  const cv = document.getElementById("onda");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  let w = 0, h = 0, ultimo = 0;
  let parado = false;

  // Fundo em vídeo (opcional, definido em conteudo.js). Se falhar, as ondas assumem.
  const cfg = (typeof CONTEUDO !== "undefined" && CONTEUDO.fundo) || {};
  if (cfg.video) {
    cv.style.opacity = "0"; // as ondas só aparecem se o vídeo não tocar
    const usarOnda = () => { cv.style.opacity = "1"; };
    const vid = document.createElement("video");
    vid.id = "fundo-video";
    vid.src = cfg.video;
    if (cfg.capa) vid.poster = cfg.capa;
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = "auto";
    vid.setAttribute("muted", "");
    vid.setAttribute("playsinline", "");
    vid.setAttribute("aria-hidden", "true");
    cv.parentNode.insertBefore(vid, cv);
    vid.addEventListener("error", usarOnda);

    if (reduzir) {
      // sem animação: fica só a imagem de capa (ou as ondas paradas, se não houver capa)
      if (cfg.capa) parado = true; else usarOnda();
    } else {
      const tentar = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
      vid.addEventListener("playing", () => { parado = true; cv.style.display = "none"; });
      tentar();
      window.addEventListener("pointerdown", tentar, { once: true }); // alguns celulares só liberam após um toque
      setTimeout(() => { if (vid.paused) usarOnda(); }, 3500);
    }
  }

  function ajustar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = w * dpr;
    cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ajustar();
  window.addEventListener("resize", () => { ajustar(); if (reduzir) quadro(8000); });

  // Cada faixa é uma fita larga e translúcida. A espessura varia ao longo do comprimento.
  const faixas = [
    { y: 0.66, a: 0.10, f: 0.9,  s: 0.16, p: 0.0, a2: 0.04, f2: 2.1, s2: 0.11, p2: 1.0, e: 0.17, k: 1.0, al: 0.2 },
    { y: 0.58, a: 0.12, f: 0.75, s: 0.13, p: 2.3, a2: 0.05, f2: 1.7, s2: 0.09, p2: 2.2, e: 0.21, k: 1.2, al: 0.16 },
    { y: 0.74, a: 0.08, f: 1.1,  s: 0.19, p: 4.1, a2: 0.03, f2: 2.6, s2: 0.14, p2: 0.4, e: 0.12, k: 1.4, al: 0.14 },
    { y: 0.48, a: 0.09, f: 0.8,  s: 0.12, p: 5.2, a2: 0.04, f2: 1.9, s2: 0.10, p2: 3.0, e: 0.14, k: 1.1, al: 0.1 },
  ];

  const curva = (f, t, u) =>
    f.y + f.a * Math.sin(u * f.f * TAU + t * f.s + f.p) + f.a2 * Math.sin(u * f.f2 * TAU - t * f.s2 + f.p2);
  const espessura = (f, t, u) => {
    const s = Math.sin(u * Math.PI * f.k + t * 0.07 + f.p);
    return f.e * (0.25 + 0.75 * s * s);
  };

  function desenhar(t) {
    ctx.clearRect(0, 0, w, h);
    const passo = w < 640 ? 12 : 8;
    const n = Math.ceil(w / passo) + 1;
    const fios = w < 640 ? 10 : 15;

    faixas.forEach((f) => {
      const topo = new Array(n), base = new Array(n);
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const y = h * curva(f, t, u);
        topo[i] = y;
        base[i] = y + h * espessura(f, t, u);
      }
      const x = (i) => (i / (n - 1)) * w;

      // preenchimento suave
      ctx.beginPath();
      for (let i = 0; i < n; i++) (i ? ctx.lineTo(x(i), topo[i]) : ctx.moveTo(x(i), topo[i]));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(x(i), base[i]);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, h * (f.y - 0.2), 0, h * (f.y + 0.35));
      g.addColorStop(0, "rgba(210,220,240,0)");
      g.addColorStop(0.5, "rgba(210,222,245," + f.al * 0.55 + ")");
      g.addColorStop(1, "rgba(210,220,240,0)");
      ctx.fillStyle = g;
      ctx.fill();

      // fios finos (efeito de seda)
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(225,235,255," + f.al * 0.9 + ")";
      for (let k = 0; k <= fios; k++) {
        const tt = k / fios;
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const y = topo[i] + (base[i] - topo[i]) * tt;
          i ? ctx.lineTo(x(i), y) : ctx.moveTo(x(i), y);
        }
        ctx.stroke();
      }

      // borda superior brilhante
      ctx.shadowColor = "rgba(190,210,255,0.7)";
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(255,255,255," + f.al * 2 + ")";
      ctx.beginPath();
      for (let i = 0; i < n; i++) (i ? ctx.lineTo(x(i), topo[i]) : ctx.moveTo(x(i), topo[i]));
      ctx.stroke();
      ctx.shadowBlur = 0;
    });

    // esmaece as pontas
    ctx.globalCompositeOperation = "destination-in";
    const m = ctx.createLinearGradient(0, 0, w, 0);
    m.addColorStop(0, "rgba(0,0,0,0.25)");
    m.addColorStop(0.2, "#000");
    m.addColorStop(0.8, "#000");
    m.addColorStop(1, "rgba(0,0,0,0.25)");
    ctx.fillStyle = m;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  }

  function quadro(ms) {
    if (parado) return;
    if (reduzir) { desenhar(ms / 1000); return; }
    if (ms - ultimo >= 33) { // ~30 quadros por segundo
      ultimo = ms;
      desenhar(ms / 1000);
    }
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();
