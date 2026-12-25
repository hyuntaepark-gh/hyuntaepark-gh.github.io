(function () {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menus = Array.from(document.querySelectorAll(".topbar details"));
  document.addEventListener("click", function (event) {
    menus.forEach(function (menu) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    menus.forEach(function (menu) {
      if (!menu.open) return;
      menu.open = false;
      if (menu.contains(document.activeElement)) menu.querySelector("summary").focus();
    });
  });


  const eduCwDetails = Array.from(document.querySelectorAll("details.edu-coursework-details"));
  if (eduCwDetails.length) {
    eduCwDetails.forEach(function (detail) {
      const summary = detail.querySelector("summary");
      const countEl = detail.querySelector("[data-edu-cw-count]");
      const courseCount = detail.querySelectorAll("li[data-course]").length;
      if (countEl && courseCount > 0) {
        const isKo = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.lang === "ko";
        countEl.textContent = isKo ? `· ${courseCount}개 과목` : `· ${courseCount} ${courseCount === 1 ? "course" : "courses"}`;
      }
      const syncExpanded = function () {
        if (summary) summary.setAttribute("aria-expanded", detail.open ? "true" : "false");
      };
      syncExpanded();
      detail.addEventListener("toggle", syncExpanded);
    });
  }

  const skillDetails = Array.from(document.querySelectorAll("details.skill-detail"));
  if (skillDetails.length) {
    skillDetails.forEach(function (detail) {
      const summary = detail.querySelector("summary");
      const syncExpanded = function () {
        if (summary) summary.setAttribute("aria-expanded", detail.open ? "true" : "false");
      };
      syncExpanded();
      detail.addEventListener("toggle", function () {
        syncExpanded();
        if (detail.open) {
          skillDetails.forEach(function (other) {
            if (other !== detail && other.open) {
              other.open = false;
              const otherSummary = other.querySelector("summary");
              if (otherSummary) otherSummary.setAttribute("aria-expanded", "false");
            }
          });
        }
      });
    });
  }

  const skillFilter = document.querySelector("[data-skill-filter]");
  if (skillFilter) {
    const tabs = Array.from(skillFilter.querySelectorAll("[data-skill-tab]"));
    const select = skillFilter.querySelector("select");
    const status = skillFilter.querySelector("[role=status]");
    const groups = Array.from(document.querySelectorAll("[data-skill-group]"));
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const updateStatus = function () {
      if (!status) return;
      const visibleGroups = groups.filter(group => !group.hidden);
      const shown = visibleGroups.length;
      const skillCount = visibleGroups.reduce(
        (acc, group) => acc + group.querySelectorAll("details.skill-detail").length,
        0
      );
      const isKo = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.lang === "ko";
      if (shown === groups.length) {
        status.textContent = isKo
          ? `${groups.length}개 카테고리 · ${skillCount}개 기술`
          : `${groups.length} categories · ${skillCount} skills`;
      } else {
        status.textContent = isKo
          ? `${skillCount}개 기술`
          : `${skillCount} ${skillCount === 1 ? "skill" : "skills"}`;
      }
    };

    const applyCategory = function (value, animate) {
      for (const group of groups) {
        const hide = Boolean(value && group.dataset.skillGroup !== value);
        group.hidden = hide;
        if (hide) {
          group.classList.remove("is-entering");
          group.querySelectorAll("details.skill-detail[open]").forEach(function (d) {
            d.open = false;
            const s = d.querySelector("summary");
            if (s) s.setAttribute("aria-expanded", "false");
          });
        } else if (animate && !reducedMotion.matches) {
          group.classList.remove("is-entering");
          void group.offsetWidth;
          group.classList.add("is-entering");
        }
      }
      updateStatus();
    };

    if (tabs.length) {
      const activateTab = function (targetTab, shouldFocus, animate) {
        const value = targetTab.dataset.skillTab || "";
        tabs.forEach(function (tab) {
          const isActive = tab === targetTab;
          tab.setAttribute("aria-selected", isActive ? "true" : "false");
          tab.tabIndex = isActive ? 0 : -1;
        });
        if (shouldFocus) targetTab.focus();
        targetTab.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "nearest",
          inline: "nearest"
        });
        applyCategory(value, animate);
      };

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          activateTab(tab, false, true);
        });
        tab.addEventListener("keydown", function (event) {
          let nextIndex = -1;
          if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
          else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === "Home") nextIndex = 0;
          else if (event.key === "End") nextIndex = tabs.length - 1;
          if (nextIndex >= 0) {
            event.preventDefault();
            activateTab(tabs[nextIndex], true, true);
          }
        });
      });

      applyCategory("", false);
    } else if (select) {
      select.addEventListener("change", function () {
        applyCategory(select.value, false);
      });
    }

    skillFilter.hidden = false;
  }

  const root = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const wide = matchMedia("(min-width: 981px)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
  const approach = (value, target, elapsed, damping) =>
    value + (target - value) * (1 - Math.exp(-elapsed / damping));

  function finishIntro() { delete root.dataset.intro; }
  const lastPill = document.querySelector(".hero-actions > a:last-child");
  if (root.hasAttribute("data-intro")) {
    lastPill?.addEventListener("animationend", finishIntro, { once: true });
    document.addEventListener("focusin", finishIntro, { once: true });
  }

  let activeRoute = null;
  let routeOverride = null;
  const routeBoot = performance.now();
  const internalReferrer = Boolean(document.referrer && new URL(document.referrer).origin === location.origin);

  function restoreRoute() {
    routeOverride?.remove();
    routeOverride = null;
  }

  // When a visitor leaves during an incoming handoff, let the new navigation
  // proceed immediately without asking the browser for a second snapshot.
  window.navigation?.addEventListener("navigate", event => {
    if (event.destination.sameDocument || !motion.matches || routeOverride) return;
    if (!activeRoute && !(internalReferrer && performance.now() - routeBoot < 170)) return;
    activeRoute?.skipTransition();
    routeOverride = document.createElement("style");
    routeOverride.textContent = "@view-transition { navigation: none; }";
    document.head.append(routeOverride);
    event.signal.addEventListener("abort", restoreRoute, { once: true });
  });
  window.addEventListener("pageshow", event => { if (event.persisted) restoreRoute(); });

  function routeDirection(activation) {
    const isBack = activation?.navigationType === "traverse" &&
      activation.entry.index < activation.from?.index;
    root.dataset.routeDirection = isBack ? "back" : "forward";
  }

  function showRouteAccent() {
    if (motion.matches && internalReferrer && navigationType === "navigate" &&
        !root.hasAttribute("data-intro") && !document.hidden) {
      root.dataset.routeFallback = "";
    }
  }

  function routeMotion(event) {
    const transition = event.viewTransition;
    if (!transition) {
      if (event.type === "pagereveal") showRouteAccent();
      return;
    }
    transition.ready.catch(() => {
      if (event.type === "pagereveal") showRouteAccent();
    });

    if (!motion.matches) {
      transition.skipTransition();
      return;
    }

    if (event.type === "pageswap") {
      finishIntro();
      if (activeRoute && activeRoute !== transition) activeRoute.skipTransition();
      delete root.dataset.routeFallback;
    }
    routeDirection(event.activation || window.navigation?.activation);
    if (event.type === "pageswap") return;

    activeRoute = transition;
    root.dataset.routeMotion = "active";
    const release = () => {
      if (activeRoute !== transition) return;
      activeRoute = null;
      root.dataset.routeMotion = "settled";
    };
    transition.finished.then(release, release);
  }

  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  // A destination accent also covers unsupported and skipped snapshots.
  if (!("onpagereveal" in window)) showRouteAccent();
  document.addEventListener("animationend", event => {
    if (event.animationName === "route-accent") delete root.dataset.routeFallback;
  });
  window.addEventListener("pageswap", routeMotion);
  window.addEventListener("pagereveal", routeMotion);

  function storytelling() {
    if (!("IntersectionObserver" in window)) return () => {};

    const chapters = ".section-title, .contact-title, .case-section > h2";
    const pictures = ".project-thumb, .catalog-preview, .case-figure";
    const reveals = Array.from(document.querySelectorAll(
      `${chapters}, ${pictures}, .project, .strength-row, .career-row, .education-row, .journey-step`
    ));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("motion-seen");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    reveals.filter(element => !element.classList.contains("motion-seen")).forEach(element => observer.observe(element));

    if (!wide.matches) return () => observer.disconnect();

    // Measure stationary containers, then write to their children through
    // custom properties. Separating the two passes avoids feedback and reflow.
    const hero = document.querySelector(".hero");
    const tracks = document.querySelectorAll(`main > section:not(.subpage-hero), ${pictures}`);
    const visible = new Set();
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    let frame = 0;

    function render() {
      frame = 0;
      const height = innerHeight;
      const engagement = clamp(scrollY / 140, 0, 1);
      const positions = Array.from(visible, element => {
        const rect = element.getBoundingClientRect();
        const progress = clamp((height / 2 - rect.top - rect.height / 2) / ((height + rect.height) / 2), -1, 1);
        return [element, element === hero ? clamp(scrollY / 360, 0, 1) : progress * engagement];
      });
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      root.style.setProperty("--page-progress", clamp(scrollY / maxScroll, 0, 1).toFixed(4));
      for (const [element, progress] of positions) {
        element.style.setProperty("--motion-progress", progress.toFixed(3));
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    const tracking = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      schedule();
    });

    tracks.forEach(element => tracking.observe(element));
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    schedule();

    return () => {
      observer.disconnect();
      tracking.disconnect();
      events.abort();
      cancelAnimationFrame(frame);
      tracks.forEach(element => element.style.removeProperty("--motion-progress"));
    };
  }

  function pointerMotion() {
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    const stage = document.createElement("div");
    stage.className = "project-float";
    stage.setAttribute("aria-hidden", "true");
    const layers = [new Image(), new Image()];
    for (const layer of layers) {
      layer.alt = "";
      stage.append(layer);
    }
    document.body.append(stage);

    const controls = ".hero-actions .social-link, .contact-actions .social-link, .project-link, .role-tab, .filter-chip, .case-pagination a";
    const thumbnails = ".project-thumb > a, .catalog-preview > a:first-child";
    const dockInset = 8;
    const previewRatio = 1.6;
    const previewDamping = 88;
    const magnetDamping = 62;
    const returnDamping = 92;
    let sample = null;
    let frame = 0;
    let lastTime = 0;
    let button = null;
    let buttonRect = null;
    let buttonHeld = false;
    let buttonX = 0, buttonY = 0, goalButtonX = 0, goalButtonY = 0;
    let project = null;
    let dock = null;
    let previewX = 0, previewY = 0, goalPreviewX = 0, goalPreviewY = 0;
    let shown = 0;
    let revision = 0;

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function resetButton() {
      if (button) {
        delete button.dataset.magnet;
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
      }
      button = null;
      buttonRect = null;
      buttonHeld = false;
      buttonX = buttonY = goalButtonX = goalButtonY = 0;
    }

    function hidePreview() {
      if (project) revision++;
      project = null;
      dock = null;
      delete stage.dataset.open;
    }

    async function showImage(image) {
      const request = ++revision;
      const next = (shown + 1) % layers.length;
      const layer = layers[next];
      layer.src = image.currentSrc || image.src;
      try { await layer.decode(); } catch { return; }
      if (request !== revision || !dock || project?.hidden) return;
      layers[shown].classList.remove("is-current");
      layer.classList.add("is-current");
      shown = next;
      stage.dataset.open = "";
    }

    function readPointer({ target, clientX, clientY }) {
      const hovered = target.closest(controls);
      if (hovered && hovered !== button && !hovered.matches(":focus-visible")) {
        const bounds = hovered.getBoundingClientRect();
        resetButton();
        button = hovered;
        buttonRect = bounds;
      }

      buttonHeld = Boolean(button && hovered === button && !button.matches(":focus-visible"));
      goalButtonX = buttonHeld ? clamp((clientX - buttonRect.left) / buttonRect.width - 0.5, -0.5, 0.5) * 12 : 0;
      goalButtonY = buttonHeld ? clamp((clientY - buttonRect.top) / buttonRect.height - 0.5, -0.5, 0.5) * 8 : 0;

      const candidate = target.closest(".project");
      if (!candidate || target.closest(".project-links, .project-thumb, .catalog-preview")) {
        hidePreview();
        return;
      }
      if (candidate !== project) {
        const media = candidate.querySelector(thumbnails);
        const image = media?.querySelector("img");
        if (!image) { hidePreview(); return; }
        const rect = media.getBoundingClientRect();
        const safeTop = Math.max(rect.top, 76) + dockInset;
        const safeBottom = Math.min(rect.bottom, innerHeight) - dockInset;
        const width = Math.floor(Math.min(288, rect.width - 2 * dockInset, (safeBottom - safeTop) * previewRatio));
        if (width < 152) { hidePreview(); return; }
        project = candidate;
        const left = rect.left + dockInset;
        dock = { left, right: rect.right - dockInset - width, top: safeTop, bottom: safeBottom - width / previewRatio };
        stage.style.width = `${width}px`;
        // Re-anchor immediately on row changes. The image layers do the
        // handoff inside the new lane, away from text and action links.
        previewX = (dock.left + dock.right) / 2;
        previewY = (dock.top + dock.bottom) / 2;
        showImage(image);
      }
      if (dock) {
        goalPreviewX = clamp((dock.left + dock.right) / 2 + (clientX - innerWidth / 2) * 0.10, dock.left, dock.right);
        goalPreviewY = clamp(clientY - 100, dock.top, dock.bottom);
      }
    }

    function draw(time) {
      frame = 0;
      const elapsed = lastTime ? Math.min(time - lastTime, 48) : 16;
      lastTime = time;
      if (sample) {
        readPointer(sample);
        sample = null;
      }
      if (dock) {
        previewX = approach(previewX, goalPreviewX, elapsed, previewDamping);
        previewY = approach(previewY, goalPreviewY, elapsed, previewDamping);
        stage.style.transform = `translate3d(${previewX.toFixed(2)}px,${previewY.toFixed(2)}px,0)`;
      }
      if (button) {
        const damping = buttonHeld ? magnetDamping : returnDamping;
        buttonX = approach(buttonX, goalButtonX, elapsed, damping);
        buttonY = approach(buttonY, goalButtonY, elapsed, damping);
        button.dataset.magnet = buttonHeld ? "active" : "returning";
        button.style.setProperty("--magnet-x", `${buttonX.toFixed(2)}px`);
        button.style.setProperty("--magnet-y", `${buttonY.toFixed(2)}px`);
        if (!buttonHeld && Math.abs(buttonX) + Math.abs(buttonY) < 0.18) resetButton();
      }
      const previewMoving = dock && Math.abs(goalPreviewX - previewX) + Math.abs(goalPreviewY - previewY) > 0.25;
      const buttonMoving = button && Math.abs(goalButtonX - buttonX) + Math.abs(goalButtonY - buttonY) > 0.08;
      if (previewMoving || buttonMoving) schedule();
      else lastTime = 0;
    }

    function clear() {
      hidePreview();
      resetButton();
      sample = null;
      cancelAnimationFrame(frame);
      frame = lastTime = 0;
    }

    document.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") { clear(); return; }
      if (!(event.target instanceof Element)) return;
      sample = event;
      schedule();
    }, options);
    document.addEventListener("pointerdown", hidePreview, options);
    document.addEventListener("click", clear, options);
    document.documentElement.addEventListener("pointerleave", clear, options);
    document.addEventListener("focusin", clear, options);
    for (const event of ["scroll", "resize", "blur"]) window.addEventListener(event, clear, options);

    return () => {
      clear();
      events.abort();
      stage.remove();
    };
  }

  function creativeMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const overlay = document.getElementById("site-menu");
    if (!toggle || !overlay) return;

    const closeBtn = overlay.querySelector("[data-menu-close]");
    const links = Array.from(overlay.querySelectorAll("a"));
    let savedScroll = 0;
    let closeTimer = 0;

    function getFocusable() {
      return Array.from(
        overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(el => !el.hidden);
    }

    function clearCloseTimer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = 0;
      }
    }

    function forceReset() {
      clearCloseTimer();
      overlay.classList.remove("is-open");
      overlay.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }

    function openMenu() {
      clearCloseTimer();
      if (!overlay.hidden && overlay.classList.contains("is-open")) return;
      savedScroll = window.scrollY;
      overlay.hidden = false;
      requestAnimationFrame(() => overlay.classList.add("is-open"));
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      (closeBtn || getFocusable()[0])?.focus({ preventScroll: true });
    }

    function closeMenu(restoreFocus = true, instant = false) {
      clearCloseTimer();
      if (overlay.hidden) return;
      overlay.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (instant || !motion.matches) {
        overlay.hidden = true;
      } else {
        closeTimer = setTimeout(() => {
          closeTimer = 0;
          if (!overlay.classList.contains("is-open")) overlay.hidden = true;
        }, 380);
      }
      if (!instant && !root.classList.contains("chapter-deck")) {
        window.scrollTo({ top: savedScroll, behavior: "instant" });
      }
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }

    toggle.addEventListener("click", () => {
      if (overlay.hidden) openMenu();
      else closeMenu(true, false);
    });
    closeBtn?.addEventListener("click", () => closeMenu(true, false));
    // Immediately clean up overlay state before navigation / View Transitions
    links.forEach(link => link.addEventListener("click", () => forceReset()));

    overlay.addEventListener("click", event => {
      if (event.target === overlay || event.target.hasAttribute("data-menu-backdrop")) {
        closeMenu(true, false);
      }
    });

    document.addEventListener("keydown", event => {
      if (overlay.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true, false);
        return;
      }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Guarantee clean state across View Transitions & bfcache Back/Forward
    window.addEventListener("pageswap", forceReset);
    window.addEventListener("pagehide", forceReset);
    window.addEventListener("pageshow", forceReset);
  }


  function chapterDeck() {
    if (!document.body.classList.contains("page-home")) return () => {};
    const desktopDeck = matchMedia("(min-width: 1025px)");
    if (!desktopDeck.matches || !motion.matches) return () => {};

    const sections = Array.from(document.querySelectorAll("main > section[data-scene]"));
    const railLinks = Array.from(document.querySelectorAll("[data-chapter-link]"));
    if (sections.length < 2) return () => {};

    const events = new AbortController();
    const sig = { signal: events.signal };
    const overlay = document.getElementById("site-menu");
    const TRANSITION_GUARD_MS = 900;
    const WHEEL_DELTA_FLOOR = 26;
    const WHEEL_THRESHOLD = 72;
    const WHEEL_IDLE_RESET_MS = 180;
    const EDGE_DWELL_MS = 220;
    let current = 0;
    let locked = false;
    let lockTimer = 0;
    let wheelAccum = 0;
    let lastWheelAt = 0;
    let lastInternalScrollAt = 0;
    let lastTransitionAt = 0;

    // Activate full-screen deck mode
    root.classList.add("chapter-deck");

    function normalizeDeltaY(event) {
      if (event.deltaMode === 1) return event.deltaY * 16; // DOM_DELTA_LINE
      if (event.deltaMode === 2) return event.deltaY * innerHeight; // DOM_DELTA_PAGE
      return event.deltaY;
    }

    function indexFromHash(hash) {
      const id = (hash || "").replace(/^#/, "");
      if (!id || id === "top") return 0;
      const found = sections.findIndex(sec => sec.id === id);
      return found >= 0 ? found : -1;
    }

    function applyState(idx, updateHash = true) {
      current = clamp(idx, 0, sections.length - 1);
      sections.forEach((sec, i) => {
        if (i < current) sec.dataset.deckPos = "above";
        else if (i > current) sec.dataset.deckPos = "below";
        else sec.dataset.deckPos = "active";
      });

      const activeSec = sections[current];
      const sceneKey = activeSec.dataset.scene;
      // Keep Home hero unnumbered: clear rail highlight on hero
      for (const link of railLinks) {
        const isCurrent = sceneKey !== "hero" && link.dataset.chapterLink === sceneKey;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }

      // Update topbar scroll progress hairline
      const prog = sections.length > 1 ? current / (sections.length - 1) : 0;
      root.style.setProperty("--page-progress", prog.toFixed(4));

      // Trigger reveal animations cleanly for active chapter
      activeSec.querySelectorAll(".section-title, .contact-title, .project, .project-thumb, .strength-row, .career-row, .education-row, .cert-card").forEach(el => {
        el.classList.add("motion-seen");
      });

      if (updateHash) {
        const newHash = activeSec.id ? `#${activeSec.id}` : "#top";
        if (location.hash !== newHash) {
          history.replaceState(null, "", newHash === "#top" ? location.pathname + location.search : newHash);
        }
      }
    }

    function goTo(idx, opts = {}) {
      const target = clamp(idx, 0, sections.length - 1);
      if (target === current && !opts.force) return;
      if (locked && !opts.force) return;
      locked = true;
      wheelAccum = 0;
      lastTransitionAt = performance.now();
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { locked = false; }, TRANSITION_GUARD_MS);

      const dest = sections[target];
      dest.scrollTop = 0;
      applyState(target, opts.updateHash !== false);
    }

    function isMenuOpen() {
      return Boolean(overlay && !overlay.hidden);
    }

    function handleWheel(event) {
      if (isMenuOpen() || event.ctrlKey || event.metaKey) return;
      const now = performance.now();
      const dy = normalizeDeltaY(event);

      // Ignore tiny micro-movements and absorb residual trackpad inertia
      if (Math.abs(dy) < WHEEL_DELTA_FLOOR) {
        lastWheelAt = now;
        return;
      }

      const active = sections[current];
      const maxScroll = active.scrollHeight - active.clientHeight;
      const isScrollable = maxScroll > 4;
      const atTop = active.scrollTop <= 2;
      const atBottom = active.scrollTop + active.clientHeight >= active.scrollHeight - 2;

      // Track natural internal scrolling inside long chapters (e.g., Projects)
      if (isScrollable && ((dy > 0 && !atBottom) || (dy < 0 && !atTop))) {
        wheelAccum = 0;
        lastInternalScrollAt = now;
        lastWheelAt = now;
        return;
      }

      // Prevent residual momentum after internal scrolling or a recent transition from jumping chapters
      if (locked || now - lastTransitionAt < TRANSITION_GUARD_MS) {
        event.preventDefault();
        wheelAccum = 0;
        lastWheelAt = now;
        return;
      }

      if (isScrollable && now - lastInternalScrollAt < EDGE_DWELL_MS) {
        event.preventDefault();
        wheelAccum = 0;
        lastWheelAt = now;
        return;
      }

      // Reset accumulator on idle pause or direction reversal
      if (now - lastWheelAt > WHEEL_IDLE_RESET_MS || (wheelAccum !== 0 && Math.sign(dy) !== Math.sign(wheelAccum))) {
        wheelAccum = 0;
      }
      lastWheelAt = now;
      wheelAccum += dy;

      if (Math.abs(wheelAccum) < WHEEL_THRESHOLD) return;

      if (wheelAccum > 0 && atBottom && current < sections.length - 1) {
        event.preventDefault();
        goTo(current + 1);
      } else if (wheelAccum < 0 && atTop && current > 0) {
        event.preventDefault();
        goTo(current - 1);
      } else {
        wheelAccum = 0;
      }
    }

    function handleKey(event) {
      if (isMenuOpen()) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const active = sections[current];
      const atTop = active.scrollTop <= 2;
      const atBottom = active.scrollTop + active.clientHeight >= active.scrollHeight - 2;

      if ((event.key === "ArrowDown" || event.key === "PageDown") && atBottom && current < sections.length - 1) {
        event.preventDefault();
        goTo(current + 1);
      } else if ((event.key === "ArrowUp" || event.key === "PageUp") && atTop && current > 0) {
        event.preventDefault();
        goTo(current - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(sections.length - 1);
      }
    }

    // Intercept same-page anchor links (rail, nav, hero scroll cue, brand)
    document.addEventListener("click", event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const targetIdx = indexFromHash(link.getAttribute("href"));
      if (targetIdx < 0) return;
      event.preventDefault();
      goTo(targetIdx, { force: true });
    }, sig);

    window.addEventListener("wheel", handleWheel, { passive: false, signal: events.signal });
    window.addEventListener("keydown", handleKey, sig);
    window.addEventListener("hashchange", () => {
      const targetIdx = indexFromHash(location.hash);
      if (targetIdx >= 0) goTo(targetIdx, { force: true, updateHash: false });
    }, sig);

    // Initialize from current URL hash or default to Home (0)
    const initial = indexFromHash(location.hash);
    applyState(initial >= 0 ? initial : 0, false);

    return () => {
      events.abort();
      clearTimeout(lockTimer);
      root.classList.remove("chapter-deck");
      sections.forEach(sec => {
        delete sec.dataset.deckPos;
        sec.scrollTop = 0;
      });
      railLinks.forEach(link => {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
    };
  }

  creativeMenu();
  let stopScenes;
  let stopStory;
  let stopPointer;
  function stopMotion() {
    stopStory?.();
    stopPointer?.();
    stopScenes?.();
    stopStory = stopPointer = stopScenes = null;
  }
  function syncMotion() {
    stopMotion();
    if (!motion.matches) {
      finishIntro();
      activeRoute?.skipTransition();
      delete root.dataset.routeFallback;
      return;
    }
    if (document.hidden) return;
    stopStory = storytelling();
    stopScenes = chapterDeck();
    if (wide.matches && mouse.matches) stopPointer = pointerMotion();
  }
  syncMotion();
  const deckMq = matchMedia("(min-width: 1025px)");
  for (const preference of [motion, wide, mouse, deckMq]) preference.addEventListener("change", syncMotion);
  document.addEventListener("visibilitychange", syncMotion);
  window.addEventListener("pagehide", () => {
    finishIntro();
    stopMotion();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) syncMotion(); });
})();
