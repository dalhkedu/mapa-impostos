/* ============================================================
   Brasil Transparente — Catálogo Interativo (docs/index.html)
   Grid de tributos · filtros por esfera/categoria · busca
   expansão em modal · animações · impostômetro · deep-link ?tax=
   ============================================================ */
(function () {
  "use strict";

  const TAXES = window.TAXES || [];

  const SPHERE_COLOR = {
    Federal: "var(--federal)",
    Estadual: "var(--estadual)",
    Municipal: "var(--municipal)",
  };

  const REFORM_CLASS = {
    "Será Extinto": "reform-EXTINTO",
    "Fundido (IBS/CBS)": "reform-FUNDIDO",
    "Novo (Pós-Reforma)": "reform-NOVO",
    "Permanece": "reform-PERMANECE",
  };

  const state = {
    sphere: "Todas",
    category: "Todas",
    query: "",
  };

  const grid = document.getElementById("tax-grid");
  const resultsInfo = document.getElementById("results-info");
  const backdrop = document.getElementById("modal-backdrop");
  const modal = document.getElementById("tax-modal");

  /* ---------- Helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => {
      // Entidades escritos por concatenação para evitar re-decodificação em pipelines de texto
      if (c === "&") return "&" + "amp;";
      if (c === "<") return "&" + "lt;";
      if (c === ">") return "&" + "gt;";
      if (c === '"') return "&" + "quot;";
      return "&" + "apos;";
    });

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return TAXES.filter((t) => {
      const okSphere = state.sphere === "Todas" || t.sphere === state.sphere;
      const okCat = state.category === "Todas" || t.category === state.category;
      const okQ =
        !q ||
        [t.acronym, t.name, t.description, t.category, t.sphere, ...(t.destination || [])]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return okSphere && okCat && okQ;
    });
  }

  /* ---------- Render do grid ---------- */
  function render() {
    const list = filtered();
    resultsInfo.innerHTML =
      `Exibindo <strong>${list.length}</strong> de <strong>${TAXES.length}</strong> tributos` +
      (state.sphere !== "Todas" ? ` · esfera <strong>${esc(state.sphere)}</strong>` : "") +
      (state.category !== "Todas" ? ` · categoria <strong>${esc(state.category)}</strong>` : "");

    if (!list.length) {
      grid.innerHTML =
        `<div class="empty-state"><span class="big">🔍</span>` +
        `<strong>Nenhum tributo encontrado</strong><br>Tente outros termos ou limpe os filtros.</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (t, i) => `
        <button class="tax-card" data-id="${esc(t.id)}"
                style="--sphere-color:${SPHERE_COLOR[t.sphere] || "var(--accent)"}; animation-delay:${Math.min(i * 45, 500)}ms"
                aria-haspopup="dialog">
          <div class="card-top">
            <span class="card-icon"><i class="fa-solid ${esc(t.icon)}"></i></span>
            <span>
              <span class="card-acronym">${esc(t.acronym)}</span>
              <span class="card-name">${esc(t.name)}</span>
            </span>
          </div>
          <div class="card-tags">
            <span class="tag sphere">${esc(t.sphere)}</span>
            <span class="tag">${esc(t.category)}</span>
            <span class="tag ${REFORM_CLASS[t.reformStatus] || ""}">${esc(t.reformStatus)}</span>
          </div>
          <span class="card-expand-hint">Ver detalhes <i class="fa-solid fa-arrow-right"></i></span>
        </button>`
      )
      .join("");
  }

  /* ---------- Modal (expansão) ---------- */
  function openTax(id) {
    const t = TAXES.find((x) => x.id === id);
    if (!t) return;
    const color = SPHERE_COLOR[t.sphere] || "var(--accent)";
    modal.style.setProperty("--sphere-color", color);
    modal.querySelector(".modal-inner").innerHTML = `
      <div class="modal-head">
        <span class="card-icon"><i class="fa-solid ${esc(t.icon)}"></i></span>
        <div>
          <h3>${esc(t.acronym)}</h3>
          <p>${esc(t.name)}</p>
        </div>
        <button class="modal-close" id="modal-close" aria-label="Fechar detalhes">&times;</button>
      </div>
      <div class="modal-body">
        <div>
          <h4>Sobre o tributo</h4>
          <p>${esc(t.description)}</p>
        </div>
        <div class="card-tags">
          <span class="tag sphere">Esfera ${esc(t.sphere)}</span>
          <span class="tag">${esc(t.category)}</span>
          <span class="tag ${REFORM_CLASS[t.reformStatus] || ""}">Reforma: ${esc(t.reformStatus)}</span>
        </div>
        <div>
          <h4>Histórico & criação</h4>
          <p>${esc(t.history)}</p>
          <p class="sub">Responsável: ${esc(t.creator)}</p>
        </div>
        <div>
          <h4>Fato gerador</h4>
          <p>${esc(t.event)}</p>
        </div>
        <div>
          <h4>Para onde vai o dinheiro?</h4>
          <div class="dest-list">
            ${t.destination.map((d) => `<span class="tag">${esc(d)}</span>`).join("")}
          </div>
        </div>
        ${t.curiosity ? `
        <div class="curiosity">
          <div class="title"><i class="fa-solid fa-lightbulb"></i> Você sabia?</div>
          <p>"${esc(t.curiosity)}"</p>
        </div>` : ""}
      </div>`;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector("#modal-close").addEventListener("click", closeModal);
    history.replaceState(null, "", "?tax=" + encodeURIComponent(t.id));
  }

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".tax-card");
    if (card) openTax(card.dataset.id);
  });

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
  });

  /* ---------- Filtros (chips) ---------- */
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.dataset.filter; // sphere | category
      state[kind] = btn.dataset.value;
      document
        .querySelectorAll(`[data-filter="${kind}"]`)
        .forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });

  /* Contadores nos chips de esfera */
  document.querySelectorAll("[data-filter='sphere']").forEach((btn) => {
    const v = btn.dataset.value;
    const n = v === "Todas" ? TAXES.length : TAXES.filter((t) => t.sphere === v).length;
    const c = btn.querySelector(".count");
    if (c) c.textContent = n;
  });

  /* ---------- Busca ---------- */
  const search = document.getElementById("tax-search");
  let searchTimer;
  search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = search.value;
      render();
    }, 160);
  });

  /* ---------- Impostômetro (simulado, educativo) ---------- */
  const impEl = document.getElementById("impostometro-value");
  const BASE_PER_SEC = 101471; // estimativa ilustrativa (arrecadação/segundo)
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  let value = 8767123287 + ((Date.now() - start.getTime()) / 1000) * BASE_PER_SEC;
  const fmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  setInterval(() => {
    value += BASE_PER_SEC / 10;
    impEl.textContent = fmt.format(value);
  }, 100);
  impEl.textContent = fmt.format(value);

  /* ---------- Tema (dark por padrão) ---------- */
  const html = document.documentElement;
  const stored = localStorage.getItem("bt-theme");
  if (stored === "light" || stored === "dark") html.setAttribute("data-theme", stored);
  const themeBtn = document.getElementById("theme-toggle");
  function syncTheme() {
    const isDark = html.getAttribute("data-theme") !== "light";
    themeBtn.textContent = isDark ? "🌙 Dark" : "☀️ Light";
  }
  themeBtn.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    localStorage.setItem("bt-theme", next);
    syncTheme();
  });
  syncTheme();

  /* ---------- Deep-link ?tax= ---------- */
  const params = new URLSearchParams(location.search);
  const taxParam = params.get("tax");

  render();
  if (taxParam && TAXES.some((t) => t.id === taxParam)) {
    openTax(taxParam);
  }
})();
