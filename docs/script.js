/* ============================================================
   Brasil Transparente — Documentação (interações leves)
   - Dark mode por padrão + persistência em localStorage
   - Drawer mobile com backdrop
   - Scroll-spy na sidebar (IntersectionObserver)
   - Botão "copiar" em todos os blocos <pre>
   - Voltar ao topo
   ============================================================ */
(function () {
  "use strict";

  const html = document.documentElement;
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("backdrop");
  const hamburger = document.getElementById("hamburger");
  const backToTop = document.getElementById("back-to-top");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const themeButtons = [
    document.getElementById("theme-toggle"),
    document.getElementById("theme-toggle-top"),
  ].filter(Boolean);

  /* ---------- Tema (dark por padrão) ---------- */
  const stored = localStorage.getItem("bt-theme");
  if (stored === "light" || stored === "dark") {
    html.setAttribute("data-theme", stored);
  }

  function syncThemeUI() {
    const isDark = html.getAttribute("data-theme") !== "light";
    themeButtons.forEach((btn) => {
      const icon = btn.querySelector(".theme-icon");
      const label = btn.querySelector(".theme-label");
      if (icon) icon.textContent = isDark ? "🌙" : "☀️";
      else btn.textContent = isDark ? "🌙" : "☀️";
      if (label) label.textContent = isDark ? "Dark mode" : "Light mode";
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }

  function toggleTheme() {
    const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    localStorage.setItem("bt-theme", next);
    syncThemeUI();
  }

  themeButtons.forEach((btn) => btn.addEventListener("click", toggleTheme));
  syncThemeUI();

  /* ---------- Drawer mobile ---------- */
  function openDrawer() {
    sidebar.classList.add("open");
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("show"));
    hamburger.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
    hamburger.setAttribute("aria-expanded", "false");
    setTimeout(() => { backdrop.hidden = true; }, 250);
  }

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.contains("open") ? closeDrawer() : openDrawer();
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  navLinks.forEach((link) =>
    link.addEventListener("click", () => {
      if (window.innerWidth < 960) closeDrawer();
    })
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("open")) closeDrawer();
  });

  /* ---------- Scroll-spy ---------- */
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + id)
    );
  }

  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        // Prioriza a seção mais ao topo entre as visíveis
        const order = sections.map((s) => s.id);
        const current = order.find((id) => visible.has(id));
        if (current) setActive(current);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Botão copiar em blocos de código ---------- */
  document.querySelectorAll("main pre").forEach((pre) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "copiar";
    btn.setAttribute("aria-label", "Copiar código");
    btn.addEventListener("click", async () => {
      const text = pre.querySelector("code")?.innerText ?? "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      btn.textContent = "copiado ✓";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = "copiar";
        btn.classList.remove("copied");
      }, 1800);
    });
    pre.appendChild(btn);
  });

  /* ---------- Voltar ao topo ---------- */
  function onScroll() {
    backToTop.hidden = false;
    backToTop.classList.toggle("show", window.scrollY > 480);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
})();
