/**
 * Phase 11 — Reusable Interactive Data Visualization Engine
 *
 * Components:
 * - Data Pipeline Explorer (animated directional SVG connectors + stage inspector)
 * - System Architecture Explorer (interactive node/edge graph + mobile list)
 * - Database & ERD Explorer (role filter + FK highlighting + column inspector)
 * - Business Analytics (KPI Snapshot + Olist Cohort Retention Heatmap / Curve)
 * - Applied AI & ML Evaluation (verified WAPE benchmark bars + limitations)
 * - Technical Evidence Explorer (expandable SQL/API/doc disclosures)
 *
 * Zero external dependencies. Respects keyboard nav, touch targets, and
 * prefers-reduced-motion. Reads data strictly from window.PORTFOLIO_VIZ_DATA.
 */

(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function tr(key, a, b) {
    if (window.PORTFOLIO_I18N && typeof window.PORTFOLIO_I18N.t === "function") {
      return window.PORTFOLIO_I18N.t(key, a, b);
    }
    var fallback = {
      "viz.sourceScope": "Source & scope: ",
      "viz.evidenceStatus": "Evidence status: ",
      "viz.inputs": "Inputs",
      "viz.outputs": "Outputs",
      "viz.validation": "Validation",
      "viz.technologies": "Technologies",
      "viz.upstream": "Upstream Flows",
      "viz.downstream": "Downstream Flows",
      "viz.entryComp": "Entry component",
      "viz.terminalComp": "Terminal component",
      "viz.implDetails": "Implementation details",
      "viz.filterTables": "Filter database tables",
      "viz.allTables": "All Tables",
      "viz.factCore": "Fact / Core",
      "viz.dimensions": "Dimensions",
      "viz.col": "Column",
      "viz.type": "Type",
      "viz.relationships": "Relationships",
      "viz.allYears": "All Years",
      "viz.heatmap": "Heatmap Matrix",
      "viz.curve": "Retention Curve (m1–m6)",
      "viz.cohortHint": "Select or hover any cohort cell to inspect customer count and retention rate.",
      "viz.retained": "retained",
      "viz.cohortSize": "Cohort size",
      "viz.customers": "customers",
      "viz.weightedAvg": "weighted avg",
      "viz.eligible": "eligible customers",
      "viz.curveNote": "Curve shows customer-weighted average retention across non-null cohorts for m1–m6 (zoomed 0%–1% scale after the m0 = 100% baseline).",
      "viz.evalLimits": "Evaluation Limits & Caveats",
      "viz.evidenceTitle": "Technical Evidence Explorer",
      "viz.evidenceSub": "Expand verified SQL patterns, redacted API schemas, and direct links to source evidence.",
      "viz.publicSafe": "Public-Safe Evidence",
      "viz.tab.pipeline": "Pipeline",
      "viz.tab.arch": "Architecture",
      "viz.tab.erd": "Database & ERD",
      "viz.tab.analytics": "Analytics",
      "viz.tab.aiml": "AI / ML Evaluation",
      "viz.tab.evidence": "Evidence"
    };
    if (key === "viz.showAll") return "Show All (" + a + ")";
    return fallback[key] !== undefined ? fallback[key] : key;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "textContent") {
          node.textContent = val;
        } else if (key.indexOf("on") === 0 && typeof val === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(
          typeof child === "string" ? document.createTextNode(child) : child
        );
      });
    }
    return node;
  }

  function svgEl(tag, attrs, children) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val !== null && val !== undefined) {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (child) {
        if (child) node.appendChild(child);
      });
    }
    return node;
  }

  function makeBadge(label, type) {
    var cls = "viz-badge ";
    if (type === "verified") cls += "viz-badge--verified";
    else if (type === "partial") cls += "viz-badge--partial";
    else cls += "viz-badge--conceptual";
    return el("span", { className: cls }, [
      el("span", { className: "viz-badge--dot", "aria-hidden": "true" }),
      label || "Conceptual"
    ]);
  }

  function makeModuleHeader(data) {
    return el("div", { className: "viz-module-head" }, [
      el("div", {}, [
        el("h3", { className: "viz-module-title", textContent: data.title }),
        data.subtitle
          ? el("p", { className: "viz-module-sub", textContent: data.subtitle })
          : null
      ]),
      makeBadge(data.evidenceLabel, data.evidenceType)
    ]);
  }

  function makeProvenance(text) {
    if (!text) return null;
    return el("p", { className: "viz-provenance" }, [
      el("strong", { textContent: tr("viz.sourceScope") }),
      text
    ]);
  }

  /* =========================================================================
     1. Interactive Data Pipeline Explorer
     ========================================================================= */
  function renderPipeline(data) {
    if (!data || !Array.isArray(data.stages) || !data.stages.length) return null;
    var activeIndex = 0;

    var module = el("div", { className: "viz-module", "data-viz-type": "pipeline" });
    module.appendChild(makeModuleHeader(data));

    var track = el("div", {
      className: "viz-pipeline-track",
      role: "group",
      "aria-label": data.title
    });
    var inspector = el("div", {
      className: "viz-inspector",
      "aria-live": "polite"
    });
    var buttons = [];

    function updateInspector(idx) {
      activeIndex = idx;
      var stage = data.stages[idx];
      buttons.forEach(function (btn, i) {
        btn.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
      inspector.innerHTML = "";
      inspector.appendChild(
        el("div", { className: "viz-inspector-head" }, [
          el("h4", {
            className: "viz-inspector-title",
            textContent: stage.step + " — " + stage.name
          }),
          el("span", { className: "viz-chip", textContent: stage.sub })
        ])
      );
      inspector.appendChild(
        el("p", { className: "viz-inspector-text", textContent: stage.purpose })
      );
      inspector.appendChild(
        el("div", { className: "viz-inspector-grid" }, [
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.inputs") }),
            el("p", { className: "viz-inspector-text", textContent: stage.inputs })
          ]),
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.outputs") }),
            el("p", { className: "viz-inspector-text", textContent: stage.outputs })
          ]),
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.validation") }),
            el("p", { className: "viz-inspector-text", textContent: stage.validation })
          ]),
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.technologies") }),
            el(
              "div",
              { className: "viz-chip-list" },
              (stage.technologies || []).map(function (t) {
                return el("span", { className: "viz-chip", textContent: t });
              })
            )
          ])
        ])
      );
    }

    data.stages.forEach(function (stage, i) {
      var btn = el(
        "button",
        {
          type: "button",
          className: "viz-pipe-node",
          "aria-pressed": i === activeIndex ? "true" : "false",
          onclick: function () { updateInspector(i); }
        },
        [
          el("span", { className: "viz-pipe-step", textContent: stage.step }),
          el("span", { className: "viz-pipe-name", textContent: stage.name }),
          el("span", { className: "viz-pipe-sub", textContent: stage.sub })
        ]
      );
      buttons.push(btn);
      track.appendChild(btn);

      if (i < data.stages.length - 1) {
        var arrow = el("div", { className: "viz-pipe-connector", "aria-hidden": "true" }, [
          svgEl("svg", { viewBox: "0 0 28 20" }, [
            svgEl("path", { class: "viz-flow-line", d: "M0 10 L22 10" }),
            svgEl("path", { d: "M17 5 L24 10 L17 15", fill: "none", stroke: "#2563eb", "stroke-width": "2" })
          ])
        ]);
        track.appendChild(arrow);
      }
    });

    module.appendChild(track);
    module.appendChild(inspector);
    module.appendChild(makeProvenance(data.provenance));
    updateInspector(0);
    return module;
  }

  /* =========================================================================
     2. Interactive System Architecture Explorer
     ========================================================================= */
  function renderArchitecture(data) {
    if (!data || !Array.isArray(data.nodes) || !data.nodes.length) return null;

    var maxX = 0, maxY = 0;
    data.nodes.forEach(function (n) {
      maxX = Math.max(maxX, n.x + n.w + 24);
      maxY = Math.max(maxY, n.y + n.h + 24);
    });
    var nodeMap = {};
    data.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    var module = el("div", { className: "viz-module", "data-viz-type": "architecture" });
    module.appendChild(makeModuleHeader(data));

    var wrap = el("div", { className: "viz-arch-wrap" });
    var svg = svgEl("svg", {
      class: "viz-arch-svg",
      viewBox: "0 0 " + maxX + " " + maxY,
      role: "img",
      "aria-label": data.title
    });

    var defs = svgEl("defs", {}, [
      svgEl("marker", {
        id: "viz-arrow-" + Math.random().toString(36).slice(2, 7),
        viewBox: "0 0 10 10",
        refX: "8",
        refY: "5",
        markerWidth: "6",
        markerHeight: "6",
        orient: "auto-start-reverse"
      }, [
        svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "#2563eb" })
      ])
    ]);
    var markerId = defs.firstChild.getAttribute("id");
    svg.appendChild(defs);

    var edgeEls = [];
    (data.edges || []).forEach(function (edge) {
      var a = nodeMap[edge.from];
      var b = nodeMap[edge.to];
      if (!a || !b) return;
      var x1 = a.x + a.w / 2;
      var y1 = a.y + a.h / 2;
      var x2 = b.x + b.w / 2;
      var y2 = b.y + b.h / 2;
      var dx = x2 - x1, dy = y2 - y1;
      if (Math.abs(dx) >= Math.abs(dy)) {
        x1 = dx >= 0 ? a.x + a.w : a.x;
        x2 = dx >= 0 ? b.x : b.x + b.w;
      } else {
        y1 = dy >= 0 ? a.y + a.h : a.y;
        y2 = dy >= 0 ? b.y : b.y + b.h;
      }
      var line = svgEl("line", {
        x1: x1, y1: y1, x2: x2, y2: y2,
        class: "viz-arch-edge",
        "marker-end": "url(#" + markerId + ")"
      });
      svg.appendChild(line);
      edgeEls.push({ edge: edge, el: line });
    });

    var nodeBtns = {};
    var mobileBtns = {};
    var mobileList = el("div", { className: "viz-arch-list-mobile", role: "group", "aria-label": "Select architecture component" });
    var inspector = el("div", { className: "viz-inspector", "aria-live": "polite" });

    function selectNode(id) {
      var selected = nodeMap[id];
      var relatedIds = new Set([id]);
      var incoming = [], outgoing = [];

      edgeEls.forEach(function (item) {
        var isMatch = item.edge.from === id || item.edge.to === id;
        item.el.classList.toggle("is-active", isMatch);
        item.el.classList.toggle("is-dim", !isMatch);
        if (isMatch) {
          relatedIds.add(item.edge.from);
          relatedIds.add(item.edge.to);
          if (item.edge.to === id) incoming.push(nodeMap[item.edge.from].label + " (" + item.edge.label + ")");
          if (item.edge.from === id) outgoing.push(nodeMap[item.edge.to].label + " (" + item.edge.label + ")");
        }
      });

      data.nodes.forEach(function (n) {
        var g = nodeBtns[n.id];
        g.classList.toggle("is-selected", n.id === id);
        g.classList.toggle("is-related", n.id !== id && relatedIds.has(n.id));
        g.classList.toggle("is-dim", !relatedIds.has(n.id));
        g.setAttribute("aria-pressed", n.id === id ? "true" : "false");
        mobileBtns[n.id].setAttribute("aria-pressed", n.id === id ? "true" : "false");
      });

      inspector.innerHTML = "";
      inspector.appendChild(
        el("div", { className: "viz-inspector-head" }, [
          el("h4", { className: "viz-inspector-title", textContent: selected.label }),
          el("span", { className: "viz-chip", textContent: selected.role })
        ])
      );
      inspector.appendChild(el("p", { className: "viz-inspector-text", textContent: selected.summary }));
      inspector.appendChild(
        el("div", { className: "viz-inspector-grid" }, [
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.upstream") }),
            el("p", { className: "viz-inspector-text", textContent: incoming.length ? incoming.join(" · ") : tr("viz.entryComp") })
          ]),
          el("div", {}, [
            el("span", { className: "viz-inspector-label", textContent: tr("viz.downstream") }),
            el("p", { className: "viz-inspector-text", textContent: outgoing.length ? outgoing.join(" · ") : tr("viz.terminalComp") })
          ])
        ])
      );
      if (selected.details) {
        inspector.appendChild(
          el("details", { className: "viz-evidence-item", style: "margin-top:12px;" }, [
            el("summary", { textContent: tr("viz.implDetails") }),
            el("div", { className: "viz-evidence-body", textContent: selected.details })
          ])
        );
      }
    }

    data.nodes.forEach(function (n) {
      var g = svgEl("g", {
        class: "viz-arch-node-btn",
        role: "button",
        tabindex: "0",
        "aria-label": n.label + " — " + n.sub
      }, [
        svgEl("rect", {
          x: n.x, y: n.y, width: n.w, height: n.h, rx: "4",
          class: "viz-arch-node-rect"
        }),
        svgEl("text", {
          x: n.x + n.w / 2, y: n.y + 27,
          "text-anchor": "middle",
          "font-size": "12", "font-weight": "900", fill: "#0b0d12"
        }, [document.createTextNode(n.label)]),
        svgEl("text", {
          x: n.x + n.w / 2, y: n.y + 45,
          "text-anchor": "middle",
          "font-size": "10", "font-weight": "700", fill: "#475467"
        }, [document.createTextNode(n.sub)])
      ]);
      g.addEventListener("click", function () { selectNode(n.id); });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectNode(n.id);
        }
      });
      svg.appendChild(g);
      nodeBtns[n.id] = g;

      var mBtn = el("button", {
        type: "button",
        className: "viz-arch-chip-btn",
        "aria-pressed": "false",
        textContent: n.label,
        onclick: function () { selectNode(n.id); }
      });
      mobileList.appendChild(mBtn);
      mobileBtns[n.id] = mBtn;
    });

    wrap.appendChild(svg);
    module.appendChild(wrap);
    module.appendChild(mobileList);
    module.appendChild(inspector);
    module.appendChild(makeProvenance(data.provenance));
    selectNode(data.nodes[0].id);
    return module;
  }

  /* =========================================================================
     3. Interactive Database & ERD Explorer
     ========================================================================= */
  function renderErd(data) {
    if (!data || !Array.isArray(data.tables) || !data.tables.length) return null;

    var module = el("div", { className: "viz-module", "data-viz-type": "erd" });
    module.appendChild(makeModuleHeader(data));

    var tableMap = {};
    var maxX = 0, maxY = 0;
    data.tables.forEach(function (t) {
      tableMap[t.id] = t;
      maxX = Math.max(maxX, t.x + t.w + 20);
      maxY = Math.max(maxY, t.y + t.h + 20);
    });

    var filterBar = el("div", { className: "viz-controls-row", role: "group", "aria-label": tr("viz.filterTables") });
    var roleLabels = { all: tr("viz.allTables"), fact: tr("viz.factCore"), dim: tr("viz.dimensions") };
    var currentRole = "all";
    var selectedId = data.tables[0].id;
    var filterBtns = {};

    var grid = el("div", { className: "viz-erd-grid" });
    var canvas = el("div", { className: "viz-erd-canvas" });
    var detail = el("div", { className: "viz-erd-detail", "aria-live": "polite" });
    var svg = svgEl("svg", {
      class: "viz-erd-svg",
      viewBox: "0 0 " + maxX + " " + maxY,
      role: "img",
      "aria-label": data.title
    });

    var edgeItems = [];
    (data.relations || []).forEach(function (rel) {
      var a = tableMap[rel.from], b = tableMap[rel.to];
      if (!a || !b) return;
      var x1 = a.x + a.w / 2, y1 = a.y + a.h / 2;
      var x2 = b.x + b.w / 2, y2 = b.y + b.h / 2;
      var line = svgEl("line", {
        x1: x1, y1: y1, x2: x2, y2: y2,
        class: "viz-erd-edge",
        stroke: "#98a2b3",
        "stroke-width": "1.75"
      });
      svg.appendChild(line);
      edgeItems.push({ rel: rel, el: line });
    });

    var tableNodes = {};

    function updateDetail() {
      var t = tableMap[selectedId];
      if (!t) return;
      detail.innerHTML = "";
      detail.appendChild(el("h4", { textContent: t.name }));
      var roleCls = t.role === "fact" ? "viz-erd-role viz-erd-role--fact" : (t.role === "dim" ? "viz-erd-role viz-erd-role--dim" : "viz-erd-role viz-erd-role--core");
      detail.appendChild(el("span", { className: roleCls, textContent: t.roleLabel }));
      detail.appendChild(el("p", { className: "viz-inspector-text", textContent: t.description }));

      var tbody = el("tbody");
      t.columns.forEach(function (col) {
        var keyBadges = [];
        if (col.key === "PK") keyBadges.push(el("span", { className: "viz-key-tag viz-key-pk", textContent: "PK" }));
        if (col.key === "FK") keyBadges.push(el("span", { className: "viz-key-tag viz-key-fk", textContent: "FK" }));
        tbody.appendChild(el("tr", {}, [
          el("td", {}, keyBadges.concat([col.name])),
          el("td", { style: "color:#475467;font-family:ui-monospace,monospace;", textContent: col.type })
        ]));
      });
      detail.appendChild(el("table", { className: "viz-schema-table" }, [
        el("thead", {}, [el("tr", {}, [el("th", { textContent: tr("viz.col") }), el("th", { textContent: tr("viz.type") })])]),
        tbody
      ]));

      var rels = (data.relations || []).filter(function (r) {
        return r.from === selectedId || r.to === selectedId;
      });
      if (rels.length) {
        detail.appendChild(el("span", { className: "viz-inspector-label", style: "margin-top:12px;", textContent: tr("viz.relationships") }));
        detail.appendChild(el("ul", { className: "viz-rel-list" }, rels.map(function (r) {
          return el("li", {}, [
            el("code", { textContent: r.on }),
            " (" + r.card + ")"
          ]);
        })));
      }
    }

    function applyState() {
      var related = new Set([selectedId]);
      edgeItems.forEach(function (item) {
        var active = item.rel.from === selectedId || item.rel.to === selectedId;
        item.el.classList.toggle("is-active", active);
        item.el.setAttribute("stroke", active ? "#2563eb" : "#cbd5e1");
        item.el.setAttribute("stroke-width", active ? "2.6" : "1.5");
        item.el.setAttribute("stroke-dasharray", active ? "6 4" : "none");
        if (active) {
          related.add(item.rel.from);
          related.add(item.rel.to);
        }
      });

      data.tables.forEach(function (t) {
        var g = tableNodes[t.id];
        var roleMatch = currentRole === "all" || (currentRole === "fact" ? t.role === "fact" : t.role === "dim");
        var opacity = !roleMatch ? 0.25 : (related.has(t.id) ? 1 : 0.45);
        g.style.opacity = String(opacity);
        var rect = g.querySelector("rect");
        rect.setAttribute("stroke", t.id === selectedId ? "#0b0d12" : (related.has(t.id) ? "#2563eb" : "#98a2b3"));
        rect.setAttribute("stroke-width", t.id === selectedId ? "2.8" : "1.4");
      });

      Object.keys(filterBtns).forEach(function (k) {
        filterBtns[k].setAttribute("aria-pressed", k === currentRole ? "true" : "false");
      });
      updateDetail();
    }

    data.tables.forEach(function (t) {
      var headerFill = t.role === "fact" ? "#c8ff4d" : (t.role === "dim" ? "#dce8ff" : "#efe8ff");
      var g = svgEl("g", {
        style: "cursor:pointer;",
        role: "button",
        tabindex: "0",
        "aria-label": t.name + " (" + t.roleLabel + ", " + t.columns.length + " columns)"
      }, [
        svgEl("rect", { x: t.x, y: t.y, width: t.w, height: t.h, rx: "4", fill: "#ffffff", stroke: "#0b0d12", "stroke-width": "1.5" }),
        svgEl("rect", { x: t.x + 1, y: t.y + 1, width: t.w - 2, height: 24, rx: "3", fill: headerFill }),
        svgEl("text", { x: t.x + 8, y: t.y + 17, "font-size": "10.5", "font-weight": "900", fill: "#0b0d12" }, [
          document.createTextNode(t.name.length > 24 ? t.name.slice(0, 22) + "…" : t.name)
        ])
      ]);

      var visibleCols = t.columns.slice(0, Math.floor((t.h - 32) / 14));
      visibleCols.forEach(function (col, idx) {
        var prefix = col.key ? "[" + col.key + "] " : "";
        var txt = prefix + col.name;
        if (txt.length > 26) txt = txt.slice(0, 24) + "…";
        g.appendChild(svgEl("text", {
          x: t.x + 8,
          y: t.y + 39 + idx * 14,
          "font-size": "9.5",
          "font-weight": col.key ? "800" : "500",
          fill: col.key === "PK" ? "#0b0d12" : (col.key === "FK" ? "#174ea6" : "#475467")
        }, [document.createTextNode(txt)]));
      });

      g.addEventListener("click", function () { selectedId = t.id; applyState(); });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectedId = t.id;
          applyState();
        }
      });
      svg.appendChild(g);
      tableNodes[t.id] = g;
    });

    Object.keys(roleLabels).forEach(function (roleKey) {
      var btn = el("button", {
        type: "button",
        className: "viz-pill-btn",
        "aria-pressed": roleKey === currentRole ? "true" : "false",
        textContent: roleLabels[roleKey],
        onclick: function () { currentRole = roleKey; applyState(); }
      });
      filterBtns[roleKey] = btn;
      filterBar.appendChild(btn);
    });

    canvas.appendChild(svg);
    grid.appendChild(canvas);
    grid.appendChild(detail);
    module.appendChild(filterBar);
    module.appendChild(grid);
    module.appendChild(makeProvenance(data.provenance));
    applyState();
    return module;
  }

  /* =========================================================================
     4. Business Analytics: KPI Snapshot & Olist Cohort Retention
     ========================================================================= */
  function renderKpiSnapshot(data) {
    var module = el("div", { className: "viz-module", "data-viz-type": "analytics-kpi" });
    module.appendChild(makeModuleHeader(data));
    var grid = el("div", { className: "viz-kpi-grid" }, data.metrics.map(function (m) {
      var cls = "viz-kpi-card" + (m.tone === "neg" ? " viz-kpi-card--neg" : (m.tone === "accent" ? " viz-kpi-card--accent" : ""));
      return el("div", { className: cls }, [
        el("div", { className: "viz-kpi-label", textContent: m.label }),
        el("div", { className: "viz-kpi-value", textContent: m.value }),
        el("div", { className: "viz-kpi-note", textContent: m.note })
      ]);
    }));
    module.appendChild(grid);
    module.appendChild(makeProvenance(data.provenance));
    return module;
  }

  function heatColor(val) {
    if (val === null || val === undefined) return "#f9fafb";
    if (val >= 99) return "#2563eb";
    if (val >= 0.6) return "#a5c8ff";
    if (val >= 0.4) return "#c7ddff";
    if (val >= 0.2) return "#e2eeff";
    return "#f1f6ff";
  }

  function renderCohortExplorer(data) {
    var module = el("div", { className: "viz-module", "data-viz-type": "analytics-cohort" });
    module.appendChild(makeModuleHeader(data));

    var yearFilter = "all";
    var viewMode = "heatmap"; // "heatmap" | "curve"

    var controls = el("div", { className: "viz-controls-row", role: "group", "aria-label": "Cohort explorer controls" });
    var yearBtns = {};
    ["all", "2016", "2017", "2018"].forEach(function (yr) {
      var btn = el("button", {
        type: "button",
        className: "viz-pill-btn",
        "aria-pressed": yr === yearFilter ? "true" : "false",
        textContent: yr === "all" ? tr("viz.allYears") : yr,
        onclick: function () { yearFilter = yr; renderView(); }
      });
      yearBtns[yr] = btn;
      controls.appendChild(btn);
    });

    var spacer = el("span", { style: "flex:1 1 auto;" });
    controls.appendChild(spacer);

    var modeBtns = {};
    [["heatmap", tr("viz.heatmap")], ["curve", tr("viz.curve")]].forEach(function (pair) {
      var btn = el("button", {
        type: "button",
        className: "viz-pill-btn",
        "aria-pressed": pair[0] === viewMode ? "true" : "false",
        textContent: pair[1],
        onclick: function () { viewMode = pair[0]; renderView(); }
      });
      modeBtns[pair[0]] = btn;
      controls.appendChild(btn);
    });

    var body = el("div");
    var tooltip = el("div", { className: "viz-tooltip-bar", "aria-live": "polite" }, [
      el("span", { textContent: tr("viz.cohortHint") })
    ]);

    function renderView() {
      Object.keys(yearBtns).forEach(function (k) {
        yearBtns[k].setAttribute("aria-pressed", k === yearFilter ? "true" : "false");
      });
      Object.keys(modeBtns).forEach(function (k) {
        modeBtns[k].setAttribute("aria-pressed", k === viewMode ? "true" : "false");
      });

      var rows = data.rows.filter(function (r) {
        return yearFilter === "all" || r.year === yearFilter;
      });
      body.innerHTML = "";

      if (viewMode === "heatmap") {
        var thead = el("thead", {}, [
          el("tr", {}, [
            el("th", { textContent: tr("viz.cohortHeader") === "viz.cohortHeader" ? "Cohort" : tr("viz.cohortHeader") }),
            el("th", { textContent: tr("viz.customersHeader") === "viz.customersHeader" ? "Customers" : tr("viz.customersHeader") })
          ].concat(data.periods.map(function (p) {
            return el("th", { textContent: p });
          })))
        ]);
        var tbody = el("tbody");
        rows.forEach(function (row) {
          var rowEl = el("tr", {}, [
            el("td", { className: "viz-cohort-month", textContent: row.month.slice(0, 7) }),
            el("td", { className: "viz-cohort-size", textContent: row.size.toLocaleString() })
          ]);
          row.vals.forEach(function (v, pi) {
            var isNull = v === null || v === undefined;
            var td = el("td", {
              className: isNull ? "viz-cohort-null" : "viz-cohort-cell",
              tabindex: isNull ? null : "0",
              style: "background:" + heatColor(v) + ";color:" + (v >= 99 ? "#ffffff" : "#0b0d12") + ";",
              textContent: isNull ? "—" : v.toFixed(1) + "%"
            });
            if (!isNull) {
              var announce = function () {
                tooltip.innerHTML = "";
                tooltip.appendChild(el("span", {}, [
                  el("strong", { textContent: row.month + " · " + data.periods[pi] + ": " }),
                  v.toFixed(1) + "% " + tr("viz.retained")
                ]));
                tooltip.appendChild(el("span", {
                  style: "color:#475467;",
                  textContent: tr("viz.cohortSize") + ": " + row.size.toLocaleString() + " " + tr("viz.customers")
                }));
              };
              td.addEventListener("mouseenter", announce);
              td.addEventListener("focus", announce);
              td.addEventListener("click", announce);
            }
            rowEl.appendChild(td);
          });
          tbody.appendChild(rowEl);
        });
        body.appendChild(el("div", { className: "viz-table-scroll" }, [
          el("table", { className: "viz-cohort-table" }, [thead, tbody])
        ]));
      } else {
        // Average weighted retention for m1..m6 across filtered cohorts (excluding null)
        var periods = data.periods.slice(1);
        var points = periods.map(function (p, idx) {
          var mIdx = idx + 1;
          var sumW = 0, sumN = 0;
          rows.forEach(function (r) {
            if (r.vals[mIdx] !== null && r.vals[mIdx] !== undefined) {
              sumW += r.vals[mIdx] * r.size;
              sumN += r.size;
            }
          });
          return {
            period: p,
            val: sumN > 0 ? sumW / sumN : null,
            n: sumN
          };
        });

        var w = 640, h = 230, padL = 52, padR = 24, padT = 22, padB = 38;
        var svg = svgEl("svg", {
          class: "viz-chart-svg",
          viewBox: "0 0 " + w + " " + h,
          role: "img",
          "aria-label": "Weighted average retention curve for months m1 through m6"
        });
        var yMax = 1.0;
        [0, 0.25, 0.5, 0.75, 1.0].forEach(function (tick) {
          var y = padT + (1 - tick / yMax) * (h - padT - padB);
          svg.appendChild(svgEl("line", { x1: padL, y1: y, x2: w - padR, y2: y, stroke: "#e4e7ec", "stroke-width": "1" }));
          svg.appendChild(svgEl("text", { x: padL - 8, y: y + 4, "text-anchor": "end", "font-size": "10", fill: "#475467" }, [
            document.createTextNode(tick.toFixed(2) + "%")
          ]));
        });

        var pathD = "";
        points.forEach(function (pt, idx) {
          if (pt.val === null) return;
          var x = padL + (idx / (points.length - 1)) * (w - padL - padR);
          var y = padT + (1 - Math.min(pt.val, yMax) / yMax) * (h - padT - padB);
          pathD += (pathD ? " L " : "M ") + x.toFixed(1) + " " + y.toFixed(1);
        });
        if (pathD) {
          svg.appendChild(svgEl("path", { d: pathD, fill: "none", stroke: "#2563eb", "stroke-width": "3" }));
        }
        points.forEach(function (pt, idx) {
          var x = padL + (idx / (points.length - 1)) * (w - padL - padR);
          svg.appendChild(svgEl("text", { x: x, y: h - 14, "text-anchor": "middle", "font-size": "11", "font-weight": "800", fill: "#0b0d12" }, [
            document.createTextNode(pt.period)
          ]));
          if (pt.val !== null) {
            var y = padT + (1 - Math.min(pt.val, yMax) / yMax) * (h - padT - padB);
            var dot = svgEl("circle", { cx: x, cy: y, r: "6", fill: "#c8ff4d", stroke: "#0b0d12", "stroke-width": "2", style: "cursor:pointer;" });
            dot.addEventListener("mouseenter", function () {
              tooltip.innerHTML = "";
              tooltip.appendChild(el("span", {}, [
                el("strong", { textContent: pt.period + " " + tr("viz.weightedAvg") + ": " }),
                pt.val.toFixed(2) + "% " + tr("viz.retained")
              ]));
              tooltip.appendChild(el("span", { style: "color:#475467;", textContent: tr("viz.eligible") + ": n = " + pt.n.toLocaleString() }));
            });
            svg.appendChild(dot);
            svg.appendChild(svgEl("text", { x: x, y: Math.max(14, y - 12), "text-anchor": "middle", "font-size": "10", "font-weight": "800", fill: "#0b0d12" }, [
              document.createTextNode(pt.val.toFixed(2) + "%")
            ]));
          }
        });
        body.appendChild(svg);
        body.appendChild(el("p", {
          className: "viz-module-sub",
          style: "margin-top:8px;",
          textContent: tr("viz.curveNote")
        }));
      }
    }

    module.appendChild(controls);
    module.appendChild(body);
    module.appendChild(tooltip);
    module.appendChild(makeProvenance(data.provenance));
    renderView();
    return module;
  }

  /* =========================================================================
     5. Applied AI & ML Evaluation Module
     ========================================================================= */
  function renderAiMl(data) {
    if (!data || !Array.isArray(data.bars)) return null;
    var module = el("div", { className: "viz-module", "data-viz-type": "aiml-eval" });
    module.appendChild(makeModuleHeader(data));

    var max = data.maxScale || 25;
    var barsWrap = el("div", { className: "viz-metric-bars" });
    data.bars.forEach(function (bar) {
      var pct = Math.min(100, (bar.value / max) * 100).toFixed(1);
      barsWrap.appendChild(el("div", { className: "viz-bar-row" }, [
        el("span", { className: "viz-bar-label", textContent: bar.label }),
        el("div", { className: "viz-bar-track", role: "img", "aria-label": bar.label + ": " + bar.value + "% " + data.metricUnit }, [
          el("div", {
            className: "viz-bar-fill" + (bar.kind === "baseline" ? " viz-bar-fill--baseline" : ""),
            style: "width:" + pct + "%;"
          })
        ]),
        el("span", { className: "viz-bar-value", textContent: bar.value.toFixed(2) + "%" })
      ]));
    });
    module.appendChild(barsWrap);

    if (data.deltaText) {
      module.appendChild(el("div", { className: "viz-delta-banner", textContent: data.deltaText }));
    }

    if (Array.isArray(data.limitations) && data.limitations.length) {
      module.appendChild(el("div", { className: "viz-inspector", style: "margin-top:16px;" }, [
        el("span", { className: "viz-inspector-label", textContent: tr("viz.evalLimits") }),
        el("ul", { className: "case-list", style: "margin-top:6px;" }, data.limitations.map(function (lim) {
          return el("li", { textContent: lim });
        }))
      ]));
    }

    module.appendChild(makeProvenance(data.provenance));
    return module;
  }

  /* =========================================================================
     6. Technical Evidence Explorer
     ========================================================================= */
  function renderEvidence(items) {
    if (!Array.isArray(items) || !items.length) return null;
    var module = el("div", { className: "viz-module", "data-viz-type": "evidence" });
    module.appendChild(el("div", { className: "viz-module-head" }, [
      el("div", {}, [
        el("h3", { className: "viz-module-title", textContent: tr("viz.evidenceTitle") }),
        el("p", { className: "viz-module-sub", textContent: tr("viz.evidenceSub") })
      ]),
      makeBadge(tr("viz.publicSafe"), "verified")
    ]));

    var list = el("div", { className: "viz-evidence-list" });
    items.forEach(function (item, idx) {
      var details = el("details", { className: "viz-evidence-item", open: idx === 0 ? "" : null });
      details.appendChild(el("summary", { textContent: item.title }));
      var body = el("div", { className: "viz-evidence-body" });
      if (item.note) body.appendChild(el("p", { style: "margin:0;", textContent: item.note }));
      if (item.code) body.appendChild(el("pre", { className: "viz-code" }, [el("code", { textContent: item.code })]));
      if (Array.isArray(item.links)) {
        body.appendChild(el("div", {}, item.links.map(function (lnk) {
          return el("a", {
            className: "viz-evidence-link",
            href: lnk.href,
            target: lnk.href.indexOf("http") === 0 ? "_blank" : null,
            rel: lnk.href.indexOf("http") === 0 ? "noreferrer noopener" : null,
            textContent: lnk.label
          });
        })));
      }
      details.appendChild(body);
      list.appendChild(details);
    });
    module.appendChild(list);
    return module;
  }

  /* =========================================================================
     Mount onto [data-viz-mount]
     ========================================================================= */
  function init() {
    var root = document.querySelector("[data-viz-mount]");
    if (!root || !window.PORTFOLIO_VIZ_DATA) return;
    var slug = root.getAttribute("data-viz-mount");
    var data = window.PORTFOLIO_VIZ_DATA[slug];
    if (!data) return;
    if (window.PORTFOLIO_I18N && typeof window.PORTFOLIO_I18N.localizeViz === "function") {
      data = window.PORTFOLIO_I18N.localizeViz(slug, data);
    }

    var panels = [];
    if (data.pipeline) panels.push({ id: "pipeline", label: tr("viz.tab.pipeline"), node: renderPipeline(data.pipeline) });
    if (data.architecture) panels.push({ id: "arch", label: tr("viz.tab.arch"), node: renderArchitecture(data.architecture) });
    if (data.erd) panels.push({ id: "erd", label: tr("viz.tab.erd"), node: renderErd(data.erd) });
    if (data.analytics) {
      var aNode = data.analytics.type === "cohort-retention"
        ? renderCohortExplorer(data.analytics)
        : renderKpiSnapshot(data.analytics);
      if (aNode) panels.push({ id: "analytics", label: tr("viz.tab.analytics"), node: aNode });
    }
    if (data.aiMl) panels.push({ id: "aiml", label: tr("viz.tab.aiml"), node: renderAiMl(data.aiMl) });
    if (data.evidence) panels.push({ id: "evidence", label: tr("viz.tab.evidence"), node: renderEvidence(data.evidence) });

    panels = panels.filter(function (p) { return p.node; });
    if (!panels.length && !data.missingNotice) return;

    if (data.intro) {
      root.appendChild(el("p", { className: "viz-lab-intro", style: "margin-bottom:16px;", textContent: data.intro }));
    }

    if (panels.length > 1) {
      var tabBar = el("div", { className: "viz-nav-tabs", role: "tablist", "aria-label": "Interactive visualization views" });
      var allBtn = el("button", {
        type: "button",
        className: "viz-tab-btn",
        role: "tab",
        "aria-selected": "true",
        textContent: tr("viz.showAll", panels.length),
        onclick: function () { setFilter("all"); }
      });
      var btns = { all: allBtn };
      tabBar.appendChild(allBtn);

      panels.forEach(function (p) {
        var b = el("button", {
          type: "button",
          className: "viz-tab-btn",
          role: "tab",
          "aria-selected": "false",
          textContent: p.label,
          onclick: function () { setFilter(p.id); }
        });
        btns[p.id] = b;
        tabBar.appendChild(b);
      });

      function setFilter(activeId) {
        Object.keys(btns).forEach(function (k) {
          btns[k].setAttribute("aria-selected", k === activeId ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.node.hidden = activeId !== "all" && p.id !== activeId;
        });
      }

      root.appendChild(tabBar);
    }

    panels.forEach(function (p) {
      root.appendChild(p.node);
    });

    if (data.missingNotice) {
      root.appendChild(el("div", { className: "viz-missing-box", style: "margin-top:14px;" }, [
        el("strong", { textContent: tr("viz.evidenceStatus") }),
        data.missingNotice
      ]));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
