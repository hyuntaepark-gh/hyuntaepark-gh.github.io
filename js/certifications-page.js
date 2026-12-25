/* Certifications & Professional Development Renderer & Filter Controller */
(function () {
  "use strict";

  var mount = document.querySelector("[data-cert-mount]");
  var homeMount = document.querySelector("[data-cert-home-mount]");
  var homeCountEl = document.querySelector("[data-cert-home-count]");
  var tabsWrap = document.querySelector("[data-cert-tabs]");
  var countEl = document.querySelector("[data-cert-count]");
  var filterBar = document.querySelector("[data-cert-filter]");
  if ((!mount && !homeMount) || !window.PORTFOLIO_CERTIFICATIONS || !window.CERTIFICATION_CATEGORIES) return;

  var HOME_FEATURED_IDS = [
    "google-analytics-certificate",
    "google-linux-and-sql",
    "tableau-data-visualization",
    "google-r-programming",
    "uci-human-resources-analytics",
    "lvmh-ops-supply-chain-retail"
  ];

  var isKo = function () {
    return (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.isKo && window.PORTFOLIO_I18N.isKo()) ||
      document.documentElement.getAttribute("lang") === "ko" ||
      new URLSearchParams(window.location.search).get("lang") === "ko";
  };

  var activeCategory = "";

  var CALENDAR_SVG =
    '<svg class="home-date-pill-icon" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2" y="3" width="12" height="11" rx="2"/>' +
    '<path d="M5.5 1.8v2.4M10.5 1.8v2.4M2 6.5h12"/>' +
    "</svg>";

  var NEUTRAL_ICON_SVG =
    '<svg class="cert-neutral-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="9" r="5"/>' +
    '<path d="M8.7 13.2 7.5 21l4.5-2.6L16.5 21l-1.2-7.8"/>' +
    "</svg>";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isExpired(yyyyMm) {
    if (!yyyyMm || !/^\d{4}-\d{2}$/.test(yyyyMm)) return false;
    var parts = yyyyMm.split("-");
    var expYear = parseInt(parts[0], 10);
    var expMonth = parseInt(parts[1], 10);
    var now = new Date();
    var curYear = now.getFullYear();
    var curMonth = now.getMonth() + 1;
    if (curYear > expYear) return true;
    if (curYear === expYear && curMonth > expMonth) return true;
    return false;
  }

  function sortNewestFirst(list) {
    return list.slice().sort(function (a, b) {
      if (a.issued !== b.issued) return b.issued.localeCompare(a.issued);
      return a.titleEn.localeCompare(b.titleEn);
    });
  }

  function renderCard(item, ko, compactIssuer, homeCompact) {
    var titlePrimary = ko ? item.titleKo : item.titleEn;
    var titleSecondary = ko && item.titleEn !== item.titleKo ? item.titleEn : "";
    var issuerText = ko ? (item.issuerKo || item.issuer) : item.issuer;
    var issuedLabel = ko ? item.issuedLabelKo : item.issuedLabelEn;
    var expiresLabel = ko ? item.expiresLabelKo : item.expiresLabelEn;
    var typeLabel = ko ? item.credentialTypeKo : item.credentialType;
    var skills = ko ? (item.skillsKo || []) : (item.skillsEn || []);

    var logoHtml = item.logoPath
      ? '<img class="cert-logo-img" src="' + escapeHtml(item.logoPath) + '" alt="' + escapeHtml(issuerText) + ' logo" loading="lazy" decoding="async" />'
      : NEUTRAL_ICON_SVG;

    var expiryHtml = "";
    if (item.expires && expiresLabel) {
      var expired = isExpired(item.expires);
      var expPrefix = ko
        ? (expired ? "만료됨 · " : "유효기간 · ")
        : (expired ? "Expired · " : "Expires ");
      var expCls = expired ? "cert-date-pill cert-date-pill--expired" : "cert-date-pill cert-date-pill--expiry";
      expiryHtml =
        '<span class="ui-date-pill ' + expCls + '">' +
        CALENDAR_SVG +
        "<span>" + escapeHtml(expPrefix + expiresLabel) + "</span>" +
        "</span>";
    }

    var typeHtml = typeLabel
      ? '<span class="cert-type-badge">' + escapeHtml(typeLabel) + "</span>"
      : "";

    var skillsHtml = "";
    if (!homeCompact && skills.length) {
      skillsHtml =
        '<div class="cert-skills" aria-label="' + (ko ? "관련 역량" : "Relevant skills") + '">' +
        skills.map(function (s) {
          return '<span class="cert-skill-tag">' + escapeHtml(s) + "</span>";
        }).join("") +
        "</div>";
    }

    var actions = [];
    if (item.verificationUrl) {
      actions.push(
        '<a class="project-link secondary cert-action-link" href="' +
        escapeHtml(item.verificationUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        (ko ? "자격 확인 ↗" : "View Credential ↗") +
        "</a>"
      );
    }
    if (item.certificateFile) {
      actions.push(
        '<a class="project-link secondary cert-action-link" href="' +
        escapeHtml(item.certificateFile) +
        '" target="_blank" rel="noopener noreferrer">' +
        (ko ? "증서 보기 ↗" : "View Certificate ↗") +
        "</a>"
      );
    }
    var actionsHtml = !homeCompact && actions.length
      ? '<div class="cert-card-actions">' + actions.join("") + "</div>"
      : "";

    var issuerLine = compactIssuer
      ? ""
      : '<p class="cert-issuer">' + escapeHtml(issuerText) + "</p>";

    return (
      '<article class="cert-card' + (compactIssuer ? " cert-card--grouped" : "") + (homeCompact ? " cert-card--home" : "") + '" data-cert-id="' + escapeHtml(item.id) + '" data-cert-category="' + escapeHtml(item.category) + '">' +
        '<div class="cert-card-head">' +
          (compactIssuer
            ? ""
            : '<div class="cert-logo-box" aria-hidden="true">' + logoHtml + "</div>") +
          '<div class="cert-card-title-wrap">' +
            '<h3 class="cert-title">' +
              escapeHtml(titlePrimary) +
              (titleSecondary ? ' <span class="cert-title-sub">' + escapeHtml(titleSecondary) + "</span>" : "") +
            "</h3>" +
            issuerLine +
          "</div>" +
        "</div>" +
        '<div class="cert-card-meta">' +
          '<span class="ui-date-pill home-date-pill cert-date-pill">' +
            CALENDAR_SVG +
            "<span>" + escapeHtml((ko ? "취득 · " : "Issued ") + issuedLabel) + "</span>" +
          "</span>" +
          expiryHtml +
          typeHtml +
        "</div>" +
        skillsHtml +
        actionsHtml +
      "</article>"
    );
  }

  function renderCategoryBlock(cat, items, ko, indexNum) {
    var catName = ko ? cat.nameKo : cat.nameEn;
    var sorted = sortNewestFirst(items);
    var prefix = String(indexNum).padStart(2, "0") + " · ";

    /* Group LVMH certificates cleanly when >= 2 share the same category */
    var lvmhItems = sorted.filter(function (c) { return c.issuerGroup === "lvmh"; });
    var bodyHtml = "";

    if (lvmhItems.length >= 2) {
      var nonLvmhItems = sorted.filter(function (c) { return c.issuerGroup !== "lvmh"; });
      bodyHtml +=
        '<div class="cert-issuer-group" data-issuer-group="lvmh">' +
          '<div class="cert-issuer-group-head">' +
            '<div class="cert-logo-box cert-logo-box--sm" aria-hidden="true">' + NEUTRAL_ICON_SVG + "</div>" +
            '<div class="cert-issuer-group-meta">' +
              '<h4 class="cert-issuer-group-title">LVMH</h4>' +
              '<span class="cert-issuer-group-count">' +
                (ko
                  ? lvmhItems.length + "개 개별 수료증"
                  : lvmhItems.length + " separate certificates") +
              "</span>" +
            "</div>" +
          "</div>" +
          '<div class="cert-grid cert-grid--grouped">' +
            lvmhItems.map(function (c) { return renderCard(c, ko, true); }).join("") +
          "</div>" +
        "</div>";

      if (nonLvmhItems.length) {
        bodyHtml +=
          '<div class="cert-grid">' +
            nonLvmhItems.map(function (c) { return renderCard(c, ko, false); }).join("") +
          "</div>";
      }
    } else {
      bodyHtml =
        '<div class="cert-grid">' +
          sorted.map(function (c) { return renderCard(c, ko, false); }).join("") +
        "</div>";
    }

    return (
      '<section class="cert-category-group" data-cert-group="' + escapeHtml(cat.id) + '" aria-labelledby="cert-cat-' + escapeHtml(cat.id) + '">' +
        '<div class="cert-category-head">' +
          '<h2 class="cert-category-heading tech-group-heading" id="cert-cat-' + escapeHtml(cat.id) + '">' +
            escapeHtml(prefix + catName) +
          "</h2>" +
          '<span class="cert-category-count">' +
            (ko ? sorted.length + "건" : sorted.length + (sorted.length === 1 ? " credential" : " credentials")) +
          "</span>" +
        "</div>" +
        bodyHtml +
      "</section>"
    );
  }

  function updateCount(ko, visibleItems, visibleCats) {
    if (!countEl) return;
    if (!activeCategory) {
      countEl.textContent = ko
        ? visibleCats + "개 카테고리 · " + visibleItems + "개 자격증"
        : visibleCats + " categories · " + visibleItems + " credentials";
    } else {
      countEl.textContent = ko
        ? visibleItems + "개 자격증"
        : visibleItems + (visibleItems === 1 ? " credential" : " credentials");
    }
  }

  function renderTabs(ko) {
    if (!tabsWrap) return;
    var cats = window.CERTIFICATION_CATEGORIES.slice().sort(function (a, b) {
      return a.order - b.order;
    });
    var defs = [{ id: "", label: ko ? "전체" : "All" }].concat(
      cats.map(function (c) { return { id: c.id, label: ko ? c.nameKo : c.nameEn }; })
    );
    tabsWrap.setAttribute("aria-label", ko ? "카테고리별 자격증 필터" : "Filter credentials by category");
    tabsWrap.innerHTML = defs.map(function (d) {
      var selected = d.id === activeCategory;
      return (
        '<button type="button" class="skill-tab cert-tab" role="tab"' +
        ' data-cert-tab="' + escapeHtml(d.id) + '"' +
        ' aria-selected="' + (selected ? "true" : "false") + '"' +
        ' tabindex="' + (selected ? "0" : "-1") + '">' +
        escapeHtml(d.label) +
        "</button>"
      );
    }).join("");

    var btns = Array.prototype.slice.call(tabsWrap.querySelectorAll("[data-cert-tab]"));
    btns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-cert-tab") || "";
        render();
        var nextBtn = tabsWrap.querySelector('[data-cert-tab="' + activeCategory + '"]');
        if (nextBtn) nextBtn.focus();
      });
      btn.addEventListener("keydown", function (ev) {
        var nextIdx = idx;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % btns.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + btns.length) % btns.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = btns.length - 1;
        else return;
        ev.preventDefault();
        activeCategory = btns[nextIdx].getAttribute("data-cert-tab") || "";
        render();
        var focusBtn = tabsWrap.querySelector('[data-cert-tab="' + activeCategory + '"]');
        if (focusBtn) focusBtn.focus();
      });
    });
  }

  function render() {
    var ko = isKo();
    var cats = window.CERTIFICATION_CATEGORIES.slice().sort(function (a, b) {
      return a.order - b.order;
    });
    var allItems = window.PORTFOLIO_CERTIFICATIONS;

    var visibleCats = activeCategory
      ? cats.filter(function (c) { return c.id === activeCategory; })
      : cats;

    var totalVisible = 0;
    var html = visibleCats.map(function (cat, idx) {
      var items = allItems.filter(function (item) { return item.category === cat.id; });
      totalVisible += items.length;
      return renderCategoryBlock(cat, items, ko, activeCategory ? cat.order : idx + 1);
    }).join("");

    mount.innerHTML = html;
    renderTabs(ko);
    updateCount(ko, totalVisible, visibleCats.length);
    if (filterBar) filterBar.hidden = false;
  }

  function renderHomePreview() {
    if (!homeMount) return;
    var ko = isKo();
    var allItems = window.PORTFOLIO_CERTIFICATIONS;
    var totalCats = window.CERTIFICATION_CATEGORIES.length;
    var byId = {};
    allItems.forEach(function (item) { byId[item.id] = item; });
    var featured = HOME_FEATURED_IDS
      .map(function (id) { return byId[id]; })
      .filter(Boolean);

    homeMount.innerHTML = featured
      .map(function (item) { return renderCard(item, ko, false, true); })
      .join("");

    if (homeCountEl) {
      homeCountEl.textContent = ko
        ? "총 " + allItems.length + "개 자격증 · " + totalCats + "개 카테고리 중 주요 " + featured.length + "개"
        : featured.length + " featured of " + allItems.length + " credentials · " + totalCats + " categories";
    }
  }

  if (mount) render();
  if (homeMount) renderHomePreview();
})();
