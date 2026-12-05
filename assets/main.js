// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Tema claro/escuro
const botaoTema = document.querySelector(".theme-toggle");
const marcarTema = () => botaoTema.setAttribute("aria-checked", document.documentElement.dataset.theme === "dark");
marcarTema();
botaoTema.addEventListener("click", () => {
  const novo = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = novo;
  localStorage.setItem("tema", novo);
  marcarTema();
});

// Vídeo do YouTube: só carrega o player ao clicar
document.querySelectorAll(".yt").forEach((btn) => {
  btn.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`;
    iframe.title = btn.getAttribute("aria-label");
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    const frame = document.createElement("div");
    frame.className = "yt-frame";
    frame.appendChild(iframe);
    btn.replaceWith(frame);
  });
});

// Relatórios Power BI: só carregam ao clicar
document.querySelectorAll(".pbi-facade").forEach((btn) => {
  btn.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = btn.dataset.src;
    iframe.title = btn.dataset.title;
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });
});

// Visualizador de certificado
const viewer = document.getElementById("viewer");
const viewerImg = viewer.querySelector("img");
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
function abrirImagem(src, alt) {
  viewerImg.src = src;
  viewerImg.alt = alt;
  viewer.showModal();
}

function el(tag, attrs = {}, text) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (text) node.textContent = text;
  return node;
}

function acoes(c) {
  const box = el("div", { class: "cert-actions" });
  if (c.imagem) {
    const b = el("button", { type: "button" }, "Ver certificado");
    b.addEventListener("click", () => abrirImagem(c.imagem, `Certificado: ${c.titulo}`));
    box.appendChild(b);
  }
  if (c.link) box.appendChild(el("a", { href: c.link, target: "_blank", rel: "noopener" }, "Verificar credencial ↗"));
  return box;
}

const ICONE_OK = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"></circle><path d="M8.5 14L7 22l5-3 5 3-1.5-8"></path></svg>';
const ICONE_RELOGIO = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';

// Destaques: em andamento por último, como no protótipo
const destaques = CERTIFICADOS.filter((c) => c.destaque)
  .sort((a, b) => Boolean(a.status) - Boolean(b.status));
const grade = document.getElementById("cert-destaques");
destaques.forEach((c) => {
  const card = el("article", { class: c.status ? "cert pending" : "cert" });
  const icon = el("div", { class: "cert-icon", "aria-hidden": "true" });
  icon.innerHTML = c.status ? ICONE_RELOGIO : ICONE_OK;
  card.appendChild(icon);
  const nome = el("div", { class: "cert-name" });
  nome.appendChild(el("strong", {}, c.titulo));
  nome.appendChild(el("span", {}, `${c.instituicao} · ${c.data}`));
  card.appendChild(nome);
  if (c.status) card.appendChild(el("span", { class: "cert-status" }, c.status));
  else card.appendChild(acoes(c));
  grade.appendChild(card);
});

const outros = document.getElementById("cert-outros");
outros.parentElement.querySelector("summary").textContent = `Ver todos os ${CERTIFICADOS.length} certificados`;
Object.entries(GRUPOS).forEach(([chave, nome]) => {
  const itens = CERTIFICADOS.filter((c) => c.grupo === chave && !c.destaque);
  if (!itens.length) return;
  outros.appendChild(el("h3", {}, nome));
  const ul = el("ul", { class: "cert-list" });
  itens.forEach((c) => {
    const li = el("li");
    li.appendChild(el("span", { class: "t" }, c.titulo));
    li.appendChild(el("span", { class: "m" }, `${c.instituicao} · ${c.data}`));
    if (c.imagem || c.link) li.appendChild(acoes(c));
    ul.appendChild(li);
  });
  outros.appendChild(ul);
});

// Total de certificados no topo
const total = document.getElementById("n-cert");
if (total) total.textContent = CERTIFICADOS.length;
