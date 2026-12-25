(function () {
  "use strict";

  const list = document.querySelector("[data-projects-list]");
  const discovery = document.querySelector("[data-discovery]");
  if (!list || !discovery) return;

  const SECONDARY_ROLES = new Set([
    "Data Engineering",
    "Applied AI & ML",
    "Full-Stack Data Products"
  ]);

  const projects = Array.from(list.querySelectorAll("[data-project]"));
  const count = document.querySelector("[data-projects-count]");
  const empty = document.querySelector("[data-empty-results]");
  const emptyReset = document.querySelector("[data-empty-reset]");
  const layout = document.querySelector("[data-view-controls]");
  const search = discovery.querySelector("[data-search-input]");
  const demo = discovery.querySelector("[data-demo-toggle]");
  const resetBtn = discovery.querySelector("[data-reset-filters]");
  const advToggle = discovery.querySelector("[data-advanced-toggle]");
  const advPanel = discovery.querySelector("[data-advanced-panel]");
  const advCount = discovery.querySelector("[data-advanced-count]");
  const activeRoleNote = discovery.querySelector("[data-active-role-note]");

  const collectionSelect = discovery.querySelector("[data-collection-select]");
  const categorySelect = discovery.querySelector("[data-category-select]");
  const statusSelect = discovery.querySelector("[data-status-select]");
  const roleButtons = Array.from(discovery.querySelectorAll("[data-role]"));
  const views = layout ? Array.from(layout.querySelectorAll("[data-view]")) : [];

  const initial = new URLSearchParams(window.location.search);
  const state = new URLSearchParams();

  // Compute dynamic collection counts directly from rendered DOM articles
  const collectionCounts = { All: projects.length, "Featured Projects": 0 };
  projects.forEach(project => {
    const col = project.dataset.collection || "";
    if (col && col !== "Featured Projects") {
      collectionCounts[col] = (collectionCounts[col] || 0) + 1;
    }
    if (project.dataset.featured === "true" || col === "Featured Projects") {
      collectionCounts["Featured Projects"] += 1;
    }
  });
  if (collectionSelect) {
    Array.from(collectionSelect.options).forEach(opt => {
      if (opt.value && opt.value in collectionCounts) {
        const base = opt.textContent.replace(/\s*\(\d+\)\s*$/, "");
        opt.textContent = `${base} (${collectionCounts[opt.value]})`;
      }
    });
  }

  // Restore initial state from query params
  const initCol = initial.get("collection");
  if (initCol && initCol !== "All" && collectionSelect && Array.from(collectionSelect.options).some(o => o.value === initCol)) {
    state.set("collection", initCol);
  }
  const initCat = initial.get("category");
  if (initCat && initCat !== "All" && categorySelect && Array.from(categorySelect.options).some(o => o.value === initCat)) {
    state.set("category", initCat);
  }
  const initStatus = initial.get("status");
  if (initStatus && initStatus !== "All" && statusSelect && Array.from(statusSelect.options).some(o => o.value === initStatus)) {
    state.set("status", initStatus);
  }
  const initRole = initial.get("role");
  if (initRole && initRole !== "All" && roleButtons.some(b => b.dataset.role === initRole)) {
    state.set("role", initRole);
  }
  if (initial.get("q")) state.set("q", initial.get("q"));
  if (initial.get("demo") === "1") state.set("demo", "1");
  if (initial.get("view") === "cards") state.set("view", "cards");
  if (initial.get("lang") === "ko" || initial.get("lang") === "en") state.set("lang", initial.get("lang"));

  function formatCount(visible, total) {
    const i18n = window.PORTFOLIO_I18N;
    if (i18n && i18n.lang === "ko") {
      return `${visible}개 프로젝트`;
    }
    return visible === 1 ? "1 Project" : `${visible} Projects`;
  }

  function render() {
    const collection = state.get("collection") || "";
    const role = state.get("role") || "";
    const category = state.get("category") || "";
    const status = state.get("status") || "";
    const query = (state.get("q") || "").toLowerCase().trim();
    const demoOnly = state.has("demo");
    const view = state.get("view") || "list";
    let visible = 0;

    for (const project of projects) {
      const data = project.dataset;
      const collectionMatch = !collection ||
        (collection === "Featured Projects"
          ? data.featured === "true" || data.collection === "Featured Projects"
          : data.collection === collection);
      const searchHaystack = ((data.search || "") + " " + (data.searchKo || "")).toLowerCase();
      project.hidden = Boolean(
        !collectionMatch ||
        (role && !(data.roles || "").split("|").includes(role)) ||
        (category && data.category !== category) ||
        (status && data.status !== status) ||
        (query && !query.split(/\s+/).every(word => searchHaystack.includes(word))) ||
        (demoOnly && data.demo !== "true")
      );
      if (!project.hidden) visible++;
    }

    // Sync shared role pills (All Projects is NOT pressed if a secondary role is active)
    roleButtons.forEach(button => {
      const btnRole = button.dataset.role;
      const pressed = btnRole === "All" ? !role : btnRole === role;
      button.setAttribute("aria-pressed", String(pressed));
    });

    // Show active secondary role badge in toolbar when panel is collapsed
    const isSecondaryRole = Boolean(role && SECONDARY_ROLES.has(role));
    if (activeRoleNote) {
      if (isSecondaryRole && advPanel && advPanel.hidden) {
        const matchedBtn = roleButtons.find(b => b.dataset.role === role);
        const roleLabel = matchedBtn ? matchedBtn.textContent.trim() : role;
        const isKo = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.lang === "ko";
        activeRoleNote.textContent = isKo ? `선택된 직무: ${roleLabel}` : `Role: ${roleLabel}`;
        activeRoleNote.hidden = false;
      } else {
        activeRoleNote.hidden = true;
      }
    }

    // Sync dropdowns
    if (collectionSelect) collectionSelect.value = collection;
    if (categorySelect) categorySelect.value = category;
    if (statusSelect) statusSelect.value = status;

    // Advanced filter counter (collection, category, status, secondary role, live demo only)
    const advActive =
      (collection ? 1 : 0) +
      (category ? 1 : 0) +
      (status ? 1 : 0) +
      (isSecondaryRole ? 1 : 0) +
      (demoOnly ? 1 : 0);
    if (advCount) {
      if (advActive > 0) {
        advCount.textContent = `(${advActive})`;
        advCount.hidden = false;
      } else {
        advCount.textContent = "";
        advCount.hidden = true;
      }
    }
    if (advToggle) {
      advToggle.classList.toggle("has-active-filters", advActive > 0);
    }

    // Reset button active/disabled state
    const anyFilter = Boolean(collection || role || category || status || query || demoOnly);
    if (resetBtn) {
      resetBtn.disabled = !anyFilter;
    }

    // Layout & demo toggle & empty state & result count
    list.dataset.layout = view;
    views.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
    if (demo) { demo.setAttribute("aria-checked", String(demoOnly)); demo.classList.toggle("is-on", demoOnly); }
    if (empty) empty.hidden = visible !== 0;
    if (count) count.textContent = formatCount(visible, projects.length);
  }

  function persist() {
    const url = new URL(window.location.href);
    url.search = state.toString();
    if (url.href !== window.location.href && url.protocol !== "file:") {
      window.history.replaceState(null, "", url);
    }
  }

  function update(param, value) {
    if (value) state.set(param, value);
    else state.delete(param);
    render();
    persist();
  }

  function resetAll() {
    ["collection", "role", "category", "status", "q", "demo"].forEach(param => state.delete(param));
    if (search) search.value = "";
    render();
    persist();
  }

  // Wire events
  roleButtons.forEach(button => {
    button.addEventListener("click", function () {
      const val = button.dataset.role;
      update("role", val === "All" ? "" : val);
    });
  });

  if (collectionSelect) {
    collectionSelect.addEventListener("change", function () { update("collection", collectionSelect.value); });
  }
  if (categorySelect) {
    categorySelect.addEventListener("change", function () { update("category", categorySelect.value); });
  }
  if (statusSelect) {
    statusSelect.addEventListener("change", function () { update("status", statusSelect.value); });
  }

  if (advToggle && advPanel) {
    const closePanel = function (restoreFocus) {
      if (advPanel.hidden) return;
      advPanel.hidden = true;
      advToggle.setAttribute("aria-expanded", "false");
      render();
      if (restoreFocus) advToggle.focus();
    };
    advToggle.addEventListener("click", function () {
      const willOpen = advPanel.hidden;
      advPanel.hidden = !willOpen;
      advToggle.setAttribute("aria-expanded", String(willOpen));
      render();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !advPanel.hidden) {
        closePanel(true);
      }
    });
    document.addEventListener("click", function (event) {
      if (advPanel.hidden) return;
      if (advPanel.contains(event.target) || advToggle.contains(event.target)) return;
      closePanel(false);
    });
  }

  if (search) {
    search.value = state.get("q") || "";
    search.addEventListener("input", function () { update("q", search.value.trim()); });
  }
  if (demo) {
    demo.addEventListener("click", function () {
      const next = state.get("demo") === "1" ? "" : "1";
      update("demo", next);
    });
  }
  views.forEach(button => {
    button.addEventListener("click", function () {
      update("view", button.dataset.view === "cards" ? "cards" : "");
    });
  });
  if (resetBtn) resetBtn.addEventListener("click", resetAll);
  if (emptyReset) emptyReset.addEventListener("click", resetAll);

  render();
  discovery.hidden = false;
  if (layout) layout.hidden = false;
})();
