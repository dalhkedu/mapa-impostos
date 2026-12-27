/* ============================================================
   Brasil Transparente — Catálogo Interativo (docs/index.html)
   Grid de tributos · filtros por esfera/categoria com contagem
   dinâmica · busca ampliada · modal com abas (Detalhes |
   Destinação) · animações · impostômetro · deep-link ?tax=
   ============================================================ */
(function () {
  "use strict";

  const TAXES = window.TAXES || [];

  const SPHERE_COLOR = {
    Federal: "var(--federal)",
    Estadual: "var(--estadual)",
    Municipal: "var(--municipal)",
  };

  const SPHERE_ICON = {
    Federal: "fa-landmark",
    Estadual: "fa-map",
    Municipal: "fa-city",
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
      // Entidades por concatenação para evitar re-decodificação em pipelines de texto
      if (c === "&") return "&" + "amp;";
      if (c === "<") return "&" + "lt;";
      if (c === ">") return "&" + "gt;";
      if (c === '"') return "&" + "quot;";
      return "&" + "apos;";
    });

  function matchesQuery(t, q) {
    if (!q) return true;
    const haystack = [
      t.sigla, t.nome_completo, t.categoria, t.esfera,
      t.descricao, t.base_legal, t.aliquotas, t.fato_gerador,
      t.contribuinte,
      ...(t.destinacao || []).map((d) => d.label + " " + (d.note || "")),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return TAXES.filter((t) => {
      const okSphere = state.sphere === "Todas" || t.esfera === state.sphere;
      const okCat = state.category === "Todas" || t.categoria === state.category;
      return okSphere && okCat && matchesQuery(t, q);
    });
  }

  /* ---------- Contagem dinâmica dos chips ---------- */
  function updateCounts() {
    const q = state.query.trim().toLowerCase();
    // Chips de esfera: respeitam categoria + busca
    document.querySelectorAll("[data-filter='sphere']").forEach((btn) => {
      const v = btn.dataset.value;
      const count =
        v === "Todas"
          ? TAXES.filter((t) => (state.category === "Todas" || t.categoria === state.category) && matchesQuery(t, q)).length
          : TAXES.filter((t) => t.esfera === v && (state.category === "Todas" || t.categoria === state.category) && matchesQuery(t, q)).length;
      const el = btn.querySelector(".count");
      if (el) el.textContent = count;
    });
    // Chips de categoria: respeitam esfera + busca
    document.querySelectorAll("[data-filter='category']").forEach((btn) => {
      const v = btn.dataset.value;
      const count =
        v === "Todas"
          ? TAXES.filter((t) => (state.sphere === "Todas" || t.esfera === state.sphere) && matchesQuery(t, q)).length
          : TAXES.filter((t) => t.categoria === v && (state.sphere === "Todas" || t.esfera === state.sphere) && matchesQuery(t, q)).length;
      let el = btn.querySelector(".count");
      if (!el) {
        el = document.createElement("span");
        el.className = "count";
        btn.appendChild(document.createTextNode(" "));
        btn.appendChild(el);
      }
      el.textContent = count;
    });
  }

  /* ---------- Render do grid ---------- */
  function render() {
    const list = filtered();
    updateCounts();

    resultsInfo.innerHTML =
      `Exibindo <strong>${list.length}</strong> de <strong>${TAXES.length}</strong> tributos` +
      ` · <strong>${TAXES.filter((t) => t.esfera === "Federal").length}</strong> federais,` +
      ` <strong>${TAXES.filter((t) => t.esfera === "Estadual").length}</strong> estaduais,` +
      ` <strong>${TAXES.filter((t) => t.esfera === "Municipal").length}</strong> municipais` +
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
                style="--sphere-color:${SPHERE_COLOR[t.esfera] || "var(--accent)"}; animation-delay:${Math.min(i * 40, 480)}ms"
                aria-haspopup="dialog">
          <div class="card-top">
            <span class="card-icon"><i class="fa-solid ${esc(t.icone)}"></i></span>
            <span>
              <span class="card-acronym">${esc(t.sigla)}</span>
              <span class="card-name">${esc(t.nome_completo)}</span>
            </span>
          </div>
          <div class="card-tags">
            <span class="tag sphere"><i class="fa-solid ${SPHERE_ICON[t.esfera] || "fa-circle"}"></i> ${esc(t.esfera)}</span>
            <span class="tag">${esc(t.categoria)}</span>
            <span class="tag ${REFORM_CLASS[t.status_reforma] || ""}">${esc(t.status_reforma)}</span>
          </div>
          <span class="card-expand-hint">Ver detalhes <i class="fa-solid fa-arrow-right"></i></span>
        </button>`
      )
      .join("");
  }

  /* ---------- Modal com abas (Detalhes | Destinação) ---------- */
  function destPane(t) {
    const items = (t.destinacao || [])
      .map(
        (d) => `
        <div class="dest-item">
          <span class="dest-icon"><i class="fa-solid ${esc(d.icon || "fa-circle-dot")}"></i></span>
          <div class="dest-text">
            <div class="dest-head">
              <strong>${esc(d.label)}</strong>
              <span class="dest-pct">${esc(d.pct)}</span>
            </div>
            ${d.note ? `<p class="dest-note">${esc(d.note)}</p>` : ""}
          </div>
        </div>`
      )
      .join("");
    return `
      <div class="dest-summary">
        <i class="fa-solid ${SPHERE_ICON[t.esfera] || "fa-circle"}"></i>
        Arrecadação ${esc(t.esfera)} — ${esc(t.sigla)}
      </div>
      ${items || `<p class="dest-note">Sem vinculações legais mapeadas.</p>`}`;
  }

  function detailsPane(t) {
    return `
      <div>
        <h4>Sobre o tributo</h4>
        <p>${esc(t.descricao)}</p>
      </div>
      <div class="card-tags">
        <span class="tag sphere"><i class="fa-solid ${SPHERE_ICON[t.esfera] || "fa-circle"}"></i> Esfera ${esc(t.esfera)}</span>
        <span class="tag">${esc(t.categoria)}</span>
        <span class="tag ${REFORM_CLASS[t.status_reforma] || ""}">Reforma: ${esc(t.status_reforma)}</span>
      </div>
      <div class="facts">
        <div class="fact">
          <h4><i class="fa-solid fa-scale-balanced"></i> Base legal</h4>
          <p>${esc(t.base_legal)}</p>
        </div>
        <div class="fact">
          <h4><i class="fa-solid fa-percent"></i> Alíquotas</h4>
          <p>${esc(t.aliquotas)}</p>
        </div>
        <div class="fact">
          <h4><i class="fa-solid fa-bolt"></i> Fato gerador</h4>
          <p>${esc(t.fato_gerador)}</p>
        </div>
        <div class="fact">
          <h4><i class="fa-solid fa-user-check"></i> Contribuinte</h4>
          <p>${esc(t.contribuinte)}</p>
        </div>
        <div class="fact">
          <h4><i class="fa-solid fa-calendar-days"></i> Recolhimento</h4>
          <p>${esc(t.periodicidade)}</p>
        </div>
        <div class="fact">
          <h4><i class="fa-solid fa-clock-rotate-left"></i> Histórico</h4>
          <p>${esc(t.historico)}</p>
          <p class="sub">Responsável: ${esc(t.criador)}</p>
        </div>
      </div>
      ${t.curiosidade ? `
      <div class="curiosity">
        <div class="title"><i class="fa-solid fa-lightbulb"></i> Você sabia?</div>
        <p>"${esc(t.curiosidade)}"</p>
      </div>` : ""}`;
  }

  function openTax(id) {
    const t = TAXES.find((x) => x.id === id);
    if (!t) return;
    const color = SPHERE_COLOR[t.esfera] || "var(--accent)";
    modal.style.setProperty("--sphere-color", color);
    modal.querySelector(".modal-inner").innerHTML = `
      <div class="modal-head">
        <span class="card-icon"><i class="fa-solid ${esc(t.icone)}"></i></span>
        <div>
          <h3>${esc(t.sigla)}</h3>
          <p>${esc(t.nome_completo)}</p>
        </div>
        <button class="modal-close" id="modal-close" aria-label="Fechar detalhes">×</button>
      </div>
      <div class="modal-tabs" role="tablist">
        <button class="mtab active" role="tab" aria-selected="true" data-tab="detalhes">📋 Detalhes</button>
        <button class="mtab" role="tab" aria-selected="false" data-tab="destinacao">🎯 Destinação</button>
      </div>
      <div class="modal-body">
        <div class="tab-pane" id="tab-detalhes">${detailsPane(t)}</div>
        <div class="tab-pane hidden" id="tab-destinacao">${destPane(t)}</div>
      </div>`;

    modal.querySelectorAll(".mtab").forEach((tab) => {
      tab.addEventListener("click", () => {
        modal.querySelectorAll(".mtab").forEach((b) => {
          const on = b === tab;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        const isDest = tab.dataset.tab === "destinacao";
        modal.querySelector("#tab-detalhes").classList.toggle("hidden", isDest);
        modal.querySelector("#tab-destinacao").classList.toggle("hidden", !isDest);
      });
    });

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

  /* ---------- Impostômetro (simulado, soma das 3 esferas) ---------- */
  const impEl = document.getElementById("impostometro-value");
  const BASE_PER_SEC = 101471; // estimativa ilustrativa da arrecadação nacional (Federal + Estadual + Municipal)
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
