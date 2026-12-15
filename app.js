/**
 * Ravi N. Murthy — Executive Technical Profile, Operating Playbook,
 * Print-Ready Resume & Private Job Search Dashboard Controller.
 */

(function () {
  "use strict";

  const data = window.PROFILE_DATA;
  const jobSearchData = window.PRIVATE_JOB_SEARCH || data.jobSearch || null;

  function getSavedTheme() {
    try {
      return localStorage.getItem("rnm-theme") || "dark";
    } catch {
      return "dark";
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("rnm-theme", theme);
    } catch {
      // Ignore storage errors in restricted file:// or private contexts
    }
  }

  const state = {
    view: "dashboard",
    theme: getSavedTheme(),
    activeDomain: "all",
    activeCompany: "all",
    activePillarId: data.competencies[1].id, // Perception & ML
    activeOrgPeriod: "current",
    activeTeamId: data.orgPeriods.current.teams[0].id,
    activeJobStatus: "all",
    searchQuery: "",
    bioExpanded: false
  };

  /* -------------------- DOM REFERENCES -------------------- */
  const els = {
    html: document.documentElement,
    views: {
      dashboard: document.getElementById("dashboard-view"),
      operations: document.getElementById("operations-view"),
      resume: document.getElementById("resume-view"),
      jobsearch: document.getElementById("jobsearch-view")
    },
    viewTabs: document.querySelectorAll(".view-tab"),
    themeToggle: document.getElementById("theme-toggle"),
    globalSearch: document.getElementById("global-search"),
    filterBanner: document.getElementById("filter-banner"),
    filterStatusLabel: document.getElementById("filter-status-label"),
    clearFiltersBtn: document.getElementById("btn-clear-filters"),
    heroHeadline: document.getElementById("hero-headline"),
    heroTenure: document.getElementById("hero-tenure"),
    heroSummary: document.getElementById("hero-summary"),
    toggleBioBtn: document.getElementById("toggle-bio"),
    domainChips: document.getElementById("domain-chips"),
    kpiCluster: document.getElementById("kpi-cluster"),
    radarStage: document.getElementById("radar-stage"),
    pillarInspector: document.getElementById("pillar-inspector"),
    orgPeriodSwitcher: document.getElementById("org-period-switcher"),
    orgPeriodSummary: document.getElementById("org-period-summary"),
    orgRootBadge: document.getElementById("org-root-badge"),
    orgRootTitle: document.getElementById("org-root-title"),
    orgRootSub: document.getElementById("org-root-sub"),
    orgTeamsGrid: document.getElementById("org-teams-grid"),
    orgDetailPanel: document.getElementById("org-detail-panel"),
    systemsGrid: document.getElementById("systems-grid"),
    companyTabs: document.getElementById("company-tabs"),
    tenureBarWrap: document.getElementById("tenure-bar-wrap"),
    experienceList: document.getElementById("experience-list"),
    educationList: document.getElementById("education-list"),
    techGroups: document.getElementById("tech-groups"),
    jumpLabBtn: document.getElementById("jump-lab-btn"),
    // Day-to-Day & Ops
    typicalDayGrid: document.getElementById("typical-day-grid"),
    handsOnMatrix: document.getElementById("hands-on-matrix"),
    operatingRhythmList: document.getElementById("operating-rhythm-list"),
    validationFunnel: document.getElementById("validation-funnel"),
    modelPortfolioWrap: document.getElementById("model-portfolio-wrap"),
    principlesGrid: document.getElementById("principles-grid"),
    labNetworkStrip: document.getElementById("lab-network-strip"),
    labHwGrid: document.getElementById("lab-hw-grid"),
    labStatusBox: document.getElementById("lab-status-box"),
    // Resume
    resumeSheet: document.getElementById("resume-sheet"),
    // Job Search
    tabJobSearch: document.getElementById("tab-jobsearch"),
    jsTargetCard: document.getElementById("js-target-card"),
    jsKpiCluster: document.getElementById("js-kpi-cluster"),
    jsStatusTabs: document.getElementById("js-status-tabs"),
    jsOpportunitiesGrid: document.getElementById("js-opportunities-grid"),
    // Drawer & Actions
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerOrg: document.getElementById("drawer-org"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerBody: document.getElementById("drawer-body"),
    drawerClose: document.getElementById("drawer-close"),
    toast: document.getElementById("toast"),
    btnPrint: document.getElementById("btn-print"),
    btnPrintResume: document.getElementById("btn-print-resume"),
    btnCopySummary: document.getElementById("btn-copy-summary")
  };

  /* -------------------- UTILITIES -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    if (!query || query.trim().length < 2) return safe;
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    return safe.replace(regex, "<mark>$1</mark>");
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
  }

  async function copyToClipboard(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`Copied ${label}`);
    }
  }

  /* -------------------- THEME & VIEW SWITCHING -------------------- */
  function applyTheme(theme) {
    state.theme = theme;
    els.html.setAttribute("data-theme", theme);
    saveTheme(theme);
  }

  function setView(viewName, scrollTargetId) {
    if (viewName === "jobsearch" && !jobSearchData) return;
    state.view = viewName;
    els.viewTabs.forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    Object.entries(els.views).forEach(([key, section]) => {
      if (section) section.classList.toggle("active", key === viewName);
    });
    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 50);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------- HERO & KPIs -------------------- */
  function renderHero() {
    els.heroHeadline.textContent = data.personal.headline;
    els.heroTenure.textContent = data.personal.experienceTenure;
    els.heroSummary.textContent = state.bioExpanded
      ? data.personal.summary
      : data.personal.summaryShort;
    els.toggleBioBtn.textContent = state.bioExpanded
      ? "Show concise executive summary ↑"
      : "Read full executive summary →";
    els.toggleBioBtn.setAttribute("aria-expanded", String(state.bioExpanded));
  }

  function renderDomainChips() {
    els.domainChips.innerHTML = data.domains
      .map(
        (d) => `
        <button class="domain-chip ${state.activeDomain === d.id ? "active" : ""}"
                data-domain="${d.id}" type="button">
          ${escapeHtml(d.label)}
        </button>`
      )
      .join("");
  }

  function renderKPIs() {
    els.kpiCluster.innerHTML = data.kpis
      .map(
        (k) => `
        <div class="kpi-tile" data-accent="${k.accent}">
          <div>
            <div class="kpi-value" data-kpi-id="${k.id}">${escapeHtml(k.value)}</div>
            <div class="kpi-label">${escapeHtml(k.label)}</div>
          </div>
          <div class="kpi-detail">${escapeHtml(k.detail)}</div>
        </div>`
      )
      .join("");
  }

  function animateKPIs() {
    data.kpis.forEach((k) => {
      if (k.staticDisplay || typeof k.numericTarget !== "number") return;
      const node = els.kpiCluster.querySelector(`[data-kpi-id="${k.id}"]`);
      if (!node) return;
      const duration = 700;
      const start = performance.now();
      const target = k.numericTarget;
      const decimals = k.decimals || 0;
      const prefix = k.prefix || "";
      const suffix = k.suffix || "";

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        const formatted = decimals
          ? current.toFixed(decimals)
          : String(Math.round(current));
        node.textContent = `${prefix}${formatted}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
        else node.textContent = k.value;
      }
      requestAnimationFrame(frame);
    });
  }

  /* -------------------- 6-AXIS BESPOKE SVG COMPETENCY RADAR -------------------- */
  function renderRadar() {
    const pillars = data.competencies;
    const count = pillars.length;
    const cx = 220;
    const cy = 150;
    const maxR = 90;
    const levels = [25, 50, 75, 100];

    const pointFor = (index, value) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      const r = (value / 100) * maxR;
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    };

    const ringPolygons = levels
      .map((lvl) => {
        const pts = pillars
          .map((_, i) => {
            const p = pointFor(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(" ");
        return `<polygon class="radar-ring" points="${pts}" />`;
      })
      .join("");

    const axes = pillars
      .map((_, i) => {
        const p = pointFor(i, 100);
        return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" />`;
      })
      .join("");

    const dataPts = pillars
      .map((pl, i) => {
        const p = pointFor(i, pl.score);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(" ");

    const nodesAndLabels = pillars
      .map((pl, i) => {
        const p = pointFor(i, pl.score);
        const lp = pointFor(i, 120);
        const isActive = pl.id === state.activePillarId;
        const anchor =
          Math.abs(lp.x - cx) < 12 ? "middle" : lp.x > cx ? "start" : "end";

        return `
          <g class="radar-interactive" data-pillar="${pl.id}">
            <circle class="radar-node"
              cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}"
              r="${isActive ? 7 : 5}"
              fill="${isActive ? "var(--accent-cyan)" : "var(--bg-card-solid)"}"
              stroke="var(--accent-cyan)" stroke-width="2.5" />
            <text class="radar-label ${isActive ? "active" : ""}"
              x="${lp.x.toFixed(1)}" y="${(lp.y + 4).toFixed(1)}"
              text-anchor="${anchor}">
              ${escapeHtml(pl.shortLabel)}
            </text>
          </g>`;
      })
      .join("");

    els.radarStage.innerHTML = `
      <svg class="radar-svg" viewBox="0 0 440 300" role="img" aria-label="6-axis core competency radar chart">
        ${ringPolygons}
        ${axes}
        <polygon class="radar-area" points="${dataPts}" />
        ${nodesAndLabels}
      </svg>`;

    renderPillarInspector();
  }

  function renderPillarInspector() {
    const pillar =
      data.competencies.find((c) => c.id === state.activePillarId) ||
      data.competencies[0];

    els.pillarInspector.innerHTML = `
      <div class="pillar-head">
        <span class="pillar-name">${escapeHtml(pillar.title)}</span>
        <span class="pillar-score">${pillar.score} / 100</span>
      </div>
      <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
      <div class="skill-chip-list">
        ${pillar.skills
          .map(
            (s) =>
              `<button class="mini-chip" type="button" data-quick-search="${escapeHtml(
                s.split("(")[0].trim()
              )}">${escapeHtml(s)}</button>`
          )
          .join("")}
      </div>`;
  }

  /* -------------------- TWO-PERIOD ORG BLUEPRINT -------------------- */
  function renderOrgBlueprint() {
    const period = data.orgPeriods[state.activeOrgPeriod] || data.orgPeriods.current;

    els.orgPeriodSwitcher.querySelectorAll("[data-org-period]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.orgPeriod === state.activeOrgPeriod);
    });

    els.orgPeriodSummary.textContent = period.summary;
    els.orgRootBadge.textContent = period.badge;
    els.orgRootTitle.textContent = period.rootTitle;
    els.orgRootSub.textContent = period.rootSub;

    const teams = period.teams;
    const validTeam = teams.find((t) => t.id === state.activeTeamId) || teams[0];
    state.activeTeamId = validTeam.id;

    els.orgTeamsGrid.classList.toggle("cols-4", teams.length === 4);
    els.orgTeamsGrid.innerHTML = teams
      .map((t) => {
        const isActive = t.id === state.activeTeamId;
        return `
          <button class="org-team-btn ${isActive ? "active" : ""}" type="button" data-team="${t.id}">
            <span class="org-team-tag">${escapeHtml(t.leadType)}</span>
            <span class="org-team-name">${escapeHtml(t.name)}</span>
            <span class="org-team-mini">${escapeHtml(t.focus)}</span>
          </button>`;
      })
      .join("");

    els.orgDetailPanel.innerHTML = `
      <div class="org-detail-head">
        <span class="org-detail-title">${escapeHtml(validTeam.name)} — Scope &amp; Deliverables</span>
        <span class="mono-pill">${escapeHtml(validTeam.leadType)}</span>
      </div>
      <ul class="org-detail-list">
        ${validTeam.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>`;
  }

  /* -------------------- FLAGSHIP SYSTEMS -------------------- */
  function systemMatchesFilters(sys) {
    const domainOk =
      state.activeDomain === "all" || sys.domains.includes(state.activeDomain);
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return domainOk;
    const blob = [
      sys.title,
      sys.org,
      sys.summary,
      sys.badge,
      ...sys.stack,
      ...sys.details,
      ...sys.topology
    ]
      .join(" ")
      .toLowerCase();
    return domainOk && blob.includes(q);
  }

  function renderFlagshipSystems() {
    const filtering =
      state.activeDomain !== "all" || state.searchQuery.trim().length > 0;

    els.systemsGrid.innerHTML = data.flagshipSystems
      .map((sys) => {
        const matches = systemMatchesFilters(sys);
        const stateClass = filtering ? (matches ? "matched" : "dimmed") : "";

        const topoHtml = sys.topology
          .map((node, idx) => {
            const arrow =
              idx < sys.topology.length - 1
                ? `<span class="topo-arrow" aria-hidden="true">→</span>`
                : "";
            return `<span class="topo-node">${escapeHtml(node)}</span>${arrow}`;
          })
          .join("");

        return `
          <article class="system-card ${stateClass}" data-system-id="${sys.id}" tabindex="0" role="button" aria-label="Inspect ${escapeHtml(sys.title)}">
            <div class="system-top">
              <span class="system-badge" data-accent="${sys.accent}">${escapeHtml(sys.badge)}</span>
              <span class="system-org">${escapeHtml(sys.org)} · ${escapeHtml(sys.period)}</span>
            </div>
            <div>
              <h3 class="system-title">${highlightMatch(sys.title, state.searchQuery)}</h3>
              <p class="system-summary">${highlightMatch(sys.summary, state.searchQuery)}</p>
            </div>
            <div class="topology-strip" aria-label="Architecture pipeline">${topoHtml}</div>
            <div class="system-metrics">
              ${sys.metrics
                .map(
                  (m) => `
                <div class="sys-metric">
                  <span class="sys-metric-label">${escapeHtml(m.label)}</span>
                  <span class="sys-metric-val">${escapeHtml(m.value)}</span>
                </div>`
                )
                .join("")}
            </div>
            <div class="system-footer">
              <span>Inspect Architecture Deep-Dive</span>
              <span aria-hidden="true">↗</span>
            </div>
          </article>`;
      })
      .join("");
  }

  function openSystemDrawer(sysId) {
    const sys = data.flagshipSystems.find((s) => s.id === sysId);
    if (!sys) return;

    els.drawerOrg.textContent = `${sys.org} · ${sys.period}`;
    els.drawerTitle.textContent = sys.title;
    els.drawerBody.innerHTML = `
      <div class="drawer-section">
        <h4>Executive Overview</h4>
        <p class="hero-summary">${escapeHtml(sys.summary)}</p>
      </div>
      <div class="drawer-section">
        <h4>Pipeline &amp; System Topology</h4>
        <div class="topology-strip">
          ${sys.topology
            .map(
              (n, i) =>
                `<span class="topo-node">${escapeHtml(n)}</span>${
                  i < sys.topology.length - 1
                    ? `<span class="topo-arrow">→</span>`
                    : ""
                }`
            )
            .join("")}
        </div>
      </div>
      <div class="drawer-section">
        <h4>Key Metrics</h4>
        <div class="system-metrics">
          ${sys.metrics
            .map(
              (m) => `
            <div class="sys-metric">
              <span class="sys-metric-label">${escapeHtml(m.label)}</span>
              <span class="sys-metric-val">${escapeHtml(m.value)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="drawer-section">
        <h4>Architectural &amp; Leadership Highlights</h4>
        <ul class="drawer-list">
          ${sys.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </div>
      <div class="drawer-section">
        <h4>Core Technologies &amp; Governance</h4>
        <div class="tech-pill-list">
          ${sys.stack
            .map(
              (t) =>
                `<button class="tech-pill" type="button" data-quick-search="${escapeHtml(t)}">${escapeHtml(t)}</button>`
            )
            .join("")}
        </div>
      </div>`;

    els.drawerBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeSystemDrawer() {
    els.drawerBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* -------------------- EXPERIENCE & TIMELINE -------------------- */
  function renderCompanyTabs() {
    const tabs = [
      { id: "all", label: "All Roles" },
      { id: "boston-dynamics", label: "Boston Dynamics" },
      { id: "private-ai-infra", label: "Personal Lab & OSS" },
      { id: "juniper", label: "Juniper" },
      { id: "oracle", label: "Oracle" },
      { id: "earlier", label: "Earlier" }
    ];

    els.companyTabs.innerHTML = tabs
      .map(
        (t) => `
        <button class="company-tab ${state.activeCompany === t.id ? "active" : ""}"
                type="button" data-company="${t.id}">
          ${escapeHtml(t.label)}
        </button>`
      )
      .join("");
  }

  function renderTenureBar() {
    const segments = [
      { id: "earlier", label: "Juniper / Sycamore / GenBand / Sonus", years: "Pre-2014 Foundation" },
      { id: "oracle", label: "Oracle (18 Eng · 99.999%)", years: "2014 – 2021" },
      { id: "juniper", label: "Juniper (8 Eng)", years: "2021 – 2022" },
      { id: "boston-dynamics", label: "Boston Dynamics (7 → ~35 → 28 FT)", years: "2022 – Present" }
    ];

    els.tenureBarWrap.innerHTML = segments
      .map(
        (s) => `
        <button class="tenure-seg ${state.activeCompany === s.id ? "active" : ""}"
                type="button" data-company="${s.id}">
          <span class="tenure-seg-co">${escapeHtml(s.label)}</span>
          <span class="tenure-seg-yr">${escapeHtml(s.years)}</span>
        </button>`
      )
      .join("");
  }

  function renderExperience() {
    const q = state.searchQuery.trim().toLowerCase();
    const filteringDomain = state.activeDomain !== "all";
    const filteringSearch = q.length > 0;

    const roles = data.experience.filter((job) => {
      if (state.activeCompany !== "all" && job.id !== state.activeCompany) return false;
      if (filteringSearch) {
        const jobText = [
          job.company,
          job.role,
          job.location,
          ...job.bullets.map((b) => `${b.lead} ${b.text}`)
        ]
          .join(" ")
          .toLowerCase();
        return jobText.includes(q);
      }
      return true;
    });

    if (roles.length === 0) {
      els.experienceList.innerHTML = `
        <div class="exp-item">
          <p class="hero-summary">No roles matched "<strong>${escapeHtml(state.searchQuery)}</strong>". Try clearing the filter or searching another keyword (e.g., Triton, MuJoCo, DPDK, JetBot).</p>
        </div>`;
      return;
    }

    els.experienceList.innerHTML = roles
      .map((job) => {
        const bulletsHtml = job.bullets
          .map((b) => {
            const domainMatch = !filteringDomain || b.domain === state.activeDomain;
            const searchMatch =
              !filteringSearch || `${b.lead} ${b.text}`.toLowerCase().includes(q);

            let cls = "exp-bullet";
            if (filteringDomain || filteringSearch) {
              cls += domainMatch && searchMatch ? " highlighted" : " dimmed";
            }

            return `
              <li class="${cls}">
                <strong>${highlightMatch(b.lead, state.searchQuery)}:</strong>
                ${highlightMatch(b.text, state.searchQuery)}
              </li>`;
          })
          .join("");

        return `
          <div class="exp-item ${job.current ? "current-role" : ""}">
            <div class="exp-header">
              <div>
                <div class="exp-company-row">
                  <span class="exp-company">${highlightMatch(job.company, state.searchQuery)}</span>
                  <span class="exp-location">· ${escapeHtml(job.location)}</span>
                </div>
                <div class="exp-role">${highlightMatch(job.role, state.searchQuery)}</div>
              </div>
              <span class="exp-period">${escapeHtml(job.period)}</span>
            </div>
            <ul class="exp-bullets">${bulletsHtml}</ul>
          </div>`;
      })
      .join("");
  }

  /* -------------------- EDUCATION & TECH ECOSYSTEM -------------------- */
  function renderEducation() {
    els.educationList.innerHTML = data.education
      .map(
        (ed) => `
        <div class="edu-item ${ed.highlight ? "wharton" : ""}">
          <div class="edu-top">
            <span class="eyebrow" style="margin:0">${ed.highlight ? "Executive Program" : "Undergraduate"}</span>
            <span class="edu-date">${escapeHtml(ed.date)}</span>
          </div>
          <div class="edu-degree">${escapeHtml(ed.degree)}</div>
          <div class="edu-school">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</div>
          <p class="edu-focus">${escapeHtml(ed.focus)}</p>
        </div>`
      )
      .join("");
  }

  function renderTechEcosystem() {
    const activeQ = state.searchQuery.trim().toLowerCase();
    els.techGroups.innerHTML = data.techEcosystem
      .map(
        (grp) => `
        <div>
          <div class="tech-group-title">${escapeHtml(grp.category)}</div>
          <div class="tech-pill-list">
            ${grp.items
              .map((item) => {
                const isActive =
                  activeQ.length > 0 && item.toLowerCase().includes(activeQ);
                return `<button class="tech-pill ${isActive ? "active" : ""}" type="button" data-quick-search="${escapeHtml(
                  item.split("(")[0].trim()
                )}">${escapeHtml(item)}</button>`;
              })
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  /* -------------------- VIEW 2: DAY-TO-DAY & LEADERSHIP OPS -------------------- */
  function renderOperationsView() {
    // 1. Typical Day
    els.typicalDayGrid.innerHTML = data.typicalDay
      .map(
        (d) => `
        <div class="day-card">
          <div class="day-card-top">
            <span class="day-step">${escapeHtml(d.step)}</span>
            <span class="day-cadence">${escapeHtml(d.cadence)}</span>
          </div>
          <div class="day-title">${escapeHtml(d.title)}</div>
          <p class="day-detail">${escapeHtml(d.detail)}</p>
        </div>`
      )
      .join("");

    // 2. Hands-On vs Delegated
    const renderSplitCol = (title, items, cls) => `
      <div class="split-col ${cls}">
        <div class="split-col-head">${escapeHtml(title)}</div>
        ${items
          .map(
            (i) => `
          <div class="split-item">
            <div class="split-item-title">${escapeHtml(i.area)}</div>
            <div class="split-item-desc">${escapeHtml(i.detail)}</div>
          </div>`
          )
          .join("")}
      </div>`;

    els.handsOnMatrix.innerHTML =
      renderSplitCol("Personally Owns (Hands-On)", data.handsOnVsDelegated.handsOn, "hands-on") +
      renderSplitCol("Led Through Managers", data.handsOnVsDelegated.delegated, "delegated");

    // 3. Operating Rhythm
    els.operatingRhythmList.innerHTML = data.operatingRhythm
      .map(
        (r) => `
        <div class="rhythm-row" data-accent="${r.accent}">
          <div class="rhythm-cadence">${escapeHtml(r.cadence)}</div>
          <div class="rhythm-items">${escapeHtml(r.items)}</div>
        </div>`
      )
      .join("");

    // 4. 5-Tier Validation Funnel
    els.validationFunnel.innerHTML = data.validationFunnel
      .map(
        (f) => `
        <div class="funnel-tier">
          <span class="funnel-badge">${escapeHtml(f.tier)}</span>
          <div>
            <div class="funnel-name">${escapeHtml(f.name)}</div>
            <div class="funnel-detail">${escapeHtml(f.detail)}</div>
          </div>
        </div>`
      )
      .join("");

    // 5. Production Model Portfolio
    els.modelPortfolioWrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Production Model</th>
            <th>Hardware Gen</th>
            <th>Delivery &amp; Retraining</th>
          </tr>
        </thead>
        <tbody>
          ${data.modelPortfolio
            .map(
              (m) => `
            <tr>
              <td>${escapeHtml(m.model)}</td>
              <td><span class="hw-badge">${escapeHtml(m.hwGen)}</span></td>
              <td>${escapeHtml(m.delivery)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>`;

    // 6. Leadership Principles
    els.principlesGrid.innerHTML = data.leadershipPrinciples
      .map(
        (p) => `
        <div class="principle-card">
          <div class="principle-title">${escapeHtml(p.title)}</div>
          <p class="principle-detail">${escapeHtml(p.detail)}</p>
        </div>`
      )
      .join("");

    // 7. Home Private Cloud & JetBot Lab Blueprint
    els.labNetworkStrip.innerHTML = data.homeLabTopology.networks
      .map(
        (n) => `
        <div class="net-card" data-accent="${n.accent}">
          <div class="net-cidr">${escapeHtml(n.cidr)}</div>
          <div class="net-name">${escapeHtml(n.name)}</div>
          <div class="net-role">${escapeHtml(n.role)}</div>
        </div>`
      )
      .join("");

    els.labHwGrid.innerHTML = data.homeLabTopology.hardware
      .map(
        (h) => `
        <div class="hw-card">
          <div class="hw-tier">${escapeHtml(h.tier)}</div>
          <div class="hw-spec">${escapeHtml(h.spec)}</div>
          <div class="hw-role">${escapeHtml(h.role)}</div>
        </div>`
      )
      .join("");

    els.labStatusBox.innerHTML = `
      <strong>Verified Lab Status &amp; Next Milestones:</strong>
      <ul>
        ${data.homeLabTopology.honestStatus.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>`;
  }

  /* -------------------- VIEW 3: PRINT-READY EXECUTIVE RESUME -------------------- */
  function renderResumeSheet() {
    const p = data.personal;

    const compHtml = data.competencies
      .map(
        (c) => `
        <li>
          <strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.skills.join(", "))}.
        </li>`
      )
      .join("");

    const expHtml = data.experience
      .map(
        (job) => `
        <div class="res-job">
          <div class="res-job-top">
            <span class="res-job-company">${escapeHtml(job.company)}${
              job.isIndependent || job.isSummaryRole ? "" : ` | ${escapeHtml(job.location)}`
            }</span>
            <span class="res-job-date">${escapeHtml(job.period)}</span>
          </div>
          <div class="res-job-role">${escapeHtml(job.role)}</div>
          <ul class="res-list">
            ${job.bullets
              .map(
                (b) =>
                  `<li><strong>${escapeHtml(b.lead)}:</strong> ${escapeHtml(b.text)}</li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    const eduHtml = data.education
      .map(
        (ed) => `
        <div class="res-job">
          <div class="res-job-top">
            <span class="res-job-company">${escapeHtml(ed.institution)} | ${escapeHtml(ed.location)}</span>
            <span class="res-job-date">${escapeHtml(ed.date)}</span>
          </div>
          <div class="res-job-role">${escapeHtml(ed.degree)}</div>
          ${
            ed.highlight
              ? `<ul class="res-list"><li><strong>Focus:</strong> ${escapeHtml(ed.focus)}</li></ul>`
              : ""
          }
        </div>`
      )
      .join("");

    els.resumeSheet.innerHTML = `
      <header class="res-header">
        <h1 class="res-name">${escapeHtml(p.name)}</h1>
        <div class="res-headline">${escapeHtml(p.headline)}</div>
        <div class="res-contact">
          ${escapeHtml(p.location)} &nbsp;|&nbsp; ${escapeHtml(p.phone)} &nbsp;|&nbsp; ${escapeHtml(p.email)} &nbsp;|&nbsp; ${escapeHtml(p.linkedinDisplay)} &nbsp;|&nbsp; ${escapeHtml(p.relocation)}
        </div>
      </header>

      <section class="res-section">
        <h2 class="res-section-title">Executive Summary</h2>
        <p class="res-p">${escapeHtml(p.summary)}</p>
      </section>

      <section class="res-section">
        <h2 class="res-section-title">Core Competencies</h2>
        <ul class="res-list">${compHtml}</ul>
      </section>

      <section class="res-section">
        <h2 class="res-section-title">Engineering Leadership Experience &amp; Technical Labs</h2>
        ${expHtml}
      </section>

      <section class="res-section" style="margin-bottom:0">
        <h2 class="res-section-title">Education</h2>
        ${eduHtml}
      </section>`;
  }

  /* -------------------- VIEW 4: PRIVATE JOB SEARCH COMMAND CENTER -------------------- */
  function renderJobSearchView() {
    if (!jobSearchData || !els.jsTargetCard) return;
    const js = jobSearchData;
    const opps = js.opportunities;
    const counts = {
      all: opps.length,
      active: opps.filter((o) => o.status === "active").length,
      outreach: opps.filter((o) => o.status === "outreach").length,
      applied: opps.filter((o) => o.status === "applied").length,
      closed: opps.filter((o) => o.status === "closed").length
    };

    els.jsTargetCard.innerHTML = `
      <div class="card-header" style="margin-bottom:8px">
        <div>
          <span class="eyebrow">Executive Search Strategy · Updated ${escapeHtml(js.lastUpdated)}</span>
          <h2 class="card-title">Target Role Profile &amp; Positioning</h2>
        </div>
        <span class="mono-pill accent-cyan">${escapeHtml(js.targetSummary.timeline)}</span>
      </div>
      <div class="target-meta-grid">
        <div class="target-box">
          <div class="target-box-label">Target Levels</div>
          <div class="target-box-val">${escapeHtml(js.targetSummary.levels)}</div>
        </div>
        <div class="target-box">
          <div class="target-box-label">Target Domains</div>
          <div class="target-box-val">${escapeHtml(js.targetSummary.domains)}</div>
        </div>
        <div class="target-box">
          <div class="target-box-label">Geography &amp; Relocation</div>
          <div class="target-box-val">${escapeHtml(js.targetSummary.locationPref)}</div>
        </div>
        <div class="target-box">
          <div class="target-box-label">Executive Edge (Budget &amp; Scale)</div>
          <div class="target-box-val">${escapeHtml(js.targetSummary.executiveEdge)}</div>
        </div>
      </div>`;

    const jsKpis = [
      { val: String(counts.all), lbl: "Tracked Targets", det: "Across AI/ML, robotics, cloud & enterprise", accent: "cyan" },
      { val: String(counts.active), lbl: "Active / Interviewing", det: "NVIDIA (Rd 2) & Apptronik (M8 outreach)", accent: "emerald" },
      { val: String(counts.outreach), lbl: "Warm Follow-Up", det: "Merlin Labs & BAE Systems (new req)", accent: "amber" },
      { val: String(counts.applied), lbl: "Applied / Tailored", det: "OCI, Anthropic, AWS, IBM, Airbnb, Fidelity+", accent: "indigo" }
    ];

    els.jsKpiCluster.innerHTML = jsKpis
      .map(
        (k) => `
        <div class="kpi-tile" data-accent="${k.accent}">
          <div>
            <div class="kpi-value">${k.val}</div>
            <div class="kpi-label">${k.lbl}</div>
          </div>
          <div class="kpi-detail">${k.det}</div>
        </div>`
      )
      .join("");

    const tabs = [
      { id: "all", label: `All (${counts.all})` },
      { id: "active", label: `Active / Interviewing (${counts.active})` },
      { id: "outreach", label: `Outreach / Follow-Up (${counts.outreach})` },
      { id: "applied", label: `Applied / Tailored (${counts.applied})` },
      { id: "closed", label: `Closed / Passed (${counts.closed})` }
    ];

    els.jsStatusTabs.innerHTML = tabs
      .map(
        (t) => `
        <button class="company-tab ${state.activeJobStatus === t.id ? "active" : ""}"
                type="button" data-job-status="${t.id}">
          ${escapeHtml(t.label)}
        </button>`
      )
      .join("");

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = opps.filter((o) => {
      if (state.activeJobStatus !== "all" && o.status !== state.activeJobStatus) return false;
      if (q) {
        return `${o.company} ${o.role} ${o.location} ${o.angle} ${o.prepNotes}`
          .toLowerCase()
          .includes(q);
      }
      return true;
    });

    if (filtered.length === 0) {
      els.jsOpportunitiesGrid.innerHTML = `<p class="hero-summary">No tracked opportunities match your current filter.</p>`;
      return;
    }

    els.jsOpportunitiesGrid.innerHTML = filtered
      .map(
        (o) => `
        <div class="js-card" data-status="${o.status}">
          <div class="js-card-top">
            <div>
              <div class="js-company">${highlightMatch(o.company, state.searchQuery)}</div>
              <div class="js-role">${highlightMatch(o.role, state.searchQuery)}</div>
              <div class="js-loc">${escapeHtml(o.location)} · ${escapeHtml(o.date)}</div>
            </div>
            <span class="status-pill ${o.status}">${escapeHtml(o.statusLabel)}</span>
          </div>
          <p class="js-angle">${highlightMatch(o.angle, state.searchQuery)}</p>
          <div class="js-prep"><strong>Focus / Prep:</strong> ${highlightMatch(o.prepNotes, state.searchQuery)}</div>
        </div>`
      )
      .join("");
  }

  /* -------------------- FILTER BANNER & MASTER RE-RENDER -------------------- */
  function updateFilterBanner() {
    const parts = [];
    if (state.activeDomain !== "all") {
      const dom = data.domains.find((d) => d.id === state.activeDomain);
      if (dom) parts.push(`Domain: ${dom.label}`);
    }
    if (state.activeCompany !== "all") {
      const co = data.experience.find((e) => e.id === state.activeCompany);
      if (co) parts.push(`Role: ${co.company}`);
    }
    if (state.searchQuery.trim()) {
      parts.push(`Keyword: "${state.searchQuery.trim()}"`);
    }

    if (parts.length > 0) {
      els.filterStatusLabel.textContent = `Active View Filter — ${parts.join("  ·  ")}`;
      els.filterBanner.classList.remove("hidden");
    } else {
      els.filterBanner.classList.add("hidden");
    }
  }

  function refreshInteractiveSections() {
    renderDomainChips();
    renderFlagshipSystems();
    renderCompanyTabs();
    renderTenureBar();
    renderExperience();
    renderTechEcosystem();
    renderJobSearchView();
    updateFilterBanner();
  }

  /* -------------------- EVENT BINDINGS -------------------- */
  function bindEvents() {
    // View switcher
    els.viewTabs.forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });

    // Jump to Personal Lab blueprint in Day-to-Day & Ops view
    els.jumpLabBtn.addEventListener("click", () => {
      setView("operations", "personal-lab-blueprint");
    });

    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Print PDF triggers
    const handlePrint = () => window.print();
    els.btnPrint.addEventListener("click", handlePrint);
    els.btnPrintResume.addEventListener("click", handlePrint);

    // Copy summary
    els.btnCopySummary.addEventListener("click", () => {
      copyToClipboard(data.personal.summary, "Executive Summary");
    });

    // Bio expand toggle
    els.toggleBioBtn.addEventListener("click", () => {
      state.bioExpanded = !state.bioExpanded;
      renderHero();
    });

    // Contact copy chips
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(btn.dataset.copy, btn.dataset.copy);
      });
    });

    // Domain chips
    els.domainChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-domain]");
      if (!btn) return;
      state.activeDomain = btn.dataset.domain;
      if (state.activeDomain !== "all") {
        const matchedPillar = data.competencies.find((c) => c.id === state.activeDomain);
        if (matchedPillar) {
          state.activePillarId = matchedPillar.id;
          renderRadar();
        }
      }
      refreshInteractiveSections();
    });

    // Radar pillar clicks
    els.radarStage.addEventListener("click", (e) => {
      const target = e.target.closest("[data-pillar]");
      if (!target) return;
      state.activePillarId = target.dataset.pillar;
      renderRadar();
    });

    // Org period toggle
    els.orgPeriodSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-org-period]");
      if (!btn) return;
      state.activeOrgPeriod = btn.dataset.orgPeriod;
      state.activeTeamId = data.orgPeriods[state.activeOrgPeriod].teams[0].id;
      renderOrgBlueprint();
    });

    // Org team clicks
    els.orgTeamsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-team]");
      if (!btn) return;
      state.activeTeamId = btn.dataset.team;
      renderOrgBlueprint();
    });

    // Flagship system drawer open
    els.systemsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-system-id]");
      if (!card) return;
      openSystemDrawer(card.dataset.systemId);
    });

    els.systemsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-system-id]");
        if (!card) return;
        e.preventDefault();
        openSystemDrawer(card.dataset.systemId);
      }
    });

    // Close drawer
    els.drawerClose.addEventListener("click", closeSystemDrawer);
    els.drawerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.drawerBackdrop) closeSystemDrawer();
    });

    // Company tabs & tenure bar
    const handleCompanySelect = (e) => {
      const btn = e.target.closest("[data-company]");
      if (!btn) return;
      const selected = btn.dataset.company;
      state.activeCompany =
        state.activeCompany === selected && selected !== "all" ? "all" : selected;
      refreshInteractiveSections();
    };
    els.companyTabs.addEventListener("click", handleCompanySelect);
    els.tenureBarWrap.addEventListener("click", handleCompanySelect);

    // Job Search status filter tabs (only when local private-jobsearch.js is present)
    if (jobSearchData && els.jsStatusTabs) {
      els.jsStatusTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-job-status]");
        if (!btn) return;
        state.activeJobStatus = btn.dataset.jobStatus;
        renderJobSearchView();
      });
    }

    // Quick search pills anywhere
    document.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-quick-search]");
      if (!pill) return;
      const term = pill.dataset.quickSearch;
      state.searchQuery =
        state.searchQuery.toLowerCase() === term.toLowerCase() ? "" : term;
      els.globalSearch.value = state.searchQuery;
      closeSystemDrawer();
      if (state.view === "resume") setView("dashboard");
      refreshInteractiveSections();
      if (state.searchQuery) showToast(`Filtered by "${state.searchQuery}"`);
    });

    // Global live search input
    els.globalSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      if (state.view === "resume" && state.searchQuery.trim()) setView("dashboard");
      refreshInteractiveSections();
    });

    // Clear all filters
    els.clearFiltersBtn.addEventListener("click", () => {
      state.activeDomain = "all";
      state.activeCompany = "all";
      state.searchQuery = "";
      els.globalSearch.value = "";
      refreshInteractiveSections();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.drawerBackdrop.classList.contains("hidden")) {
          closeSystemDrawer();
        } else if (document.activeElement === els.globalSearch) {
          els.globalSearch.blur();
        }
      } else if (
        e.key === "/" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        els.globalSearch.focus();
      }
    });
  }

  /* -------------------- INITIALIZE -------------------- */
  function configurePrivateWorkspace() {
    if (jobSearchData) {
      if (els.tabJobSearch) els.tabJobSearch.classList.remove("hidden");
    } else {
      if (els.tabJobSearch) els.tabJobSearch.classList.add("hidden");
      if (els.views.jobsearch) els.views.jobsearch.classList.add("hidden");
    }
  }

  function init() {
    applyTheme(state.theme);
    configurePrivateWorkspace();
    bindEvents();
    renderHero();
    renderKPIs();
    renderRadar();
    renderOrgBlueprint();
    renderEducation();
    renderOperationsView();
    renderResumeSheet();
    refreshInteractiveSections();
    animateKPIs();
  }

  init();
})();
